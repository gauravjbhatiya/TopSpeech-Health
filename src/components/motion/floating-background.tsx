"use client";

import { motion } from "framer-motion";

import { breatheSlowVariants, floatVariants } from "@/components/motion/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/utils";

type FloatingBackgroundProps = {
  className?: string;
};

export function FloatingBackground({ className }: FloatingBackgroundProps) {
  const reduced = useReducedMotion();

  return (
    <div
      aria-hidden
      className={cn(
        "ambient-grain pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-linear-to-b from-primary/10 via-background to-secondary/8" />
      {!reduced && (
        <>
          <motion.div
            variants={breatheSlowVariants}
            animate="animate"
            className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-primary/18 blur-[80px]"
          />
          <motion.div
            variants={floatVariants}
            animate="animate"
            transition={{ delay: 1.5 }}
            className="absolute top-[28%] -left-24 h-56 w-56 rounded-full bg-secondary/14 blur-[70px]"
          />
          <motion.div
            variants={breatheSlowVariants}
            animate="animate"
            transition={{ delay: 3 }}
            className="absolute -bottom-8 right-0 h-48 w-48 rounded-full bg-primary-light/16 blur-[60px]"
          />
          <motion.div
            variants={floatVariants}
            animate="animate"
            transition={{ delay: 2.2 }}
            className="absolute top-[55%] left-[20%] h-32 w-32 rounded-full bg-secondary/10 blur-[50px]"
          />
        </>
      )}
    </div>
  );
}
