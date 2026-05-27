import { Container } from "@/components/ui/container";
import { cn } from "@/utils";

type AppShellProps = {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

export function AppShell({ children, header, footer, className }: AppShellProps) {
  return (
    <div
      className={cn(
        "flex min-h-[100dvh] flex-col bg-background",
        className,
      )}
    >
      {header ? (
        <header className="sticky top-0 z-50 border-b border-black/5 bg-paper/80 backdrop-blur-md dark:border-white/10">
          <Container className="flex min-h-14 items-center justify-between py-2">
            {header}
          </Container>
        </header>
      ) : null}

      <main className="flex flex-1 flex-col">{children}</main>

      {footer ? (
        <footer className="border-t border-black/5 bg-paper pb-[var(--safe-bottom)] dark:border-white/10">
          <Container className="py-3">{footer}</Container>
        </footer>
      ) : null}
    </div>
  );
}
