import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function MetallicOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.pointer;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x * 0.5 + t * 0.12, 0.03);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, y * 0.25 + Math.sin(t * 0.3) * 0.05, 0.03);
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
    }
    if (wireRef.current) {
      wireRef.current.rotation.z = t * 0.08;
      wireRef.current.rotation.x = t * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        {/* Core metallic sphere */}
        <mesh ref={meshRef} scale={1.55}>
          <sphereGeometry args={[1, 128, 128]} />
          <MeshDistortMaterial
            color="#a8b4c8"
            metalness={1}
            roughness={0.12}
            distort={0.18}
            speed={1.8}
            envMapIntensity={1}
            reflectivity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh ref={wireRef} scale={2.05}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#526BFF" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Inner glow ring */}
        <mesh rotation={[Math.PI / 2.2, 0, 0]} scale={2.35}>
          <torusGeometry args={[1, 0.008, 16, 120]} />
          <meshBasicMaterial color="#C7FF4D" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, Math.PI / 4, 0]} scale={2.15}>
          <torusGeometry args={[1, 0.006, 16, 120]} />
          <meshBasicMaterial color="#526BFF" transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

function Particles({ count = 180 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.05) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#8ea0ff" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-6, -2, 4]} intensity={1.8} color="#526BFF" />
      <pointLight position={[4, -2, 3]} intensity={2.5} color="#526BFF" distance={12} />
      <pointLight position={[-4, 3, 2]} intensity={1.2} color="#C7FF4D" distance={10} />
      <pointLight position={[0, 0, 4]} intensity={0.6} color="#ffffff" distance={8} />
      <spotLight position={[0, 6, 4]} angle={0.4} penumbra={1} intensity={1.5} color="#8ea0ff" />
    </>
  );
}

export function HeroScene({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <SceneLights />
        <MetallicOrb />
        <Particles count={160} />
      </Canvas>
    </div>
  );
}
