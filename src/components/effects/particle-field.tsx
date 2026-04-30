'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function generateParticles() {
  const positions = new Float32Array(2000 * 3);
  const colors = new Float32Array(2000 * 3);

  for (let i = 0; i < 2000; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

    // Blueprint blue accent particles (30%) and white depth particles (70%)
    if (Math.random() < 0.3) {
      colors[i * 3] = 0;
      colors[i * 3 + 1] = 0.28;
      colors[i * 3 + 2] = 0.67;
    } else {
      colors[i * 3] = 0.94;
      colors[i * 3 + 1] = 0.93;
      colors[i * 3 + 2] = 0.9;
    }
  }

  return { positions, colors };
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null);

  const particles = useMemo(() => generateParticles(), []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.05;
      ref.current.rotation.y -= delta * 0.03;

      // Parallax mouse effect
      ref.current.rotation.x += state.mouse.y * 0.0005;
      ref.current.rotation.y += state.mouse.x * 0.0005;
    }
  });

  return (
    <Points ref={ref} positions={particles.positions} colors={particles.colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        vertexColors={true}
        opacity={0.6}
      />
    </Points>
  );
}

export function ParticleFieldEffect() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 2]}
      >
        <ParticleField />
      </Canvas>
    </div>
  );
}
