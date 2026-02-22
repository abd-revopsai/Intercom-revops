"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Initials to display when no image */
  initials?: string;
  /** Background color for initials avatar */
  color?: string;
  /** Image URL */
  src?: string;
  /** Alt text for image */
  alt?: string;
  /** Avatar size */
  size?: "xs" | "sm" | "md" | "lg";
  /** Show status indicator */
  status?: "online" | "away" | "offline";
  /** Whether avatar is for showing a reply icon */
  showReplyIcon?: boolean;
}

const sizes = {
  xs: "w-4 h-4 text-[6px]",
  sm: "w-5 h-5 text-[8px]",
  md: "w-6 h-6 text-[9px]",
  lg: "w-8 h-8 text-xs",
};

const statusColors = {
  online: "bg-green-500",
  away: "bg-[#f5a623]",
  offline: "bg-gray-400",
};

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      initials,
      color = "#e0e0e0",
      src,
      alt,
      size = "md",
      status,
      showReplyIcon,
      ...props
    },
    ref
  ) => {
    if (src) {
      return (
        <div ref={ref} className={cn("relative shrink-0", className)} {...props}>
          <img
            src={src}
            alt={alt || initials || "Avatar"}
            className={cn(
              "rounded-full object-cover",
              sizes[size]
            )}
          />
          {status && (
            <span
              className={cn(
                "absolute bottom-0 right-0 w-2 h-2 rounded-full border-2 border-white",
                statusColors[status]
              )}
              aria-label={`Status: ${status}`}
            />
          )}
        </div>
      );
    }

    if (showReplyIcon) {
      return (
        <div
          ref={ref}
          className={cn(
            "rounded-full flex items-center justify-center shrink-0 bg-[#f0f0f0] text-[#6b6b6b]",
            sizes[size],
            className
          )}
          role="img"
          aria-label="Reply"
          {...props}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.598 5.013a.144.144 0 0 1 .202.134V6.3a.5.5 0 0 0 .5.5c.667 0 2.013.005 3.3.822.984.624 1.99 1.76 2.595 3.876-1.02-.983-2.185-1.516-3.205-1.799a8.74 8.74 0 0 0-1.921-.306 7.404 7.404 0 0 0-.798.008h-.013l-.005.001h-.001L7.3 9.9l-.05-.498a.5.5 0 0 0-.45.498v1.153a.144.144 0 0 1-.202.134L2.614 8.254a.144.144 0 0 1 0-.268l3.984-2.973Z" />
          </svg>
        </div>
      );
    }

    return (
      <div ref={ref} className={cn("relative shrink-0", className)} {...props}>
        <div
          className={cn(
            "rounded-full flex items-center justify-center font-semibold text-white",
            sizes[size]
          )}
          style={{ backgroundColor: color }}
          role="img"
          aria-label={alt || initials || "Avatar"}
        >
          {initials}
        </div>
        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 w-2 h-2 rounded-full border-2 border-white",
              statusColors[status]
            )}
            aria-label={`Status: ${status}`}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export { Avatar };
