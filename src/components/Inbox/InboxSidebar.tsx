"use client";

import { cn } from "@/lib/utils";
import { IconButton, NavItem, CollapsibleSection, Avatar } from "@/components/ui";
import {
  PlusIcon,
  SearchIcon,
  MentionIcon,
  PencilIcon,
  UsersIcon,
  UnassignedIcon,
  SpamIcon,
  DashboardIcon,
  ListIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ClockIcon,
  InboxIcon,
} from "./icons";

interface InboxSidebarProps {
  isHidden?: boolean;
  activeItem?: string;
  onItemClick?: (item: string) => void;
}

export default function InboxSidebar({
  isHidden = false,
  activeItem = "inbox",
  onItemClick,
}: InboxSidebarProps) {
  const handleItemClick = (item: string) => {
    onItemClick?.(item);
  };

  return (
    <aside
      aria-label="Inbox navigation"
      aria-hidden={isHidden}
      className={cn(
        "w-[236px] min-w-[236px] flex flex-col pt-1 px-3 pb-0 bg-transparent overflow-y-auto transition-all duration-200",
        isHidden && "w-0 min-w-0 p-0 opacity-0 overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between h-11 p-3 shrink-0">
        <h2 className="text-sm font-semibold text-[#1a1a1a] leading-5">Inbox</h2>
        <IconButton
          aria-label="Create new conversation"
          variant="subtle"
          className="bg-[#f8f8f7]"
        >
          <PlusIcon />
        </IconButton>
      </div>

      {/* Main Navigation */}
      <nav aria-label="Inbox filters" className="flex flex-col">
        <NavItem
          icon={<SearchIcon />}
          label="Search"
          isActive={activeItem === "search"}
          onClick={() => handleItemClick("search")}
          className="mb-2"
        />
        <NavItem
          icon={
            <Avatar
              initials="AM"
              color="#f8f8f7"
              size="xs"
              className="text-[#1a1a1a]"
            />
          }
          label="Your inbox"
          count={1}
          isActive={activeItem === "inbox"}
          onClick={() => handleItemClick("inbox")}
        />
        <NavItem
          icon={<MentionIcon />}
          label="Mentions"
          count={0}
          isActive={activeItem === "mentions"}
          onClick={() => handleItemClick("mentions")}
        />
        <NavItem
          icon={<PencilIcon />}
          label="Created by you"
          count={0}
          isActive={activeItem === "created"}
          onClick={() => handleItemClick("created")}
        />
        <NavItem
          icon={<UsersIcon />}
          label="All"
          count={9}
          isActive={activeItem === "all"}
          onClick={() => handleItemClick("all")}
        />
        <NavItem
          icon={<UnassignedIcon />}
          label="Unassigned"
          count={0}
          isActive={activeItem === "unassigned"}
          onClick={() => handleItemClick("unassigned")}
        />
        <NavItem
          icon={<SpamIcon />}
          label="Spam"
          count={0}
          isActive={activeItem === "spam"}
          onClick={() => handleItemClick("spam")}
        />
        <NavItem
          icon={<DashboardIcon />}
          label="Dashboard"
          isActive={activeItem === "dashboard"}
          onClick={() => handleItemClick("dashboard")}
        />
      </nav>

      {/* Collapsible Sections */}
      <CollapsibleSection title="Teammates">
        <NavItem
          icon={
            <Avatar
              initials="AM"
              color="#f8b4c4"
              size="sm"
            />
          }
          label="Abdullah Muhammad"
          isActive={activeItem === "teammate-abdullah"}
          onClick={() => handleItemClick("teammate-abdullah")}
        />
      </CollapsibleSection>

      <CollapsibleSection title="Team inboxes">
        <NavItem
          icon={<UsersIcon />}
          label="Support"
          isActive={activeItem === "team-support"}
          onClick={() => handleItemClick("team-support")}
        />
      </CollapsibleSection>

      <CollapsibleSection title="Views">
        <NavItem
          icon={<InboxIcon />}
          label="Priority"
          isActive={activeItem === "view-priority"}
          onClick={() => handleItemClick("view-priority")}
        />
      </CollapsibleSection>

      <CollapsibleSection title="Fin AI Agent" defaultOpen={true}>
        <NavItem
          icon={<ListIcon />}
          label="All conversations"
          isActive={activeItem === "fin-all"}
          onClick={() => handleItemClick("fin-all")}
        />
        <NavItem
          icon={<CheckCircleIcon />}
          label="Resolved"
          isActive={activeItem === "fin-resolved"}
          onClick={() => handleItemClick("fin-resolved")}
        />
        <NavItem
          icon={<ArrowRightIcon />}
          label="Escalated & Handoff"
          isActive={activeItem === "fin-escalated"}
          onClick={() => handleItemClick("fin-escalated")}
        />
        <NavItem
          icon={<ClockIcon />}
          label="Pending"
          isActive={activeItem === "fin-pending"}
          onClick={() => handleItemClick("fin-pending")}
        />
      </CollapsibleSection>

      {/* Manage Button */}
      <button
        className={cn(
          "flex items-center gap-2 px-3 py-2 mx-1 mt-auto mb-0 border-none bg-transparent rounded-lg",
          "text-[#1a1a1a] text-sm font-semibold cursor-pointer transition-colors duration-150",
          "hover:bg-[#f0f1ef]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1"
        )}
      >
        <ListIcon />
        <span>Manage</span>
      </button>
    </aside>
  );
}
