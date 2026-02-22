"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import ContactsSidebar from "./ContactsSidebar";
import ContactsTable from "./ContactsTable";
import {
  PeopleIcon,
  FolderIcon,
  PlusIcon,
  SendIcon,
  TagIcon,
  MoreIcon,
  ChevronDownIcon,
  ColumnsIcon,
  ListIcon,
  SettingsIcon,
  InfoIcon,
  BookIcon,
  UserPlusIcon,
} from "./icons";
import { useContacts } from "@/lib/hooks/useContacts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

// Segment title mapping
const segmentTitles: Record<string, string> = {
  "all-users": "All users",
  "all-leads": "All leads",
  active: "Active",
  new: "New",
  "all-companies": "All companies",
  conversations: "Conversations",
};

export default function Contacts() {
  const [activeSegment, setActiveSegment] = useState("all-leads");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const { contacts, loading, counts } = useContacts();

  const segmentTitle = segmentTitles[activeSegment] || "Contacts";

  return (
    <div className="flex flex-1 h-full bg-[#eff0eb] pr-2 py-2">
      <div className="flex flex-row flex-1 gap-2 h-full">
        {/* Sidebar */}
        <div className="flex shrink-0">
          <ContactsSidebar
            activeSegment={activeSegment}
            onSegmentChange={setActiveSegment}
            counts={counts}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-card overflow-hidden">
          {/* Header */}
          <header className="shrink-0 border-b border-[#e9eae6]">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center text-[#646462]">
                  <FolderIcon />
                </div>
                <h1 className="text-lg font-semibold text-[#1a1a1a]">
                  {segmentTitle}
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="h-9 px-3 gap-2 border-[#e9eae6] text-[#1a1a1a] hover:bg-[#f5f5f4]"
                    >
                      <BookIcon />
                      <span>Learn</span>
                      <ChevronDownIcon />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Getting started</DropdownMenuItem>
                    <DropdownMenuItem>Documentation</DropdownMenuItem>
                    <DropdownMenuItem>Best practices</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="h-9 px-3 gap-2 bg-[#1a1a1a] text-white hover:bg-[#333333]">
                      <UserPlusIcon />
                      <span>New users or leads</span>
                      <ChevronDownIcon />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Add new user</DropdownMenuItem>
                    <DropdownMenuItem>Add new lead</DropdownMenuItem>
                    <DropdownMenuItem>Import contacts</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          {/* Filter Bar */}
          <div className="shrink-0 px-6 py-3 border-b border-[#e9eae6]">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#e9eae6] bg-white text-sm font-medium text-[#1a1a1a] hover:bg-[#f5f5f4] transition-colors">
                <PeopleIcon />
                <span>Leads</span>
              </button>
              <button className="flex items-center gap-1.5 text-sm font-medium text-[#f97316] hover:text-[#ea580c] transition-colors">
                <PlusIcon />
                <span>Add filter</span>
              </button>
              <button className="flex items-center gap-1.5 text-sm font-medium text-[#f97316] hover:text-[#ea580c] transition-colors">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7 13L3 9L4.41 7.59L7 10.17L11.59 5.59L13 7L7 13Z"
                    fill="currentColor"
                  />
                  <path d="M3 1H11V3H3V1Z" fill="currentColor" />
                </svg>
                <span>Save segment</span>
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <div className="shrink-0 px-6 py-3 border-b border-[#e9eae6]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-[#1a1a1a]">
                  {contacts.length} leads
                </span>
                <div className="h-5 w-px bg-[#e9eae6]" />
                <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#f5f5f4] text-sm text-[#1a1a1a] transition-colors">
                  <SendIcon />
                  <span>New message</span>
                </button>
                <button className="flex items-center gap-2 px-2 py-1 rounded hover:bg-[#f5f5f4] text-sm text-[#1a1a1a] transition-colors">
                  <TagIcon />
                  <span>Add tag</span>
                </button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 px-2 py-1 rounded hover:bg-[#f5f5f4] text-sm text-[#1a1a1a] transition-colors">
                      <span>More</span>
                      <ChevronDownIcon />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start">
                    <DropdownMenuItem>Export contacts</DropdownMenuItem>
                    <DropdownMenuItem>Delete contacts</DropdownMenuItem>
                    <DropdownMenuItem>Archive contacts</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 h-8 px-2 rounded border border-[#e9eae6] hover:bg-[#f5f5f4] text-[#646462] transition-colors">
                      <ColumnsIcon />
                      <ChevronDownIcon />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Show/hide columns</DropdownMenuItem>
                    <DropdownMenuItem>Reset columns</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <div className="flex items-center border border-[#e9eae6] rounded overflow-hidden">
                  <button className="w-8 h-8 flex items-center justify-center bg-[#1a1a1a] text-white">
                    <ListIcon />
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center hover:bg-[#f5f5f4] text-[#646462]">
                    <SettingsIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Info Banner */}
          <div className="shrink-0 px-6 py-3 bg-[#eff6ff] border-b border-[#bfdbfe]">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 flex items-center justify-center text-[#3b82f6]">
                <InfoIcon />
              </div>
              <span className="text-sm text-[#1e40af]">
                Enforce identity verification to protect customer conversations
                and prevent impersonation.{" "}
                <a href="#" className="underline font-medium">
                  Set up identity verification.
                </a>
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-auto">
            <ContactsTable
              contacts={contacts}
              loading={loading}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
