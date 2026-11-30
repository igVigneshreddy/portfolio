import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { isWebGLAvailable, prefersReducedMotion } from "../../utils/webgl";

function DataSculpture({ mouseRef, dragRef, hovered, reducedMotion }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const wireRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const nodesGroupRef = useRef(null);

  // Orbiting data node positions + connecting lines
  const { nodePositions, lineGeometry, particleGeometry } = useMemo(() => {
    const nodes = [
      new THREE.Vector3(2.15, 0.35, 0.4),
      new THREE.Vector3(-1.95, 0.95, -0.55),
      new THREE.Vector3(0.55, 2.05, -0.75),
      new THREE.Vector3(-0.95, -1.85, 0.85),
      new THREE.Vector3(1.55, -1.35, -0.95),
      new THREE.Vector3(-2.1, -0.45, 0.65),
      new THREE.Vector3(0.2, 1.35, 1.75),
      new THREE.Vector3(-0.35, -1.1, -1.8),
    ];

    const linePoints = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 3.15) {
          linePoints.push(nodes[i].x, nodes[i].y, nodes[i].z);
          linePoints.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );

    const count = 110;
    const positions = new Float32Array(count * 3);
    const seeded = (seed) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < count; i++) {
      const r = 2.4 + seeded(i * 3 + 1) * 2.1;
      const theta = seeded(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i * 3 + 3) - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    return { nodePositions: nodes, lineGeometry: lineGeo, particleGeometry: pGeo };
  }, []);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
      particleGeometry.dispose();
    };
  }, [lineGeometry, particleGeometry]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 0.12 : 1;

    // Smooth mouse-influenced + interactive drag rotation
    const targetRotY = mouseRef.current.x * 0.45 + dragRef.current.rotY;
    const targetRotX = -mouseRef.current.y * 0.32 + dragRef.current.rotX;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY + state.clock.elapsedTime * 0.14 * speed,
      dt * 2.8
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      dt * 2.8
    );

    const targetScale = hovered ? 1.11 : 1.06;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 4)
    );

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * (hovered ? 0.45 : 0.28) * speed;
      coreRef.current.rotation.z += dt * 0.14 * speed;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= dt * 0.16 * speed;
      wireRef.current.rotation.x += dt * 0.1 * speed;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += dt * 0.24 * speed;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= dt * 0.18 * speed;
    }
    if (nodesGroupRef.current) {
      nodesGroupRef.current.rotation.y += dt * 0.09 * speed;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={reducedMotion ? 0 : 0.25}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group ref={groupRef} scale={1.06}>
        {/* Inner glowing core */}
        <mesh>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={1.25}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>

        {/* Primary reflective metallic icosahedron */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.92}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.12}
            reflectivity={1}
            flatShading
          />
        </mesh>

        {/* Outer geodesic wireframe shell */}
        <mesh ref={wireRef} scale={1.34}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.24}
          />
        </mesh>

        {/* Primary tilted orbital ring */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.05, 0.018, 16, 120]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.9}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Secondary counter-tilted orbital ring */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.55, 0.4]}>
          <torusGeometry args={[2.38, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.75}
            metalness={0.8}
            roughness={0.25}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Floating translucent glass data panels */}
        <mesh position={[1.85, 0.85, 0.55]} rotation={[0.2, -0.55, 0.12]}>
          <boxGeometry args={[0.72, 0.44, 0.025]} />
          <meshPhysicalMaterial
            color="#38bdf8"
            transparent
            opacity={0.18}
            roughness={0.08}
            metalness={0.1}
            transmission={0.65}
            thickness={0.2}
          />
        </mesh>

        <mesh position={[-1.78, -0.78, 0.72]} rotation={[-0.18, 0.5, -0.1]}>
          <boxGeometry args={[0.68, 0.4, 0.025]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            transparent
            opacity={0.18}
            roughness={0.08}
            metalness={0.1}
            transmission={0.65}
            thickness={0.2}
          />
        </mesh>

        {/* Connected orbiting data nodes */}
        <group ref={nodesGroupRef}>
          {nodePositions.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[idx % 2 === 0 ? 0.068 : 0.052, 16, 16]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#22d3ee" : "#a78bfa"}
                emissive={idx % 2 === 0 ? "#22d3ee" : "#8b5cf6"}
                emissiveIntensity={1.6}
                roughness={0.15}
              />
            </mesh>
          ))}
          <lineSegments geometry={lineGeometry}>
            <lineBasicMaterial color="#67e8f9" transparent opacity={0.2} />
          </lineSegments>
        </group>

        {/* Subtle halo particles */}
        <points geometry={particleGeometry}>
          <pointsMaterial
            size={0.032}
            color="#93c5fd"
            transparent
            opacity={0.65}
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
        <div className="absolute inset-0 rounded-full border border-cyan-400/25 animate-[spin_28s_linear_infinite]" />
        <div className="absolute inset-6 rounded-full border border-violet-400/30 animate-[spin_20s_linear_infinite_reverse]" />
        <div className="absolute inset-12 rounded-3xl rotate-45 bg-gradient-to-br from-cyan-400/20 via-slate-900 to-violet-500/25 border border-cyan-300/30 shadow-[0_0_60px_rgba(34,211,238,0.2)]" />
        <div className="relative z-10 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300 block">
            3D Core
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
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const mouseRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, rotX: 0, rotY: 0 });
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
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.rotY += dx * 0.008;
    dragRef.current.rotX = THREE.MathUtils.clamp(
      dragRef.current.rotX + dy * 0.006,
      -0.85,
      0.85
    );
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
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
        dragRef.current.active = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D futuristic geometric structure representing data and creative technology"
    >
      {/* Ambient backdrop glow behind canvas */}
      <div className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-cyan-500/12 via-blue-500/8 to-violet-500/14 blur-3xl" />

      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 44 }}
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
        <ambientLight intensity={0.45} color="#cbd5e1" />
        <directionalLight position={[5, 6, 5]} intensity={2.1} color="#e0f2fe" />
        <pointLight position={[-4.5, 2.5, 3.5]} intensity={hovered ? 3.2 : 2.6} color="#22d3ee" distance={14} />
        <pointLight position={[4.5, -3, 2.5]} intensity={hovered ? 2.9 : 2.4} color="#8b5cf6" distance={14} />
        <pointLight position={[0, -4, -3]} intensity={1.2} color="#3b82f6" distance={12} />

        <DataSculpture
          mouseRef={mouseRef}
          dragRef={dragRef}
          hovered={hovered}
          reducedMotion={reducedMotion}
        />
      </Canvas>

      {/* Subtle corner HUD metadata */}
      <div className="pointer-events-none absolute bottom-3 right-3 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/65 border border-white/10 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300">
          Interactive 3D · Drag or Move Cursor
        </span>
      </div>
    </div>
  );
}
