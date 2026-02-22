"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { IconButton, Avatar } from "@/components/ui";
import {
  SearchIcon,
  SortIcon,
  LayoutSidebarIcon,
  LayoutColumnsIcon,
  PanelLeftIcon,
  MoreHorizontalIcon,
} from "./icons";
import { useConversations, type ConversationDisplay } from "@/lib/hooks/useConversations";

interface Conversation {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  avatarImage?: string;
  preview: string;
  time: string;
  hasReplyIcon?: boolean;
}

interface ConversationItemProps {
  conversation: Conversation;
  isActive?: boolean;
  onClick?: () => void;
}

const ConversationItem = ({
  conversation,
  isActive,
  onClick,
}: ConversationItemProps) => {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "flex items-start gap-2 p-3 rounded-xl no-underline text-[#1a1a1a] cursor-pointer transition-colors duration-150 mb-0.5 min-h-16 box-border group",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
        isActive ? "bg-white shadow-active" : "hover:bg-[#f8f8f7]"
      )}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      <Avatar
        initials={conversation.initials}
        color={conversation.avatarColor}
        src={conversation.avatarImage}
        alt={conversation.name}
        size="md"
        showReplyIcon={conversation.hasReplyIcon}
      />
      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#1a1a1a] whitespace-nowrap overflow-hidden text-ellipsis leading-5">
            {conversation.name}
          </span>
          <span className="text-[13px] text-[#646462] font-normal shrink-0">
            {conversation.time}
          </span>
        </div>
        <p className="text-sm text-[#646462] font-normal whitespace-nowrap overflow-hidden text-ellipsis leading-5 m-0">
          {conversation.preview}
        </p>
      </div>
      <IconButton
        aria-label={`More options for ${conversation.name}`}
        variant="ghost"
        size="sm"
        className="hidden group-hover:flex rounded hover:bg-black/[0.08]"
      >
        <MoreHorizontalIcon />
      </IconButton>
    </div>
  );
};


interface ConversationListProps {
  onToggleMenu?: () => void;
  isMenuHidden?: boolean;
  userName?: string;
  selectedId?: string | null;
  onSelectConversation?: (id: string, conversation: ConversationDisplay) => void;
}

export default function ConversationList({
  onToggleMenu,
  isMenuHidden = false,
  userName = "Abdullah Muhammad",
  selectedId,
  onSelectConversation,
}: ConversationListProps) {
  const { conversations, loading, error } = useConversations();
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"sidebar" | "columns">("sidebar");

  const activeConversationId = selectedId !== undefined ? selectedId : internalSelectedId;

  const handleSelectConversation = (conversation: ConversationDisplay) => {
    if (onSelectConversation) {
      onSelectConversation(conversation.id, conversation);
    } else {
      setInternalSelectedId(conversation.id);
    }
  };

  // Count open conversations
  const openCount = conversations.filter(c => c.status === 'open').length;

  return (
    <div className="w-[271px] min-w-[271px] flex flex-col bg-transparent border-l border-[#e9eae6] pl-0">
      {/* Header */}
      <div className="flex items-center justify-between py-4 pr-6 pl-4 shrink-0">
        <div className="flex items-center gap-2">
          <IconButton
            aria-label={isMenuHidden ? "Show menu" : "Hide menu"}
            variant="ghost"
            onClick={onToggleMenu}
            className="rounded-lg"
          >
            <PanelLeftIcon />
          </IconButton>
          <span className="text-sm font-semibold text-[#1a1a1a] whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px]">
            {userName}
          </span>
        </div>
        <IconButton
          aria-label="Search conversations"
          variant="ghost"
          className="rounded-lg"
        >
          <SearchIcon />
        </IconButton>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between px-3 py-2 shrink-0">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-2 py-1 border border-[#e9eae6] bg-white rounded-full text-[13px] font-semibold text-[#1a1a1a] cursor-pointer transition-colors duration-150 hover:bg-[#f8f8f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]">
            <span>{openCount > 0 ? `${openCount} Open` : 'All'}</span>
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button className="flex items-center gap-1 px-2 py-1 border border-[#e9eae6] bg-transparent rounded-full text-[13px] font-semibold text-[#1a1a1a] cursor-pointer transition-colors duration-150 hover:bg-[#f8f8f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]">
            <span>Last activity</span>
          </button>
          <IconButton
            aria-label="Sort conversations"
            variant="ghost"
            size="sm"
            className="w-7 h-7 rounded-md"
          >
            <SortIcon />
          </IconButton>
        </div>
      </div>

      {/* Conversation Items */}
      <div
        role="list"
        aria-label="Conversations"
        className="flex-1 overflow-y-auto p-1 px-2"
      >
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <span className="text-sm text-[#646462]">Loading...</span>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center py-8">
            <span className="text-sm text-red-500">Failed to load conversations</span>
          </div>
        ) : conversations.length === 0 ? (
          <div className="flex items-center justify-center py-8">
            <span className="text-sm text-[#646462]">No conversations yet</span>
          </div>
        ) : (
          conversations.map((conversation) => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              isActive={activeConversationId === conversation.id}
              onClick={() => handleSelectConversation(conversation)}
            />
          ))
        )}
      </div>

      {/* View Toggle */}
      <div
        role="group"
        aria-label="View mode"
        className="flex items-center justify-center gap-1 p-3 shrink-0"
      >
        <button
          aria-label="Sidebar view"
          aria-pressed={viewMode === "sidebar"}
          className={cn(
            "flex items-center justify-center w-10 h-9 border-none rounded-lg cursor-pointer transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
            viewMode === "sidebar"
              ? "bg-[#1a1a1a] text-white hover:bg-[#333333]"
              : "bg-white text-[#1a1a1a] hover:bg-[#f0f0f0]"
          )}
          onClick={() => setViewMode("sidebar")}
        >
          <LayoutSidebarIcon />
        </button>
        <button
          aria-label="Columns view"
          aria-pressed={viewMode === "columns"}
          className={cn(
            "flex items-center justify-center w-10 h-9 border-none rounded-lg cursor-pointer transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-1",
            viewMode === "columns"
              ? "bg-[#1a1a1a] text-white hover:bg-[#333333]"
              : "bg-white text-[#1a1a1a] hover:bg-[#f0f0f0]"
          )}
          onClick={() => setViewMode("columns")}
        >
          <LayoutColumnsIcon />
        </button>
      </div>
    </div>
  );
}
