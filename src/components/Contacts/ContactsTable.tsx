"use client";

import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar } from "@/components/ui";
import { ChatIcon, SortIcon } from "./icons";
import type { ContactDisplay } from "@/lib/hooks/useContacts";

interface ContactsTableProps {
  contacts: ContactDisplay[];
  loading?: boolean;
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
}

export default function ContactsTable({
  contacts,
  loading,
  selectedIds,
  onSelectionChange,
}: ContactsTableProps) {
  const allSelected = contacts.length > 0 && selectedIds.length === contacts.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < contacts.length;

  const handleSelectAll = () => {
    if (allSelected) {
      onSelectionChange([]);
    } else {
      onSelectionChange(contacts.map((c) => c.id));
    }
  };

  const handleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((i) => i !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <span className="text-sm text-[#646462]">Loading contacts...</span>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <span className="text-sm text-[#646462]">No contacts found</span>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-b border-[#e9eae6] hover:bg-transparent">
          <TableHead className="w-10 pl-4">
            <Checkbox
              checked={allSelected}
              onCheckedChange={handleSelectAll}
              aria-label="Select all contacts"
              className="data-[state=checked]:bg-[#1a1a1a] data-[state=checked]:border-[#1a1a1a]"
            />
          </TableHead>
          <TableHead className="min-w-[300px]">
            <div className="flex items-center gap-2 text-[#646462]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <text x="7" y="10" textAnchor="middle" fontSize="8" fill="currentColor">?</text>
              </svg>
              <span className="text-sm font-medium text-[#1a1a1a]">Name</span>
            </div>
          </TableHead>
          <TableHead className="min-w-[140px]">
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-[#646462]">
                <rect x="1" y="2" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="1" y1="5" x2="13" y2="5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-sm font-medium text-[#1a1a1a]">Last seen</span>
            </div>
          </TableHead>
          <TableHead className="min-w-[100px]">
            <button className="flex items-center gap-1 text-[#f97316] hover:text-[#ea580c]">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                <circle cx="7" cy="5" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M2 13C2 10.5 4.5 9 7 9C9.5 9 12 10.5 12 13" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-sm font-medium">Type</span>
              <SortIcon />
            </button>
          </TableHead>
          <TableHead className="min-w-[140px]">
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-[#646462]">
                <rect x="1" y="2" width="12" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <line x1="1" y1="5" x2="13" y2="5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="text-sm font-medium text-[#1a1a1a]">First seen</span>
            </div>
          </TableHead>
          <TableHead className="min-w-[120px]">
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-[#646462]">
                <rect x="1" y="1" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <rect x="4" y="6" width="6" height="4" fill="currentColor" />
              </svg>
              <span className="text-sm font-medium text-[#1a1a1a]">City</span>
            </div>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {contacts.map((contact) => (
          <TableRow
            key={contact.id}
            className={cn(
              "border-b border-[#e9eae6] cursor-pointer group",
              selectedIds.includes(contact.id)
                ? "bg-[#f5f5f4]"
                : "hover:bg-[#fafaf9]"
            )}
          >
            <TableCell className="pl-4">
              <Checkbox
                checked={selectedIds.includes(contact.id)}
                onCheckedChange={() => handleSelectOne(contact.id)}
                aria-label={`Select ${contact.name}`}
                className="data-[state=checked]:bg-[#1a1a1a] data-[state=checked]:border-[#1a1a1a]"
              />
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar
                  initials={contact.initials}
                  color={contact.avatarColor}
                  size="md"
                />
                <span className="text-sm text-[#1a1a1a]">{contact.name}</span>
                <button
                  className="w-6 h-6 flex items-center justify-center rounded hover:bg-[#e5e5e4] text-[#9a9a98] hover:text-[#646462] opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Open conversation"
                >
                  <ChatIcon />
                </button>
              </div>
            </TableCell>
            <TableCell>
              <span className="text-sm text-[#1a1a1a]">{contact.lastSeen}</span>
            </TableCell>
            <TableCell>
              <span className="text-sm text-[#1a1a1a]">
                {contact.type === 'lead' ? 'Lead' : 'User'}
              </span>
            </TableCell>
            <TableCell>
              <span className="text-sm text-[#1a1a1a]">{contact.firstSeen}</span>
            </TableCell>
            <TableCell>
              <span className="text-sm text-[#1a1a1a]">{contact.city}</span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
