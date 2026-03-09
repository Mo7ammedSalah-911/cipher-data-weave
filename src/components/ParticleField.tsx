import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 800;

type ThemeMode = "reactor" | "space";

function useThemeMode(): ThemeMode {
  const [mode, setMode] = useState<ThemeMode>(() => {
    return document.documentElement.classList.contains("space") ? "space" : "reactor";
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const el = document.documentElement;
      setMode(el.classList.contains("space") ? "space" : "reactor");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return mode;
}

/* ─── Reactor: energy streams + plasma sparks ─── */
function ReactorParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 8;
      pos[i3] = Math.cos(angle) * radius;
      pos[i3 + 1] = (Math.random() - 0.5) * 14;
      pos[i3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 4;

      vel[i3] = (Math.random() - 0.5) * 0.003;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.003;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.001;

      const t = Math.random();
      if (t < 0.45) {
        col[i3] = 0.0; col[i3 + 1] = 0.9; col[i3 + 2] = 1.0; // cyan
      } else if (t < 0.75) {
        col[i3] = 0.35; col[i3 + 1] = 0.55; col[i3 + 2] = 1.0; // blue
      } else {
        col[i3] = 0.6; col[i3 + 1] = 0.3; col[i3 + 2] = 1.0; // violet
      }
    }
    return [pos, vel, col];
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr = (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const time = clock.getElapsedTime();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Spiral energy motion
      const angle = Math.atan2(arr[i3 + 2], arr[i3]);
      const dist = Math.sqrt(arr[i3] * arr[i3] + arr[i3 + 2] * arr[i3 + 2]);
      const orbitSpeed = 0.0005 / Math.max(dist * 0.1, 0.3);

      arr[i3] += velocities[i3] + Math.cos(angle + orbitSpeed) * 0.01;
      arr[i3 + 1] += velocities[i3 + 1] + Math.sin(time * 0.4 + i * 0.1) * 0.002;
      arr[i3 + 2] += velocities[i3 + 2] + Math.sin(angle + orbitSpeed) * 0.01;

      // Boundaries
      if (Math.abs(arr[i3]) > 10) arr[i3] *= -0.9;
      if (Math.abs(arr[i3 + 1]) > 10) arr[i3 + 1] *= -0.9;
      if (Math.abs(arr[i3 + 2]) > 6) arr[i3 + 2] *= -0.9;
    }
    (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;

    meshRef.current.rotation.y = mouseRef.current.x * 0.06;
    meshRef.current.rotation.x = mouseRef.current.y * 0.04;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={PARTICLE_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.85} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

/* ─── Reactor: expanding energy rings ─── */
function EnergyRings() {
  const ringRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = clock.getElapsedTime() * 0.05;
  });

  return (
    <group ref={ringRef}>
      {[3, 5, 7].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * 0.5]}>
          <torusGeometry args={[radius, 0.008, 8, 80]} />
          <meshBasicMaterial color={i === 0 ? "#06b6d4" : i === 1 ? "#3b82f6" : "#8b5cf6"} transparent opacity={0.12 - i * 0.02} />
        </mesh>
      ))}
    </group>
  );
}

/* ─── Space: constellation stars + nebula glow ─── */
function SpaceParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const siz = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 24;
      pos[i3 + 1] = (Math.random() - 0.5) * 24;
      pos[i3 + 2] = (Math.random() - 0.5) * 12;

      const t = Math.random();
      if (t < 0.3) {
        col[i3] = 0.4; col[i3 + 1] = 0.4; col[i3 + 2] = 1.0; // indigo
      } else if (t < 0.6) {
        col[i3] = 0.7; col[i3 + 1] = 0.45; col[i3 + 2] = 0.9; // violet-pink
      } else if (t < 0.85) {
        col[i3] = 0.3; col[i3 + 1] = 0.6; col[i3 + 2] = 1.0; // blue
      } else {
        col[i3] = 0.9; col[i3 + 1] = 0.9; col[i3 + 2] = 1.0; // white star
      }

      siz[i] = 0.02 + Math.random() * 0.06;
    }
    return [pos, col, siz];
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr = (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const time = clock.getElapsedTime();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Slow cosmic drift
      arr[i3] += Math.sin(time * 0.05 + i) * 0.0004;
      arr[i3 + 1] += Math.cos(time * 0.03 + i * 0.7) * 0.0004;
      // Twinkle via slight z movement
      arr[i3 + 2] += Math.sin(time * 0.2 + i * 2) * 0.0003;

      if (arr[i3] > 12) arr[i3] = -12;
      if (arr[i3] < -12) arr[i3] = 12;
      if (arr[i3 + 1] > 12) arr[i3 + 1] = -12;
      if (arr[i3 + 1] < -12) arr[i3 + 1] = 12;
    }
    (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;

    meshRef.current.rotation.y = mouseRef.current.x * 0.03;
    meshRef.current.rotation.x = mouseRef.current.y * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={PARTICLE_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.055} vertexColors transparent opacity={0.85} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

/* ─── Space: constellation lines ─── */
function ConstellationLines() {
  const lineRef = useRef<THREE.LineSegments>(null);

  const linePositions = useMemo(() => {
    const arr = new Float32Array(80 * 3);
    for (let i = 0; i < 80; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const mat = lineRef.current.material as THREE.LineBasicMaterial;
    mat.opacity = 0.08 + Math.sin(clock.getElapsedTime() * 0.3) * 0.04;
    lineRef.current.rotation.y = clock.getElapsedTime() * 0.003;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={80} array={linePositions} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#818cf8" transparent opacity={0.08} blending={THREE.AdditiveBlending} />
    </lineSegments>
  );
}

/* ─── Space: nebula glow meshes ─── */
function NebulaGlow() {
  const ref1 = useRef<THREE.Mesh>(null);
  const ref2 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref1.current) {
      ref1.current.position.x = Math.sin(t * 0.04) * 3;
      ref1.current.position.y = Math.cos(t * 0.03) * 2;
      ref1.current.scale.setScalar(1 + Math.sin(t * 0.1) * 0.15);
    }
    if (ref2.current) {
      ref2.current.position.x = Math.cos(t * 0.03) * 4;
      ref2.current.position.y = Math.sin(t * 0.05) * 3;
      ref2.current.scale.setScalar(1 + Math.cos(t * 0.08) * 0.1);
    }
  });

  return (
    <>
      <mesh ref={ref1} position={[-3, 2, -6]}>
        <sphereGeometry args={[3, 16, 16]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.025} />
      </mesh>
      <mesh ref={ref2} position={[4, -1, -8]}>
        <sphereGeometry args={[4, 16, 16]} />
        <meshBasicMaterial color="#4338ca" transparent opacity={0.02} />
      </mesh>
    </>
  );
}

/* ─── Main scene ─── */
function Scene({ themeMode }: { themeMode: ThemeMode }) {
  if (themeMode === "space") {
    return (
      <>
        <SpaceParticles />
        <ConstellationLines />
        <NebulaGlow />
      </>
    );
  }
  return (
    <>
      <ReactorParticles />
      <EnergyRings />
    </>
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
        <Scene themeMode={themeMode} />
        <ambientLight intensity={0.1} />
      </Canvas>
    </div>
  );
};

export default ParticleField;
