"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

const COLORS = ["#5FA896", "#3D8B7A", "#6B9AE0", "#A8D4C8", "#7BC4B3"];

function buildPieces() {
  return Array.from({ length: 16 }, (_, i) => ({
    id: i,
    x: (((i * 47) % 100) / 100 - 0.5) * 220,
    delay: ((i * 13) % 10) * 0.06,
    color: COLORS[i % COLORS.length] ?? COLORS[0],
    size: 4 + (i % 5),
    yEnd: 80 + (i % 6) * 12,
    rotate: (i * 37) % 360,
  }));
}

const PIECES = buildPieces();

type ConfettiBurstProps = {
  active?: boolean;
};

export function ConfettiBurst({ active = true }: ConfettiBurstProps) {
  const reduced = useReducedMotion();
  const pieces = useMemo(() => PIECES, []);

  if (!active || reduced) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute left-1/2 top-[28%] rounded-full opacity-80"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [0, 0.7, 0],
            x: p.x,
            y: [0, p.yEnd],
            rotate: p.rotate,
          }}
          transition={{ duration: 2.4, delay: p.delay, ease: [0.25, 0.1, 0.25, 1] }}
        />
      ))}
    </div>
  );
}
