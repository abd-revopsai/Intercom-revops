"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { IconButton, Avatar } from "@/components/ui";
import {
  InboxIcon,
  ContactsIcon,
  SearchIcon,
  SettingsIcon,
  PinIcon,
  DashboardIcon,
  PipelineIcon,
  MegaphoneIcon,
} from "./icons";

// Builder mode icon - wrench
const BuilderIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
  >
    <path d="M14.25 10.71L11.14 7.6C11.49 6.39 11.23 5.05 10.36 4.03L12.57 1.82C12.77 1.62 12.77 1.29 12.57 1.09C12.37 0.89 12.04 0.89 11.84 1.09L9.63 3.3C8.61 2.43 7.27 2.17 6.06 2.52L9.17 5.63C9.37 5.83 9.37 6.16 9.17 6.36L6.36 9.17C6.16 9.37 5.83 9.37 5.63 9.17L2.52 6.06C2.17 7.27 2.43 8.61 3.3 9.63L1.09 11.84C0.89 12.04 0.89 12.37 1.09 12.57C1.29 12.77 1.62 12.77 1.82 12.57L4.03 10.36C5.05 11.23 6.39 11.49 7.6 11.14L10.71 14.25C11.69 15.23 13.27 15.23 14.25 14.25C15.23 13.27 15.23 11.69 14.25 10.71Z" />
  </svg>
);

// Operator mode icon - play/launch
const OperatorIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
  >
    <path d="M8 1C4.13 1 1 4.13 1 8C1 11.87 4.13 15 8 15C11.87 15 15 11.87 15 8C15 4.13 11.87 1 8 1ZM6.5 11V5L11 8L6.5 11Z" />
  </svg>
);

type Mode = "builder" | "operator";

// Types
interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType;
  badge?: number;
}

interface SidebarProps {
  defaultExpanded?: boolean;
  expandOnHover?: boolean;
}

// Navigation configuration
const mainNavItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", href: "/dashboard", icon: DashboardIcon },
  { id: "inbox", label: "Inbox", href: "/inbox", icon: InboxIcon, badge: 1 },
  { id: "contacts", label: "Contacts", href: "/contacts", icon: ContactsIcon },
  { id: "pipeline", label: "Pipeline", href: "/pipeline", icon: PipelineIcon },
  { id: "campaigns", label: "Campaigns", href: "/campaigns", icon: MegaphoneIcon },
];

const bottomNavItems: NavItem[] = [
  { id: "search", label: "Search", href: "#", icon: SearchIcon },
  { id: "settings", label: "Settings", href: "/settings", icon: SettingsIcon },
];

export default function Sidebar({
  defaultExpanded = true,
  expandOnHover = true,
}: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isPinned, setIsPinned] = useState(defaultExpanded);
  const [activeItem, setActiveItem] = useState("inbox");
  const [mode, setMode] = useState<Mode>("operator");

  const handleMouseEnter = () => {
    if (expandOnHover && !isPinned) {
      setIsExpanded(true);
    }
  };

  const handleMouseLeave = () => {
    if (expandOnHover && !isPinned) {
      setIsExpanded(false);
    }
  };

  const togglePin = () => {
    setIsPinned(!isPinned);
    setIsExpanded(!isPinned);
  };

  return (
    <aside
      aria-label="Main navigation"
      className={cn(
        "fixed top-[52px] left-0 h-[calc(100vh-52px)] bg-[#eff0eb] z-50 overflow-hidden transition-[width] duration-150 ease-in-out",
        isExpanded ? "w-[196px]" : "w-[44px]"
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex flex-col justify-between h-full py-3">
        {/* Header with Pin Button */}
        {isExpanded && (
          <div className="flex items-center justify-end h-6 mb-3 px-1.5 overflow-hidden">
            <IconButton
              aria-label={isPinned ? "Unpin sidebar" : "Pin sidebar"}
              aria-pressed={isPinned}
              variant="ghost"
              size="sm"
              onClick={togglePin}
              className={cn(
                "w-6 h-6 mr-1 rounded-lg",
                isPinned ? "text-[#1f1f1f]" : "text-[#6b6b6b]"
              )}
            >
              <PinIcon />
            </IconButton>
          </div>
        )}

        {/* Main Navigation */}
        <nav aria-label="Primary" className="flex flex-col flex-1">
          {mainNavItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={activeItem === item.id ? "page" : undefined}
              className={cn(
                "flex items-center justify-center px-1.5 mb-1 no-underline text-[#1f1f1f]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1 focus-visible:rounded-lg"
              )}
              onClick={() => setActiveItem(item.id)}
            >
              <div
                className={cn(
                  "flex items-center h-8 w-full pl-2 rounded-lg transition-colors duration-150",
                  activeItem === item.id
                    ? "bg-white shadow-subtle"
                    : "hover:bg-[#f0f1ef]"
                )}
              >
                <div className="flex items-center justify-center relative shrink-0 w-4 h-4 [&_svg]:w-4 [&_svg]:h-4" aria-hidden="true">
                  <item.icon />
                  {!isExpanded && item.badge && (
                    <span className="absolute -top-2 -right-2 flex items-center justify-center min-w-4 h-4 px-1 bg-[#5469d4] text-white text-[11px] font-bold rounded-full shrink-0 border-2 border-[#eff0eb]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={cn(
                    "text-sm font-semibold ml-2 whitespace-nowrap overflow-hidden transition-opacity duration-150",
                    isExpanded ? "opacity-100" : "opacity-0"
                  )}
                >
                  {item.label}
                </span>
                {isExpanded && item.badge && (
                  <span
                    className="flex items-center justify-center min-w-4 h-4 px-1 ml-1 bg-[#5469d4] text-white text-[11px] font-bold rounded-full shrink-0"
                    aria-label={`${item.badge} unread`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </nav>

        {/* Bottom Navigation */}
        <nav aria-label="Secondary" className="flex flex-col mt-auto">
          {bottomNavItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={activeItem === item.id ? "page" : undefined}
              className={cn(
                "flex items-center justify-center px-1.5 mb-1 no-underline text-[#1f1f1f]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1 focus-visible:rounded-lg"
              )}
              onClick={() => setActiveItem(item.id)}
            >
              <div
                className={cn(
                  "flex items-center h-8 w-full pl-2 rounded-lg transition-colors duration-150",
                  activeItem === item.id
                    ? "bg-white shadow-subtle"
                    : "hover:bg-[#f0f1ef]"
                )}
              >
                <div className="flex items-center justify-center shrink-0 w-4 h-4 [&_svg]:w-4 [&_svg]:h-4" aria-hidden="true">
                  <item.icon />
                </div>
                <span
                  className={cn(
                    "text-sm font-semibold ml-2 whitespace-nowrap overflow-hidden transition-opacity duration-150",
                    isExpanded ? "opacity-100" : "opacity-0"
                  )}
                >
                  {item.label}
                </span>
                {item.id === "search" && isExpanded && (
                  <div className="flex items-center gap-0.5 ml-auto mr-2" aria-hidden="true">
                    <kbd className="flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-black/[0.06] rounded text-[11px] font-medium text-[#6b6b6b]">
                      ⌘
                    </kbd>
                    <kbd className="flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-black/[0.06] rounded text-[11px] font-medium text-[#6b6b6b]">
                      K
                    </kbd>
                  </div>
                )}
              </div>
            </Link>
          ))}

          {/* Mode Toggle */}
          <div
            role="group"
            aria-label="Mode selection"
            className="flex flex-col gap-0.5 px-1.5 mb-1"
          >
            <button
              aria-pressed={mode === "builder"}
              className={cn(
                "flex items-center h-8 pl-2 border-none bg-transparent rounded-lg cursor-pointer transition-colors duration-150 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
                mode === "builder"
                  ? "bg-white text-[#1f1f1f] shadow-subtle"
                  : "text-[#6b6b6b] hover:bg-[#f0f1ef] hover:text-[#1f1f1f]"
              )}
              onClick={() => setMode("builder")}
            >
              <BuilderIcon />
              <span
                className={cn(
                  "text-sm font-semibold ml-2 whitespace-nowrap transition-opacity duration-150",
                  isExpanded ? "opacity-100" : "opacity-0"
                )}
              >
                Builder
              </span>
            </button>
            <button
              aria-pressed={mode === "operator"}
              className={cn(
                "flex items-center h-8 pl-2 border-none bg-transparent rounded-lg cursor-pointer transition-colors duration-150 [&_svg]:w-4 [&_svg]:h-4 [&_svg]:shrink-0",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
                mode === "operator"
                  ? "bg-white text-[#1f1f1f] shadow-subtle"
                  : "text-[#6b6b6b] hover:bg-[#f0f1ef] hover:text-[#1f1f1f]"
              )}
              onClick={() => setMode("operator")}
            >
              <OperatorIcon />
              <span
                className={cn(
                  "text-sm font-semibold ml-2 whitespace-nowrap transition-opacity duration-150",
                  isExpanded ? "opacity-100" : "opacity-0"
                )}
              >
                Operator
              </span>
            </button>
          </div>

          {/* Profile */}
          <button
            aria-label="Open profile menu"
            className={cn(
              "flex items-center justify-center px-1.5 mb-1 text-[#1f1f1f] cursor-pointer w-full border-none bg-transparent",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1 focus-visible:rounded-lg"
            )}
          >
            <div className="flex items-center h-8 w-full pl-2 rounded-lg transition-colors duration-150 hover:bg-[#f0f1ef]">
              <Avatar
                initials="AM"
                color="#c4c4c4"
                size="md"
                status="away"
              />
              <span
                className={cn(
                  "text-sm font-semibold ml-2 whitespace-nowrap overflow-hidden transition-opacity duration-150",
                  isExpanded ? "opacity-100" : "opacity-0"
                )}
              >
                Profile
              </span>
            </div>
          </button>
        </nav>
      </div>
    </aside>
  );
}
