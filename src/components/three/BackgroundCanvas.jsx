import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { isWebGLAvailable, prefersReducedMotion } from "../../utils/webgl";

function StarField({ mouseRef, scrollRef, count, reducedMotion }) {
  const pointsRef = useRef(null);

  const { geometry } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color("#38bdf8");
    const c2 = new THREE.Color("#8b5cf6");
    const c3 = new THREE.Color("#cbd5e1");

    const seeded = (seed) => {
      const x = Math.sin(seed * 91.3458 + 47.123) * 47453.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (seeded(i * 4 + 1) - 0.5) * 28;
      positions[i * 3 + 1] = (seeded(i * 4 + 2) - 0.5) * 22;
      positions[i * 3 + 2] = (seeded(i * 4 + 3) - 0.5) * 16 - 4;

      const pick = seeded(i * 4 + 4);
      const chosen = pick < 0.35 ? c1 : pick < 0.6 ? c2 : c3;
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { geometry: geo };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const speed = reducedMotion ? 0.08 : 1;

    pointsRef.current.rotation.y += dt * 0.014 * speed;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      mouseRef.current.y * 0.06 + scrollRef.current * 0.25,
      dt * 1.5
    );
    pointsRef.current.position.x = THREE.MathUtils.lerp(
      pointsRef.current.position.x,
      -mouseRef.current.x * 0.45,
      dt * 1.5
    );
    pointsRef.current.position.y = THREE.MathUtils.lerp(
      pointsRef.current.position.y,
      scrollRef.current * 1.4,
      dt * 1.8
    );
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.048}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function BackgroundCanvas() {
  const [webglOk] = useState(() => isWebGLAvailable());
  const [visible, setVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [reducedMotion] = useState(() => prefersReducedMotion());
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);

    const handleVisibility = () => setVisible(!document.hidden);
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = total > 0 ? window.scrollY / total : 0;
    };

    window.addEventListener("resize", checkMobile);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", checkMobile);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!webglOk) {
    return <div className="fixed inset-0 pointer-events-none z-0 bg-grid-subtle opacity-60" />;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      <div className="absolute inset-0 bg-grid-subtle opacity-35" />
      <Canvas
        camera={{ position: [0, 0, 7], fov: 55 }}
        dpr={[1, 1.25]}
        frameloop={visible ? "always" : "demand"}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <StarField
          mouseRef={mouseRef}
          scrollRef={scrollRef}
          count={isMobile ? 160 : 340}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
