import { create } from "zustand";
import { GameState, Team, Planet, Mission, ScoreUpdate } from "../types";

interface GameStore extends GameState {
  // Actions
  updateTeamScore: (teamId: string, points: number, reason: string) => void;
  colonizePlanet: (planetId: string, teamId: string) => void;
  completeMission: (missionId: string, teamId: string) => void;
  startGame: () => void;
  endGame: () => void;
  resetGame: () => void;

  // Admin actions
  addPoints: (teamId: string, points: number, reason: string) => void;
  setPlanetMetric: (planetId: string, value: number) => void;

  // Score history
  scoreHistory: ScoreUpdate[];
  addScoreUpdate: (update: ScoreUpdate) => void;
}

const initialTeams: Team[] = [
  {
    id: "team-1",
    name: "Звездный Сокол",
    captain: "Алексей",
    members: ["Алексей", "Мария", "Дмитрий", "Анна", "Сергей", "Елена"],
    shipName: "Нортон",
    color: "#3b82f6",
    position: { x: -10, y: 0, z: 0 },
    score: 0,
    achievements: [],
  },
  {
    id: "team-2",
    name: "Андариль",
    captain: "Ольга",
    members: ["Ольга", "Иван", "Татьяна", "Михаил", "Наталья", "Андрей"],
    shipName: "Тысячелетний Сокол",
    color: "#ec4899",
    position: { x: 0, y: 0, z: 0 },
    score: 0,
    achievements: [],
  },
  {
    id: "team-3",
    name: "Космический Крейсер",
    captain: "Владимир",
    members: ["Владимир", "Светлана", "Павел", "Ирина", "Николай", "Юлия"],
    shipName: "Галактический Разведчик",
    color: "#f59e0b",
    position: { x: 10, y: 0, z: 0 },
    score: 0,
    achievements: [],
  },
];

const initialPlanets: Planet[] = [
  {
    id: "planet-quality",
    name: "Планета Безупречного Качества",
    type: "quality",
    position: { x: -15, y: 5, z: -10 },
    color: "#8b5cf6",
    isColonized: false,
    targetMetric: 4.7,
    currentMetric: 0,
    description: "Колонизация требует среднего балла по прослушкам >= 4.7",
  },
  {
    id: "planet-productivity",
    name: "Планета Супер-Продуктивности",
    type: "productivity",
    position: { x: 15, y: 5, z: -10 },
    color: "#10b981",
    isColonized: false,
    targetMetric: 120,
    currentMetric: 0,
    description:
      "Колонизация требует выполнения плана по продуктивности на 120%",
  },
  {
    id: "planet-csat",
    name: "Планета Высокого КСАТ",
    type: "csat",
    position: { x: 0, y: 5, z: 15 },
    color: "#f59e0b",
    isColonized: false,
    targetMetric: 4.5,
    currentMetric: 0,
    description: "Колонизация требует среднего КСАТ >= 4.5",
  },
  {
    id: "planet-retention",
    name: "Планета Стальных Нервов",
    type: "retention",
    position: { x: 0, y: 5, z: -15 },
    color: "#ef4444",
    isColonized: false,
    targetMetric: 85,
    currentMetric: 0,
    description: "Колонизация требует удержания клиентов >= 85%",
  },
];

const initialMissions: Mission[] = [
  {
    id: "mission-1",
    name: "Колонизация Планеты Качества",
    description: "Первыми достичь целевого показателя качества звонков",
    planetId: "planet-quality",
    targetValue: 4.7,
    currentValue: 0,
    isCompleted: false,
    points: 100,
  },
  {
    id: "mission-2",
    name: "Колонизация Планеты Продуктивности",
    description: "Первыми достичь целевого показателя продуктивности",
    planetId: "planet-productivity",
    targetValue: 120,
    currentValue: 0,
    isCompleted: false,
    points: 100,
  },
];

export const useGameStore = create<GameStore>((set, get) => ({
  teams: initialTeams,
  planets: initialPlanets,
  missions: initialMissions,
  currentMission: initialMissions[0],
  gameStarted: false,
  gameEnded: false,
  scoreHistory: [],

  updateTeamScore: (teamId: string, points: number, reason: string) => {
    set((state) => ({
      teams: state.teams.map((team) =>
        team.id === teamId ? { ...team, score: team.score + points } : team
      ),
      scoreHistory: [
        ...state.scoreHistory,
        {
          teamId,
          points,
          reason,
          timestamp: new Date(),
        },
      ],
    }));
  },

  colonizePlanet: (planetId: string, teamId: string) => {
    set((state) => ({
      planets: state.planets.map((planet) =>
        planet.id === planetId
          ? { ...planet, isColonized: true, colonizedBy: teamId }
          : planet
      ),
    }));
  },

  completeMission: (missionId: string, teamId: string) => {
    set((state) => ({
      missions: state.missions.map((mission) =>
        mission.id === missionId
          ? {
              ...mission,
              isCompleted: true,
              completedBy: teamId,
              completedAt: new Date(),
            }
          : mission
      ),
    }));
  },

  startGame: () => {
    set({ gameStarted: true, gameEnded: false });
  },

  endGame: () => {
    const { teams } = get();
    const winner = teams.reduce((prev, current) =>
      prev.score > current.score ? prev : current
    );
    set({ gameEnded: true, winner: winner.id });
  },

  resetGame: () => {
    set({
      teams: initialTeams,
      planets: initialPlanets,
      missions: initialMissions,
      gameStarted: false,
      gameEnded: false,
      winner: undefined,
      scoreHistory: [],
    });
  },

  addPoints: (teamId: string, points: number, reason: string) => {
    get().updateTeamScore(teamId, points, reason);
  },

  setPlanetMetric: (planetId: string, value: number) => {
    set((state) => ({
      planets: state.planets.map((planet) =>
        planet.id === planetId ? { ...planet, currentMetric: value } : planet
      ),
    }));
  },

  addScoreUpdate: (update: ScoreUpdate) => {
    set((state) => ({
      scoreHistory: [...state.scoreHistory, update],
    }));
  },
}));
