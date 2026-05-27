"use client";

import { motion } from "framer-motion";

import { staggerItem } from "@/components/motion/motion-presets";
import { cn } from "@/utils";

type RewardBadgeProps = {
  icon: string;
  label: string;
  value: React.ReactNode;
  className?: string;
};

export function RewardBadge({ icon, label, value, className }: RewardBadgeProps) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "elevated-card flex flex-col items-center gap-1.5 px-5 py-5",
        className,
      )}
    >
      <span className="text-2xl" aria-hidden>
        {icon}
      </span>
      <div className="text-display text-2xl font-semibold text-primary-light">{value}</div>
      <span className="text-label">{label}</span>
    </motion.div>
  );
}
