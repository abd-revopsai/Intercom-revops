"use client";

import { cn } from "@/lib/utils";
import type { PipelineContact } from "@/lib/hooks/usePipeline";

// Icons
const PhoneIcon = () => (
  <svg width="10" height="10" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="10" height="10" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Z" />
  </svg>
);

interface PipelineCardProps {
  contact: PipelineContact;
  isDragging?: boolean;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

// Format currency value
function formatCurrency(value: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export default function PipelineCard({
  contact,
  isDragging = false,
  onDragStart,
  onDragEnd,
}: PipelineCardProps) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("contactId", contact.id);
        e.dataTransfer.effectAllowed = "move";
        onDragStart?.();
      }}
      onDragEnd={onDragEnd}
      className={cn(
        "bg-white rounded-lg px-2.5 py-2 cursor-grab active:cursor-grabbing",
        "shadow-[0_1px_2px_rgba(0,0,0,0.06)] hover:shadow-active",
        "border border-[#e9eae6]",
        "transition-all duration-150 group",
        isDragging && "opacity-50 shadow-active"
      )}
    >
      {/* Header row: Name + Value */}
      <div className="flex items-center gap-2 mb-1">
        <h4 className="flex-1 text-[13px] font-semibold text-[#1a1a1a] truncate">
          {contact.name}
        </h4>
        <span className="text-[13px] font-bold text-[#1a1a1a]">
          {formatCurrency(contact.value, contact.currency)}
        </span>
      </div>

      {/* Bottom row: icons on left, time on right */}
      <div className="flex items-center justify-between text-[#9a9a98]">
        <div className="flex items-center gap-1">
          {contact.email && (
            <button
              className={cn(
                "w-5 h-5 flex items-center justify-center rounded",
                "hover:bg-[#f5f5f4] hover:text-[#646462]",
                "transition-colors duration-150"
              )}
              title={contact.email}
            >
              <EmailIcon />
            </button>
          )}
          {contact.phone && (
            <button
              className={cn(
                "w-5 h-5 flex items-center justify-center rounded",
                "hover:bg-[#f5f5f4] hover:text-[#646462]",
                "transition-colors duration-150"
              )}
              title={contact.phone}
            >
              <PhoneIcon />
            </button>
          )}
        </div>
        <span className="text-[11px]">
          {contact.movedAt}
        </span>
      </div>
    </div>
  );
}
