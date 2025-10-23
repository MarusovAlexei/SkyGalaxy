import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Компонент частиц для звездного поля
export function ParticleField({ count = 1000 }: { count?: number }) {
  const meshRef = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Случайные позиции в сфере
      const radius = Math.random() * 50 + 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      // Случайные цвета (голубые и белые звезды)
      const color = new THREE.Color();
      color.setHSL(0.6 + Math.random() * 0.2, 0.5, 0.5 + Math.random() * 0.5);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particles.colors.length / 3}
          array={particles.colors}
          itemSize={3}
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

// Компонент взрыва при колонизации планеты
export function ExplosionEffect({
  position,
  active,
  onComplete,
}: {
  position: [number, number, number];
  active: boolean;
  onComplete: () => void;
}) {
  const meshRef = useRef<THREE.Points>(null);
  const startTime = useRef<number>(0);

  const particles = useMemo(() => {
    const count = 100;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Начальные позиции в центре
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;

      // Случайные скорости для взрыва
      const speed = 2 + Math.random() * 3;
      const direction = new THREE.Vector3(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2
      )
        .normalize()
        .multiplyScalar(speed);

      velocities[i * 3] = direction.x;
      velocities[i * 3 + 1] = direction.y;
      velocities[i * 3 + 2] = direction.z;
    }

    return { positions, velocities };
  }, []);

  useFrame((state) => {
    if (!active || !meshRef.current) return;

    if (startTime.current === 0) {
      startTime.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - startTime.current;
    const positions = meshRef.current.geometry.attributes.position
      .array as Float32Array;

    // Обновляем позиции частиц
    for (let i = 0; i < particles.positions.length / 3; i++) {
      positions[i * 3] += particles.velocities[i * 3] * 0.016;
      positions[i * 3 + 1] += particles.velocities[i * 3 + 1] * 0.016;
      positions[i * 3 + 2] += particles.velocities[i * 3 + 2] * 0.016;
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;

    // Завершаем эффект через 2 секунды
    if (elapsed > 2) {
      onComplete();
    }
  });

  if (!active) return null;

  return (
    <points ref={meshRef} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
          args={[particles.positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color="#ff6b35"
        transparent
        opacity={1}
        sizeAttenuation
      />
    </points>
  );
}

// Компонент следа корабля
export function ShipTrail({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.1, 0.3, 2, 8]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.6}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

// Компонент туманности
export function Nebula({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.x += 0.0005;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[8, 32, 32]} />
      <meshBasicMaterial
        color="#6b46c1"
        transparent
        opacity={0.1}
        side={THREE.BackSide}
      />
    </mesh>
  );
}
