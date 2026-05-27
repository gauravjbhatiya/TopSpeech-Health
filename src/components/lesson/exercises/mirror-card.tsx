"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";

import { breatheVariants } from "@/components/motion/motion-presets";
import type { MirrorExercise } from "@/types/lesson";

type MirrorCardProps = {
  exercise: MirrorExercise;
};

export function MirrorCard({ exercise }: MirrorCardProps) {
  return (
    <div className="flex flex-col gap-6">
      <Typography variant="h3" component="h2" className="text-display!">
        {exercise.title}
      </Typography>

      <motion.div
        variants={breatheVariants}
        animate="animate"
        className="relative mx-auto flex h-48 w-48 items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary/20 to-secondary/20 blur-sm" />
        <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-primary/25 bg-linear-to-b from-paper to-primary/5 shadow-inner">
          <span className="text-5xl" aria-hidden>
            🙂
          </span>
          <span className="mt-2 text-xs font-medium text-muted">Mirror mode</span>
        </div>
      </motion.div>

      <div className="flex flex-col gap-4 rounded-2xl bg-primary/6 p-4">
        <div>
          <Typography variant="overline" color="primary" className="text-label!">
            Lips
          </Typography>
          <Typography variant="body2" color="text.secondary" className="mt-1 leading-relaxed">
            {exercise.mouthTip}
          </Typography>
        </div>
        <div>
          <Typography variant="overline" color="primary" className="text-label!">
            Tongue
          </Typography>
          <Typography variant="body2" color="text.secondary" className="mt-1 leading-relaxed">
            {exercise.tongueTip}
          </Typography>
        </div>
      </div>

      <Typography
        variant="body2"
        className="text-center italic text-muted"
        component="p"
      >
        {exercise.breathingCue}
      </Typography>
    </div>
  );
}
