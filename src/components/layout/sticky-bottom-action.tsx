"use client";

import { motion } from "framer-motion";

import { calmTransition } from "@/components/motion/motion-presets";
import { cn } from "@/utils";

type StickyBottomActionProps = {
  children: React.ReactNode;
  className?: string;
  hint?: string;
};

export function StickyBottomAction({ children, className, hint }: StickyBottomActionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={calmTransition}
      className={cn(
        "footer-glass sticky bottom-0 z-40 mt-auto px-4 pt-4",
        "pb-[max(1.25rem,var(--safe-bottom))]",
        className,
      )}
    >
      {hint ? (
        <p className="text-support mb-3 text-center text-xs">{hint}</p>
      ) : null}
      {children}
    </motion.div>
  );
}
