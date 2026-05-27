"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";

import { AudioButton } from "@/components/lesson/audio-button";
import { breatheVariants } from "@/components/motion/motion-presets";
import type { ListenRepeatExercise } from "@/types/lesson";

type ListenRepeatCardProps = {
  exercise: ListenRepeatExercise;
};

export function ListenRepeatCard({ exercise }: ListenRepeatCardProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <Typography variant="overline" color="primary" className="text-label!">
          Listen & repeat
        </Typography>
        <motion.div variants={breatheVariants} animate="animate" className="mt-5">
          <Typography
            variant="h2"
            component="p"
            className="text-display! text-center text-[2.5rem]! text-foreground-bright"
          >
            {exercise.word}
          </Typography>
        </motion.div>
      </div>

      <AudioButton label={exercise.word} />

      <Typography variant="body2" className="text-support text-center leading-relaxed">
        {exercise.hint}
      </Typography>
      <p className="text-center text-xs font-medium text-primary/80">
        {exercise.encouragement}
      </p>
    </div>
  );
}
