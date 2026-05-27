"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";

import { floatVariants } from "@/components/motion/motion-presets";
import type { CoachingExercise } from "@/types/lesson";

type CoachingCardProps = {
  exercise: CoachingExercise;
};

export function CoachingCard({ exercise }: CoachingCardProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-4">
        <motion.div
          variants={floatVariants}
          animate="animate"
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-secondary/20 to-primary/20 text-2xl"
          aria-hidden
        >
          👩‍⚕️
        </motion.div>
        <div>
          <Typography variant="overline" color="secondary" className="text-label!">
            Gentle coaching · {exercise.coachName}
          </Typography>
          <Typography variant="h3" component="p" className="text-display! mt-1 leading-snug">
            {exercise.message}
          </Typography>
        </div>
      </div>

      <div className="rounded-2xl border border-primary/20 bg-primary/6 px-4 py-4">
        <Typography variant="body1" className="leading-relaxed text-foreground">
          {exercise.tip}
        </Typography>
      </div>

      <Typography variant="body2" color="text.secondary" className="text-center">
        Small adjustments add up — you&apos;re doing meaningful work.
      </Typography>
    </div>
  );
}
