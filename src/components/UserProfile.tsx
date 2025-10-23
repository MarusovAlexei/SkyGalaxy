import React from "react";
import { useAuthStore } from "../store/authStore";
import "./UserProfile.scss";

export default function UserProfile() {
  const { user } = useAuthStore();

  // Тестовые данные пользователя
  const userData = {
    name: "Тестовый Пользователь",
    rank: "Капитан",
    team: "Звездные Воины",
    avatar: "👨‍🚀",
    rating: 3,
    controlledPlanets: [
      { name: "Альфа Центавра", bonus: "+10 к скорости" },
      { name: "Сириус", bonus: "+15 к защите" },
      { name: "Вега", bonus: "+20 к атаке" },
    ],
    personalStats: {
      missionsCompleted: 15,
      planetsColonized: 3,
      shipsBuilt: 8,
      resourcesCollected: 1250,
    },
    teamStats: {
      totalScore: 5420,
      teamRank: 2,
      planetsUnderControl: 7,
      activeMembers: 5,
    },
  };

  return (
    <div className="user-profile">
      <div className="profile-container">
        {/* Заголовок */}
        <div className="profile-header">
          <h1 className="mission-title">Миссия импосибл</h1>
        </div>

        {/* Информация о пользователе */}
        <div className="user-info-section">
          <div className="user-avatar">
            <div className="avatar-circle">{userData.avatar}</div>
          </div>

          <div className="user-details">
            <div className="team-info">
              <span className="star-icon">⭐</span>
              <span className="team-name">{userData.team}</span>
              <span className="star-icon">⭐</span>
            </div>
            <div className="user-rank">{userData.rank}</div>
            <div className="user-name">{userData.name}</div>
          </div>
        </div>

        {/* Звездная карта */}
        <div className="star-map-section">
          <div className="star-map-container">
            <h3>Звездная карта с планетами</h3>
            <div className="map-placeholder">
              <div className="map-grid">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className="grid-cell">
                    {Math.random() > 0.7 && (
                      <div
                        className={`planet ${
                          Math.random() > 0.5 ? "controlled" : "neutral"
                        }`}
                      >
                        {Math.random() > 0.5 ? "🪐" : "🌍"}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Рейтинг и планеты */}
        <div className="stats-row">
          <div className="rating-section">
            <h3>Рейтинг:</h3>
            <div className="rating-info">
              <div className="rating-position">
                Место команды:{" "}
                <span className="highlight">{userData.teamStats.teamRank}</span>
              </div>
              <div className="rating-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < userData.rating ? "star-filled" : "star-empty"
                    }
                  >
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="planets-section">
            <h3>Планеты под контролем команды:</h3>
            <div className="planets-list">
              {userData.controlledPlanets.map((planet, index) => (
                <div key={index} className="planet-item">
                  <span className="planet-name">{planet.name}</span>
                  <span className="planet-bonus">{planet.bonus}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Статистика */}
        <div className="stats-row">
          <div className="personal-stats-section">
            <h3>Личная статистика</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Миссии выполнены:</span>
                <span className="stat-value">
                  {userData.personalStats.missionsCompleted}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Планеты колонизированы:</span>
                <span className="stat-value">
                  {userData.personalStats.planetsColonized}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Корабли построены:</span>
                <span className="stat-value">
                  {userData.personalStats.shipsBuilt}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Ресурсы собраны:</span>
                <span className="stat-value">
                  {userData.personalStats.resourcesCollected}
                </span>
              </div>
            </div>
          </div>

          <div className="team-stats-section">
            <h3>Статистика команды</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-label">Общий счет:</span>
                <span className="stat-value">
                  {userData.teamStats.totalScore}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Ранг команды:</span>
                <span className="stat-value">
                  {userData.teamStats.teamRank}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Планет под контролем:</span>
                <span className="stat-value">
                  {userData.teamStats.planetsUnderControl}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Активных участников:</span>
                <span className="stat-value">
                  {userData.teamStats.activeMembers}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Правила */}
        <div className="rules-section">
          <h3>Правила</h3>
          <div className="rules-content">
            <div className="rule-item">
              <span className="rule-number">1.</span>
              <span className="rule-text">
                Каждая команда может колонизировать до 5 планет одновременно
              </span>
            </div>
            <div className="rule-item">
              <span className="rule-number">2.</span>
              <span className="rule-text">
                Ресурсы собираются каждые 30 минут
              </span>
            </div>
            <div className="rule-item">
              <span className="rule-number">3.</span>
              <span className="rule-text">
                Атаки на планеты доступны только в определенное время
              </span>
            </div>
            <div className="rule-item">
              <span className="rule-number">4.</span>
              <span className="rule-text">
                Команда с наибольшим количеством очков побеждает
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
