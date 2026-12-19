import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { isWebGLAvailable, prefersReducedMotion } from "../../utils/webgl";

function LowPolyCyberRelic({ mouseRef, dragRef, hovered, reducedMotion }) {
  const rootRef = useRef(null);
  const innerCoreRef = useRef(null);
  const hexRingRef = useRef(null);
  const outerRingRef = useRef(null);
  const shardsRef = useRef(null);

  const {
    chassisGeo,
    topCrownGeo,
    bottomTailGeo,
    finGeo,
    chassisEdges,
    topEdges,
    bottomEdges,
    finEdges,
    shardData,
    circuitLinesGeo,
    haloGeo,
  } = useMemo(() => {
    // Custom faceted low-poly relic chassis (hexagonal armored monolith)
    const chassis = new THREE.CylinderGeometry(0.84, 0.98, 1.15, 6, 1);
    const topCrown = new THREE.CylinderGeometry(0.24, 0.84, 0.72, 6, 1);
    const bottomTail = new THREE.CylinderGeometry(0.98, 0.16, 0.88, 6, 1);

    // Custom low-poly angular wing/fin using ExtrudeGeometry
    const finShape = new THREE.Shape();
    finShape.moveTo(0, -0.58);
    finShape.lineTo(0.68, -0.18);
    finShape.lineTo(0.52, 0.58);
    finShape.lineTo(0.06, 0.34);
    finShape.closePath();

    const fin = new THREE.ExtrudeGeometry(finShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 1,
    });
    fin.center();

    // Crisp low-poly edge outlines
    const cEdges = new THREE.EdgesGeometry(chassis, 15);
    const tEdges = new THREE.EdgesGeometry(topCrown, 15);
    const bEdges = new THREE.EdgesGeometry(bottomTail, 15);
    const fEdges = new THREE.EdgesGeometry(fin, 18);

    // 6 orbiting low-poly crystal shards
    const shards = [
      { pos: new THREE.Vector3(2.05, 0.55, 0.45), rot: [0.3, 0.5, 0.2], scale: 0.22, cyan: true },
      { pos: new THREE.Vector3(-1.95, 0.85, -0.5), rot: [-0.4, 0.2, 0.6], scale: 0.19, cyan: false },
      { pos: new THREE.Vector3(0.75, 1.95, -0.7), rot: [0.6, -0.3, 0.4], scale: 0.17, cyan: true },
      { pos: new THREE.Vector3(-0.9, -1.75, 0.8), rot: [-0.2, 0.8, -0.3], scale: 0.21, cyan: false },
      { pos: new THREE.Vector3(1.55, -1.25, -0.9), rot: [0.5, 0.1, -0.5], scale: 0.18, cyan: true },
      { pos: new THREE.Vector3(-1.85, -0.55, 0.7), rot: [0.2, -0.7, 0.3], scale: 0.16, cyan: true },
    ];

    const linePts = [];
    for (let i = 0; i < shards.length; i++) {
      // Connect each shard lightly toward the relic equator + neighboring shard
      const next = shards[(i + 1) % shards.length];
      linePts.push(shards[i].pos.x, shards[i].pos.y, shards[i].pos.z);
      linePts.push(next.pos.x, next.pos.y, next.pos.z);
    }
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePts, 3));

    // Deterministic angular low-poly dust halo
    const count = 88;
    const positions = new Float32Array(count * 3);
    const seeded = (seed) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < count; i++) {
      const r = 2.45 + seeded(i * 3 + 1) * 1.95;
      const theta = seeded(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i * 3 + 3) - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    return {
      chassisGeo: chassis,
      topCrownGeo: topCrown,
      bottomTailGeo: bottomTail,
      finGeo: fin,
      chassisEdges: cEdges,
      topEdges: tEdges,
      bottomEdges: bEdges,
      finEdges: fEdges,
      shardData: shards,
      circuitLinesGeo: linesGeo,
      haloGeo: pGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      chassisGeo.dispose();
      topCrownGeo.dispose();
      bottomTailGeo.dispose();
      finGeo.dispose();
      chassisEdges.dispose();
      topEdges.dispose();
      bottomEdges.dispose();
      finEdges.dispose();
      circuitLinesGeo.dispose();
      haloGeo.dispose();
    };
  }, [
    chassisGeo,
    topCrownGeo,
    bottomTailGeo,
    finGeo,
    chassisEdges,
    topEdges,
    bottomEdges,
    finEdges,
    circuitLinesGeo,
    haloGeo,
  ]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 0.1 : 1;

    // Inertia momentum decay after cursor drag release
    if (!dragRef.current.active) {
      dragRef.current.rotY += dragRef.current.velY;
      dragRef.current.rotX = THREE.MathUtils.clamp(
        dragRef.current.rotX + dragRef.current.velX,
        -1.05,
        1.05
      );
      dragRef.current.velY *= 0.92;
      dragRef.current.velX *= 0.92;
    }

    const ambientDrift = state.clock.elapsedTime * 0.16 * speed;
    const targetRotY = mouseRef.current.x * 0.35 + dragRef.current.rotY + ambientDrift;
    const targetRotX = -mouseRef.current.y * 0.26 + dragRef.current.rotX;

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      dt * (dragRef.current.active ? 10 : 3.2)
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      dt * (dragRef.current.active ? 10 : 3.2)
    );

    const targetScale = dragRef.current.active ? 1.09 : hovered ? 1.06 : 1.02;
    rootRef.current.scale.setScalar(
      THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, dt * 4.5)
    );

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.55 * speed;
    }
    if (hexRingRef.current) {
      hexRingRef.current.rotation.z += dt * (hovered ? 0.42 : 0.24) * speed;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.18 * speed;
    }
    if (shardsRef.current) {
      shardsRef.current.rotation.y += dt * 0.12 * speed;
    }
  });

  const finAngles = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.18}
      floatIntensity={reducedMotion ? 0 : 0.42}
    >
      <group ref={rootRef} scale={1.02}>
        {/* Main Low-Poly Faceted Armored Monolith Chassis */}
        <group>
          <mesh geometry={chassisGeo}>
            <meshPhysicalMaterial
              color="#0b1224"
              metalness={0.88}
              roughness={0.26}
              clearcoat={0.85}
              clearcoatRoughness={0.2}
              flatShading
            />
          </mesh>
          <lineSegments geometry={chassisEdges}>
            <lineBasicMaterial color="#00e5ff" transparent opacity={0.55} />
          </lineSegments>

          {/* Upper Faceted Armor Crown */}
          <mesh geometry={topCrownGeo} position={[0, 0.935, 0]}>
            <meshPhysicalMaterial
              color="#111c36"
              metalness={0.9}
              roughness={0.22}
              flatShading
            />
          </mesh>
          <lineSegments geometry={topEdges} position={[0, 0.935, 0]}>
            <lineBasicMaterial color="#22d3ee" transparent opacity={0.65} />
          </lineSegments>

          {/* Lower Faceted Tapered Tail */}
          <mesh geometry={bottomTailGeo} position={[0, -1.015, 0]}>
            <meshPhysicalMaterial
              color="#0a1020"
              metalness={0.9}
              roughness={0.28}
              flatShading
            />
          </mesh>
          <lineSegments geometry={bottomEdges} position={[0, -1.015, 0]}>
            <lineBasicMaterial color="#8b5cf6" transparent opacity={0.55} />
          </lineSegments>

          {/* Glowing Electric Cyan Cryptographic Visor Band */}
          <mesh ref={innerCoreRef} position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.93, 0.97, 0.15, 6]} />
            <meshStandardMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={hovered ? 2.1 : 1.45}
              roughness={0.18}
              metalness={0.5}
              flatShading
            />
          </mesh>

          {/* Top & Bottom Electric Cyan Emitter Spikes */}
          <mesh position={[0, 1.44, 0]}>
            <coneGeometry args={[0.16, 0.34, 4]} />
            <meshStandardMaterial
              color="#67e8f9"
              emissive="#00e5ff"
              emissiveIntensity={1.6}
              flatShading
            />
          </mesh>
          <mesh position={[0, -1.56, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.12, 0.28, 4]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#8b5cf6"
              emissiveIntensity={1.4}
              flatShading
            />
          </mesh>

          {/* 4 Articulated Low-Poly Angular Stabilizer Fins */}
          {finAngles.map((angle, i) => (
            <group key={i} rotation={[0, angle + Math.PI / 4, 0]}>
              <group position={[1.22, -0.04, 0]} rotation={[0, 0, -0.22]}>
                <mesh geometry={finGeo}>
                  <meshPhysicalMaterial
                    color="#0f172a"
                    metalness={0.86}
                    roughness={0.28}
                    flatShading
                  />
                </mesh>
                <lineSegments geometry={finEdges}>
                  <lineBasicMaterial
                    color={i % 2 === 0 ? "#00e5ff" : "#8b5cf6"}
                    transparent
                    opacity={0.7}
                  />
                </lineSegments>
              </group>
            </group>
          ))}
        </group>

        {/* Low-Poly 6-Sided Hexagonal Gyro Collar */}
        <mesh ref={hexRingRef} rotation={[Math.PI / 2.65, 0.38, 0]}>
          <torusGeometry args={[2.04, 0.036, 4, 6]} />
          <meshStandardMaterial
            color="#00e5ff"
            emissive="#00e5ff"
            emissiveIntensity={hovered ? 1.35 : 0.9}
            metalness={0.75}
            roughness={0.22}
            flatShading
          />
        </mesh>

        {/* Outer Low-Poly 8-Sided Wireframe Cage Ring */}
        <mesh ref={outerRingRef} rotation={[-Math.PI / 3.1, -0.52, 0.35]}>
          <torusGeometry args={[2.38, 0.022, 3, 8]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.85}
            metalness={0.8}
            roughness={0.25}
            flatShading
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Orbiting Low-Poly Crystal Data Shards & Circuit Rays */}
        <group ref={shardsRef}>
          {shardData.map((shard, idx) => (
            <mesh
              key={idx}
              position={shard.pos}
              rotation={shard.rot}
              scale={[shard.scale * 0.72, shard.scale * 1.45, shard.scale * 0.72]}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={shard.cyan ? "#00e5ff" : "#a78bfa"}
                emissive={shard.cyan ? "#00e5ff" : "#8b5cf6"}
                emissiveIntensity={1.5}
                roughness={0.2}
                metalness={0.6}
                flatShading
              />
            </mesh>
          ))}
          <lineSegments geometry={circuitLinesGeo}>
            <lineBasicMaterial color="#00e5ff" transparent opacity={0.22} />
          </lineSegments>
        </group>

        {/* Subtle geometric dust halo */}
        <points geometry={haloGeo}>
          <pointsMaterial
            size={0.034}
            color="#67e8f9"
            transparent
            opacity={0.58}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>
    </Float>
  );
}

function HeroFallbackVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
        <div className="absolute inset-2 rotate-12 border border-cyan-400/30 [clip-path:polygon(50%_0%,93%_25%,93%_75%,50%_100%,7%_75%,7%_25%)] animate-[spin_26s_linear_infinite]" />
        <div className="absolute inset-8 -rotate-12 border border-violet-400/35 [clip-path:polygon(50%_0%,93%_25%,93%_75%,50%_100%,7%_75%,7%_25%)] animate-[spin_18s_linear_infinite_reverse]" />
        <div className="relative z-10 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300 block">
            Low-Poly Core
          </span>
          <span className="text-xs text-slate-400">Data · Code · 3D</span>
        </div>
      </div>
    </div>
  );
}

export default function HeroScene() {
  const [webglOk] = useState(() => isWebGLAvailable());
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const mouseRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.14,
    rotY: -0.35,
    velX: 0,
    velY: 0,
  });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleVisibility = () => setVisible(!document.hidden);
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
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

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.velX = 0;
    dragRef.current.velY = 0;
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    const deltaY = dx * 0.011;
    const deltaX = dy * 0.0085;

    dragRef.current.rotY += deltaY;
    dragRef.current.rotX = THREE.MathUtils.clamp(
      dragRef.current.rotX + deltaX,
      -1.05,
      1.05
    );
    dragRef.current.velY = deltaY * 0.65;
    dragRef.current.velX = deltaX * 0.5;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp = (e) => {
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    dragRef.current.active = false;
    setDragging(false);
  };

  if (!webglOk) {
    return <HeroFallbackVisual />;
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] select-none touch-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive custom low-poly 3D cyber relic model that rotates with cursor drag"
    >
      {/* Electric Cyan + Violet backdrop aura */}
      <div className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-[#00e5ff]/14 via-blue-500/8 to-violet-500/14 blur-3xl" />

      <Canvas
        camera={{ position: [0, 0, 6.25], fov: 44 }}
        dpr={[1, 1.5]}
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
        <ambientLight intensity={0.48} color="#cbd5e1" />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#e0f2fe" />
        <pointLight
          position={[-4.5, 2.5, 3.5]}
          intensity={dragging ? 3.8 : hovered ? 3.3 : 2.6}
          color="#00e5ff"
          distance={14}
        />
        <pointLight
          position={[4.5, -3, 2.5]}
          intensity={hovered ? 2.9 : 2.3}
          color="#8b5cf6"
          distance={14}
        />
        <pointLight position={[0, -4, -3]} intensity={1.3} color="#3b82f6" distance={12} />

        <LowPolyCyberRelic
          mouseRef={mouseRef}
          dragRef={dragRef}
          hovered={hovered}
          reducedMotion={reducedMotion}
        />
      </Canvas>

      {/* Corner HUD metadata */}
      <div className="pointer-events-none absolute bottom-3 right-3 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 border border-cyan-400/25 backdrop-blur-md">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            dragging ? "bg-emerald-400 scale-125" : "bg-[#00e5ff] animate-pulse"
          } transition-transform`}
        />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/90">
          {dragging ? "Rotating Low-Poly Model" : "Low-Poly 3D · Drag to Inspect"}
        </span>
      </div>
    </div>
  );
}
