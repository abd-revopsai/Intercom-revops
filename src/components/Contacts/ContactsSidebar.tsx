"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Icons matching Intercom exactly
const PeopleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M11 6.88C9.79 6.88 8.7 7.32999 7.83 8.03999C9.44 8.82999 10.69 10.26 11.22 12H16V11.88C16 9.12 13.76 6.88 11 6.88ZM5 8.88C2.24 8.88 0 11.12 0 13.88V14H10V13.88C10 11.12 7.76 8.88 5 8.88ZM5 7.75C6.1 7.75 7 6.85 7 5.75C7 4.65 6.1 3.75 5 3.75C3.9 3.75 3 4.65 3 5.75C3 6.85 3.9 7.75 5 7.75ZM11 5.75C12.1 5.75 13 4.85 13 3.75C13 2.65 12.1 1.75 11 1.75C9.9 1.75 9 2.65 9 3.75C9 4.85 9.9 5.75 11 5.75Z" />
  </svg>
);

const CompanyIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M14 5V14H2V2H8V0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H14C15.1 16 16 15.1 16 14V5H14ZM4 12H6V8H4V12ZM8 12H10V4H8V12ZM12 12H14V6H12V12Z" />
  </svg>
);

const ConversationIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M14 2H2C1.45 2 1 2.45 1 3V14.54C1 14.99 1.54 15.21 1.85 14.89L4.74 12H13.99C14.54 12 14.99 11.55 14.99 11V3C14.99 2.45 14.54 2 13.99 2H14ZM8 9.7H4V8H8V9.7ZM12 6H4V4.3H12V6Z" />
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
  isActive?: boolean;
  onClick?: () => void;
  href?: string;
}

// Nav item with parent wrapper for left border indicator
// Border positioned to align with center of People icon (8px from icon start)
const NavItem = ({ label, count, isActive, onClick, href }: NavItemProps) => {
  const content = (
    <div
      role={href ? undefined : "button"}
      tabIndex={href ? undefined : 0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (!href && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={cn(
        // Base styles matching Intercom exactly
        "flex flex-row items-center h-8 ml-1 rounded-lg cursor-pointer transition-colors duration-150",
        // Padding: 8px top, 12px right, 6px bottom, 12px left
        "pt-2 pr-3 pb-[6px] pl-3",
        "text-[13px] leading-[18px] text-[#1a1a1a]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
        isActive
          ? "bg-white shadow-active font-semibold"
          : "hover:bg-[#f5f5f4] font-normal"
      )}
    >
      <span className="flex-auto truncate">
        {label}
      </span>
      {count !== undefined && (
        <span className={cn(
          "flex-none ml-[10px] text-[13px] leading-[18px]",
          // Count has font-weight 500 and gray color
          "font-medium text-[#646462]"
        )}>
          {count}
        </span>
      )}
    </div>
  );

  // Wrapper with left border indicator
  const wrapper = (
    <div
      className={cn(
        // Parent has 2px left border
        "border-l-2",
        isActive
          ? "border-l-[#fa7938]" // Orange for active
          : "border-l-[#e9eae6]" // Gray for non-active
      )}
    >
      {content}
    </div>
  );

  if (href) {
    return <Link href={href} className="no-underline block">{wrapper}</Link>;
  }
  return wrapper;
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
      // Matching Intercom exactly: padding 8px 12px 6px, margin-right 12px
      "flex flex-row items-center justify-between w-full cursor-pointer rounded-lg",
      "pt-2 pr-3 pb-[6px] pl-3 mr-3",
      "text-[13px] leading-[18px] font-normal text-[#1a1a1a]",
      "hover:bg-[#f5f5f4] transition-colors duration-150 group/section",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1"
    )}
  >
    <div className="flex flex-row items-center flex-1">
      <span className="mr-1 text-[#1a1a1a]">
        {icon}
      </span>
      <span className="title-label">
        {label}
      </span>
    </div>
    <div className="flex flex-row items-center">
      {onAdd && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          className={cn(
            // Add button: 24x24, padding 4px, white bg, fully rounded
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

interface ContactsSidebarProps {
  activeSegment: string;
  onSegmentChange: (segment: string) => void;
  counts: {
    allUsers: number;
    allLeads: number;
    active: number;
    new: number;
  };
}

export default function ContactsSidebar({
  activeSegment,
  onSegmentChange,
  counts,
}: ContactsSidebarProps) {
  const [isPeopleExpanded, setIsPeopleExpanded] = useState(true);
  const [isCompaniesExpanded, setIsCompaniesExpanded] = useState(false);

  return (
    <aside
      aria-label="Contacts navigation"
      // Sidebar: width 230px, bg #fbfbf9, border-radius 16px
      className="w-[230px] min-w-[230px] flex flex-col bg-[#fbfbf9] rounded-2xl"
    >
      {/* Header - height 64px, margin left 24px, right 16px */}
      <header className="flex-none flex items-center h-16 mx-4 ml-6 mr-4">
        <span className="flex-auto min-w-0 text-sm font-semibold text-[#1a1a1a]">
          Contacts
        </span>
        <button
          className={cn(
            "w-6 h-6 flex items-center justify-center rounded-full",
            "border-none bg-transparent text-[#646462] cursor-pointer",
            "hover:bg-[#f5f5f4] hover:text-[#1a1a1a]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
          )}
          aria-label="Search contacts"
        >
          <SearchIcon />
        </button>
      </header>

      {/* Sections Container - padding-top 4px, flex-auto overflow */}
      <nav className="flex-auto flex flex-col overflow-y-auto overflow-x-hidden pt-1 px-3">
        {/* People Section */}
        <div className="flex-initial flex flex-col min-h-0">
          <SectionHeader
            icon={<PeopleIcon />}
            label="People"
            isExpanded={isPeopleExpanded}
            onToggle={() => setIsPeopleExpanded(!isPeopleExpanded)}
            onAdd={() => {}}
          />
          {isPeopleExpanded && (
            <div className="flex flex-col ml-5">
              <NavItem
                label="All users"
                count={counts.allUsers}
                isActive={activeSegment === "all-users"}
                onClick={() => onSegmentChange("all-users")}
              />
              <NavItem
                label="All leads"
                count={counts.allLeads}
                isActive={activeSegment === "all-leads"}
                onClick={() => onSegmentChange("all-leads")}
              />
              <NavItem
                label="Active"
                count={counts.active}
                isActive={activeSegment === "active"}
                onClick={() => onSegmentChange("active")}
              />
              <NavItem
                label="New"
                count={counts.new}
                isActive={activeSegment === "new"}
                onClick={() => onSegmentChange("new")}
              />
            </div>
          )}
        </div>

        {/* Companies Section */}
        <div className="flex-initial flex flex-col min-h-0">
          <SectionHeader
            icon={<CompanyIcon />}
            label="Companies"
            isExpanded={isCompaniesExpanded}
            onToggle={() => setIsCompaniesExpanded(!isCompaniesExpanded)}
            onAdd={() => {}}
          />
          {isCompaniesExpanded && (
            <div className="flex flex-col ml-5">
              <NavItem
                label="All companies"
                count={0}
                isActive={activeSegment === "all-companies"}
                onClick={() => onSegmentChange("all-companies")}
              />
            </div>
          )}
        </div>

        {/* Conversations Link - padding 8px 12px 6px, margin-bottom 16px */}
        <Link
          href="/inbox"
          className={cn(
            "flex items-center rounded-lg cursor-pointer no-underline mb-4",
            "pt-2 pr-3 pb-[6px] pl-3",
            "text-[13px] leading-[18px] text-[#1a1a1a]",
            "hover:bg-[#f5f5f4] transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1"
          )}
        >
          <span className="mr-1">
            <ConversationIcon />
          </span>
          <span className="font-semibold">
            Conversations
          </span>
        </Link>
      </nav>
    </aside>
  );
}
