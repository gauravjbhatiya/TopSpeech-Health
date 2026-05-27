import Typography from "@mui/material/Typography";

import { Container } from "@/components/ui/container";

export default function OfflinePage() {
  return (
    <Container className="flex flex-col gap-3 py-16 text-center">
      <Typography variant="h2" component="h1">
        You&apos;re offline
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Reconnect to sync progress. Cached lessons may still be available.
      </Typography>
    </Container>
  );
}
