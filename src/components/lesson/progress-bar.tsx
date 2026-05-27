"use client";

import { motion } from "framer-motion";

import { cardTransition } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

type LessonProgressBarProps = {
  current: number;
  total: number;
  className?: string;
};

export function LessonProgressBar({ current, total, className }: LessonProgressBarProps) {
  const reduced = useReducedMotion();
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between text-label">
        <span>Progress</span>
        <span className="tabular-nums">
          {current} of {total}
        </span>
      </div>
      <div
        className="relative h-2.5 overflow-hidden rounded-full bg-primary/12 shadow-inner"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className={cn(
            "relative h-full overflow-hidden rounded-full",
            "bg-linear-to-r from-primary-dark via-primary to-primary-light",
            !reduced && pct > 0 && "progress-shimmer",
          )}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={cardTransition}
        />
      </div>
    </div>
  );
}
