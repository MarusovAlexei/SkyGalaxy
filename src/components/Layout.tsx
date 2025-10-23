import React, { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useGameStore } from "../store/gameStore";
import GalaxyScene from "./3D/GalaxyScene";
import GameMap from "./GameMap";
import AdminPanel from "./AdminPanel";
import LoginForm from "./LoginForm";
import UserProfile from "./UserProfile";

export default function Layout() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const { gameStarted, startGame, endGame, resetGame } = useGameStore();
  const [currentPage, setCurrentPage] = useState<"game" | "profile">("game");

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
            <div className="navigation-buttons">
              <button
                onClick={() => setCurrentPage("game")}
                className={`btn ${currentPage === "game" ? "btn-primary" : ""}`}
                style={{ marginRight: "10px" }}
              >
                🎮 Игра
              </button>
              <button
                onClick={() => setCurrentPage("profile")}
                className={`btn ${
                  currentPage === "profile" ? "btn-primary" : ""
                }`}
                style={{ marginRight: "10px" }}
              >
                👤 Профиль
              </button>
            </div>
            <div className="user-info">
              <span className="user-label">Вошли как:</span>
              <span className="user-role">
                {user?.role === "admin"
                  ? "👑 Администратор"
                  : user?.role === "mentor"
                  ? "🧙‍♂️ Ментор-Джедай"
                  : "👨‍🚀 Пользователь"}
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
        {currentPage === "game" ? (
          <>
            {/* Игровая карта */}
            <div className="map-area">
              <GameMap />
            </div>

            {/* Боковая панель */}
            <aside className="sidebar">
              <AdminPanel />
            </aside>
          </>
        ) : (
          <UserProfile />
        )}
      </main>
    </div>
  );
}
