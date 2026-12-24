import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { isWebGLAvailable, prefersReducedMotion } from "../../utils/webgl";
import { SHOWCASE_MEDIA } from "../../data/portfolioData";

const VERTEX_SHADER = `
  attribute float aSize;
  attribute float aLum;
  attribute float aExcite;
  attribute float aDrift;

  uniform float uPixelRatio;

  varying float vLum;
  varying float vExcite;
  varying float vDrift;
  varying float vDepth;

  void main() {
    vLum = aLum;
    vExcite = aExcite;
    vDrift = aDrift;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = clamp((-mvPosition.z - 2.6) / 4.2, 0.0, 1.0);

    float exciteBoost = 1.0 + aExcite * 0.42;
    gl_PointSize = aSize * exciteBoost * uPixelRatio * (3.9 / max(-mvPosition.z, 0.5));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying float vLum;
  varying float vExcite;
  varying float vDrift;
  varying float vDepth;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    // Crisp matte mineral grain falloff (avoids glowing neon blobs)
    float grain = smoothstep(0.5, 0.14, dist);

    // Matte obsidian-stone to warm silver rim palette (balanced shadow separation)
    vec3 deepObsidian = vec3(0.25, 0.26, 0.30);
    vec3 sculptedSilver = vec3(0.80, 0.82, 0.86);
    vec3 warmRimHighlight = vec3(0.96, 0.95, 0.93);

    vec3 baseColor = mix(deepObsidian, sculptedSilver, smoothstep(0.06, 0.70, vLum));
    baseColor = mix(baseColor, warmRimHighlight, smoothstep(0.70, 1.0, vLum) * 0.78);

    // Excited particles shift temporarily to pale cyan / warm silver
    vec3 exciteColor = mix(vec3(0.68, 0.89, 0.99), vec3(0.97, 0.91, 0.80), vDrift);
    vec3 finalColor = mix(baseColor, exciteColor, clamp(vExcite * 0.9, 0.0, 1.0));

    float baseAlpha = mix(0.56, 0.98, vLum);
    baseAlpha *= mix(1.0, 0.58, vDrift * 0.7);
    baseAlpha *= mix(1.0, 0.72, vDepth);

    gl_FragColor = vec4(finalColor, grain * baseAlpha);
  }
`;

function sampleBustParticles(img, isCompact) {
  const sampleW = isCompact ? 148 : 205;
  const aspect = img.naturalHeight / Math.max(img.naturalWidth, 1);
  const sampleH = Math.round(sampleW * aspect);

  const canvas = document.createElement("canvas");
  canvas.width = sampleW;
  canvas.height = sampleH;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, sampleW, sampleH);
  const { data } = ctx.getImageData(0, 0, sampleW, sampleH).data
    ? { data: ctx.getImageData(0, 0, sampleW, sampleH).data }
    : { data: new Uint8ClampedArray() };

  const seeded = (n) => {
    const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  };

  const pts = [];
  const scaleY = 4.15;
  const scaleX = scaleY / aspect;

  for (let y = 0; y < sampleH; y++) {
    const ny = y / sampleH;
    for (let x = 0; x < sampleW; x++) {
      const nx = x / sampleW;

      const idx = (y * sampleW + x) * 4;
      const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;

      if (lum < 0.055) continue;

      // Keep porous natural grain density: denser on sculpted highlights, sparser in deep shadow
      const keepProb = lum > 0.22 ? 0.92 : 0.35 + lum * 2.1;
      const r1 = seeded(x * 131 + y * 977);
      if (r1 > keepProb) continue;

      const jx = (seeded(x * 17 + y * 53) - 0.5) * (scaleX / sampleW) * 1.15;
      const jy = (seeded(x * 41 + y * 89) - 0.5) * (scaleY / sampleH) * 1.15;

      const px = (nx - 0.5) * scaleX + jx;
      const py = (0.5 - ny) * scaleY + jy;

      // 3D cylindrical head/shoulder depth relief driven by brightness + radial contour
      const radial = Math.max(0, 1 - Math.pow((nx - 0.5) * 2.15, 2));
      const verticalCurve = Math.max(0, 1 - Math.pow((ny - 0.48) * 1.7, 2));
      const pz =
        (lum * 0.78 + radial * verticalCurve * 0.48 - 0.42) +
        (seeded(x * 73 + y * 29) - 0.5) * 0.08;

      const isRightEdge = nx > 0.62 && lum < 0.48;
      const driftWeight = isRightEdge ? 0.45 + seeded(x * 19 + y * 37) * 0.55 : seeded(x * 11 + y * 23) * 0.18;

      pts.push({
        x: px,
        y: py,
        z: pz,
        lum: Math.min(1, Math.pow(lum, 0.88) * 1.12),
        size: 1.55 + lum * 1.65 + seeded(x * 5 + y * 7) * 0.85,
        drift: driftWeight,
        seed: seeded(x * 97 + y * 61) * Math.PI * 2,
      });

      // Spawn extra wispy porous particles detaching softly off the right hair/shoulder silhouette
      if (nx > 0.66 && ny > 0.18 && ny < 0.84 && lum > 0.12 && seeded(x * 211 + y * 43) > 0.78) {
        const offset = 0.08 + seeded(x * 31 + y * 101) * 0.42;
        pts.push({
          x: px + offset,
          y: py + (seeded(x * 13 + y * 71) - 0.5) * 0.18,
          z: pz - offset * 0.35,
          lum: lum * 0.72,
          size: 1.15 + seeded(x * 23 + y * 67) * 1.1,
          drift: 0.95,
          seed: seeded(x * 59 + y * 83) * Math.PI * 2,
        });
      }
    }
  }

  const count = pts.length;
  const positions = new Float32Array(count * 3);
  const homes = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const lums = new Float32Array(count);
  const excites = new Float32Array(count);
  const drifts = new Float32Array(count);
  const seeds = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const p = pts[i];
    const i3 = i * 3;
    // Start slightly dispersed so particles assemble gracefully on first mount
    positions[i3] = p.x + Math.cos(p.seed) * 0.45;
    positions[i3 + 1] = p.y + Math.sin(p.seed) * 0.35;
    positions[i3 + 2] = p.z - 0.35;

    homes[i3] = p.x;
    homes[i3 + 1] = p.y;
    homes[i3 + 2] = p.z;

    sizes[i] = p.size;
    lums[i] = p.lum;
    excites[i] = 0;
    drifts[i] = p.drift;
    seeds[i] = p.seed;
  }

  return { count, positions, homes, velocities, sizes, lums, excites, drifts, seeds };
}

function ParticleBustMesh({ data, pointerWorldRef, pointerActiveRef, globalMouseRef, reducedMotion }) {
  const groupRef = useRef(null);
  const pointsRef = useRef(null);
  const prevCursorRef = useRef(new THREE.Vector3(0, 0, 0));
  const cursorVelRef = useRef(new THREE.Vector3(0, 0, 0));
  const simRef = useRef(null);
  const { gl } = useThree();

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(data.positions), 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(data.sizes, 1));
    geo.setAttribute("aLum", new THREE.BufferAttribute(data.lums, 1));
    geo.setAttribute("aExcite", new THREE.BufferAttribute(new Float32Array(data.excites), 1));
    geo.setAttribute("aDrift", new THREE.BufferAttribute(data.drifts, 1));
    return geo;
  }, [data]);

  useEffect(() => {
    simRef.current = {
      velocities: new Float32Array(data.count * 3),
    };
  }, [data]);

  const uniforms = useMemo(
    () => ({
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.045);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetRotY = globalMouseRef.current.x * 0.24 - 0.06;
      const targetRotX = -globalMouseRef.current.y * 0.14 + 0.02;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 3.2);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 3.2);
    }

    const sim = simRef.current;
    if (!sim) return;

    const posAttr = geometry.getAttribute("position");
    const exciteAttr = geometry.getAttribute("aExcite");
    const pos = posAttr.array;
    const homes = data.homes;
    const vel = sim.velocities;
    const excites = exciteAttr.array;
    const drifts = data.drifts;
    const seeds = data.seeds;
    const count = data.count;

    // Transform pointer into bust local coordinates
    const active = pointerActiveRef.current && !reducedMotion;
    const cx = pointerWorldRef.current.x;
    const cy = pointerWorldRef.current.y;

    if (active) {
      cursorVelRef.current.x = THREE.MathUtils.lerp(cursorVelRef.current.x, cx - prevCursorRef.current.x, 0.45);
      cursorVelRef.current.y = THREE.MathUtils.lerp(cursorVelRef.current.y, cy - prevCursorRef.current.y, 0.45);
      prevCursorRef.current.set(cx, cy, 0);
    } else {
      cursorVelRef.current.multiplyScalar(0.85);
    }

    const cvx = cursorVelRef.current.x;
    const cvy = cursorVelRef.current.y;
    const speedMag = Math.min(0.45, Math.hypot(cvx, cvy));

    const radius = 0.78 + speedMag * 1.4;
    const radiusSq = radius * radius;
    const springK = reducedMotion ? 10.0 : 5.4;
    const damping = Math.pow(0.86, dt * 60);
    const motionAmp = reducedMotion ? 0.0 : 1.0;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const seed = seeds[i];
      const drift = drifts[i];

      // Subtle continuous organic grain breathing & gentle drift along porous edge
      const driftX =
        motionAmp *
        (Math.sin(t * 0.75 + seed) * 0.016 +
          drift * (0.045 + Math.sin(t * 0.55 + seed * 1.7) * 0.032));
      const driftY =
        motionAmp *
        (Math.cos(t * 0.68 + seed * 1.3) * 0.015 +
          drift * Math.cos(t * 0.48 + seed) * 0.025);
      const driftZ = motionAmp * Math.sin(t * 0.62 + seed * 0.9) * (0.018 + drift * 0.03);

      const tx = homes[i3] + driftX;
      const ty = homes[i3 + 1] + driftY;
      const tz = homes[i3 + 2] + driftZ;

      let px = pos[i3];
      let py = pos[i3 + 1];
      let pz = pos[i3 + 2];

      let vx = vel[i3];
      let vy = vel[i3 + 1];
      let vz = vel[i3 + 2];

      // Spring pull toward home position
      vx += (tx - px) * springK * dt;
      vy += (ty - py) * springK * dt;
      vz += (tz - pz) * springK * dt;

      let excite = excites[i] * Math.pow(0.94, dt * 60);

      if (active) {
        const dx = px - cx;
        const dy = py - cy;
        const dSq = dx * dx + dy * dy;

        if (dSq < radiusSq && dSq > 0.00001) {
          const dist = Math.sqrt(dSq);
          const falloff = 1.0 - dist / radius;
          const strength = falloff * falloff;

          // Radial scatter + tangential swirl + cursor directional wake
          const nx = dx / dist;
          const ny = dy / dist;
          const swirlX = -ny;
          const swirlY = nx;

          const push = (2.15 + speedMag * 7.5) * strength * dt;
          vx += (nx * 0.72 + swirlX * 0.45) * push + cvx * strength * 1.9;
          vy += (ny * 0.72 + swirlY * 0.45) * push + cvy * strength * 1.9;
          vz += (Math.sin(seed + t * 3.0) * 0.8 + 0.4) * push;

          excite = Math.min(1.0, excite + strength * 0.65);
        }
      }

      vx *= damping;
      vy *= damping;
      vz *= damping;

      pos[i3] = px + vx;
      pos[i3 + 1] = py + vy;
      pos[i3 + 2] = pz + vz;

      vel[i3] = vx;
      vel[i3 + 1] = vy;
      vel[i3 + 2] = vz;
      excites[i] = excite;
    }

    posAttr.needsUpdate = true;
    exciteAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}

function AmbientDustMotes({ reducedMotion }) {
  const ref = useRef(null);
  const geo = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    const seeded = (n) => {
      const x = Math.sin(n * 19.19 + 41.3) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (seeded(i * 3 + 1) - 0.5) * 6.5;
      arr[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 5.2;
      arr[i * 3 + 2] = (seeded(i * 3 + 3) - 0.5) * 3.0 - 0.5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y += delta * 0.025;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        size={0.026}
        color="#d4d4d8"
        transparent
        opacity={0.28}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function InteractiveHitPlane({ pointerWorldRef, pointerActiveRef }) {
  return (
    <mesh
      position={[0, 0, 0.25]}
      onPointerMove={(e) => {
        pointerWorldRef.current.copy(e.point);
        pointerActiveRef.current = true;
      }}
      onPointerOver={(e) => {
        pointerWorldRef.current.copy(e.point);
        pointerActiveRef.current = true;
      }}
      onPointerOut={() => {
        pointerActiveRef.current = false;
      }}
    >
      <planeGeometry args={[7, 7]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

export default function ParticleBustScene() {
  const [webglOk] = useState(() => isWebGLAvailable());
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const [particleData, setParticleData] = useState(null);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const containerRef = useRef(null);
  const pointerWorldRef = useRef(new THREE.Vector3(0, 0, 0));
  const pointerActiveRef = useRef(false);
  const globalMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!webglOk) return;
    let mounted = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!mounted) return;
      const isCompact = window.innerWidth < 768;
      setParticleData(sampleBustParticles(img, isCompact));
    };
    img.src = SHOWCASE_MEDIA.heroBust;
    return () => {
      mounted = false;
    };
  }, [webglOk]);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    const onMouseMove = (e) => {
      globalMouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      globalMouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const el = containerRef.current;
    let observer;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: "150px" }
      );
      observer.observe(el);
    }

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  if (!webglOk) {
    return (
      <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[540px] flex items-center justify-center overflow-hidden">
        <img
          src={SHOWCASE_MEDIA.heroBust}
          alt="Sculptural portrait of Karna Vignesh"
          className="h-full w-auto object-contain opacity-90 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_46%,black_55%,transparent_100%)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] sm:h-[480px] lg:h-[560px] select-none cursor-crosshair"
      aria-label="Interactive 3D GPU particle bust of Karna Vignesh — move cursor to disperse particles"
    >
      {/* Soft diffused upper-right gallery light behind sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-8 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.11)_0%,rgba(56,189,248,0.04)_42%,transparent_72%)] blur-2xl"
      />

      {!particleData && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border border-white/15 border-t-zinc-200 animate-spin" />
        </div>
      )}

      {particleData && (
        <Canvas
          camera={{ position: [0, 0.05, 4.95], fov: 42 }}
          dpr={[1, 1.75]}
          frameloop={visible && inView ? "always" : "demand"}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
        >
          <ParticleBustMesh
            data={particleData}
            pointerWorldRef={pointerWorldRef}
            pointerActiveRef={pointerActiveRef}
            globalMouseRef={globalMouseRef}
            reducedMotion={reducedMotion}
          />
          <AmbientDustMotes reducedMotion={reducedMotion} />
          <InteractiveHitPlane
            pointerWorldRef={pointerWorldRef}
            pointerActiveRef={pointerActiveRef}
          />
        </Canvas>
      )}

      {/* Subtle peripheral vignette fade so sculpture blends seamlessly into obsidian */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_72%_at_50%_48%,transparent_48%,#09090b_100%)]"
      />

      {/* Minimal interaction cue */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090b]/80 border border-white/[0.08] backdrop-blur-md whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-300/90 animate-pulse shrink-0" />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
          Move cursor to disturb particles
        </span>
      </div>
    </div>
  );
}
