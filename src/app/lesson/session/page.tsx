"use client";

import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import dynamic from "next/dynamic";

import { Container } from "@/components/ui/container";

function SessionLoading() {
  return (
    <Container className="flex flex-col gap-4 py-8">
      <Skeleton variant="rounded" height={24} width="60%" />
      <Skeleton variant="rounded" height={8} width="100%" />
      <Stack spacing={2} className="mt-4">
        <Skeleton variant="rounded" height={280} />
        <Skeleton variant="rounded" height={52} />
      </Stack>
    </Container>
  );
}

const LessonSession = dynamic(
  () => import("@/features/lesson/lesson-session").then((m) => m.LessonSession),
  { ssr: false, loading: () => <SessionLoading /> },
);

export default function LessonSessionPage() {
  return <LessonSession />;
}
