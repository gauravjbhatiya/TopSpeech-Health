import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="flex flex-col gap-4 py-8">
      <Skeleton variant="rounded" height={40} width="70%" />
      <Skeleton variant="rounded" height={20} width="90%" />
      <Stack spacing={2} className="mt-4">
        <Skeleton variant="rounded" height={120} />
        <Skeleton variant="rounded" height={48} />
        <Skeleton variant="rounded" height={48} />
      </Stack>
    </Container>
  );
}
