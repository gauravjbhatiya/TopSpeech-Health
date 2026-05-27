"use client";

import { motion } from "framer-motion";

import { scaleHover, scaleTap } from "@/components/motion/motion-presets";
import { AppButton, type AppButtonProps } from "@/components/ui/app-button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function AnimatedButton(props: AppButtonProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <AppButton {...props} />;
  }

  return (
    <motion.div
      whileTap={scaleTap}
      whileHover={props.disabled ? undefined : scaleHover}
      className={props.fullWidth ? "w-full" : "inline-flex"}
    >
      <AppButton {...props} />
    </motion.div>
  );
}
