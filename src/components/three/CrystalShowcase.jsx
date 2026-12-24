import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SHOWCASE_MEDIA } from "../../data/portfolioData";
import { isWebGLAvailable, prefersReducedMotion } from "../../utils/webgl";
import { soundEngine } from "../../utils/soundEngine";

const TRAIL_COUNT = 18;

// ---------------------------------------------------------------------------
// 1. Background Cursor Particle-Sweep Reveal Shader
// ---------------------------------------------------------------------------
const REVEAL_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const REVEAL_FRAG = `
  precision highp float;

  uniform sampler2D uTexture;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform vec3 uTrail[${TRAIL_COUNT}];

  varying vec2 vUv;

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

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uRes.x / max(uRes.y, 1.0);

    // Centered UV framing with subtle bleed for parallax displacement
    vec2 imgUv = vUv * vec2(0.94, 0.94) + vec2(0.03, 0.03);

    // Organic high-frequency granular dust field
    float coarseNoise = fbm(vUv * vec2(aspect * 5.2, 5.2) + vec2(uTime * 0.08, -uTime * 0.05));
    float fineGrain = hash(floor(vUv * uRes * 0.42) + floor(uTime * 14.0) * 0.07);
    float microSand = noise(vUv * vec2(aspect * 46.0, 46.0) + uTime * 0.35);

    float revealMask = 0.0;
    float rimEnergy = 0.0;
    vec2 swirlOffset = vec2(0.0);

    for (int i = 0; i < ${TRAIL_COUNT}; i++) {
      vec3 pt = uTrail[i];
      if (pt.z > 0.01) {
        vec2 diff = vUv - pt.xy;
        diff.x *= aspect;
        float dist = length(diff);

        // Irregular organic feathered brush radius driven by fBM + fine grains
        float organicEdge = (coarseNoise - 0.5) * 0.14 + (microSand - 0.5) * 0.055;
        float radius = (0.20 + organicEdge) * pow(pt.z, 0.65);

        float openArea = smoothstep(radius + 0.085, radius - 0.055, dist) * pt.z;
        revealMask = max(revealMask, openArea);

        // Granular displaced particle rim at the swept boundary
        float edgeBand = exp(-pow((dist - radius) * 18.0, 2.0)) * pt.z;
        rimEnergy = max(rimEnergy, edgeBand);

        if (dist > 0.0001) {
          vec2 dir = normalize(diff);
          swirlOffset += dir * edgeBand * 0.012;
        }
      }
    }

    vec2 sampledUv = clamp(imgUv + swirlOffset, 0.01, 0.96);
    vec3 worldColor = texture2D(uTexture, sampledUv).rgb;

    // Dark obsidian matte surface covering the hidden artwork
    float centerGlow = 1.0 - smoothstep(0.0, 0.78, length((vUv - vec2(0.5, 0.48)) * vec2(aspect * 0.65, 1.0)));
    float upperRightLight = exp(-length((vUv - vec2(0.92, 0.94)) * vec2(aspect * 0.6, 1.0)) * 2.1);

    vec3 obsidianSurface = vec3(0.042, 0.044, 0.052);
    obsidianSurface += uAccent * centerGlow * 0.045;
    obsidianSurface += vec3(0.88, 0.92, 0.98) * upperRightLight * 0.085;
    // Matte mineral dust texture over the obsidian surface
    obsidianSurface += (microSand - 0.5) * 0.028 + (fineGrain - 0.5) * 0.016;

    // Whisper of hidden world even before sweeping so the stage feels alive
    vec3 restingBg = mix(obsidianSurface, worldColor * 0.24, 0.16 * centerGlow);

    // Swept reveal with granular feathered transition
    float grainBreak = smoothstep(0.18, 0.76, revealMask + (microSand - 0.48) * 0.22 * rimEnergy);
    vec3 revealed = worldColor * 0.92 + uAccent * 0.04;
    vec3 finalColor = mix(restingBg, revealed, grainBreak);

    // Bright scattered mineral dust motes along the feathered wave edge
    float edgeSpark = step(0.56, fineGrain) * rimEnergy * (0.45 + microSand * 0.55);
    finalColor += mix(vec3(0.86, 0.9, 0.96), uAccent, 0.45) * edgeSpark * 0.55;

    // Soft peripheral corner vignette
    float vig = smoothstep(1.18, 0.36, length((vUv - 0.5) * vec2(1.22, 1.1)));
    finalColor *= mix(0.45, 1.0, vig);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

// ---------------------------------------------------------------------------
// 2. Faceted 3D Refractive Glass Crystal Shader
// ---------------------------------------------------------------------------
const CRYSTAL_VERT = `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vWorldPos;
  varying vec2 vScreenUv;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;

    vec4 clipPos = projectionMatrix * mvPos;
    vScreenUv = (clipPos.xy / clipPos.w) * 0.5 + 0.5;
    gl_Position = clipPos;
  }
`;

const CRYSTAL_FRAG = `
  precision highp float;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform vec3 uAccent;
  uniform vec3 uRim;

  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec3 vWorldPos;
  varying vec2 vScreenUv;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewDir);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.65);

    // Localized liquid-glass hover ripple + beveled normal refraction
    float liquidRipple = sin(vWorldPos.y * 6.5 - uTime * 2.6 + vWorldPos.x * 4.0) * 0.012 * uHover;
    vec2 baseUv = vec2(vWorldPos.x * 0.28 + 0.48, vWorldPos.y * 0.24 + 0.52);

    // Independent internal world parallax + normal refraction + hover magnification
    float mag = mix(1.0, 0.91, uHover);
    vec2 parallaxUv = (baseUv - 0.5) * mag + 0.5;
    parallaxUv -= uMouse * 0.065;
    parallaxUv += N.xy * (0.115 + uHover * 0.035) + liquidRipple;

    // Clamp refracted UVs within artwork bounds
    vec2 uvR = clamp(parallaxUv + vec2(0.011, 0.004) * (1.0 + fresnel), 0.03, 0.97);
    vec2 uvG = clamp(parallaxUv, 0.03, 0.97);
    vec2 uvB = clamp(parallaxUv - vec2(0.011, 0.004) * (1.0 + fresnel), 0.03, 0.97);

    // Chromatic glass refraction of the inner world
    float r = texture2D(uTexture, uvR).r;
    float g = texture2D(uTexture, uvG).g;
    float b = texture2D(uTexture, uvB).b;
    vec3 refractedWorld = vec3(r, g, b);

    // Boost internal dimensional contrast so the realm glows softly inside the crystal
    refractedWorld = pow(max(refractedWorld, 0.0), vec3(0.92)) * 1.18;

    // Upper-right studio key light + opposite cool fill specular reflections on crystal facets
    vec3 L1 = normalize(vec3(0.75, 0.82, 0.68));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 48.0);

    vec3 L2 = normalize(vec3(-0.7, -0.35, 0.55));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 26.0);

    // Subtle internal caustic band drifting through the glass
    float caustic = pow(
      0.5 + 0.5 * sin(vWorldPos.y * 5.2 + vWorldPos.x * 3.8 + uTime * 1.15),
      5.0
    ) * (0.2 + uHover * 0.25);

    // Smoked obsidian glass body absorption + bright beveled rim
    vec3 glassTint = mix(vec3(0.08, 0.1, 0.14), uAccent, 0.26);
    vec3 color = mix(refractedWorld, glassTint, fresnel * 0.36);

    color += uRim * fresnel * (0.68 + uHover * 0.32);
    color += vec3(1.0, 0.98, 0.96) * spec1 * (0.72 + uHover * 0.35);
    color += uAccent * spec2 * 0.42;
    color += uRim * caustic * 0.18;

    // Crisp faceted glass opacity (thick translucent crystal)
    float alpha = mix(0.90, 0.99, fresnel);
    gl_FragColor = vec4(color, alpha);
  }
`;

function createChiseledCrystalGeometry(seed = 1.0) {
  const base = new THREE.IcosahedronGeometry(1.36, 1);
  const pos = base.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Elongate vertically into an asymmetric sculptural relic crystal
    v.y *= 1.32;
    v.x *= 0.86;
    v.z *= 0.82;

    // Taper bottom point slightly more than top crown
    if (v.y < 0) {
      const t = Math.min(1, Math.abs(v.y) / 1.85);
      v.x *= 1 - t * 0.22;
      v.z *= 1 - t * 0.22;
    }

    // Deterministic chiseled facet irregularity unique per world
    const n =
      Math.sin(v.x * 2.9 + seed * 1.7) *
      Math.cos(v.y * 2.4 - seed * 1.1) *
      Math.sin(v.z * 3.1 + seed);
    v.multiplyScalar(1.0 + n * 0.12);

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  // Convert to non-indexed so every facet has razor-sharp beveled normals
  const faceted = base.toNonIndexed();
  base.dispose();
  faceted.computeVertexNormals();
  return faceted;
}

function BackgroundRevealPlane({ texture, accentColor, trailRef, pointerRef, reducedMotion }) {
  const { viewport, size } = useThree();
  const matRef = useRef(null);
  const smoothPtr = useRef(new THREE.Vector2(0.5, 0.5));
  const lastSpawn = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color(accentColor) },
      uTrail: {
        value: Array.from({ length: TRAIL_COUNT }, () => new THREE.Vector3(-1, -1, 0)),
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (!matRef.current) return;
    if (texture) matRef.current.uniforms.uTexture.value = texture;
    matRef.current.uniforms.uAccent.value.set(accentColor);
  }, [texture, accentColor]);

  useFrame((state, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uRes.value.set(size.width, size.height);

    const trail = trailRef.current;
    // Smoothly decay revealed trail within ~1.8s when cursor stops or moves away
    for (let i = 0; i < TRAIL_COUNT; i++) {
      trail[i].z = Math.max(0, trail[i].z - dt * 0.56);
    }

    if (pointerRef.current.active && !reducedMotion) {
      smoothPtr.current.x = THREE.MathUtils.lerp(smoothPtr.current.x, pointerRef.current.x, dt * 14);
      smoothPtr.current.y = THREE.MathUtils.lerp(smoothPtr.current.y, pointerRef.current.y, dt * 14);
      trail[0].set(smoothPtr.current.x, smoothPtr.current.y, 1.0);

      if (state.clock.elapsedTime - lastSpawn.current > 0.036) {
        for (let i = TRAIL_COUNT - 1; i > 0; i--) {
          trail[i].copy(trail[i - 1]);
          trail[i].z *= 0.94;
        }
        lastSpawn.current = state.clock.elapsedTime;
      }
    }

    const uTrail = mat.uniforms.uTrail.value;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      uTrail[i].copy(trail[i]);
    }
  });

  if (!texture) return null;

  return (
    <mesh position={[0, 0, -2.5]} scale={[viewport.width * 1.55, viewport.height * 1.55, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={REVEAL_VERT}
        fragmentShader={REVEAL_FRAG}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

function RefractiveCrystal({
  texture,
  world,
  pointerRef,
  hovered,
  setHovered,
  transitionPulse,
  onInspect,
  reducedMotion,
}) {
  const groupRef = useRef(null);
  const matRef = useRef(null);
  const hoverSmooth = useRef(0);
  const spinBurst = useRef(0);

  const { geometry, edgesGeo } = useMemo(() => {
    const geo = createChiseledCrystalGeometry(world.crystalSeed);
    const edges = new THREE.EdgesGeometry(geo, 16);
    return { geometry: geo, edgesGeo: edges };
  }, [world.crystalSeed]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      edgesGeo.dispose();
    };
  }, [geometry, edgesGeo]);

  useEffect(() => {
    spinBurst.current = 1.0;
  }, [transitionPulse]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
      uAccent: { value: new THREE.Color(world.accentHex) },
      uRim: { value: new THREE.Color(world.rimHex) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    if (!matRef.current) return;
    if (texture) matRef.current.uniforms.uTexture.value = texture;
    matRef.current.uniforms.uAccent.value.set(world.accentHex);
    matRef.current.uniforms.uRim.value.set(world.rimHex);
  }, [texture, world.accentHex, world.rimHex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    hoverSmooth.current = THREE.MathUtils.lerp(hoverSmooth.current, hovered ? 1 : 0, dt * 6);
    spinBurst.current = THREE.MathUtils.lerp(spinBurst.current, 0, dt * 3.8);

    const mx = (pointerRef.current.x - 0.5) * 2;
    const my = (pointerRef.current.y - 0.5) * 2;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uHover.value = hoverSmooth.current;
      matRef.current.uniforms.uMouse.value.set(mx, my);
    }

    if (groupRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.15) * 0.11;
      groupRef.current.position.y = floatY + 0.06;

      const targetRotY =
        (reducedMotion ? 0 : t * 0.16) +
        mx * 0.52 +
        spinBurst.current * 1.25;
      const targetRotX = -my * 0.32 + Math.sin(t * 0.7) * 0.06;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 4.5);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 4.5);

      const targetScale = (hovered ? 1.07 : 1.0) * (1.0 - spinBurst.current * 0.14);
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 5.5);
      groupRef.current.scale.setScalar(s);
    }
  });

  if (!texture) return null;

  return (
    <group>
      <group
        ref={groupRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          soundEngine.playHover();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playClick();
          onInspect();
        }}
      >
        <mesh geometry={geometry}>
          <shaderMaterial
            ref={matRef}
            vertexShader={CRYSTAL_VERT}
            fragmentShader={CRYSTAL_FRAG}
            uniforms={uniforms}
            transparent
          />
        </mesh>

        {/* Razor-thin beveled crystal facet edge highlights */}
        <lineSegments geometry={edgesGeo} scale={1.003}>
          <lineBasicMaterial
            color={world.rimHex}
            transparent
            opacity={hovered ? 0.42 : 0.2}
          />
        </lineSegments>
      </group>

      {/* Concentric atmospheric ripple rings beneath the floating crystal tip */}
      <group position={[0, -2.05, -0.15]} rotation={[-Math.PI / 2.08, 0, 0]}>
        {[0.85, 1.38, 1.95].map((r, idx) => (
          <mesh key={r}>
            <ringGeometry args={[r, r + 0.015, 64]} />
            <meshBasicMaterial
              color={world.rimHex}
              transparent
              opacity={0.18 - idx * 0.045}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CrystalSceneContent({
  worlds,
  activeIdx,
  pointerRef,
  hovered,
  setHovered,
  transitionPulse,
  onInspect,
  reducedMotion,
}) {
  const [textures, setTextures] = useState({});
  const trailRef = useRef(
    Array.from({ length: TRAIL_COUNT }, () => new THREE.Vector3(-1, -1, 0))
  );

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    const loaded = [];

    worlds.forEach((w) => {
      loader.load(w.image, (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.colorSpace = THREE.SRGBColorSpace;
        loaded.push(tex);
        setTextures((prev) => ({ ...prev, [w.id]: tex }));
      });
    });

    return () => {
      mounted = false;
      loaded.forEach((t) => t.dispose());
    };
  }, [worlds]);

  const activeWorld = worlds[activeIdx];
  const activeTexture = textures[activeWorld.id] || null;

  return (
    <>
      <BackgroundRevealPlane
        texture={activeTexture}
        accentColor={activeWorld.accentHex}
        trailRef={trailRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />
      <RefractiveCrystal
        texture={activeTexture}
        world={activeWorld}
        pointerRef={pointerRef}
        hovered={hovered}
        setHovered={setHovered}
        transitionPulse={transitionPulse}
        onInspect={onInspect}
        reducedMotion={reducedMotion}
      />
    </>
  );
}

export default function CrystalShowcase({ onSelectProjectById }) {
  const worlds = SHOWCASE_MEDIA.crystalWorlds;
  const [activeIdx, setActiveIdx] = useState(0);
  const [transitionPulse, setTransitionPulse] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [webglOk] = useState(() => isWebGLAvailable());
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);

  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  const activeWorld = worlds[activeIdx];

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    const el = stageRef.current;
    let observer;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "160px" }
      );
      observer.observe(el);
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      document.body.style.cursor = "";
    };
  }, []);

  const selectWorld = (nextIdx) => {
    const wrapped = (nextIdx + worlds.length) % worlds.length;
    if (wrapped === activeIdx) return;
    soundEngine.playTransition();
    setActiveIdx(wrapped);
    setTransitionPulse((p) => p + 1);
  };

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: 1 - (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    setHovered(false);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative rounded-3xl overflow-hidden border border-white/[0.09] bg-[#0b0b0e] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)]"
    >
      {/* Interactive WebGL Stage */}
      <div className="relative h-[430px] sm:h-[490px] lg:h-[520px] w-full">
        {webglOk ? (
          <Canvas
            camera={{ position: [0, 0, 5.4], fov: 44 }}
            dpr={[1, 1.5]}
            frameloop={visible && inView ? "always" : "demand"}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          >
            <CrystalSceneContent
              worlds={worlds}
              activeIdx={activeIdx}
              pointerRef={pointerRef}
              hovered={hovered}
              setHovered={setHovered}
              transitionPulse={transitionPulse}
              onInspect={() => onSelectProjectById(activeWorld.id)}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        ) : (
          <div className="relative w-full h-full">
            <img
              src={activeWorld.image}
              alt={activeWorld.realmTitle}
              className="w-full h-full object-cover object-[42%_42%] scale-[1.1] opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent" />
          </div>
        )}

        {/* Top Architectural Metadata Row */}
        <div className="pointer-events-none absolute top-4 sm:top-6 inset-x-4 sm:inset-x-7 flex items-center justify-between gap-4 z-10">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-300 block">
              WORLD {activeWorld.indexLabel}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 hidden sm:block">
              {activeWorld.meta}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#09090b]/75 border border-white/[0.1] backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-sky-300" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
              Sweep cursor to uncover world
            </span>
          </div>
        </div>

        {/* Architectural Callout Panel (Desktop Right, Mobile Bottom-Left above nav) */}
        <div className="pointer-events-none absolute bottom-20 left-5 right-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-auto sm:right-7 sm:w-64 lg:w-72 z-10">
          <div className="flex items-start gap-3">
            {/* Architectural callout hairline */}
            <div className="hidden lg:flex items-center mt-3.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
              <span className="w-10 h-px bg-gradient-to-r from-zinc-200/80 to-white/15" />
            </div>

            <div className="space-y-2.5 bg-[#09090b]/60 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none p-4 sm:p-0 rounded-2xl border border-white/[0.08] sm:border-0">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-white leading-none">
                {activeWorld.realmTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {activeWorld.subtitle}
              </p>

              <button
                type="button"
                onMouseEnter={() => soundEngine.playHover()}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectProjectById(activeWorld.id);
                }}
                className="pointer-events-auto btn-studio group inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-100 hover:text-white"
              >
                <span className="border-b border-white/35 group-hover:border-white pb-0.5 transition-colors">
                  Inspect project
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom World Switcher Carousel Bar */}
        <div className="absolute bottom-4 inset-x-4 sm:inset-x-7 flex items-center justify-between gap-3 z-20">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => selectWorld(activeIdx - 1)}
              aria-label="Previous 3D world"
              className="btn-studio p-2 rounded-xl bg-[#09090b]/80 hover:bg-white/[0.1] border border-white/[0.1] text-zinc-300 hover:text-white backdrop-blur-md"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectWorld(activeIdx + 1)}
              aria-label="Next 3D world"
              className="btn-studio p-2 rounded-xl bg-[#09090b]/80 hover:bg-white/[0.1] border border-white/[0.1] text-zinc-300 hover:text-white backdrop-blur-md"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {worlds.map((w, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={w.id}
                  type="button"
                  onMouseEnter={() => soundEngine.playHover()}
                  onClick={() => selectWorld(idx)}
                  className={`btn-studio shrink-0 px-3 py-1.5 rounded-xl font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md border transition-colors ${
                    isActive
                      ? "bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold"
                      : "bg-[#09090b]/75 text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/[0.18]"
                  }`}
                >
                  {w.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
