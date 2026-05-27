"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useState } from "react";

import { FeedbackBanner } from "@/components/feedback/feedback-banner";
import { FeedbackCheck } from "@/components/lesson/audio-button";
import { gentleSpring } from "@/components/motion/motion-presets";
import type { SelectWordExercise } from "@/types/lesson";
import { cn } from "@/utils";

type SelectWordCardProps = {
  exercise: SelectWordExercise;
  onAnswered?: (correct: boolean) => void;
};

export function SelectWordCard({ exercise, onAnswered }: SelectWordCardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    message: string;
    tone: "success" | "encourage";
  } | null>(null);

  const handleSelect = (id: string) => {
    if (selected) return;
    setSelected(id);
    const correct = id === exercise.correctId;
    setFeedback({
      message: correct ? exercise.correctFeedback : exercise.retryFeedback,
      tone: correct ? "success" : "encourage",
    });
    onAnswered?.(correct);
  };

  return (
    <div className="flex flex-col gap-5">
      <Typography variant="h3" component="h2" className="text-display! leading-snug">
        {exercise.prompt}
      </Typography>
      <p className="text-support -mt-2 text-sm">Precision matters more than speed.</p>

      <div className="flex flex-col gap-2.5" role="listbox" aria-label="Word choices">
        {exercise.options.map((opt) => {
          const isSelected = selected === opt.id;
          const isCorrect = opt.id === exercise.correctId;
          const showResult = selected !== null;

          return (
            <motion.button
              key={opt.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              disabled={selected !== null && !isSelected}
              onClick={() => handleSelect(opt.id)}
              whileTap={{ scale: 0.98 }}
              transition={gentleSpring}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-4 py-4 text-left text-base font-medium transition-all duration-300",
                !showResult &&
                  "border-white/8 bg-surface-elevated/50 hover:border-primary/25 hover:bg-primary/5",
                showResult &&
                  isSelected &&
                  isCorrect &&
                  "border-primary/40 bg-primary/12 text-foreground-bright shadow-[0_0_20px_-6px_var(--glow-primary)]",
                showResult &&
                  isSelected &&
                  !isCorrect &&
                  "border-secondary/35 bg-secondary/10 shadow-[0_0_20px_-6px_var(--glow-secondary)]",
                showResult && !isSelected && "border-white/5 opacity-50",
              )}
            >
              {showResult && isSelected && isCorrect ? <FeedbackCheck /> : null}
              {opt.label}
            </motion.button>
          );
        })}
      </div>

      <FeedbackBanner
        visible={!!feedback}
        message={feedback?.message ?? ""}
        tone={feedback?.tone ?? "encourage"}
      />
    </div>
  );
}
