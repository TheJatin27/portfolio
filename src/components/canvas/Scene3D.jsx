import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Torus, Icosahedron, Float } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

function StarField() {
  const ref = useRef();
  const sphere = useMemo(
    () => random.inSphere(new Float32Array(6000), { radius: 2 }),
    []
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 20;
    ref.current.rotation.y -= delta / 25;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#00F0FF"
          size={0.004}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

function CoreMesh() {
  const meshRef = useRef();
  const torusRef = useRef();
  const icoRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.25;
      meshRef.current.rotation.y = t * 0.35;
      meshRef.current.position.y = Math.sin(t) * 0.15;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.4;
      torusRef.current.rotation.z = t * 0.3;
    }
    if (icoRef.current) {
      icoRef.current.rotation.y = -t * 0.5;
      icoRef.current.rotation.x = t * 0.2;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#7B61FF"
          wireframe
          emissive="#00F0FF"
          emissiveIntensity={0.8}
        />
      </mesh>

      <mesh ref={torusRef}>
        <torusGeometry args={[1.6, 0.02, 16, 100]} />
        <meshBasicMaterial color="#FF00E5" transparent opacity={0.6} />
      </mesh>

      <mesh ref={icoRef}>
        <icosahedronGeometry args={[1.35, 0]} />
        <meshBasicMaterial color="#00FF94" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-70">
      <Canvas camera={{ position: [0, 0, 3.2] }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00F0FF" />
        <pointLight position={[-10, -10, -5]} intensity={1.5} color="#FF00E5" />
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
          <CoreMesh />
        </Float>
        <StarField />
      </Canvas>
    </div>
  );
}