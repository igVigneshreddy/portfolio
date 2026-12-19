import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { isWebGLAvailable, prefersReducedMotion } from "../../utils/webgl";

const TRAIL_LENGTH = 14;

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D uTexture;
  uniform sampler2D uRevealTexture;
  uniform vec2 uImageRes;
  uniform vec2 uPlaneRes;
  uniform float uTime;
  uniform vec3 uTrail[${TRAIL_LENGTH}];

  varying vec2 vUv;

  // Aspect-correct "object-cover" UV aligned slightly toward top for portraits
  vec2 getCoverUv(vec2 uv, vec2 planeRes, vec2 imgRes) {
    float planeAspect = planeRes.x / max(planeRes.y, 1.0);
    float imgAspect = imgRes.x / max(imgRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (planeAspect > imgAspect) {
      scale.y = imgAspect / planeAspect;
    } else {
      scale.x = planeAspect / imgAspect;
    }
    vec2 centered = (uv - 0.5) * scale + 0.5;
    centered.y = clamp(centered.y + (1.0 - scale.y) * 0.25, 0.0, 1.0);
    return centered;
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = getCoverUv(vUv, uPlaneRes, uImageRes);
    float aspect = uPlaneRes.x / max(uPlaneRes.y, 1.0);

    // Accumulate organic liquid metaball mask + ripple displacement from cursor trail
    float mask = 0.0;
    vec2 rippleOffset = vec2(0.0);

    for (int i = 0; i < ${TRAIL_LENGTH}; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.005) {
        vec2 diff = vUv - pt.xy;
        diff.x *= aspect;
        float dist = length(diff);

        float angle = atan(diff.y, diff.x);
        float wobble =
          0.03 * sin(angle * 4.0 + uTime * 3.1 + float(i)) +
          0.02 * cos(angle * 7.0 - uTime * 2.3) +
          0.024 * (noise(vUv * 6.0 + uTime * 0.75) - 0.5);

        float radius = (0.27 + wobble) * pt.z;
        float blob = smoothstep(radius + 0.075, radius - 0.055, dist);
        mask = max(mask, blob * pt.z);

        // Concentric water ripple refraction ring
        float ring = exp(-pow((dist - radius) * 16.0, 2.0)) * pt.z;
        float wave = sin(dist * 44.0 - uTime * 7.5) * ring;
        vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
        rippleOffset += dir * wave * 0.015;
      }
    }

    vec2 refractedUv = clamp(uv + rippleOffset, 0.001, 0.999);
    vec4 baseColor = texture2D(uTexture, refractedUv);

    // Sample hidden cryptographic Morse code + Python/SQL terminal texture behind the portrait
    vec2 revealUv = clamp(vUv + rippleOffset * 0.65, 0.001, 0.999);
    vec3 revealLayer = texture2D(uRevealTexture, revealUv).rgb;

    // Subtle holographic portrait edge silhouette floating over the decrypted code world
    vec2 texel = 1.6 / max(uImageRes, vec2(1.0));
    float lR = dot(texture2D(uTexture, clamp(refractedUv + vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lL = dot(texture2D(uTexture, clamp(refractedUv - vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lU = dot(texture2D(uTexture, clamp(refractedUv + vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lD = dot(texture2D(uTexture, clamp(refractedUv - vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float edge = clamp(length(vec2(lR - lL, lU - lD)) * 3.8, 0.0, 1.0);

    float scanline = 0.035 * sin(vUv.y * 190.0 - uTime * 3.8);
    vec3 electricCyan = vec3(0.0, 0.9, 1.0);
    vec3 neonViolet = vec3(0.58, 0.36, 0.98);

    // Combine decrypted Morse + Python/SQL backdrop with ghosted holographic silhouette
    vec3 altColor = revealLayer + mix(electricCyan, neonViolet, 0.35) * edge * 0.42 + scanline;

    // Liquid refractive sheen along the water boundary
    float rim = smoothstep(0.12, 0.45, mask) * (1.0 - smoothstep(0.45, 0.88, mask));
    vec3 finalRgb = mix(baseColor.rgb, altColor, smoothstep(0.16, 0.72, mask));
    finalRgb += mix(electricCyan, vec3(1.0), 0.38) * rim * 0.62;

    gl_FragColor = vec4(finalRgb, 1.0);
  }
`;

function createCyberRevealTexture() {
  const w = 1024;
  const h = 1100;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Deep cyber-midnight backdrop gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#020612");
  bg.addColorStop(0.5, "#061026");
  bg.addColorStop(1, "#090822");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient cyan/violet glow blobs
  const glow1 = ctx.createRadialGradient(w * 0.25, h * 0.28, 10, w * 0.25, h * 0.28, 380);
  glow1.addColorStop(0, "rgba(0, 229, 255, 0.18)");
  glow1.addColorStop(1, "rgba(0, 229, 255, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, w, h);

  const glow2 = ctx.createRadialGradient(w * 0.78, h * 0.72, 10, w * 0.78, h * 0.72, 400);
  glow2.addColorStop(0, "rgba(139, 92, 246, 0.2)");
  glow2.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Blueprint micro-grid
  ctx.strokeStyle = "rgba(34, 211, 238, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += 44) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Corner HUD framing brackets
  ctx.strokeStyle = "rgba(0, 229, 255, 0.5)";
  ctx.lineWidth = 3;
  const pad = 42;
  const arm = 48;
  // Top-left
  ctx.beginPath();
  ctx.moveTo(pad, pad + arm);
  ctx.lineTo(pad, pad);
  ctx.lineTo(pad + arm, pad);
  ctx.stroke();
  // Top-right
  ctx.beginPath();
  ctx.moveTo(w - pad - arm, pad);
  ctx.lineTo(w - pad, pad);
  ctx.lineTo(w - pad, pad + arm);
  ctx.stroke();
  // Bottom-left
  ctx.beginPath();
  ctx.moveTo(pad, h - pad - arm);
  ctx.lineTo(pad, h - pad);
  ctx.lineTo(pad + arm, h - pad);
  ctx.stroke();
  // Bottom-right
  ctx.beginPath();
  ctx.moveTo(w - pad - arm, h - pad);
  ctx.lineTo(w - pad, h - pad);
  ctx.lineTo(w - pad, h - pad - arm);
  ctx.stroke();

  // Top telemetry header
  ctx.font = "600 20px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#22d3ee";
  ctx.fillText("[ DECRYPTED LAYER // IDENTITY HASH ]", 68, 92);

  // Morse Code Section: KARNA VIGNESH
  ctx.font = "700 22px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#a78bfa";
  ctx.fillText("MORSE // KARNA VIGNESH", 68, 152);

  // Visual glowing Morse dots & dashes for KARNA (-.- .- .-. -. .-)
  const morseLines = [
    "-.- .- .-. -. .-",
    "...- .. --. -. . ... ....",
  ];
  morseLines.forEach((pattern, row) => {
    let cx = 68;
    const cy = 196 + row * 46;
    for (const ch of pattern) {
      if (ch === ".") {
        ctx.fillStyle = "#00e5ff";
        ctx.beginPath();
        ctx.arc(cx + 8, cy, 7.5, 0, Math.PI * 2);
        ctx.fill();
        cx += 26;
      } else if (ch === "-") {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.roundRect(cx, cy - 6.5, 34, 13, 6.5);
        ctx.fill();
        cx += 46;
      } else {
        cx += 20;
      }
    }
  });

  // Morse plaintext label
  ctx.font = "500 18px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
  ctx.fillText("-.- .- .-. -. .-   /   ...- .. --. -. . ... ....", 68, 286);

  // Divider circuit line
  ctx.strokeStyle = "rgba(0, 229, 255, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 320);
  ctx.lineTo(w - 68, 320);
  ctx.stroke();

  // Python Traceback + Code Terminal Easter Egg
  const codeLines = [
    { text: ">>> from developer import KarnaVignesh", color: "#22d3ee" },
    { text: ">>> dev = KarnaVignesh(mysql='5★ Gold', cgpa=6.62)", color: "#e2e8f0" },
    { text: ">>> dev.run_pipeline(['Python', 'SQL', 'Unity3D'])", color: "#34d399" },
    { text: "", color: "#94a3b8" },
    { text: "Traceback (most recent call last):", color: "#f87171" },
    { text: '  File "sleep_schedule.py", line 42, in <module>', color: "#fca5a5" },
    { text: "    pause_coding(hours=8)", color: "#e2e8f0" },
    { text: 'RuntimeError: StillBuilding("Silent World WebGL")', color: "#fbbf24" },
    { text: "", color: "#94a3b8" },
    { text: "-- Relational Analytics Engine", color: "#64748b" },
    { text: "SELECT insight, immersion FROM projects", color: "#a78bfa" },
    { text: "WHERE stack IN ('Python','MySQL','Blender','Unity')", color: "#67e8f9" },
    { text: "ORDER BY impact DESC;  -- 10,000+ rows verified", color: "#34d399" },
    { text: "", color: "#94a3b8" },
    { text: "// Unity C# Echolocation Core", color: "#64748b" },
    { text: "void EmitSonarPulse(Vector3 pos) {", color: "#60a5fa" },
    { text: '  Shader.SetGlobalFloat("_EchoRadius", 24.0f);', color: "#e2e8f0" },
    { text: "}", color: "#60a5fa" },
  ];

  ctx.font = "500 21px 'JetBrains Mono', monospace";
  let ty = 374;
  for (const line of codeLines) {
    if (line.text) {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 68, ty);
    }
    ty += 34;
  }

  // Bottom Morse footer strip (DATA · CODE · 3D)
  ctx.font = "600 17px 'JetBrains Mono', monospace";
  ctx.fillStyle = "rgba(0, 229, 255, 0.75)";
  ctx.fillText("-.. .- - .-  //  -.-. --- -.. .  //  ...-- -..", 68, h - 78);

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function LiquidPlane({ imageUrl, pointerRef }) {
  const { size } = useThree();
  const [texture, setTexture] = useState(null);
  const materialRef = useRef(null);
  const trailRef = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => new THREE.Vector3(-1, -1, 0))
  );
  const smoothCursorRef = useRef(new THREE.Vector2(-1, -1));
  const lastSpawnRef = useRef(0);

  const revealTexture = useMemo(() => createCyberRevealTexture(), []);

  useEffect(() => {
    return () => {
      revealTexture.dispose();
    };
  }, [revealTexture]);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    let loadedTex = null;

    loader.load(imageUrl, (tex) => {
      if (!mounted) {
        tex.dispose();
        return;
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      loadedTex = tex;
      setTexture(tex);
    });

    return () => {
      mounted = false;
      if (loadedTex) loadedTex.dispose();
    };
  }, [imageUrl]);

  const initialUniforms = useMemo(
    () => ({
      uTexture: { value: null },
      uRevealTexture: { value: revealTexture },
      uImageRes: { value: new THREE.Vector2(1000, 1000) },
      uPlaneRes: { value: new THREE.Vector2(400, 430) },
      uTime: { value: 0 },
      uTrail: {
        value: Array.from({ length: TRAIL_LENGTH }, () => new THREE.Vector3(-1, -1, 0)),
      },
    }),
    [revealTexture]
  );

  useEffect(() => {
    const mat = materialRef.current;
    if (texture && mat) {
      mat.uniforms.uTexture.value = texture;
      mat.uniforms.uRevealTexture.value = revealTexture;
      if (texture.image) {
        mat.uniforms.uImageRes.value.set(
          texture.image.naturalWidth || texture.image.width || 1000,
          texture.image.naturalHeight || texture.image.height || 1000
        );
      }
    }
  }, [texture, revealTexture]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uPlaneRes.value.set(size.width, size.height);

    const trail = trailRef.current;
    for (let i = 0; i < TRAIL_LENGTH; i++) {
      trail[i].z = Math.max(0, trail[i].z - dt * 0.95);
    }

    if (pointerRef.current.active) {
      if (smoothCursorRef.current.x < 0) {
        smoothCursorRef.current.set(pointerRef.current.x, pointerRef.current.y);
      } else {
        smoothCursorRef.current.x = THREE.MathUtils.lerp(
          smoothCursorRef.current.x,
          pointerRef.current.x,
          dt * 14
        );
        smoothCursorRef.current.y = THREE.MathUtils.lerp(
          smoothCursorRef.current.y,
          pointerRef.current.y,
          dt * 14
        );
      }

      trail[0].set(smoothCursorRef.current.x, smoothCursorRef.current.y, 1.0);

      if (state.clock.elapsedTime - lastSpawnRef.current > 0.04) {
        for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
          trail[i].copy(trail[i - 1]);
          trail[i].z *= 0.93;
        }
        lastSpawnRef.current = state.clock.elapsedTime;
      }
    } else {
      smoothCursorRef.current.set(-1, -1);
    }

    const uniformTrail = mat.uniforms.uTrail.value;
    for (let i = 0; i < TRAIL_LENGTH; i++) {
      uniformTrail[i].copy(trail[i]);
    }
  });

  if (!texture) return null;

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={initialUniforms}
      />
    </mesh>
  );
}

export default function LiquidPortrait({ imageUrl, alt }) {
  const [canUseWebGL] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      isWebGLAvailable() &&
      !prefersReducedMotion() &&
      !window.matchMedia("(pointer: coarse)").matches
    );
  });
  const [inView, setInView] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const wrapperRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !canUseWebGL) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [canUseWebGL]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: 1 - (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handleEnter = (e) => {
    setIsHovering(true);
    handleMove(e);
  };

  const handleLeave = () => {
    setIsHovering(false);
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-slate-900 border border-white/10"
    >
      {/* Always-present base image for instant first paint & fallback */}
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover object-top"
      />

      {/* WebGL Liquid-Ripple Reveal Overlay */}
      {canUseWebGL && (
        <div className="absolute inset-0 z-10">
          <Canvas
            orthographic
            dpr={[1, 1.5]}
            frameloop={inView ? "always" : "demand"}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          >
            <LiquidPlane imageUrl={imageUrl} pointerRef={pointerRef} />
          </Canvas>
        </div>
      )}

      {/* Subtle liquid-reveal badge */}
      {canUseWebGL && (
        <div
          className={`pointer-events-none absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-slate-950/75 border border-cyan-400/30 backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-cyan-200 transition-opacity duration-300 ${
            isHovering ? "opacity-45" : "opacity-95"
          }`}
        >
          Hover · Decrypt Layer
        </div>
      )}
    </div>
  );
}
