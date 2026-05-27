"use client";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { FeedbackBanner } from "@/components/feedback/feedback-banner";
import { LessonShell } from "@/components/layout/lesson-shell";
import { StickyBottomAction } from "@/components/layout/sticky-bottom-action";
import { BreathingReset } from "@/components/lesson/breathing-reset";
import { ExerciseRenderer } from "@/components/lesson/exercise-renderer";
import { LessonCardWrapper } from "@/components/lesson/lesson-card-wrapper";
import { LessonProgressBar } from "@/components/lesson/progress-bar";
import { FloatingBackground } from "@/components/motion/floating-background";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Container } from "@/components/ui/container";
import {
  APP_ROUTES,
  BREATH_RESET_AFTER_INDICES,
  sessionMicrocopy,
  STORAGE_KEYS,
} from "@/constants";
import { dailyRLesson } from "@/data/daily-lesson";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import type { Exercise } from "@/types/lesson";

function readStartIndex(): number {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEYS.session);
    const n = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n >= 0 && n < dailyRLesson.exercises.length ? n : 0;
  } catch {
    return 0;
  }
}

function defaultCanContinue(exercise: Exercise): boolean {
  switch (exercise.type) {
    case "select-word":
    case "confidence":
      return false;
    default:
      return true;
  }
}

function createStepState(exercise: Exercise) {
  return {
    canContinue: defaultCanContinue(exercise),
    practiced: false,
    encouragement: null as string | null,
  };
}

function needsBreathReset(completedIndex: number): boolean {
  return (BREATH_RESET_AFTER_INDICES as readonly number[]).includes(completedIndex);
}

export function LessonSession() {
  const router = useRouter();
  const { saveSessionIndex, resetSession } = useLessonProgress();
  const exercises = dailyRLesson.exercises;

  const [index, setIndex] = useState(readStartIndex);
  const [step, setStep] = useState(() => createStepState(exercises[readStartIndex()]!));
  const [showBreathReset, setShowBreathReset] = useState(false);
  const pendingIndexRef = useRef<number | null>(null);

  const exercise = exercises[index]!;
  const isLast = index >= exercises.length - 1;

  const applyExercise = useCallback(
    (nextIndex: number) => {
      setIndex(nextIndex);
      setStep(createStepState(exercises[nextIndex]!));
      saveSessionIndex(nextIndex);
    },
    [exercises, saveSessionIndex],
  );

  const advanceToNext = useCallback(() => {
    if (isLast) {
      resetSession();
      router.push(APP_ROUTES.lessonComplete);
      return;
    }

    const nextIndex = index + 1;

    if (needsBreathReset(index)) {
      pendingIndexRef.current = nextIndex;
      setShowBreathReset(true);
      return;
    }

    applyExercise(nextIndex);
  }, [applyExercise, index, isLast, resetSession, router]);

  const handleBreathComplete = useCallback(() => {
    setShowBreathReset(false);
    const next = pendingIndexRef.current;
    pendingIndexRef.current = null;
    if (next !== null) {
      applyExercise(next);
    }
  }, [applyExercise]);

  const handleContinue = () => {
    if (exercise.type === "listen-repeat" && !step.practiced) {
      setStep({
        ...step,
        practiced: true,
        encouragement: "Great tongue placement! Keep that gentle curl.",
      });
      return;
    }
    advanceToNext();
  };

  const primaryLabel =
    exercise.type === "listen-repeat" && !step.practiced
      ? "I practiced it"
      : isLast
        ? "Complete lesson"
        : "Continue";

  return (
    <LessonShell>
      <FloatingBackground />
      <BreathingReset open={showBreathReset} onComplete={handleBreathComplete} />

      <Container className="relative z-10 flex flex-1 flex-col gap-5 py-4">
        <div className="flex items-center gap-2">
          <IconButton
            aria-label="Go back"
            onClick={() => router.push(APP_ROUTES.lessonIntro)}
            size="small"
            className="!text-muted"
          >
            <ArrowBackRoundedIcon />
          </IconButton>
          <Typography variant="body2" className="text-support flex-1 truncate">
            {dailyRLesson.title}
          </Typography>
        </div>

        <LessonProgressBar current={index + 1} total={exercises.length} />

        <LessonCardWrapper exerciseKey={exercise.id} className="flex-1">
          <ExerciseRenderer
            exercise={exercise}
            onSelectAnswered={() => setStep((s) => ({ ...s, canContinue: true }))}
            onConfidenceSelect={() =>
              setStep({
                ...step,
                canContinue: true,
                encouragement: "Thank you for checking in with yourself.",
              })
            }
          />
        </LessonCardWrapper>

        {step.encouragement ? (
          <FeedbackBanner visible message={step.encouragement} tone="success" />
        ) : null}
      </Container>

      <StickyBottomAction hint={sessionMicrocopy.betweenSteps}>
        <AnimatedButton
          fullWidth
          size="large"
          disabled={!step.canContinue || showBreathReset}
          onClick={handleContinue}
        >
          {primaryLabel}
        </AnimatedButton>
      </StickyBottomAction>
    </LessonShell>
  );
}
