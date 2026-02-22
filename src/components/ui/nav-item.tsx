"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NavItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Icon element to display */
  icon: React.ReactNode;
  /** Label text */
  label: string;
  /** Optional count/badge to display on the right */
  count?: number;
  /** Whether this item is currently active */
  isActive?: boolean;
  /** Keyboard shortcut to display (e.g., ["⌘", "K"]) */
  shortcut?: string[];
  /** Click handler */
  onClick?: () => void;
}

const NavItem = React.forwardRef<HTMLDivElement, NavItemProps>(
  (
    {
      className,
      icon,
      label,
      count,
      isActive,
      shortcut,
      onClick,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-current={isActive ? "page" : undefined}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.();
          }
        }}
        className={cn(
          "flex items-center justify-between px-3 py-1 rounded-lg text-[#1a1a1a] text-sm h-8 cursor-pointer transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
          isActive
            ? "bg-white shadow-active font-semibold"
            : "hover:bg-[#f0f1ef] font-normal",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <span
            className="flex items-center justify-center w-4 h-4 shrink-0 text-[#1a1a1a] [&_svg]:w-4 [&_svg]:h-4"
            aria-hidden="true"
          >
            {icon}
          </span>
          <span className="whitespace-nowrap overflow-hidden text-ellipsis leading-5">
            {label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {shortcut && (
            <div className="flex items-center gap-0.5">
              {shortcut.map((key, i) => (
                <kbd
                  key={i}
                  className="flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-black/[0.06] rounded text-[11px] font-medium text-[#6b6b6b]"
                >
                  {key}
                </kbd>
              ))}
            </div>
          )}
          {count !== undefined && (
            <span className="text-sm text-[#646462] font-normal shrink-0">
              {count}
            </span>
          )}
        </div>
      </div>
    );
  }
);

NavItem.displayName = "NavItem";

export { NavItem };
