import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  user: { username: string; role: "admin" | "mentor" | "user" } | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

// Простая система аутентификации (в реальном проекте используйте JWT)
const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "galaxy2024",
  role: "admin" as const,
};

const MENTOR_CREDENTIALS = {
  username: "mentor",
  password: "jedi2024",
  role: "mentor" as const,
};

const USER_CREDENTIALS = {
  username: "user",
  password: "user2024",
  role: "user" as const,
};

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  user: null,

  login: (username: string, password: string) => {
    if (
      username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      set({
        isAuthenticated: true,
        user: {
          username: ADMIN_CREDENTIALS.username,
          role: ADMIN_CREDENTIALS.role,
        },
      });
      return true;
    }

    if (
      username === MENTOR_CREDENTIALS.username &&
      password === MENTOR_CREDENTIALS.password
    ) {
      set({
        isAuthenticated: true,
        user: {
          username: MENTOR_CREDENTIALS.username,
          role: MENTOR_CREDENTIALS.role,
        },
      });
      return true;
    }

    if (
      username === USER_CREDENTIALS.username &&
      password === USER_CREDENTIALS.password
    ) {
      set({
        isAuthenticated: true,
        user: {
          username: USER_CREDENTIALS.username,
          role: USER_CREDENTIALS.role,
        },
      });
      return true;
    }

    return false;
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
    });
  },
}));
