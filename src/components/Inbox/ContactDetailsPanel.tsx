"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { IconButton, Avatar } from "@/components/ui";
import {
  ExpandIcon,
  CloseIcon,
  LinkIcon,
  PlusIcon,
  ChevronDownIcon,
  ChatIcon,
  NoteIcon,
  TagIcon,
  SegmentIcon,
  PageIcon,
  SimilarIcon,
  BuildingIcon,
  EditAppsIcon,
  CopyIcon,
  ExternalLinkIcon,
  UnassignedIcon,
} from "./icons";

// Chevron icon for collapsible sections
const ChevronRightSmallIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 4L10 8L6 12" />
  </svg>
);

// Data Row Component for key-value pairs
interface DataRowProps {
  label: string;
  value?: string;
  placeholder?: string;
  showCopyButton?: boolean;
  showExternalLink?: boolean;
  onClick?: () => void;
  className?: string;
}

function DataRow({
  label,
  value,
  placeholder = "—",
  showCopyButton,
  showExternalLink,
  onClick,
  className,
}: DataRowProps) {
  const displayValue = value || placeholder;
  const isEmpty = !value;

  return (
    <div className={cn("flex flex-col gap-0.5 py-1.5", className)}>
      <p className="text-[13px] font-normal text-[#6b6b6b] m-0">{label}</p>
      <div className="flex items-center gap-1 group">
        <p
          className={cn(
            "text-[13px] font-normal m-0 flex-1 min-w-0 truncate",
            isEmpty ? "text-[#6b6b6b]" : "text-[#1a1a1a]",
            onClick && "cursor-pointer hover:underline"
          )}
          onClick={onClick}
        >
          {displayValue}
        </p>
        {(showCopyButton || showExternalLink) && !isEmpty && (
          <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            {showCopyButton && (
              <IconButton
                aria-label={`Copy ${label}`}
                variant="ghost"
                size="sm"
                className="h-5 w-5"
              >
                <CopyIcon />
              </IconButton>
            )}
            {showExternalLink && (
              <IconButton
                aria-label={`Open ${label}`}
                variant="ghost"
                size="sm"
                className="h-5 w-5"
              >
                <ExternalLinkIcon />
              </IconButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Detail Section Component for collapsible areas
interface DetailSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

function DetailSection({
  title,
  icon,
  children,
  defaultOpen = false,
  className,
}: DetailSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const contentId = React.useId();

  return (
    <div className={cn("border-b border-[#e9eae6]", className)}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center justify-between w-full py-2 px-4 text-left bg-transparent border-none cursor-pointer",
          "hover:bg-[#f8f8f7] transition-colors duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-inset"
        )}
      >
        <div className="flex items-center gap-2 text-[#1a1a1a]">
          <span className="flex items-center justify-center w-4 h-4 text-[#6b6b6b]">
            {icon}
          </span>
          <span className="text-[13px] font-semibold">{title}</span>
        </div>
        <span
          className={cn(
            "flex items-center justify-center text-[#6b6b6b] transition-transform duration-200",
            isOpen && "rotate-90"
          )}
        >
          <ChevronRightSmallIcon />
        </span>
      </button>
      <div
        id={contentId}
        role="region"
        hidden={!isOpen}
        className={cn(
          "overflow-hidden transition-all duration-200",
          isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 pb-3">{children}</div>
      </div>
    </div>
  );
}

// Link Row Component for the Links section
interface LinkRowProps {
  label: string;
  onAdd?: () => void;
}

function LinkRow({ label, onAdd }: LinkRowProps) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-[13px] font-normal text-[#1a1a1a]">{label}</span>
      <IconButton
        aria-label={`Add ${label}`}
        variant="ghost"
        size="sm"
        onClick={onAdd}
        className="h-6 w-6 text-[#6b6b6b] hover:text-[#1a1a1a]"
      >
        <PlusIcon />
      </IconButton>
    </div>
  );
}

interface ContactDetailsPanelProps {
  conversationId?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  channel?: string;
  assignee?: string;
  teamInbox?: string;
  leadData?: {
    name?: string;
    company?: string;
    type?: string;
    location?: string;
    owner?: string;
    email?: string;
    userId?: string;
  };
  conversationAttributes?: {
    aiTitle?: string;
    brand?: string;
    subject?: string;
    sentiment?: string;
    cxScoreRating?: string;
    cxScoreExplanation?: string;
  };
  onClose?: () => void;
  onExpand?: () => void;
  className?: string;
}

export default function ContactDetailsPanel({
  conversationId,
  contactName,
  contactEmail,
  contactPhone,
  channel,
  assignee = "Abdullah Muhammad",
  teamInbox,
  leadData,
  conversationAttributes = {
    brand: "RevOps.ai",
  },
  onClose,
  onExpand,
  className,
}: ContactDetailsPanelProps) {
  // Merge props with leadData defaults
  const mergedLeadData = {
    name: contactName,
    email: contactEmail,
    type: "Lead",
    location: channel ? `Channel: ${channel}` : undefined,
    userId: conversationId,
    ...leadData,
  };
  return (
    <div
      className={cn(
        "flex flex-col h-full w-[320px] min-w-[320px] bg-white rounded-2xl shadow-card overflow-hidden",
        className
      )}
    >
      {/* Header with Tabs */}
      <div className="flex items-center justify-between px-4 pt-2 pb-0 border-b border-[#e9eae6]">
        <div className="flex items-center gap-1">
          <button
            className={cn(
              "relative px-2 py-2 text-[13px] font-semibold bg-transparent border-none cursor-pointer transition-colors",
              "text-[#1a1a1a] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:bg-[#1a1a1a]",
              "hover:text-[#1a1a1a] focus-visible:outline-none"
            )}
          >
            Details
          </button>
          <button
            className={cn(
              "relative px-2 py-2 text-[13px] font-semibold bg-transparent border-none cursor-pointer transition-colors",
              "text-[#6b6b6b] hover:text-[#1a1a1a] focus-visible:outline-none"
            )}
          >
            Copilot
          </button>
        </div>
        <div className="flex items-center gap-0.5 pb-2">
          <IconButton
            aria-label="Expand panel"
            variant="ghost"
            size="sm"
            onClick={onExpand}
            className="h-6 w-6 text-[#6b6b6b] hover:text-[#1a1a1a] hover:bg-[#f0f1ef]"
          >
            <ExpandIcon />
          </IconButton>
          <IconButton
            aria-label="Close panel"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-6 w-6 text-[#6b6b6b] hover:text-[#1a1a1a] hover:bg-[#f0f1ef]"
          >
            <CloseIcon />
          </IconButton>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col pb-4">
          {/* Assignee Section */}
          <div className="px-4 py-3 border-b border-[#e9eae6]">
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-0.5">
                <p className="text-[13px] font-normal text-[#6b6b6b] m-0">
                  Assignee
                </p>
                <button
                  className={cn(
                    "flex items-center gap-2 px-2 py-1 -ml-2 text-left bg-transparent border-none rounded-lg cursor-pointer",
                    "hover:bg-[#f0f1ef] transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
                  )}
                >
                  <Avatar
                    initials="AM"
                    color="#f8b4c4"
                    size="xs"
                  />
                  <span className="text-[13px] font-normal text-[#1a1a1a]">
                    {assignee}
                  </span>
                </button>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-[13px] font-normal text-[#6b6b6b] m-0">
                  Team Inbox
                </p>
                <button
                  className={cn(
                    "flex items-center gap-2 px-2 py-1 -ml-2 text-left bg-transparent border-none rounded-lg cursor-pointer",
                    "hover:bg-[#f0f1ef] transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
                  )}
                >
                  <UnassignedIcon />
                  <span className="text-[13px] font-normal text-[#6b6b6b]">
                    {teamInbox || "Unassigned"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <DetailSection title="Links" icon={<LinkIcon />} defaultOpen={true}>
            <div className="flex flex-col">
              <LinkRow label="Tracker ticket" />
              <LinkRow label="Back-office tickets" />
              <LinkRow label="Side conversations" />
            </div>
          </DetailSection>

          {/* Conversation Attributes Section */}
          <DetailSection
            title="Conversation attributes"
            icon={<ChatIcon />}
            defaultOpen={true}
          >
            <div className="flex flex-col">
              <DataRow label="AI Title" value={conversationAttributes.aiTitle} />
              <DataRow label="ID" value={conversationId} showCopyButton />
              <DataRow label="Company" value={mergedLeadData.company} />
              <DataRow label="Brand" value={conversationAttributes.brand} />
              <DataRow
                label="Subject"
                placeholder="+ Add"
                onClick={() => {}}
              />
              <div className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-1">
                  <span className="text-[13px] font-normal text-[#6b6b6b]">
                    Sentiment
                  </span>
                </div>
                <button
                  className={cn(
                    "flex items-center gap-1 px-2 py-1 text-[13px] font-normal text-[#1a1a1a] bg-transparent border border-[#e9eae6] rounded-lg cursor-pointer",
                    "hover:bg-[#f8f8f7] transition-colors duration-150"
                  )}
                >
                  <span>Select</span>
                  <ChevronDownIcon />
                </button>
              </div>
              <DataRow label="CX Score rating" value={conversationAttributes.cxScoreRating} />
              <DataRow
                label="CX Score explanation"
                value={conversationAttributes.cxScoreExplanation}
              />
              <button
                className={cn(
                  "text-[13px] font-semibold text-[#1a1a1a] bg-transparent border-none cursor-pointer py-1 text-left",
                  "hover:underline"
                )}
              >
                See all
              </button>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-[13px] font-normal text-[#6b6b6b]">
                  Topics
                </span>
                <IconButton
                  aria-label="Add topic"
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 text-[#6b6b6b] hover:text-[#1a1a1a]"
                >
                  <PlusIcon />
                </IconButton>
              </div>
            </div>
          </DetailSection>

          {/* Lead Data Section */}
          <DetailSection
            title="Lead data"
            icon={<Avatar initials="?" color="#f0f1ef" size="xs" className="text-[#6b6b6b]" />}
            defaultOpen={true}
          >
            <div className="flex flex-col">
              <div className="flex items-center justify-between py-1.5 group">
                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <p className="text-[13px] font-normal text-[#6b6b6b] m-0">Name</p>
                  <p className={cn(
                    "text-[13px] font-normal m-0 truncate",
                    mergedLeadData.name ? "text-[#1a1a1a]" : "text-[#6b6b6b]"
                  )}>
                    {mergedLeadData.name || "—"}
                  </p>
                </div>
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <IconButton
                    aria-label="Copy name"
                    variant="ghost"
                    size="sm"
                    className="h-5 w-5"
                  >
                    <CopyIcon />
                  </IconButton>
                  <IconButton
                    aria-label="View lead"
                    variant="ghost"
                    size="sm"
                    className="h-5 w-5"
                  >
                    <ExternalLinkIcon />
                  </IconButton>
                </div>
              </div>
              <DataRow label="Company" value={mergedLeadData.company} />
              <DataRow label="Type" value={mergedLeadData.type} />
              <DataRow label="Phone" value={contactPhone} showCopyButton />
              <DataRow label="Channel" value={mergedLeadData.location} />
              <div className="flex flex-col gap-0.5 py-1.5">
                <p className="text-[13px] font-normal text-[#6b6b6b] m-0">Owner</p>
                <button
                  className={cn(
                    "flex items-center gap-1 px-2 py-1 -ml-2 text-[13px] font-normal text-[#6b6b6b] bg-transparent border-none rounded-lg cursor-pointer text-left",
                    "hover:bg-[#f0f1ef] transition-colors duration-150"
                  )}
                >
                  {mergedLeadData.owner || "—"}
                </button>
              </div>
              <DataRow label="Email" value={mergedLeadData.email} showCopyButton />
              <DataRow label="User id" value={mergedLeadData.userId} showCopyButton />
              <button
                className={cn(
                  "text-[13px] font-semibold text-[#1a1a1a] bg-transparent border-none cursor-pointer py-1 text-left",
                  "hover:underline"
                )}
              >
                See all
              </button>
            </div>
          </DetailSection>

          {/* Recent Conversations Section */}
          <DetailSection
            title="Recent conversations"
            icon={<ChatIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No recent conversations
            </p>
          </DetailSection>

          {/* Lead Notes Section */}
          <DetailSection
            title="Lead notes"
            icon={<NoteIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No notes yet
            </p>
          </DetailSection>

          {/* Lead Tags Section */}
          <DetailSection
            title="Lead tags"
            icon={<TagIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No tags
            </p>
          </DetailSection>

          {/* Lead Segments Section */}
          <DetailSection
            title="Lead segments"
            icon={<SegmentIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No segments
            </p>
          </DetailSection>

          {/* Recent Page Views Section */}
          <DetailSection
            title="Recent page views"
            icon={<PageIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No page views
            </p>
          </DetailSection>

          {/* Similar Conversations Section */}
          <DetailSection
            title="Similar conversations"
            icon={<SimilarIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No similar conversations
            </p>
          </DetailSection>

          {/* Company Details Section */}
          <DetailSection
            title="Company details"
            icon={<BuildingIcon />}
            defaultOpen={false}
          >
            <p className="text-[13px] font-normal text-[#6b6b6b]">
              No company associated
            </p>
          </DetailSection>

          {/* Edit Apps Button */}
          <div className="px-4 py-3">
            <button
              className={cn(
                "flex items-center gap-2 w-full px-3 py-2 text-[13px] font-semibold text-[#1a1a1a] bg-transparent border border-[#e9eae6] rounded-lg cursor-pointer",
                "hover:bg-[#f8f8f7] transition-colors duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a]"
              )}
            >
              <EditAppsIcon />
              <span>Edit apps</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
