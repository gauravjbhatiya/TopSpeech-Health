"use client";

import { motion } from "framer-motion";

import { calmTransition, screenVariants } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

type ScreenTransitionProps = {
  children: React.ReactNode;
  className?: string;
};

export function ScreenTransition({ children, className }: ScreenTransitionProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={cn("flex flex-1 flex-col", className)}>{children}</div>;
  }

  return (
    <motion.div
      variants={screenVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={calmTransition}
      className={cn("flex flex-1 flex-col", className)}
    >
      {children}
    </motion.div>
  );
}
