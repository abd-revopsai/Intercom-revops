"use client";

import { cn } from "@/lib/utils";
import { IconButton, Avatar } from "@/components/ui";
import {
  StarIcon,
  MoreHorizontalIcon,
  TicketIcon,
  SyncIcon,
  ChevronDownIcon,
  ReplyIcon,
  LightningIcon,
} from "./icons";
import { useMessages, type MessageDisplay } from "@/lib/hooks/useConversations";

interface ConversationPanelProps {
  conversationId?: string | null;
  conversationTitle?: string;
  channel?: string | null;
}

export default function ConversationPanel({
  conversationId,
  conversationTitle = "Select a conversation",
  channel,
}: ConversationPanelProps) {
  const { messages, loading, error } = useMessages(conversationId || null, channel);
  return (
    <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-card overflow-hidden min-w-[400px]">
      {/* Header */}
      <header className="shrink-0">
        <div className="flex items-center justify-between pt-4 pb-3 px-6 min-h-8">
          <h1 className="text-sm font-normal text-[#1a1a1a] leading-5 whitespace-nowrap overflow-hidden text-ellipsis flex-1 m-0">
            {conversationTitle}
          </h1>
          <div className="flex items-center gap-2 shrink-0">
            <IconButton
              aria-label="Star conversation"
              variant="ghost"
            >
              <StarIcon />
            </IconButton>
            <IconButton
              aria-label="More options"
              variant="subtle"
            >
              <MoreHorizontalIcon />
            </IconButton>
            <IconButton
              aria-label="Create ticket"
              variant="subtle"
            >
              <TicketIcon />
            </IconButton>
            <IconButton
              aria-label="Sync conversation"
              variant="subtle"
            >
              <SyncIcon />
            </IconButton>
            <Avatar
              src="https://i.pravatar.cc/32?img=5"
              alt="User avatar"
              size="lg"
            />
          </div>
        </div>
        <div className="h-px bg-[#e9eae6]" aria-hidden="true" />
      </header>

      {/* Messages Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div
          role="log"
          aria-label="Conversation messages"
          aria-live="polite"
          className="flex-1 overflow-y-auto pt-4 pb-10 px-6 flex flex-col gap-4"
        >
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <span className="text-sm text-[#646462]">Loading messages...</span>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-8">
              <span className="text-sm text-red-500">Failed to load messages</span>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <span className="text-sm text-[#646462]">No messages yet</span>
            </div>
          ) : messages.map((message) => (
            <article
              key={message.id}
              aria-label={`Message from ${message.sender || (message.type === "user" ? "customer" : "support")}`}
              className={cn(
                "flex items-end gap-2",
                message.type === "user" ? "justify-start" : "justify-end"
              )}
            >
              <div
                className={cn(
                  "max-w-[70%] py-3 px-4 rounded-xl",
                  message.type === "user" ? "bg-[#f8f8f7]" : "bg-[#d7e7fe]"
                )}
              >
                <div className="text-sm font-normal text-[#1a1a1a] leading-5 [&_p]:m-0 [&_p+p]:mt-2">
                  {message.content.split("\n").map((line, i) => (
                    <p key={i}>{line || <br />}</p>
                  ))}
                </div>
                <div className="flex items-center justify-end gap-1 mt-2">
                  <time className="text-[13px] font-normal text-[#646462]">
                    {message.timestamp}
                  </time>
                  {message.type !== "user" && message.channel && (
                    <>
                      <span className="text-[13px] font-normal text-[#646462]" aria-hidden="true">•</span>
                      <span className="text-[13px] font-normal text-[#646462] capitalize">{message.channel}</span>
                    </>
                  )}
                </div>
              </div>
              {(message.type === "admin" || message.type === "bot") && (
                <Avatar
                  src="https://i.pravatar.cc/24?img=5"
                  alt={message.sender || "Support"}
                  size="md"
                />
              )}
            </article>
          ))}
        </div>

        {/* Reply Composer */}
        <div className="shrink-0 px-4 pb-4">
          <div className="border border-[#e9eae6] rounded-xl flex flex-col" role="group" aria-label="Reply composer">
            <div className="flex items-center py-2 px-3">
              <button
                className="flex items-center gap-1 px-1 border-none bg-transparent text-sm font-semibold text-[#1a1a1a] cursor-pointer rounded-full hover:bg-[#f8f8f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <ReplyIcon />
                <span>Reply</span>
                <ChevronDownIcon />
              </button>
            </div>
            <div className="px-3 min-h-[60px]">
              <div
                role="textbox"
                aria-label="Message content"
                aria-placeholder="Use ⌘K for shortcuts"
                className="w-full min-h-10 text-sm font-normal text-[#1a1a1a] leading-5 outline-none border-none resize-none empty:before:content-[attr(data-placeholder)] empty:before:text-[#9a9a98] focus-visible:outline-none"
                contentEditable
                data-placeholder="Use ⌘K for shortcuts"
              />
            </div>
            <div className="flex items-center justify-between py-2 px-3">
              <IconButton
                aria-label="Quick actions"
                variant="ghost"
                className="rounded-lg"
              >
                <LightningIcon />
              </IconButton>
              <div className="flex items-center gap-2">
                <button
                  className="flex items-center gap-1 p-2 border-none bg-transparent text-sm font-semibold text-[#9a9a98] cursor-not-allowed rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
                  disabled
                  aria-disabled="true"
                >
                  <span>Send</span>
                  <ChevronDownIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
