"use client";

import { motion } from "framer-motion";

import { gentleSpring } from "@/components/motion/motion-presets";
import { cn } from "@/utils";

type EmotionOption = {
  id: string;
  label: string;
  emoji: string;
};

type EmotionSelectorProps = {
  options: EmotionOption[];
  value: string | null;
  onChange: (id: string) => void;
};

export function EmotionSelector({ options, value, onChange }: EmotionSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3" role="radiogroup">
      {options.map((opt) => {
        const selected = value === opt.id;
        return (
          <motion.button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.id)}
            whileTap={{ scale: 0.97 }}
            animate={selected ? { scale: 1.02 } : { scale: 1 }}
            transition={gentleSpring}
            className={cn(
              "flex flex-col items-center gap-2 rounded-2xl border-2 px-4 py-5 text-center transition-colors",
              selected
                ? "border-primary bg-primary/10 shadow-[0_4px_20px_-6px_rgba(61,139,122,0.35)]"
                : "border-black/5 bg-paper hover:border-primary/25 dark:border-white/10",
            )}
          >
            <span className="text-2xl" aria-hidden>
              {opt.emoji}
            </span>
            <span className="text-sm font-semibold text-foreground">{opt.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
