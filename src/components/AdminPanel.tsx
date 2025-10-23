import React, { useState } from "react";
import { useGameStore } from "../store/gameStore";
import { useAuthStore } from "../store/authStore";
import "./AdminPanel.scss";

export default function AdminPanel() {
  const { teams, planets, addPoints, setPlanetMetric } = useGameStore();
  const { user } = useAuthStore();
  const [selectedTeam, setSelectedTeam] = useState("");
  const [points, setPoints] = useState("");
  const [reason, setReason] = useState("");
  const [selectedPlanet, setSelectedPlanet] = useState("");
  const [metricValue, setMetricValue] = useState("");

  const handleAddPoints = () => {
    if (selectedTeam && points && reason) {
      addPoints(selectedTeam, parseInt(points), reason);
      setPoints("");
      setReason("");
    }
  };

  const handleSetMetric = () => {
    if (selectedPlanet && metricValue) {
      setPlanetMetric(selectedPlanet, parseFloat(metricValue));
      setMetricValue("");
    }
  };

  if (user?.role !== "admin") {
    return (
      <div className="access-denied">
        <p className="access-message">
          Доступ запрещен. Требуются права администратора.
        </p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <h2 className="admin-title">
        🚀 Админ-панель Галактической Миссии
      </h2>

      {/* Управление очками команд */}
      <div className="section">
        <h3 className="section-title">
          Начислить очки команде
        </h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="label">
              Выберите команду
            </label>
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="select"
            >
              <option value="">Выберите команду</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name} ({team.shipName})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="label">
              Количество очков
            </label>
            <input
              type="number"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              className="input"
              placeholder="Введите очки"
            />
          </div>
        </div>
        <div className="form-group">
          <label className="label">
            Причина начисления
          </label>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="input"
            placeholder="Например: Отличное качество звонков"
          />
        </div>
        <button
          onClick={handleAddPoints}
          className="btn-primary"
        >
          Начислить очки
        </button>
      </div>

      {/* Управление метриками планет */}
      <div className="section">
        <h3 className="section-title">
          Обновить метрики планет
        </h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="label">
              Выберите планету
            </label>
            <select
              value={selectedPlanet}
              onChange={(e) => setSelectedPlanet(e.target.value)}
              className="select"
            >
              <option value="">Выберите планету</option>
              {planets.map((planet) => (
                <option key={planet.id} value={planet.id}>
                  {planet.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="label">
              Значение метрики
            </label>
            <input
              type="number"
              step="0.1"
              value={metricValue}
              onChange={(e) => setMetricValue(e.target.value)}
              className="input"
              placeholder="Введите значение"
            />
          </div>
        </div>
        <button
          onClick={handleSetMetric}
          className="btn-secondary"
        >
          Обновить метрику
        </button>
      </div>

      {/* Статистика команд */}
      <div className="section">
        <h3 className="section-title">
          Текущая статистика
        </h3>
        <div className="stats-list">
          {teams.map((team) => (
            <div
              key={team.id}
              className="stat-item"
            >
              <div className="stat-info">
                <span className="stat-name">{team.name}</span>
                <span className="stat-subtitle">({team.shipName})</span>
              </div>
              <div className="stat-score">
                <span className="score-value">
                  {team.score}
                </span>
                <span className="score-label">очков</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Статус планет */}
      <div className="section">
        <h3 className="section-title">Статус планет</h3>
        <div className="planets-grid">
          {planets.map((planet) => (
            <div key={planet.id} className="planet-card">
              <div className="planet-header">
                <span className="planet-name">{planet.name}</span>
                <span
                  className={`status-badge ${
                    planet.isColonized ? "colonized" : "free"
                  }`}
                >
                  {planet.isColonized ? "Колонизирована" : "Свободна"}
                </span>
              </div>
              <div className="planet-details">
                <p>Цель: {planet.targetMetric}</p>
                <p>Текущий: {planet.currentMetric}</p>
                {planet.isColonized && planet.colonizedBy && (
                  <p className="colonized-by">
                    Колонизирована командой:{" "}
                    {teams.find((t) => t.id === planet.colonizedBy)?.name}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
