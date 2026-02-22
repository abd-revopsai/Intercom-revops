"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label for screen readers (required for icon-only buttons) */
  "aria-label": string;
  /** Visual variant */
  variant?: "ghost" | "subtle" | "filled";
  /** Button size */
  size?: "sm" | "md" | "lg";
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = "ghost",
      size = "md",
      children,
      ...props
    },
    ref
  ) => {
    const sizes = {
      sm: "w-6 h-6",
      md: "w-8 h-8",
      lg: "w-10 h-10",
    };

    const variants = {
      ghost: "bg-transparent hover:bg-[#f0f1ef]",
      subtle: "bg-[#f8f8f7] hover:bg-[#f0f1ef]",
      filled: "bg-[#f0f1ef] hover:bg-[#e5e6e3]",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center border-none rounded-full cursor-pointer transition-colors duration-150",
          "text-[#6b6b6b] hover:text-[#1a1a1a]",
          "[&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0",
          sizes[size],
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";

export { IconButton };
