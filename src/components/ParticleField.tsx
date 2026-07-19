import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 600;

type ThemeMode = "reactor" | "space" | "aurora" | "brain";

function useThemeMode(): ThemeMode {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const el = document.documentElement;
    if (el.classList.contains("space")) return "space";
    if (el.classList.contains("aurora")) return "aurora";
    if (el.classList.contains("brain")) return "brain";
    return "reactor";
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const el = document.documentElement;
      if (el.classList.contains("space")) setMode("space");
      else if (el.classList.contains("aurora")) setMode("aurora");
      else if (el.classList.contains("brain")) setMode("brain");
      else setMode("reactor");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return mode;
}

/* ─── Shared mouse tracker ─── */
function useMouse() {
  const ref = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e: MouseEvent) => {
      ref.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      ref.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);
  return ref;
}

/* ═══ REACTOR ═══ */
function ReactorParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouse = useMouse();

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
      if (t < 0.45) { col[i3] = 0.0; col[i3+1] = 0.9; col[i3+2] = 1.0; }
      else if (t < 0.75) { col[i3] = 0.35; col[i3+1] = 0.55; col[i3+2] = 1.0; }
      else { col[i3] = 0.6; col[i3+1] = 0.3; col[i3+2] = 1.0; }
    }
    return [pos, vel, col];
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr = (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const time = clock.getElapsedTime();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const angle = Math.atan2(arr[i3 + 2], arr[i3]);
      const orbitSpeed = 0.0005 / Math.max(Math.sqrt(arr[i3] * arr[i3] + arr[i3 + 2] * arr[i3 + 2]) * 0.1, 0.3);
      arr[i3] += velocities[i3] + Math.cos(angle + orbitSpeed) * 0.01;
      arr[i3 + 1] += velocities[i3 + 1] + Math.sin(time * 0.4 + i * 0.1) * 0.002;
      arr[i3 + 2] += velocities[i3 + 2] + Math.sin(angle + orbitSpeed) * 0.01;
      if (Math.abs(arr[i3]) > 10) arr[i3] *= -0.9;
      if (Math.abs(arr[i3 + 1]) > 10) arr[i3 + 1] *= -0.9;
      if (Math.abs(arr[i3 + 2]) > 6) arr[i3 + 2] *= -0.9;
    }
    (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    meshRef.current.rotation.y = mouse.current.x * 0.06;
    meshRef.current.rotation.x = mouse.current.y * 0.04;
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

function EnergyRings() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.z = clock.getElapsedTime() * 0.05; });
  return (
    <group ref={ref}>
      {[3, 5, 7].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * 0.5]}>
          <torusGeometry args={[r, 0.008, 8, 80]} />
          <meshBasicMaterial color={["#06b6d4", "#3b82f6", "#8b5cf6"][i]} transparent opacity={0.12 - i * 0.02} />
        </mesh>
      ))}
    </group>
  );
}

/* ═══ SPACE ═══ */
function SpaceParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouse = useMouse();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 24;
      pos[i3 + 1] = (Math.random() - 0.5) * 24;
      pos[i3 + 2] = (Math.random() - 0.5) * 12;
      const t = Math.random();
      if (t < 0.3) { col[i3] = 0.4; col[i3+1] = 0.4; col[i3+2] = 1.0; }
      else if (t < 0.6) { col[i3] = 0.7; col[i3+1] = 0.45; col[i3+2] = 0.9; }
      else if (t < 0.85) { col[i3] = 0.3; col[i3+1] = 0.6; col[i3+2] = 1.0; }
      else { col[i3] = 0.9; col[i3+1] = 0.9; col[i3+2] = 1.0; }
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr = (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3] += Math.sin(t * 0.05 + i) * 0.0004;
      arr[i3 + 1] += Math.cos(t * 0.03 + i * 0.7) * 0.0004;
      arr[i3 + 2] += Math.sin(t * 0.2 + i * 2) * 0.0003;
      if (arr[i3] > 12) arr[i3] = -12;
      if (arr[i3] < -12) arr[i3] = 12;
      if (arr[i3 + 1] > 12) arr[i3 + 1] = -12;
      if (arr[i3 + 1] < -12) arr[i3 + 1] = 12;
    }
    (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    meshRef.current.rotation.y = mouse.current.x * 0.03;
    meshRef.current.rotation.x = mouse.current.y * 0.02;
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

function NebulaGlow() {
  const ref1 = useRef<THREE.Mesh>(null);
  const ref2 = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ref1.current) { ref1.current.position.x = Math.sin(t * 0.04) * 3; ref1.current.position.y = Math.cos(t * 0.03) * 2; ref1.current.scale.setScalar(1 + Math.sin(t * 0.1) * 0.15); }
    if (ref2.current) { ref2.current.position.x = Math.cos(t * 0.03) * 4; ref2.current.position.y = Math.sin(t * 0.05) * 3; ref2.current.scale.setScalar(1 + Math.cos(t * 0.08) * 0.1); }
  });
  return (
    <>
      <mesh ref={ref1} position={[-3, 2, -6]}><sphereGeometry args={[3, 16, 16]} /><meshBasicMaterial color="#7c3aed" transparent opacity={0.025} /></mesh>
      <mesh ref={ref2} position={[4, -1, -8]}><sphereGeometry args={[4, 16, 16]} /><meshBasicMaterial color="#4338ca" transparent opacity={0.02} /></mesh>
    </>
  );
}

function ConstellationLines() {
  const lineRef = useRef<THREE.LineSegments>(null);
  const linePositions = useMemo(() => {
    const arr = new Float32Array(80 * 3);
    for (let i = 0; i < 80; i++) { arr[i*3] = (Math.random()-0.5)*18; arr[i*3+1] = (Math.random()-0.5)*18; arr[i*3+2] = (Math.random()-0.5)*8; }
    return arr;
  }, []);
  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    (lineRef.current.material as THREE.LineBasicMaterial).opacity = 0.08 + Math.sin(clock.getElapsedTime() * 0.3) * 0.04;
    lineRef.current.rotation.y = clock.getElapsedTime() * 0.003;
  });
  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={80} array={linePositions} itemSize={3} /></bufferGeometry>
      <lineBasicMaterial color="#818cf8" transparent opacity={0.08} blending={THREE.AdditiveBlending} />
    </lineSegments>
  );
}

/* ═══ AURORA WHITE ═══ */
function AuroraParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouse = useMouse();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 20;
      pos[i3 + 1] = (Math.random() - 0.5) * 20;
      pos[i3 + 2] = (Math.random() - 0.5) * 8;
      const t = Math.random();
      if (t < 0.4) { col[i3] = 0.1; col[i3+1] = 0.6; col[i3+2] = 0.8; } // teal
      else if (t < 0.7) { col[i3] = 0.3; col[i3+1] = 0.45; col[i3+2] = 0.85; } // blue
      else { col[i3] = 0.5; col[i3+1] = 0.35; col[i3+2] = 0.75; } // violet
    }
    return [pos, col];
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr = (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      arr[i3] += Math.sin(t * 0.02 + i * 0.5) * 0.0003;
      arr[i3 + 1] += Math.cos(t * 0.015 + i * 0.3) * 0.0003;
      if (arr[i3] > 10) arr[i3] = -10;
      if (arr[i3] < -10) arr[i3] = 10;
      if (arr[i3+1] > 10) arr[i3+1] = -10;
      if (arr[i3+1] < -10) arr[i3+1] = 10;
    }
    (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    meshRef.current.rotation.y = mouse.current.x * 0.02;
    meshRef.current.rotation.x = mouse.current.y * 0.015;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={PARTICLE_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.5} sizeAttenuation blending={THREE.NormalBlending} depthWrite={false} />
    </points>
  );
}

function AuroraGrid() {
  const lineRef = useRef<THREE.LineSegments>(null);
  const linePositions = useMemo(() => {
    const lines: number[] = [];
    const size = 16; const step = 2;
    for (let x = -size; x <= size; x += step) {
      lines.push(x, -size, 0, x, size, 0);
    }
    for (let y = -size; y <= size; y += step) {
      lines.push(-size, y, 0, size, y, 0);
    }
    return new Float32Array(lines);
  }, []);
  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    lineRef.current.rotation.x = -0.5 + Math.sin(clock.getElapsedTime() * 0.05) * 0.02;
    (lineRef.current.material as THREE.LineBasicMaterial).opacity = 0.06 + Math.sin(clock.getElapsedTime() * 0.2) * 0.02;
  });
  return (
    <lineSegments ref={lineRef} position={[0, -2, -6]} rotation={[-0.5, 0, 0]}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={linePositions.length / 3} array={linePositions} itemSize={3} /></bufferGeometry>
      <lineBasicMaterial color="#0891b2" transparent opacity={0.06} />
    </lineSegments>
  );
}

/* ═══ AI BRAIN ═══ */
function BrainParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const mouse = useMouse();

  const [positions, colors, velocities] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Spherical cluster for brain shape
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 6;
      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pos[i3 + 2] = r * Math.cos(phi) * 0.5;
      vel[i3] = (Math.random() - 0.5) * 0.002;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.002;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.001;
      const t = Math.random();
      if (t < 0.4) { col[i3] = 0.2; col[i3+1] = 0.85; col[i3+2] = 0.6; } // emerald
      else if (t < 0.7) { col[i3] = 0.5; col[i3+1] = 0.4; col[i3+2] = 0.95; } // indigo
      else { col[i3] = 0.85; col[i3+1] = 0.35; col[i3+2] = 0.75; } // magenta
    }
    return [pos, col, vel];
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const arr = (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Neural pulse: particles pulse outward and inward
      const dist = Math.sqrt(arr[i3]*arr[i3] + arr[i3+1]*arr[i3+1] + arr[i3+2]*arr[i3+2]);
      const pulse = Math.sin(t * 0.3 + dist * 0.5) * 0.002;
      const nx = dist > 0.01 ? arr[i3] / dist : 0;
      const ny = dist > 0.01 ? arr[i3+1] / dist : 0;
      arr[i3] += velocities[i3] + nx * pulse;
      arr[i3+1] += velocities[i3+1] + ny * pulse;
      arr[i3+2] += velocities[i3+2] + Math.sin(t * 0.5 + i) * 0.0003;
      if (Math.abs(arr[i3]) > 10) arr[i3] *= -0.9;
      if (Math.abs(arr[i3+1]) > 8) arr[i3+1] *= -0.9;
      if (Math.abs(arr[i3+2]) > 5) arr[i3+2] *= -0.9;
    }
    (meshRef.current.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    meshRef.current.rotation.y = mouse.current.x * 0.05 + t * 0.02;
    meshRef.current.rotation.x = mouse.current.y * 0.03;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={PARTICLE_COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={PARTICLE_COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.85} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function SynapseLines() {
  const lineRef = useRef<THREE.LineSegments>(null);
  const linePositions = useMemo(() => {
    const arr = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 5;
      arr[i*3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i*3+1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      arr[i*3+2] = r * Math.cos(phi) * 0.5;
    }
    return arr;
  }, []);
  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const t = clock.getElapsedTime();
    (lineRef.current.material as THREE.LineBasicMaterial).opacity = 0.06 + Math.sin(t * 0.4) * 0.03;
    lineRef.current.rotation.y = t * 0.01;
  });
  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={120} array={linePositions} itemSize={3} /></bufferGeometry>
      <lineBasicMaterial color="#34d399" transparent opacity={0.06} blending={THREE.AdditiveBlending} />
    </lineSegments>
  );
}

function NeuralGlow() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.scale.setScalar(1 + Math.sin(t * 0.15) * 0.1);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.02 + Math.sin(t * 0.2) * 0.01;
  });
  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <sphereGeometry args={[5, 16, 16]} />
      <meshBasicMaterial color="#a855f7" transparent opacity={0.02} />
    </mesh>
  );
}

/* ─── Scene router ─── */
function Scene({ themeMode }: { themeMode: ThemeMode }) {
  switch (themeMode) {
    case "space":
      return <><SpaceParticles /><ConstellationLines /><NebulaGlow /></>;
    case "aurora":
      return <><AuroraParticles /><AuroraGrid /></>;
    case "brain":
      return <><BrainParticles /><SynapseLines /><NeuralGlow /></>;
    default:
      return <><ReactorParticles /><EnergyRings /></>;
  }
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
