import type { Transition, Variants } from "framer-motion";

export const calmTransition: Transition = {
  duration: 0.38,
  ease: [0.25, 0.1, 0.25, 1],
};

export const cardTransition: Transition = {
  duration: 0.36,
  ease: [0.22, 0.03, 0.26, 1],
};

export const gentleSpring: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 32,
};

export const screenVariants: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: calmTransition },
};

export const cardVariants: Variants = {
  initial: { opacity: 0, y: 20, scale: 0.98, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, scale: 0.98, filter: "blur(4px)" },
};

export const scaleTap = { scale: 0.96 };
export const scaleHover = { scale: 1.015 };

export const breatheVariants: Variants = {
  animate: {
    scale: [1, 1.06, 1],
    opacity: [0.88, 1, 0.88],
    transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
  },
};

export const breatheSlowVariants: Variants = {
  animate: {
    scale: [1, 1.12, 1],
    opacity: [0.5, 0.75, 0.5],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
};

export const floatVariants: Variants = {
  animate: {
    y: [0, -10, 0],
    x: [0, 4, 0],
    transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
  },
};

export const pulseRingVariants: Variants = {
  animate: {
    scale: [1, 1.5],
    opacity: [0.5, 0],
    transition: { duration: 1.8, repeat: Infinity, ease: "easeOut" },
  },
};

export const feedbackPulseVariants: Variants = {
  initial: { scale: 0.96, opacity: 0 },
  animate: {
    scale: 1,
    opacity: 1,
    transition: gentleSpring,
  },
};
