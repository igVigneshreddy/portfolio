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
    // Slight upward framing bias for portraits (object-top feel)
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

        // Organic fluid noise wobble around radius
        float angle = atan(diff.y, diff.x);
        float wobble =
          0.028 * sin(angle * 4.0 + uTime * 3.2 + float(i)) +
          0.018 * cos(angle * 7.0 - uTime * 2.4) +
          0.022 * (noise(vUv * 6.5 + uTime * 0.8) - 0.5);

        float radius = (0.21 + wobble) * pt.z;
        float blob = smoothstep(radius + 0.07, radius - 0.055, dist);
        mask = max(mask, blob * pt.z);

        // Concentric water ripple refraction ring
        float ring = exp(-pow((dist - radius) * 18.0, 2.0)) * pt.z;
        float wave = sin(dist * 46.0 - uTime * 8.0) * ring;
        vec2 dir = dist > 0.0001 ? normalize(diff) : vec2(0.0);
        rippleOffset += dir * wave * 0.016;
      }
    }

    vec2 refractedUv = clamp(uv + rippleOffset, 0.001, 0.999);
    vec4 baseColor = texture2D(uTexture, refractedUv);

    // Build futuristic holographic blueprint / cyber-alt layer revealed inside the liquid mask
    vec2 texel = 1.6 / max(uImageRes, vec2(1.0));
    float lC = dot(texture2D(uTexture, refractedUv).rgb, vec3(0.299, 0.587, 0.114));
    float lR = dot(texture2D(uTexture, clamp(refractedUv + vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lL = dot(texture2D(uTexture, clamp(refractedUv - vec2(texel.x, 0.0), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lU = dot(texture2D(uTexture, clamp(refractedUv + vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lD = dot(texture2D(uTexture, clamp(refractedUv - vec2(0.0, texel.y), 0.0, 1.0)).rgb, vec3(0.299, 0.587, 0.114));

    float edge = clamp(length(vec2(lR - lL, lU - lD)) * 4.4, 0.0, 1.0);

    // Animated blueprint grid + scanline backdrop
    vec2 gridUv = fract(vUv * vec2(18.0, 22.0));
    float gridLine = smoothstep(0.95, 1.0, gridUv.x) + smoothstep(0.95, 1.0, gridUv.y);
    float scanline = 0.05 * sin(vUv.y * 160.0 - uTime * 4.0);

    vec3 deepMidnight = vec3(0.025, 0.05, 0.13);
    vec3 electricCyan = vec3(0.13, 0.85, 0.96);
    vec3 neonViolet = vec3(0.58, 0.36, 0.98);

    // Stylized cyber-blueprint portrait layer
    vec3 altBg = mix(deepMidnight, neonViolet * 0.35, vUv.y * 0.75 + 0.1);
    vec3 duoTone = mix(altBg, mix(electricCyan, neonViolet, 0.42), pow(lC, 1.15) * 0.82);
    vec3 altColor = duoTone + electricCyan * edge * 0.95 + electricCyan * gridLine * 0.09 + scanline;

    // Liquid refractive highlight along the water boundary
    float rim = smoothstep(0.12, 0.45, mask) * (1.0 - smoothstep(0.45, 0.88, mask));
    vec3 finalRgb = mix(baseColor.rgb, altColor, smoothstep(0.18, 0.78, mask));
    finalRgb += mix(electricCyan, vec3(1.0), 0.35) * rim * 0.55;

    gl_FragColor = vec4(finalRgb, 1.0);
  }
`;

function LiquidPlane({ imageUrl, pointerRef }) {
  const { size } = useThree();
  const [texture, setTexture] = useState(null);
  const materialRef = useRef(null);
  const trailRef = useRef(
    Array.from({ length: TRAIL_LENGTH }, () => new THREE.Vector3(-1, -1, 0))
  );
  const smoothCursorRef = useRef(new THREE.Vector2(-1, -1));
  const lastSpawnRef = useRef(0);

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
      uImageRes: { value: new THREE.Vector2(1000, 1000) },
      uPlaneRes: { value: new THREE.Vector2(400, 430) },
      uTime: { value: 0 },
      uTrail: {
        value: Array.from({ length: TRAIL_LENGTH }, () => new THREE.Vector3(-1, -1, 0)),
      },
    }),
    []
  );

  useEffect(() => {
    const mat = materialRef.current;
    if (texture && mat) {
      mat.uniforms.uTexture.value = texture;
      if (texture.image) {
        mat.uniforms.uImageRes.value.set(
          texture.image.naturalWidth || texture.image.width || 1000,
          texture.image.naturalHeight || texture.image.height || 1000
        );
      }
    }
  }, [texture]);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uPlaneRes.value.set(size.width, size.height);

    const trail = trailRef.current;
    for (let i = 0; i < TRAIL_LENGTH; i++) {
      trail[i].z = Math.max(0, trail[i].z - dt * 1.15);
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
          trail[i].z *= 0.92;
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
          Hover · Liquid Reveal
        </div>
      )}
    </div>
  );
}
