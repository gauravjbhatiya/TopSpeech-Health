import Link from "next/link";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { env } from "@/lib/env";
import { cn } from "@/utils";

type AppHeaderProps = {
  className?: string;
};

export function AppHeader({ className }: AppHeaderProps) {
  return (
    <div className={cn("flex w-full items-center justify-between gap-3", className)}>
      <Link href="/" className="text-display text-lg text-foreground no-underline">
        {env.app.name}
      </Link>
      <ThemeToggle />
    </div>
  );
}
