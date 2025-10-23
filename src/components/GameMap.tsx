import React, { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { Planet, Team } from "../types";
import "./GameMap.scss";

interface GameMapProps {
  onPlanetSelect?: (planet: Planet) => void;
  onTeamSelect?: (team: Team) => void;
}

export default function GameMap({
  onPlanetSelect,
  onTeamSelect,
}: GameMapProps) {
  const { teams, planets } = useGameStore();
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  // Debug: проверим данные
  console.log('GameMap - teams:', teams);
  console.log('GameMap - planets:', planets);
  console.log('GameMap - teams length:', teams?.length);
  console.log('GameMap - planets length:', planets?.length);

  const handlePlanetClick = (planet: Planet) => {
    setSelectedPlanet(planet);
    setSelectedTeam(null);
    onPlanetSelect?.(planet);
  };

  const handleTeamClick = (team: Team) => {
    setSelectedTeam(team);
    setSelectedPlanet(null);
    onTeamSelect?.(team);
  };

  // Если данных нет, показываем загрузку
  if (!teams || !planets || teams.length === 0 || planets.length === 0) {
    return (
      <div className="game-map">
        <div className="map-container">
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            height: '100%', 
            color: 'white',
            fontSize: '18px'
          }}>
            Загрузка карты...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="game-map">
      <div className="map-container">
        {/* Звёздный фон */}
        <div className="star-field">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Планеты */}
        <div className="planets-layer">
          {planets.map((planet) => (
            <div
              key={planet.id}
              className={`planet ${
                selectedPlanet?.id === planet.id ? "selected" : ""
              } ${planet.isColonized ? "colonized" : ""}`}
              style={{
                left: `${50 + planet.position.x * 2}%`,
                top: `${50 + planet.position.y * 2}%`,
                backgroundColor: planet.color,
              }}
              onClick={() => handlePlanetClick(planet)}
              title={`${planet.name} - ${planet.type}`}
            >
              <div className="planet-core" />
              {planet.isColonized && <div className="colony-indicator">🏭</div>}
              <div className="planet-name">{planet.name}</div>
            </div>
          ))}
        </div>

        {/* Корабли команд */}
        <div className="ships-layer">
          {teams.map((team) => (
            <div
              key={team.id}
              className={`ship ${
                selectedTeam?.id === team.id ? "selected" : ""
              }`}
              style={{
                left: `${50 + team.position.x * 2}%`,
                top: `${50 + team.position.y * 2}%`,
                borderColor: team.color,
                backgroundColor: team.color,
              }}
              onClick={() => handleTeamClick(team)}
              title={`${team.name} - ${team.captain}`}
            >
              <div className="ship-icon">🚀</div>
              <div className="ship-name">{team.shipName}</div>
              <div className="ship-trail" />
            </div>
          ))}
        </div>

        {/* Сетка карты */}
        <div className="map-grid">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="grid-line horizontal"
              style={{ top: `${i * 10}%` }}
            />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="grid-line vertical"
              style={{ left: `${i * 10}%` }}
            />
          ))}
        </div>
      </div>

      {/* Легенда */}
      <div className="map-legend">
        <div className="legend-item">
          <div className="legend-color planet-color" />
          <span>Планеты</span>
        </div>
        <div className="legend-item">
          <div className="legend-color colonized-color" />
          <span>Колонизированные</span>
        </div>
        <div className="legend-item">
          <div className="legend-color ship-color" />
          <span>Корабли команд</span>
        </div>
      </div>
    </div>
  );
}
