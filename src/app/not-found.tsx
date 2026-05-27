import Typography from "@mui/material/Typography";

import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/link-button";
import { APP_ROUTES } from "@/constants";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-4 py-20 text-center">
      <Typography variant="h2" component="h1">
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This lesson or page doesn&apos;t exist yet.
      </Typography>
      <LinkButton href={APP_ROUTES.home}>Back home</LinkButton>
    </Container>
  );
}
