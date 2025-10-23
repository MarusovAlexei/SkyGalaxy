export interface Team {
  id: string;
  name: string;
  captain: string;
  members: string[];
  shipName: string;
  color: string;
  position: { x: number; y: number; z: number };
  score: number;
  achievements: Achievement[];
}

export interface Planet {
  id: string;
  name: string;
  type: "quality" | "productivity" | "csat" | "retention";
  position: { x: number; y: number; z: number };
  color: string;
  isColonized: boolean;
  colonizedBy?: string;
  targetMetric: number;
  currentMetric: number;
  description: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
  unlockedAt?: Date;
}

export interface Mission {
  id: string;
  name: string;
  description: string;
  planetId: string;
  targetValue: number;
  currentValue: number;
  isCompleted: boolean;
  completedBy?: string;
  completedAt?: Date;
  points: number;
}

export interface AdminUser {
  id: string;
  username: string;
  password: string;
  role: "admin" | "mentor";
}

export interface GameState {
  teams: Team[];
  planets: Planet[];
  missions: Mission[];
  currentMission?: Mission;
  gameStarted: boolean;
  gameEnded: boolean;
  winner?: string;
}

export interface ScoreUpdate {
  teamId: string;
  points: number;
  reason: string;
  timestamp: Date;
}
