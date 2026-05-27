import { cn } from "@/utils";

type LessonShellProps = {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
};

export function LessonShell({ children, className, gradient = true }: LessonShellProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-[100dvh] flex-1 flex-col",
        gradient && "bg-background",
        className,
      )}
    >
      {children}
    </div>
  );
}
