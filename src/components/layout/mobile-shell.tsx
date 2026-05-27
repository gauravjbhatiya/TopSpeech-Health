type MobileShellProps = {
  children: React.ReactNode;
};

export function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="mobile-shell-outer">
      <div className="mobile-shell-inner flex flex-col">{children}</div>
    </div>
  );
}
