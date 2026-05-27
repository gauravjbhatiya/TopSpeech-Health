"use client";

import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";
import { motion } from "framer-motion";

import { breatheSlowVariants, calmTransition } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

type BreathingVisualizationProps = {
  className?: string;
  size?: "md" | "lg";
};

export function BreathingVisualization({
  className,
  size = "lg",
}: BreathingVisualizationProps) {
  const reduced = useReducedMotion();
  const dim = size === "lg" ? "h-52" : "h-40";

  return (
    <div
      className={cn(
        "elevated-card relative flex items-center justify-center overflow-hidden",
        dim,
        className,
      )}
      aria-hidden
    >
      <div className="absolute inset-0 bg-linear-to-b from-primary/8 via-transparent to-secondary/6" />

      {!reduced && (
        <>
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-primary/25"
              style={{ width: 80 + i * 36, height: 80 + i * 36 }}
              animate={{
                scale: [1, 1.18, 1],
                opacity: [0.35 - i * 0.08, 0.12, 0.35 - i * 0.08],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.6,
              }}
            />
          ))}
          <motion.div
            variants={breatheSlowVariants}
            animate="animate"
            className="absolute h-24 w-24 rounded-full bg-primary/20 blur-xl"
          />
        </>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={calmTransition}
        className="relative flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-primary/30 to-secondary/20 shadow-[0_0_32px_-4px_var(--glow-primary)]"
      >
        <RecordVoiceOverRoundedIcon
          className="text-primary-light"
          sx={{ fontSize: 36 }}
        />
      </motion.div>
    </div>
  );
}
