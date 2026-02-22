"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// Chevron icon
const ChevronRightIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M6.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L8.94 8 6.22 5.28a.75.75 0 0 1 0-1.06Z" />
  </svg>
);

// Plus icon
const PlusIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2Z" />
  </svg>
);

export interface CollapsibleSectionProps {
  /** Section title */
  title: string;
  /** Content to show when expanded */
  children: React.ReactNode;
  /** Whether section is open by default */
  defaultOpen?: boolean;
  /** Callback when add button is clicked */
  onAdd?: () => void;
  /** Custom class name for the container */
  className?: string;
}

function CollapsibleSection({
  title,
  children,
  defaultOpen = false,
  onAdd,
  className,
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const contentId = React.useId();

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  };

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAdd?.();
  };

  const handleAddKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      onAdd?.();
    }
  };

  return (
    <div className={cn("mt-0", className)}>
      {/* Section Header */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        className={cn(
          "flex items-center justify-between px-3 py-1 cursor-pointer select-none rounded-lg transition-colors duration-150",
          "hover:bg-[#f0f1ef]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1"
        )}
      >
        <span className="text-[13px] font-semibold text-[#1a1a1a] leading-4">
          {title}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleAddClick}
            onKeyDown={handleAddKeyDown}
            aria-label={`Add to ${title}`}
            className={cn(
              "flex items-center justify-center w-7 h-7 border-none bg-[#f0f1ef] rounded-full text-[#6b6b6b] cursor-pointer transition-colors duration-150",
              "hover:bg-[#e5e6e3] hover:text-[#1a1a1a]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
            )}
          >
            <PlusIcon />
          </button>
          <span
            className={cn(
              "flex items-center justify-center text-[#6b6b6b] transition-transform duration-200",
              isOpen && "rotate-90"
            )}
            aria-hidden="true"
          >
            <ChevronRightIcon />
          </span>
        </div>
      </div>

      {/* Section Content */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={contentId}
        hidden={!isOpen}
        className={cn(
          "flex flex-col overflow-hidden transition-all duration-200",
          isOpen ? "max-h-[500px] opacity-100 p-1 -m-1" : "max-h-0 opacity-0"
        )}
      >
        {children}
      </div>
    </div>
  );
}

CollapsibleSection.displayName = "CollapsibleSection";

export { CollapsibleSection };
