"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { breatheSlowVariants, calmTransition } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

const PHASES = [
  { text: "Inhale…", duration: 1200 },
  { text: "Exhale…", duration: 1200 },
  { text: "Ready for the next sound?", duration: 900 },
] as const;

type BreathingResetProps = {
  open: boolean;
  onComplete: () => void;
};

type OverlayProps = {
  onComplete: () => void;
};

function BreathingResetOverlay({ onComplete }: OverlayProps) {
  const reduced = useReducedMotion();
  const [phaseIndex, setPhaseIndex] = useState(0);

  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(onComplete, 800);
      return () => window.clearTimeout(t);
    }

    const phase = PHASES[phaseIndex];
    if (!phase) {
      onComplete();
      return;
    }

    const t = window.setTimeout(() => {
      if (phaseIndex >= PHASES.length - 1) {
        onComplete();
      } else {
        setPhaseIndex((i) => i + 1);
      }
    }, phase.duration);

    return () => window.clearTimeout(t);
  }, [phaseIndex, onComplete, reduced]);

  const currentText = PHASES[phaseIndex]?.text ?? "";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={calmTransition}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 backdrop-blur-md"
      role="dialog"
      aria-label="Breathing reset"
      aria-live="polite"
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={calmTransition}
        className={cn(
          "elevated-card mx-6 flex max-w-sm flex-col items-center gap-6 px-8 py-10 text-center",
        )}
      >
        <div className="relative flex h-28 w-28 items-center justify-center">
          {!reduced && (
            <>
              <motion.div
                variants={breatheSlowVariants}
                animate="animate"
                className="absolute inset-0 rounded-full bg-primary/25 blur-md"
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-2 rounded-full border border-primary/30"
              />
            </>
          )}
          <motion.div
            animate={reduced ? undefined : { scale: [1, 1.08, 1] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative h-16 w-16 rounded-full bg-linear-to-br from-primary/40 to-primary-light/30 shadow-[0_0_40px_-4px_var(--glow-primary)]"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentText}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="text-display text-xl text-foreground-bright"
          >
            {currentText}
          </motion.p>
        </AnimatePresence>

        <p className="text-support text-sm">Take your time. Every attempt is progress.</p>
      </motion.div>
    </motion.div>
  );
}

export function BreathingReset({ open, onComplete }: BreathingResetProps) {
  return (
    <AnimatePresence>
      {open ? <BreathingResetOverlay key="breath-reset" onComplete={onComplete} /> : null}
    </AnimatePresence>
  );
}
