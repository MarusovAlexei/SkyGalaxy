import React, { useState, useRef, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import "./LoginForm.scss";

export default function LoginForm() {
  const { login } = useAuthStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [musicPlaying, setMusicPlaying] = useState(true); // По умолчанию включено
  const [volume, setVolume] = useState(0.5);
  const [panelHidden, setPanelHidden] = useState(false);
  const [musicFiles, setMusicFiles] = useState<string[]>([]);
  const [currentMusicIndex, setCurrentMusicIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = () => {
    setMusicPlaying(!musicPlaying);
  };

  const togglePanel = () => {
    setPanelHidden(!panelHidden);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  // Обновляем громкость аудио элемента
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Загружаем список музыки при монтировании компонента
  useEffect(() => {
    const loadMusicFiles = async () => {
      try {
        // Список возможных файлов музыки
        const possibleFiles = [
          "mainScrin.mp3",
          "star-wars-theme.mp3",
          "space-ambient.mp3",
          "galaxy-soundtrack.mp3",
          "background-music.mp3",
          "theme.mp3",
          "ambient.mp3",
        ];

        const availableFiles: string[] = [];

        // Проверяем каждый файл
        for (const file of possibleFiles) {
          try {
            const response = await fetch(`/music/${file}`, { method: "HEAD" });
            if (response.ok) {
              availableFiles.push(file);
            }
          } catch (error) {
            // Файл не найден, продолжаем
          }
        }

        setMusicFiles(availableFiles);
      } catch (error) {
        console.log("Не удалось загрузить список музыки:", error);
      }
    };

    loadMusicFiles();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (login(username, password)) {
      // Успешный вход
    } else {
      setError("Неверные учетные данные");
    }
  };

  return (
    <div className="login-container">
      {/* Звёздный фон */}
      <div className="star-field">
        {Array.from({ length: 150 }).map((_, i) => (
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

      {/* Планета пиратов */}
      <div className="pirate-planet">
        <div className="planet-atmosphere" />
        <div className="planet-body" />
        <div className="pirate-ships">
          <div className="pirate-ship" />
          <div className="pirate-ship" />
          <div className="pirate-ship" />
        </div>
        {/* Ракета вокруг планеты */}
        <div className="rocket-orbiter">
          <div className="rocket">
            <div className="rocket-body" />
            <div className="rocket-flame" />
          </div>
        </div>
      </div>

      {/* Фоновая музыка */}
      {musicPlaying && musicFiles.length > 0 && (
        <audio
          ref={audioRef}
          autoPlay
          loop
          onError={() => {
            console.log("Не удалось загрузить музыку");
            setMusicPlaying(false);
          }}
          onEnded={() => {
            // Переключаем на следующий файл
            if (musicFiles.length > 1) {
              setCurrentMusicIndex((prev) => (prev + 1) % musicFiles.length);
            }
          }}
        >
          <source
            src={`/music/${musicFiles[currentMusicIndex]}`}
            type="audio/mpeg"
          />
          <source
            src={`/music/${musicFiles[currentMusicIndex]}`}
            type="audio/wav"
          />
          <source
            src={`/music/${musicFiles[currentMusicIndex]}`}
            type="audio/ogg"
          />
          Ваш браузер не поддерживает элемент audio.
        </audio>
      )}

      <div className="login-form-container">
        <div className="login-header">
          <h2 className="title">🚀 Галактическая Миссия</h2>
          <p className="subtitle">Войдите в систему управления</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-card">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                Имя пользователя
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                placeholder="Введите имя пользователя"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Пароль
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                placeholder="Введите пароль"
                required
              />
            </div>

            {error && (
              <div className="error-message">
                <p className="error-text">{error}</p>
              </div>
            )}

            <button type="submit" className="submit-button">
              Войти в систему
            </button>
          </div>

          <div className="credentials-info">
            <p>Тестовые учетные данные:</p>
            <p>Админ: admin / galaxy2024</p>
            <p>Ментор: mentor / jedi2024</p>
          </div>
        </form>
      </div>

      {/* Панель управления звуком */}
      <div className={`audio-control-panel ${panelHidden ? "hidden" : ""}`}>
        <div className="panel-toggle" onClick={togglePanel}>
          <span>Звук</span>
          <span className={`toggle-icon ${panelHidden ? "panel-hidden" : ""}`}>
            {panelHidden ? "▲" : "▼"}
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMusic}
          className={`audio-toggle ${musicPlaying ? "active" : ""}`}
        >
          <span>{musicPlaying ? "🔊" : "🔇"}</span>
          <span>{musicPlaying ? "Музыка" : "Без звука"}</span>
        </button>

        <div className="volume-controls">
          <span className="volume-label">Громкость</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
            className="volume-slider"
            disabled={!musicPlaying}
          />
          <span className="volume-label">{Math.round(volume * 100)}%</span>
        </div>

        {musicFiles.length > 0 && (
          <div className="music-info">
            <span className="music-label">
              {musicFiles[currentMusicIndex]
                ?.replace(".mp3", "")
                .replace(".wav", "")
                .replace(".ogg", "") || "Музыка"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
