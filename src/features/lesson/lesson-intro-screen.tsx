"use client";

import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { LessonShell } from "@/components/layout/lesson-shell";
import { StickyBottomAction } from "@/components/layout/sticky-bottom-action";
import { LessonProgressBar } from "@/components/lesson/progress-bar";
import { BreathingVisualization } from "@/components/motion/breathing-visualization";
import { FloatingBackground } from "@/components/motion/floating-background";
import { staggerContainer, staggerItem } from "@/components/motion/motion-presets";
import { ScreenTransition } from "@/components/motion/screen-transition";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Container } from "@/components/ui/container";
import { APP_ROUTES } from "@/constants";
import { dailyRLesson } from "@/data/daily-lesson";

export function LessonIntroScreen() {
  const router = useRouter();
  const total = dailyRLesson.exercises.length;

  return (
    <LessonShell>
      <FloatingBackground />
      <ScreenTransition className="relative z-10">
        <Container className="flex flex-1 flex-col gap-6 py-6">
          <motion.div variants={staggerContainer} initial="initial" animate="animate">
            <motion.div variants={staggerItem}>
              <Typography variant="overline" color="primary" className="text-label!">
                Lesson intro
              </Typography>
              <Typography
                variant="h1"
                component="h1"
                className="text-hero! mt-3 text-[1.75rem]! leading-tight"
              >
                {dailyRLesson.objective}
              </Typography>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-8">
              <BreathingVisualization />
              <p className="text-support mt-3 text-center text-sm">
                Calm repetition · mindful speech rhythm
              </p>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-8 flex flex-col gap-4">
              <Typography variant="body1" className="text-body-lg! leading-relaxed">
                {dailyRLesson.introCopy}
              </Typography>
              <Typography variant="body2" className="text-support leading-relaxed">
                {dailyRLesson.introSupport}
              </Typography>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-10">
              <Typography variant="subtitle2" className="text-label mb-3">
                Preview · {total} gentle exercises
              </Typography>
              <LessonProgressBar current={0} total={total} />
            </motion.div>
          </motion.div>
        </Container>
      </ScreenTransition>

      <StickyBottomAction hint="Every attempt is progress.">
        <AnimatedButton
          fullWidth
          size="large"
          onClick={() => router.push(APP_ROUTES.lessonSession)}
        >
          Continue
        </AnimatedButton>
      </StickyBottomAction>
    </LessonShell>
  );
}
