"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { LessonShell } from "@/components/layout/lesson-shell";
import { StickyBottomAction } from "@/components/layout/sticky-bottom-action";
import { FloatingBackground } from "@/components/motion/floating-background";
import { staggerContainer, staggerItem } from "@/components/motion/motion-presets";
import { ScreenTransition } from "@/components/motion/screen-transition";
import { AnimatedCounter } from "@/components/rewards/animated-counter";
import { ConfettiBurst } from "@/components/rewards/confetti-burst";
import { ProgressRing } from "@/components/rewards/progress-ring";
import { RewardBadge } from "@/components/rewards/reward-badge";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Container } from "@/components/ui/container";
import { APP_ROUTES } from "@/constants";
import { dailyRLesson } from "@/data/daily-lesson";
import { useLessonProgress } from "@/hooks/use-lesson-progress";

export function LessonCompleteScreen() {
  const router = useRouter();
  const { completeLesson, progress, hydrated } = useLessonProgress();
  const [rewards, setRewards] = useState<{
    newStreak: number;
    xpEarned: number;
  } | null>(null);
  const completedOnce = useRef(false);

  const emotionalLine = useMemo(() => {
    const msgs = dailyRLesson.completionMessages;
    return msgs[progress.lessonsCompleted % msgs.length]!;
  }, [progress.lessonsCompleted]);

  useEffect(() => {
    if (completedOnce.current) return;
    completedOnce.current = true;
    setRewards(completeLesson(dailyRLesson.xpReward));
  }, [completeLesson]);

  const streak = rewards?.newStreak ?? progress.streak;
  const xp = rewards?.xpEarned ?? dailyRLesson.xpReward;

  return (
    <LessonShell>
      <FloatingBackground />
      <ConfettiBurst active={hydrated} />
      <ScreenTransition className="relative z-10">
        <Container className="flex flex-1 flex-col items-center gap-7 py-10 text-center">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="flex w-full flex-col items-center gap-7"
          >
            <motion.div variants={staggerItem} className="relative">
              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ProgressRing progress={100} size={136} />
              </motion.div>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.3, stiffness: 260, damping: 20 }}
                className="absolute inset-0 flex items-center justify-center text-4xl"
                aria-hidden
              >
                ✨
              </motion.span>
            </motion.div>

            <motion.div variants={staggerItem}>
              <Typography variant="h1" component="h1" className="text-hero! text-[2rem]!">
                Lesson complete
              </Typography>
              <Typography
                variant="body1"
                className="text-body-lg! mt-4 max-w-xs leading-relaxed"
              >
                {dailyRLesson.completionSummary}
              </Typography>
              <Typography variant="body2" color="primary" className="mt-3 font-medium">
                {emotionalLine}
              </Typography>
            </motion.div>

            <motion.div variants={staggerItem} className="grid w-full grid-cols-2 gap-3">
              <RewardBadge
                icon="⭐"
                label="XP earned"
                value={
                  <AnimatedCounter
                    value={xp}
                    prefix="+"
                    className="text-display text-2xl font-semibold text-primary-light"
                  />
                }
              />
              <RewardBadge
                icon="🔥"
                label="Day streak"
                value={
                  <AnimatedCounter
                    value={streak}
                    className="text-display text-2xl font-semibold text-primary-light"
                  />
                }
              />
            </motion.div>

            <motion.div variants={staggerItem}>
              <Typography variant="body2" className="text-support font-medium">
                See you tomorrow for another gentle session.
              </Typography>
            </motion.div>
          </motion.div>
        </Container>
      </ScreenTransition>

      <StickyBottomAction hint="You showed up for yourself today.">
        <AnimatedButton fullWidth size="large" onClick={() => router.push(APP_ROUTES.home)}>
          Back to home
        </AnimatedButton>
      </StickyBottomAction>
    </LessonShell>
  );
}
