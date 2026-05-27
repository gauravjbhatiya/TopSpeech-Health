"use client";

import Link from "next/link";

import { AppButton, type AppButtonProps } from "@/components/ui/app-button";

type LinkButtonProps = Omit<AppButtonProps, "href" | "component"> & {
  href: string;
};

// Next 16 won't pass Link from a server component into MUI's component prop.
export function LinkButton({ href, children, ...props }: LinkButtonProps) {
  return (
    <AppButton component={Link} href={href} {...props}>
      {children}
    </AppButton>
  );
}
