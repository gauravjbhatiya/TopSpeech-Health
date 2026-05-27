"use client";

import { AnimatePresence, motion } from "framer-motion";

import { cardTransition, cardVariants } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

type LessonCardWrapperProps = {
  exerciseKey: string;
  children: React.ReactNode;
  className?: string;
};

export function LessonCardWrapper({
  exerciseKey,
  children,
  className,
}: LessonCardWrapperProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={cn("elevated-card p-5", className)}>{children}</div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={exerciseKey}
        variants={cardVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={cardTransition}
        className={cn("elevated-card p-5", className)}
      >
        {children}
      </motion.article>
    </AnimatePresence>
  );
}
