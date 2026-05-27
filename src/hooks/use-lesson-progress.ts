"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import { STORAGE_KEYS } from "@/constants";
import { mockUserProgress } from "@/data/daily-lesson";
import type { UserProgress } from "@/types/lesson";

const SERVER_SNAPSHOT = JSON.stringify(mockUserProgress);

function parseProgress(snapshot: string): UserProgress {
  try {
    return JSON.parse(snapshot) as UserProgress;
  } catch {
    return mockUserProgress;
  }
}

function mergeFromStorage(raw: string | null): UserProgress {
  if (raw === null || raw === "") {
    return mockUserProgress;
  }
  try {
    return {
      ...mockUserProgress,
      ...(JSON.parse(raw) as Partial<UserProgress>),
    };
  } catch {
    return mockUserProgress;
  }
}

function getProgressSnapshot(): string {
  try {
    const merged = mergeFromStorage(localStorage.getItem(STORAGE_KEYS.progress));
    return JSON.stringify(merged);
  } catch {
    return SERVER_SNAPSHOT;
  }
}

const PROGRESS_EVENT = "topspeech-progress-update";

function subscribeProgress(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(PROGRESS_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useLessonProgress() {
  // Store progress as a JSON string so React's external store snapshot stays stable.
  const progressSnapshot = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    () => SERVER_SNAPSHOT,
  );
  const progress = useMemo(
    () => parseProgress(progressSnapshot),
    [progressSnapshot],
  );

  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const persist = useCallback((next: UserProgress) => {
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(next));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  }, []);

  const completeLesson = useCallback(
    (xpReward: number) => {
      const today = new Date().toISOString().slice(0, 10);
      const last = progress.lastCompletedDate;
      const isConsecutive =
        last &&
        new Date(today).getTime() - new Date(last).getTime() <= 86_400_000 * 1.5;
      const newStreak =
        last === today ? progress.streak : isConsecutive ? progress.streak + 1 : 1;

      const next: UserProgress = {
        ...progress,
        streak: newStreak,
        totalXp: progress.totalXp + xpReward,
        lastCompletedDate: today,
        lessonsCompleted: progress.lessonsCompleted + 1,
      };
      persist(next);

      return { newStreak, xpEarned: xpReward };
    },
    [persist, progress],
  );

  const resetSession = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEYS.session);
  }, []);

  const saveSessionIndex = useCallback((index: number) => {
    sessionStorage.setItem(STORAGE_KEYS.session, String(index));
  }, []);

  const getSessionIndex = useCallback(() => {
    const raw = sessionStorage.getItem(STORAGE_KEYS.session);
    return raw ? Number.parseInt(raw, 10) : 0;
  }, []);

  return {
    progress,
    hydrated,
    completeLesson,
    resetSession,
    saveSessionIndex,
    getSessionIndex,
  };
}
