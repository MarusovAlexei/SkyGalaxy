import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Sphere, Text, Box } from "@react-three/drei";
import { useGameStore } from "../../store/gameStore";
import { Team, Planet } from "../../types";
import { ParticleField, ExplosionEffect, ShipTrail, Nebula } from "./Effects";
import * as THREE from "three";

// Компонент звездного фона
function StarField() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <Stars
      radius={100}
      depth={50}
      count={5000}
      factor={4}
      saturation={0}
      fade
    />
  );
}

// Компонент планеты
function PlanetMesh({
  planet,
  onClick,
}: {
  planet: Planet;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Sphere
      ref={meshRef}
      position={[planet.position.x, planet.position.y, planet.position.z]}
      args={[1.5, 32, 32]}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial
        color={planet.color}
        emissive={planet.color}
        emissiveIntensity={planet.isColonized ? 0.3 : 0.1}
        metalness={0.8}
        roughness={0.2}
      />
      {planet.isColonized && (
        <Box position={[0, 2, 0]} args={[0.2, 0.2, 0.2]}>
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={0.5}
          />
        </Box>
      )}
    </Sphere>
  );
}

// Компонент космического корабля
function ShipMesh({ team, onClick }: { team: Team; onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <Box
      ref={meshRef}
      position={[team.position.x, team.position.y, team.position.z]}
      args={[2, 0.5, 1]}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial
        color={team.color}
        emissive={team.color}
        emissiveIntensity={hovered ? 0.5 : 0.2}
        metalness={0.9}
        roughness={0.1}
      />
      <Text
        position={[0, 1, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {team.shipName}
      </Text>
    </Box>
  );
}

// Основной компонент галактической сцены
export default function GalaxyScene() {
  const { teams, planets } = useGameStore();
  const [selectedObject, setSelectedObject] = useState<Team | Planet | null>(
    null
  );
  const [explosions, setExplosions] = useState<
    Array<{ id: string; position: [number, number, number]; active: boolean }>
  >([]);

  const handlePlanetClick = (planet: Planet) => {
    setSelectedObject(planet);
  };

  const handleShipClick = (team: Team) => {
    setSelectedObject(team);
  };

  const triggerExplosion = (position: [number, number, number]) => {
    const explosionId = `explosion-${Date.now()}`;
    setExplosions((prev) => [
      ...prev,
      { id: explosionId, position, active: true },
    ]);

    // Удаляем взрыв через 2 секунды
    setTimeout(() => {
      setExplosions((prev) => prev.filter((exp) => exp.id !== explosionId));
    }, 2000);
  };

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 10, 20], fov: 60 }}
        style={{
          background:
            "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #16213e 100%)",
        }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#3b82f6"
        />

        <StarField />
        <ParticleField count={2000} />

        {/* Туманности */}
        <Nebula position={[20, 0, -20]} />
        <Nebula position={[-20, 0, 20]} />

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
        />

        {/* Планеты */}
        {planets.map((planet) => (
          <PlanetMesh
            key={planet.id}
            planet={planet}
            onClick={() => handlePlanetClick(planet)}
          />
        ))}

        {/* Корабли команд */}
        {teams.map((team) => (
          <React.Fragment key={team.id}>
            <ShipMesh team={team} onClick={() => handleShipClick(team)} />
            <ShipTrail
              position={[team.position.x, team.position.y - 1, team.position.z]}
              color={team.color}
            />
          </React.Fragment>
        ))}

        {/* Взрывы */}
        {explosions.map((explosion) => (
          <ExplosionEffect
            key={explosion.id}
            position={explosion.position}
            active={explosion.active}
            onComplete={() => {
              setExplosions((prev) =>
                prev.filter((exp) => exp.id !== explosion.id)
              );
            }}
          />
        ))}
      </Canvas>

      {/* Информационная панель */}
      {selectedObject && (
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg p-4 max-w-sm">
          <h3 className="text-xl font-bold text-white mb-2">
            {selectedObject.name}
          </h3>
          {"score" in selectedObject ? (
            <div>
              <p className="text-blue-400">Очки: {selectedObject.score}</p>
              <p className="text-gray-300">Капитан: {selectedObject.captain}</p>
              <p className="text-gray-300">
                Участников: {selectedObject.members.length}
              </p>
            </div>
          ) : (
            <div>
              <p className="text-purple-400">Тип: {selectedObject.type}</p>
              <p className="text-gray-300">
                Цель: {selectedObject.targetMetric}
              </p>
              <p className="text-gray-300">
                Текущий: {selectedObject.currentMetric}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                {selectedObject.description}
              </p>
            </div>
          )}
          <button
            onClick={() => setSelectedObject(null)}
            className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Закрыть
          </button>
        </div>
      )}
    </div>
  );
}
