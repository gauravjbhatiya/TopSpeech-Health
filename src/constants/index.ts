export const APP_ROUTES = {
  home: "/",
  lessonIntro: "/lesson/intro",
  lessonSession: "/lesson/session",
  lessonComplete: "/lesson/complete",
  offline: "/~offline",
} as const;

export const STORAGE_KEYS = {
  progress: "topspeech_progress",
  session: "topspeech_lesson_session",
} as const;

export const BREATH_RESET_AFTER_INDICES = [1, 3] as const;

export const sessionMicrocopy = {
  betweenSteps: "Take your time.",
  precision: "Precision matters more than speed.",
  encouragement: "You're doing great.",
} as const;
