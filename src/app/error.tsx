"use client";

import Typography from "@mui/material/Typography";

import { AppButton } from "@/components/ui/app-button";
import { Container } from "@/components/ui/container";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <Container className="flex flex-col gap-4 py-16 text-center">
      <Typography variant="h2" component="h1">
        Something went wrong
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {error.message || "An unexpected error occurred."}
      </Typography>
      <AppButton onClick={reset} className="mx-auto mt-2">
        Try again
      </AppButton>
    </Container>
  );
}
