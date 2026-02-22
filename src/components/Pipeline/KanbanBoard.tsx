"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import PipelineCard from "./PipelineCard";
import type { PipelineStage, PipelineContact } from "@/lib/hooks/usePipeline";

interface KanbanColumnProps {
  stage: PipelineStage;
  contacts: PipelineContact[];
  onMoveContact: (contactId: string, newStageId: string) => void;
}

function KanbanColumn({ stage, contacts, onMoveContact }: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const contactId = e.dataTransfer.getData("contactId");
    if (contactId) {
      onMoveContact(contactId, stage.id);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col min-w-[240px] w-[240px] bg-white rounded-xl shadow-card",
        "transition-all duration-150",
        isDragOver && "ring-2 ring-[#fa7938] ring-opacity-50"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Column Header */}
      <div className="flex items-center px-3 py-2 border-b border-[#e9eae6]">
        <div className="flex items-center gap-2">
          <h3 className="text-[13px] font-semibold text-[#1a1a1a]">
            {stage.name}
          </h3>
          <span className="text-[11px] text-[#646462] bg-[#f5f5f4] px-1.5 py-0.5 rounded-full font-medium">
            {contacts.length}
          </span>
        </div>
      </div>

      {/* Cards Container */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5 min-h-[120px] bg-[#fafaf9]">
        {contacts.map((contact) => (
          <PipelineCard key={contact.id} contact={contact} />
        ))}
        {contacts.length === 0 && (
          <div className={cn(
            "flex items-center justify-center h-16 rounded-lg",
            "border border-dashed border-[#e0e0de]",
            "text-xs text-[#9a9a98]",
            isDragOver && "border-[#fa7938] bg-[#fef3ed]"
          )}>
            Drop here
          </div>
        )}
      </div>
    </div>
  );
}

interface KanbanBoardProps {
  stages: PipelineStage[];
  contactsByStage: Record<string, PipelineContact[]>;
  onMoveContact: (contactId: string, newStageId: string) => void;
  loading?: boolean;
  activeStage?: string;
}

export default function KanbanBoard({
  stages,
  contactsByStage,
  onMoveContact,
  loading = false,
  activeStage = "all",
}: KanbanBoardProps) {
  // Filter stages if a specific stage is selected
  const visibleStages =
    activeStage === "all"
      ? stages
      : stages.filter((s) => s.id === activeStage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <span className="text-sm text-[#646462]">Loading pipeline...</span>
      </div>
    );
  }

  return (
    <div className="flex gap-3 p-3 pr-6 overflow-x-auto h-full">
      {visibleStages.map((stage) => (
        <KanbanColumn
          key={stage.id}
          stage={stage}
          contacts={contactsByStage[stage.id] || []}
          onMoveContact={onMoveContact}
        />
      ))}
    </div>
  );
}
