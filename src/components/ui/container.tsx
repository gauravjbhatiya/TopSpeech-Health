import { cn } from "@/utils";

const maxWidthMap = {
  app: "max-w-[var(--max-width-app)]",
  content: "max-w-[var(--max-width-content)]",
  full: "max-w-none",
} as const;

type ContainerProps = React.ComponentProps<"div"> & {
  size?: keyof typeof maxWidthMap;
  center?: boolean;
};

export function Container({
  size = "app",
  center = true,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "w-full px-4 sm:px-6",
        maxWidthMap[size],
        center && "mx-auto",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
