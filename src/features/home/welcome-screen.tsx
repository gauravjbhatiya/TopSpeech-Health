"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMemo } from "react";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { LessonShell } from "@/components/layout/lesson-shell";
import { FloatingBackground } from "@/components/motion/floating-background";
import { staggerContainer, staggerItem } from "@/components/motion/motion-presets";
import { ScreenTransition } from "@/components/motion/screen-transition";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Container } from "@/components/ui/container";
import { APP_ROUTES, STORAGE_KEYS } from "@/constants";
import { dailyRLesson, encouragementMessages } from "@/data/daily-lesson";
import { useLessonProgress } from "@/hooks/use-lesson-progress";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function WelcomeScreen() {
  const router = useRouter();
  const { progress } = useLessonProgress();
  const subtitle = useMemo(() => {
    const dayIndex = new Date().getDate() % encouragementMessages.welcome.length;
    return encouragementMessages.welcome[dayIndex]!;
  }, []);

  const startLesson = () => {
    sessionStorage.setItem(STORAGE_KEYS.session, "0");
    router.push(APP_ROUTES.lessonIntro);
  };

  return (
    <LessonShell>
      <FloatingBackground />
      <ScreenTransition className="relative z-10">
        <Container className="flex flex-1 flex-col gap-8 py-6 pb-10">
          <div className="flex justify-end">
            <ThemeToggle />
          </div>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="flex flex-col gap-8"
          >
            <motion.div variants={staggerItem}>
              <Typography variant="overline" color="primary" className="text-label!">
                {getGreeting()}
              </Typography>
              <Typography
                variant="h1"
                component="h1"
                className="text-hero! mt-3 text-[2rem]! leading-[1.15]"
              >
                Ready for a
                <br />
                calm practice?
              </Typography>
              <Typography variant="body1" className="text-body-lg! mt-4 max-w-[90%]">
                {subtitle}
              </Typography>
            </motion.div>

            <motion.div variants={staggerItem}>
              <div className="glass-panel p-6">
                <Typography variant="overline" color="secondary" className="text-label!">
                  Today&apos;s lesson
                </Typography>
                <Typography variant="h2" component="h2" className="text-display! mt-3 text-2xl!">
                  {dailyRLesson.title}
                </Typography>
                <Typography variant="body2" className="text-support mt-2">
                  {dailyRLesson.estimatedMinutes} minute session · R sound focus
                </Typography>

                <div className="mt-6 flex items-center gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary-light shadow-[0_0_20px_-8px_var(--glow-primary)]"
                    aria-label={`${progress.streak} day streak`}
                  >
                    <span aria-hidden>🔥</span>
                    {progress.streak} day streak
                  </span>
                  <span className="text-support text-sm tabular-nums">
                    {progress.totalXp} XP
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-auto flex flex-col gap-3">
              <AnimatedButton fullWidth size="large" onClick={startLesson}>
                Start lesson
              </AnimatedButton>
              <Typography variant="caption" className="text-support text-center">
                Take your time · practice at your own pace
              </Typography>
            </motion.div>
          </motion.div>
        </Container>
      </ScreenTransition>
    </LessonShell>
  );
}
