"use client";

import MuiButton, { type ButtonProps as MuiButtonProps } from "@mui/material/Button";
import { forwardRef } from "react";

import { cn } from "@/utils";

export type AppButtonProps = MuiButtonProps & {
  fullWidth?: boolean;
};

export const AppButton = forwardRef<HTMLButtonElement, AppButtonProps>(
  function AppButton(
    { className, fullWidth, variant = "contained", color = "primary", ...props },
    ref,
  ) {
    const isPremium = variant === "contained" && color === "primary";

    return (
      <MuiButton
        ref={ref}
        variant={variant}
        color={color}
        fullWidth={fullWidth}
        className={cn(
          "min-h-[52px] touch-manipulation !rounded-2xl !text-base !font-semibold",
          isPremium && "btn-premium !text-white",
          variant === "outlined" &&
            "!border-primary/30 !text-primary hover:!border-primary/50 hover:!bg-primary/6",
          fullWidth && "w-full",
          className,
        )}
        data-transition="all"
        {...props}
      />
    );
  },
);
