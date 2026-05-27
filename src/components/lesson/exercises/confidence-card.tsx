"use client";

import Typography from "@mui/material/Typography";
import { useState } from "react";

import { EmotionSelector } from "@/components/lesson/emotion-selector";
import type { ConfidenceExercise } from "@/types/lesson";

type ConfidenceCardProps = {
  exercise: ConfidenceExercise;
  onSelect?: (id: string) => void;
};

export function ConfidenceCard({ exercise, onSelect }: ConfidenceCardProps) {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <Typography variant="h3" component="h2" className="text-display!">
          {exercise.prompt}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-2 leading-relaxed">
          {exercise.subtitle}
        </Typography>
      </div>

      <EmotionSelector
        options={exercise.options}
        value={value}
        onChange={(id) => {
          setValue(id);
          onSelect?.(id);
        }}
      />

      {value ? (
        <Typography variant="body2" color="primary" className="text-center font-medium">
          Thank you for sharing — every feeling is valid on this journey.
        </Typography>
      ) : null}
    </div>
  );
}
