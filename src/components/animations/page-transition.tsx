"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { fadeInUp, motionTransition } from "@/components/animations/motion-presets";
import { cn } from "@/utils";

type PageTransitionProps = {
  children: React.ReactNode;
  className?: string;
};

export function PageTransition({ children, className }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        variants={fadeInUp}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={motionTransition}
        className={cn("flex flex-1 flex-col", className)}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
