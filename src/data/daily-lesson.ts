import type { DailyLesson } from "@/types/lesson";

export const dailyRLesson: DailyLesson = {
  id: "daily-r-sound",
  title: "Daily R Sound Practice",
  subtitle: "A gentle five-minute session for clearer, confident speech",
  estimatedMinutes: 5,
  objective: "Strengthen your R sound with calm repetition and mindful practice",
  introCopy:
    "Today we'll explore words with a clear R — at your pace, with plenty of encouragement along the way.",
  introSupport:
    "There's no rush here. Take breaks whenever you need, and remember: every attempt is progress.",
  xpReward: 25,
  completionSummary:
    "Your pronunciation consistency improved today. Small, steady practice makes a real difference.",
  completionMessages: [
    "You showed up for yourself today.",
    "Your consistency is improving.",
    "Small daily practice creates lasting progress.",
  ],
  exercises: [
    {
      id: "ex-1",
      type: "listen-repeat",
      word: "Rocket",
      hint: "Start with lips slightly rounded, then curl the tongue tip back without touching the roof.",
      encouragement: "Nice and easy — let the R hum gently in the middle.",
    },
    {
      id: "ex-2",
      type: "select-word",
      prompt: "Which word has the strongest R sound?",
      options: [
        { id: "a", label: "Light" },
        { id: "b", label: "Rabbit" },
        { id: "c", label: "Ladder" },
        { id: "d", label: "Yellow" },
      ],
      correctId: "b",
      correctFeedback: "Great ear! Rabbit has a clear, strong R in the beginning.",
      retryFeedback: "Nice try — let's hear it once more. Listen for the R at the start of Rabbit.",
    },
    {
      id: "ex-3",
      type: "mirror",
      title: "Mirror practice",
      mouthTip: "Relax your jaw and keep lips softly rounded, like saying “oo”.",
      tongueTip: "Curl the tongue tip toward the roof without pressing hard.",
      breathingCue: "Breathe in slowly… exhale as you release the R sound.",
    },
    {
      id: "ex-4",
      type: "listen-repeat",
      word: "Rainbow",
      hint: "Blend the R smoothly into the next vowel — think “RRR-ainbow”.",
      encouragement: "Beautiful effort. Smooth blends take time, and you're building them.",
    },
    {
      id: "ex-5",
      type: "confidence",
      prompt: "How did that feel?",
      subtitle: "There's no wrong answer — this helps us understand your comfort level.",
      options: [
        { id: "nervous", label: "Nervous", emoji: "🌱" },
        { id: "okay", label: "Okay", emoji: "💙" },
        { id: "confident", label: "Confident", emoji: "✨" },
        { id: "great", label: "Great", emoji: "🌟" },
      ],
    },
    {
      id: "ex-6",
      type: "coaching",
      coachName: "Maya",
      message: "You're getting closer.",
      tip: "Try slowing down your tongue curl slightly, then release into the vowel with a soft exhale.",
    },
  ],
};

export const encouragementMessages = {
  welcome: [
    "You're showing up for yourself — that matters.",
    "One calm session at a time.",
    "Your voice deserves patience and care.",
  ],
  streak: [
    "Consistency builds confidence.",
    "Every day you practice, you're investing in yourself.",
  ],
  complete: [
    "We're proud of the work you did today.",
    "See you tomorrow for another gentle session.",
  ],
} as const;

export const mockUserProgress = {
  streak: 7,
  totalXp: 340,
  lastCompletedDate: null as string | null,
  lessonsCompleted: 12,
};
