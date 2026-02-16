import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 600;

type ThemeMode = "dark" | "light" | "space";

function useThemeMode(): ThemeMode {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const el = document.documentElement;
    if (el.classList.contains("space")) return "space";
    if (el.classList.contains("light")) return "light";
    return "dark";
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const el = document.documentElement;
      if (el.classList.contains("space")) setMode("space");
      else if (el.classList.contains("light")) setMode("light");
      else setMode("dark");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return mode;
}

function Particles({ themeMode }: { themeMode: ThemeMode }) {
  const isDark = themeMode !== "light";
  const isSpace = themeMode === "space";
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const matRef = useRef<THREE.PointsMaterial>(null);

  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 20;
      pos[i3 + 1] = (Math.random() - 0.5) * 20;
      pos[i3 + 2] = (Math.random() - 0.5) * 10;

      vel[i3] = (Math.random() - 0.5) * 0.002;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.002;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.001;

      const t = Math.random();
      if (t < 0.4) {
        col[i3] = 0.2; col[i3 + 1] = 0.85; col[i3 + 2] = 1.0;
      } else if (t < 0.7) {
        col[i3] = 0.55; col[i3 + 1] = 0.35; col[i3 + 2] = 1.0;
      } else {
        col[i3] = 0.3; col[i3 + 1] = 0.5; col[i3 + 2] = 1.0;
      }
    }
    return [pos, vel, col];
  }, []);

  // Smoothly transition opacity when theme changes
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const time = clock.getElapsedTime();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3] + Math.sin(time * 0.3 + i) * 0.001;
      arr[i3 + 1] += velocities[i3 + 1] + Math.cos(time * 0.2 + i) * 0.001;
      arr[i3 + 2] += velocities[i3 + 2];

      if (arr[i3] > 10) arr[i3] = -10;
      if (arr[i3] < -10) arr[i3] = 10;
      if (arr[i3 + 1] > 10) arr[i3 + 1] = -10;
      if (arr[i3 + 1] < -10) arr[i3 + 1] = 10;
      if (arr[i3 + 2] > 5) arr[i3 + 2] = -5;
      if (arr[i3 + 2] < -5) arr[i3 + 2] = 5;
    }
    posAttr.needsUpdate = true;

    meshRef.current.rotation.y = mouseRef.current.x * 0.05;
    meshRef.current.rotation.x = mouseRef.current.y * 0.05;

    // Smoothly transition opacity
    if (matRef.current) {
      const target = isSpace ? 0.85 : isDark ? 0.7 : 0.35;
      matRef.current.opacity += (target - matRef.current.opacity) * 0.05;
    }
  });

  useMemo(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const particleSize = isSpace ? 0.06 : 0.04;

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={PARTICLE_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={particleSize}
        vertexColors
        transparent
        opacity={isSpace ? 0.85 : isDark ? 0.7 : 0.35}
        sizeAttenuation
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ConnectionLines({ themeMode }: { themeMode: ThemeMode }) {
  const isDark = themeMode !== "light";
  const isSpace = themeMode === "space";
  const lineRef = useRef<THREE.LineSegments>(null);

  const linePositions = useMemo(() => {
    const arr = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const mat = lineRef.current.material as THREE.LineBasicMaterial;
    const baseOpacity = isSpace ? 0.15 : isDark ? 0.1 : 0.06;
    mat.opacity = baseOpacity + Math.sin(clock.getElapsedTime() * 0.5) * 0.04;
  });

  const lineColor = isSpace ? "#818cf8" : isDark ? "#38bdf8" : "#0891b2";

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={60} array={linePositions} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial
        color={lineColor}
        transparent
        opacity={isSpace ? 0.15 : isDark ? 0.1 : 0.06}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </lineSegments>
  );
}

const ParticleField = () => {
  const themeMode = useThemeMode();

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Particles themeMode={themeMode} />
        <ConnectionLines themeMode={themeMode} />
        <ambientLight intensity={0.1} />
      </Canvas>
    </div>
  );
};

export default ParticleField;
