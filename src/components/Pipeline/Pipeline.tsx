"use client";

import { useState } from "react";
import PipelineSidebar from "./PipelineSidebar";
import KanbanBoard from "./KanbanBoard";
import { usePipeline } from "@/lib/hooks/usePipeline";

// Icons
const KanbanIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M14 1H2C0.9 1 0 1.9 0 3V13C0 14.1 0.9 15 2 15H14C15.1 15 16 14.1 16 13V3C16 1.9 15.1 1 14 1ZM5 13H2V3H5V13ZM10 9H7V3H10V9ZM14 11H11V3H14V11Z" />
  </svg>
);

// Stage title mapping
const stageTitles: Record<string, string> = {
  all: "All Stages",
  new: "New Lead",
  contacted: "Contacted",
  qualified: "Qualified",
  proposal: "Proposal Sent",
  negotiation: "Negotiation",
  won: "Won",
  lost: "Lost",
};

export default function Pipeline() {
  const [activeStage, setActiveStage] = useState("all");
  const {
    stages,
    loading,
    moveContact,
    getContactsByStage,
    getStageTotals,
    totalValue,
    totalContacts,
  } = usePipeline();

  const contactsByStage = getContactsByStage();
  const stageTotals = getStageTotals();
  const stageTitle = stageTitles[activeStage] || "Pipeline";

  return (
    <div className="flex flex-1 h-full bg-[#eff0eb] p-2">
      <div className="flex flex-row flex-1 gap-2 h-full overflow-hidden">
        {/* Sidebar */}
        <div className="flex shrink-0 bg-[#fbfbf9] rounded-2xl shadow-card overflow-hidden">
          <PipelineSidebar
            stages={stages}
            stageTotals={stageTotals}
            activeStage={activeStage}
            onStageChange={setActiveStage}
            totalValue={totalValue}
            totalContacts={totalContacts}
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-1 flex-col min-w-0 bg-white rounded-2xl shadow-card overflow-hidden">
          {/* Header */}
          <header className="shrink-0 border-b border-[#e9eae6]">
            <div className="flex items-center px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 flex items-center justify-center text-[#646462]">
                  <KanbanIcon />
                </div>
                <h1 className="text-lg font-semibold text-[#1a1a1a]">
                  {stageTitle}
                </h1>
              </div>
            </div>
          </header>

          {/* Kanban Board */}
          <div className="flex-1 overflow-hidden bg-[#f5f5f4]">
            <KanbanBoard
              stages={stages}
              contactsByStage={contactsByStage}
              onMoveContact={moveContact}
              loading={loading}
              activeStage={activeStage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
