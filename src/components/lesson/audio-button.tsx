"use client";

import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import { motion } from "framer-motion";
import { useCallback, useState } from "react";

import { breatheVariants, pulseRingVariants } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

type AudioButtonProps = {
  label: string;
  onPlay?: () => void;
  className?: string;
};

export function AudioButton({ label, onPlay, className }: AudioButtonProps) {
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  const handlePlay = useCallback(() => {
    setPlaying(true);
    onPlay?.();
    window.setTimeout(() => setPlaying(false), 1600);
  }, [onPlay]);

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <button
        type="button"
        onClick={handlePlay}
        aria-label={`Play pronunciation for ${label}`}
        aria-pressed={playing}
        className={cn(
          "relative flex h-28 w-28 items-center justify-center rounded-full",
          "bg-linear-to-br from-primary-light via-primary to-primary-dark text-white",
          "shadow-[0_0_0_1px_rgba(255,255,255,0.15)_inset,0_16px_48px_-8px_var(--glow-primary)]",
          "transition-shadow duration-300",
          playing && "shadow-[0_0_0_1px_rgba(255,255,255,0.2)_inset,0_0_48px_-4px_var(--glow-primary)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        )}
      >
        {!reduced && playing && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                variants={pulseRingVariants}
                animate="animate"
                transition={{ delay: i * 0.35 }}
                className="absolute inset-0 rounded-full border-2 border-primary-light/50"
              />
            ))}
            <motion.span
              variants={breatheVariants}
              animate="animate"
              className="absolute inset-0 rounded-full bg-white/10"
            />
          </>
        )}

        <motion.span
          animate={playing && !reduced ? { scale: [1, 1.08, 1] } : { scale: 1 }}
          transition={{ duration: 0.6, repeat: playing ? Infinity : 0 }}
        >
          <VolumeUpRoundedIcon sx={{ fontSize: 44 }} />
        </motion.span>
      </button>
      <span className="text-label text-primary">
        {playing ? "Listening…" : "Tap to listen"}
      </span>
    </div>
  );
}

export function FeedbackCheck({ className }: { className?: string }) {
  return (
    <motion.span
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={className}
      aria-hidden
    >
      <CheckCircleOutlineRoundedIcon className="text-primary-light" sx={{ fontSize: 22 }} />
    </motion.span>
  );
}
