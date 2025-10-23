import React from "react";
import { useAuthStore } from "../store/authStore";
import { useGameStore } from "../store/gameStore";
import GalaxyScene from "./3D/GalaxyScene";
import GameMap from "./GameMap";
import AdminPanel from "./AdminPanel";
import LoginForm from "./LoginForm";

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const { gameStarted, startGame, endGame, resetGame } = useGameStore();

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="game-container">
      {/* Верхняя панель навигации */}
      <header className="game-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="game-title">
              🚀 Галактическая Миссия Булочек-Джедаев
            </h1>
            <div className="control-buttons">
              <button
                onClick={startGame}
                disabled={gameStarted}
                className="btn btn-primary"
              >
                {gameStarted ? "Игра запущена" : "Запустить игру"}
              </button>
              <button
                onClick={endGame}
                disabled={!gameStarted}
                className="btn btn-secondary"
              >
                Завершить игру
              </button>
              <button
                onClick={resetGame}
                className="btn"
                style={{ backgroundColor: "#f59e0b" }}
              >
                Сбросить
              </button>
            </div>
          </div>

          <div className="header-right">
            <div className="user-info">
              <span className="user-label">Вошли как:</span>
              <span className="user-role">
                {user?.role === "admin"
                  ? "👑 Администратор"
                  : "🧙‍♂️ Ментор-Джедай"}
              </span>
            </div>
            <button
              onClick={logout}
              className="btn"
              style={{ backgroundColor: "#6b7280" }}
            >
              Выйти
            </button>
          </div>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        {/* Игровая карта */}
        <div className="map-area">
          <GameMap />
        </div>

        {/* Боковая панель */}
        <aside className="sidebar">
          <AdminPanel />
        </aside>
      </main>
    </div>
  );
}
