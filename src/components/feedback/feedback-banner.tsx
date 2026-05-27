"use client";

import { AnimatePresence, motion } from "framer-motion";

import { calmTransition, feedbackPulseVariants } from "@/components/motion/motion-presets";
import type { FeedbackTone } from "@/types/lesson";
import { cn } from "@/utils";

const toneStyles: Record<FeedbackTone, string> = {
  success:
    "border-primary/25 bg-primary/10 text-primary-light shadow-[0_0_24px_-6px_var(--glow-primary)]",
  encourage:
    "border-secondary/30 bg-secondary/10 text-secondary shadow-[0_0_24px_-6px_var(--glow-secondary)]",
  neutral: "border-white/8 bg-white/5 text-muted",
};

const toneEmoji: Record<FeedbackTone, string> = {
  success: "✨",
  encourage: "💙",
  neutral: "🌿",
};

type FeedbackBannerProps = {
  message: string;
  tone?: FeedbackTone;
  visible: boolean;
  className?: string;
};

export function FeedbackBanner({
  message,
  tone = "encourage",
  visible,
  className,
}: FeedbackBannerProps) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          variants={feedbackPulseVariants}
          initial="initial"
          animate="animate"
          exit={{ opacity: 0, y: -4 }}
          transition={calmTransition}
          role="status"
          aria-live="polite"
          className={cn(
            "rounded-2xl border px-4 py-3.5 text-sm font-medium leading-relaxed backdrop-blur-sm",
            toneStyles[tone],
            className,
          )}
        >
          <span className="mr-2" aria-hidden>
            {toneEmoji[tone]}
          </span>
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
