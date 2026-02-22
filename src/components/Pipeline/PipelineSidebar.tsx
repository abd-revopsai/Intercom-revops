"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { PipelineStage } from "@/lib/hooks/usePipeline";

// Icons
const PipelineIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M14 1H2C0.9 1 0 1.9 0 3V13C0 14.1 0.9 15 2 15H14C15.1 15 16 14.1 16 13V3C16 1.9 15.1 1 14 1ZM5 13H2V3H5V13ZM10 9H7V3H10V9ZM14 11H11V3H14V11Z" />
  </svg>
);

const StageIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M14 2H2C0.9 2 0 2.9 0 4V12C0 13.1 0.9 14 2 14H14C15.1 14 16 13.1 16 12V4C16 2.9 15.1 2 14 2ZM2 12V4H14V12H2Z" />
    <path d="M4 6H12V8H4V6Z" />
  </svg>
);

const ContactsIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M11 6.88C9.79 6.88 8.7 7.32999 7.83 8.03999C9.44 8.82999 10.69 10.26 11.22 12H16V11.88C16 9.12 13.76 6.88 11 6.88ZM5 8.88C2.24 8.88 0 11.12 0 13.88V14H10V13.88C10 11.12 7.76 8.88 5 8.88ZM5 7.75C6.1 7.75 7 6.85 7 5.75C7 4.65 6.1 3.75 5 3.75C3.9 3.75 3 4.65 3 5.75C3 6.85 3.9 7.75 5 7.75ZM11 5.75C12.1 5.75 13 4.85 13 3.75C13 2.65 12.1 1.75 11 1.75C9.9 1.75 9 2.65 9 3.75C9 4.85 9.9 5.75 11 5.75Z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M14.5 13.3L11.87 10.67C12.81 9.4 13.25 7.74 12.86 5.97C12.39 3.84 10.68 2.11 8.54999 1.65C4.36999 0.74 0.729987 4.38 1.64999 8.56C2.11999 10.69 3.83999 12.41 5.97999 12.87C7.74999 13.26 9.40998 12.82 10.68 11.88L13.31 14.51C13.64 14.84 14.18 14.84 14.51 14.51C14.84 14.18 14.84 13.64 14.51 13.31L14.5 13.3ZM3.19998 7.25C3.19998 5.02 5.01999 3.2 7.24999 3.2C9.47999 3.2 11.3 5.02 11.3 7.25C11.3 9.48 9.47999 11.3 7.24999 11.3C5.01999 11.3 3.19998 9.48 3.19998 7.25Z" />
  </svg>
);

const PlusIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2Z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M3.89886 5.64906C4.23081 5.31711 4.769 5.31711 5.10094 5.64906L7.9999 8.54802L10.8989 5.64906C11.2308 5.31711 11.769 5.31711 12.1009 5.64906C12.4329 5.981 12.4329 6.51919 12.1009 6.85114L8.60094 10.3511C8.269 10.6831 7.73081 10.6831 7.39886 10.3511L3.89886 6.85114C3.56692 6.51919 3.56692 5.981 3.89886 5.64906Z" />
  </svg>
);

interface NavItemProps {
  label: string;
  count?: number;
  value?: string;
  color?: string;
  isActive?: boolean;
  onClick?: () => void;
}

// Nav item with left border indicator matching Contacts page
const NavItem = ({ label, count, value, color, isActive, onClick }: NavItemProps) => {
  const content = (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={cn(
        "flex flex-row items-center h-8 ml-1 rounded-lg cursor-pointer transition-colors duration-150",
        "pt-2 pr-3 pb-[6px] pl-3",
        "text-[13px] leading-[18px] text-[#1a1a1a]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
        isActive
          ? "bg-white shadow-active font-semibold"
          : "hover:bg-[#f5f5f4] font-normal"
      )}
    >
      {color && (
        <span
          className="w-2 h-2 rounded-full mr-2 shrink-0"
          style={{ backgroundColor: color }}
        />
      )}
      <span className="flex-auto truncate">{label}</span>
      <div className="flex items-center gap-2">
        {value && (
          <span className="text-[11px] text-[#646462] font-normal">
            {value}
          </span>
        )}
        {count !== undefined && (
          <span className="flex-none text-[13px] leading-[18px] font-medium text-[#646462]">
            {count}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "border-l-2",
        isActive ? "border-l-[#fa7938]" : "border-l-[#e9eae6]"
      )}
    >
      {content}
    </div>
  );
};

interface SectionHeaderProps {
  icon: React.ReactNode;
  label: string;
  isExpanded: boolean;
  onToggle: () => void;
  onAdd?: () => void;
}

const SectionHeader = ({
  icon,
  label,
  isExpanded,
  onToggle,
  onAdd,
}: SectionHeaderProps) => (
  <div
    role="button"
    tabIndex={0}
    onClick={onToggle}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onToggle();
      }
    }}
    className={cn(
      "flex flex-row items-center justify-between w-full cursor-pointer rounded-lg",
      "pt-2 pr-3 pb-[6px] pl-3 mr-3",
      "text-[13px] leading-[18px] font-normal text-[#1a1a1a]",
      "hover:bg-[#f5f5f4] transition-colors duration-150 group/section",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1"
    )}
  >
    <div className="flex flex-row items-center flex-1">
      <span className="mr-1 text-[#1a1a1a]">{icon}</span>
      <span className="title-label">{label}</span>
    </div>
    <div className="flex flex-row items-center">
      {onAdd && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          className={cn(
            "w-6 h-6 p-1 flex items-center justify-center rounded-full",
            "border-none bg-white text-[#1a1a1a] cursor-pointer",
            "opacity-0 group-hover/section:opacity-100 transition-opacity",
            "hover:bg-[#f5f5f4]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
          )}
          aria-label={`Add ${label}`}
        >
          <PlusIcon />
        </button>
      )}
      <span
        className={cn(
          "w-4 h-4 flex items-center justify-center text-[#646462] transition-transform duration-200 ml-0.5",
          isExpanded ? "rotate-0" : "-rotate-90"
        )}
      >
        <ChevronDownIcon />
      </span>
    </div>
  </div>
);

interface PipelineSidebarProps {
  stages: PipelineStage[];
  stageTotals: Record<string, { count: number; value: number }>;
  activeStage: string;
  onStageChange: (stageId: string) => void;
  totalValue: number;
  totalContacts: number;
}

// Format currency value
function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  }
  return `$${value}`;
}

export default function PipelineSidebar({
  stages,
  stageTotals,
  activeStage,
  onStageChange,
  totalValue,
  totalContacts,
}: PipelineSidebarProps) {
  const [isStagesExpanded, setIsStagesExpanded] = useState(true);

  return (
    <aside
      aria-label="Pipeline navigation"
      className="w-[230px] min-w-[230px] flex flex-col bg-[#fbfbf9] rounded-2xl"
    >
      {/* Header */}
      <header className="flex-none flex items-center h-16 mx-4 ml-6 mr-4">
        <span className="flex-auto min-w-0 text-sm font-semibold text-[#1a1a1a]">
          Pipeline
        </span>
        <button
          className={cn(
            "w-6 h-6 flex items-center justify-center rounded-full",
            "border-none bg-transparent text-[#646462] cursor-pointer",
            "hover:bg-[#f5f5f4] hover:text-[#1a1a1a]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
          )}
          aria-label="Search pipeline"
        >
          <SearchIcon />
        </button>
      </header>

      {/* Summary */}
      <div className="px-3 pb-3">
        <div className="bg-white rounded-lg p-3 shadow-active">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-[#1a1a1a]">
              Total Pipeline
            </span>
          </div>
          <div className="text-2xl font-bold text-[#1a1a1a] mb-1">
            {formatCurrency(totalValue)}
          </div>
          <div className="text-xs text-[#646462]">
            {totalContacts} opportunities
          </div>
        </div>
      </div>

      {/* Sections Container */}
      <nav className="flex-auto flex flex-col overflow-y-auto overflow-x-hidden pt-1 px-3">
        {/* All Pipeline - default view */}
        <NavItem
          label="All Stages"
          count={totalContacts}
          value={formatCurrency(totalValue)}
          isActive={activeStage === "all"}
          onClick={() => onStageChange("all")}
        />

        {/* Stages Section */}
        <div className="flex-initial flex flex-col min-h-0 mt-2">
          <SectionHeader
            icon={<PipelineIcon />}
            label="Stages"
            isExpanded={isStagesExpanded}
            onToggle={() => setIsStagesExpanded(!isStagesExpanded)}
            onAdd={() => {}}
          />
          {isStagesExpanded && (
            <div className="flex flex-col ml-5">
              {stages.map((stage) => (
                <NavItem
                  key={stage.id}
                  label={stage.name}
                  count={stageTotals[stage.id]?.count || 0}
                  value={formatCurrency(stageTotals[stage.id]?.value || 0)}
                  color={stage.color}
                  isActive={activeStage === stage.id}
                  onClick={() => onStageChange(stage.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Contacts Link */}
        <Link
          href="/contacts"
          className={cn(
            "flex items-center rounded-lg cursor-pointer no-underline mb-4 mt-4",
            "pt-2 pr-3 pb-[6px] pl-3",
            "text-[13px] leading-[18px] text-[#1a1a1a]",
            "hover:bg-[#f5f5f4] transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1"
          )}
        >
          <span className="mr-1">
            <ContactsIcon />
          </span>
          <span className="font-semibold">Contacts</span>
        </Link>
      </nav>
    </aside>
  );
}
