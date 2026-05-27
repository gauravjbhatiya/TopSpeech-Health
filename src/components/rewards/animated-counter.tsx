"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

type AnimatedCounterProps = {
  value: number;
  prefix?: string;
  className?: string;
};

export function AnimatedCounter({ value, prefix = "", className }: AnimatedCounterProps) {
  const reduced = useReducedMotion();
  const spring = useSpring(0, { stiffness: 80, damping: 20 });
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v)}`);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  if (reduced) {
    return <span className={className}>{prefix}{value}</span>;
  }

  return <motion.span className={className}>{display}</motion.span>;
}
