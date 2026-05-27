"use client";

import type { Exercise } from "@/types/lesson";

import { CoachingCard } from "./exercises/coaching-card";
import { ConfidenceCard } from "./exercises/confidence-card";
import { ListenRepeatCard } from "./exercises/listen-repeat-card";
import { MirrorCard } from "./exercises/mirror-card";
import { SelectWordCard } from "./exercises/select-word-card";

type ExerciseRendererProps = {
  exercise: Exercise;
  onSelectAnswered?: (correct: boolean) => void;
  onConfidenceSelect?: (id: string) => void;
};

export function ExerciseRenderer({
  exercise,
  onSelectAnswered,
  onConfidenceSelect,
}: ExerciseRendererProps) {
  switch (exercise.type) {
    case "listen-repeat":
      return <ListenRepeatCard exercise={exercise} />;
    case "select-word":
      return <SelectWordCard exercise={exercise} onAnswered={onSelectAnswered} />;
    case "mirror":
      return <MirrorCard exercise={exercise} />;
    case "confidence":
      return <ConfidenceCard exercise={exercise} onSelect={onConfidenceSelect} />;
    case "coaching":
      return <CoachingCard exercise={exercise} />;
    default:
      return null;
  }
}
