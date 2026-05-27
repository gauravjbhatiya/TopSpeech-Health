export type ExerciseType =
  | "listen-repeat"
  | "select-word"
  | "mirror"
  | "confidence"
  | "coaching";

export type ListenRepeatExercise = {
  id: string;
  type: "listen-repeat";
  word: string;
  hint: string;
  encouragement: string;
};

export type SelectWordExercise = {
  id: string;
  type: "select-word";
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  correctFeedback: string;
  retryFeedback: string;
};

export type MirrorExercise = {
  id: string;
  type: "mirror";
  title: string;
  mouthTip: string;
  tongueTip: string;
  breathingCue: string;
};

export type ConfidenceExercise = {
  id: string;
  type: "confidence";
  prompt: string;
  subtitle: string;
  options: { id: string; label: string; emoji: string }[];
};

export type CoachingExercise = {
  id: string;
  type: "coaching";
  message: string;
  tip: string;
  coachName: string;
};

export type Exercise =
  | ListenRepeatExercise
  | SelectWordExercise
  | MirrorExercise
  | ConfidenceExercise
  | CoachingExercise;

export type DailyLesson = {
  id: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  objective: string;
  introCopy: string;
  introSupport: string;
  exercises: Exercise[];
  xpReward: number;
  completionSummary: string;
  completionMessages: readonly string[];
};

export type UserProgress = {
  streak: number;
  totalXp: number;
  lastCompletedDate: string | null;
  lessonsCompleted: number;
};

export type ConfidenceLevel = "nervous" | "okay" | "confident" | "great";

export type FeedbackTone = "success" | "encourage" | "neutral";
