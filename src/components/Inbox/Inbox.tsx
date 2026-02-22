"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import InboxSidebar from "./InboxSidebar";
import ConversationList from "./ConversationList";
import SearchPanel from "./SearchPanel";
import ConversationPanel from "./ConversationPanel";
import ContactDetailsPanel from "./ContactDetailsPanel";
import type { ConversationDisplay } from "@/lib/hooks/useConversations";

export default function Inbox() {
  const [isMenuHidden, setIsMenuHidden] = useState(false);
  const [activeItem, setActiveItem] = useState("inbox");
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<ConversationDisplay | null>(null);
  const [isDetailsPanelOpen, setIsDetailsPanelOpen] = useState(true);

  const toggleMenu = () => {
    setIsMenuHidden(!isMenuHidden);
  };

  const toggleDetailsPanel = () => {
    setIsDetailsPanelOpen(!isDetailsPanelOpen);
  };

  const handleSelectConversation = (id: string, conversation: ConversationDisplay) => {
    setSelectedConversationId(id);
    setSelectedConversation(conversation);
  };

  return (
    <div className="flex flex-1 h-full bg-[#eff0eb] pr-2 py-2">
      {activeItem === "search" ? (
        // Search view: Sidebar and SearchPanel are SEPARATE containers with gap
        <div className="flex flex-row flex-1 gap-2">
          <div
            className={cn(
              "flex bg-[#fbfbf9] rounded-2xl shadow-card overflow-hidden min-w-fit max-w-max transition-all duration-200",
              isMenuHidden && "min-w-0 max-w-0 opacity-0"
            )}
          >
            <InboxSidebar
              isHidden={isMenuHidden}
              activeItem={activeItem}
              onItemClick={setActiveItem}
            />
          </div>
          <div className="flex flex-row flex-1 bg-[#fbfbf9] rounded-2xl shadow-card overflow-hidden">
            <SearchPanel
              isMenuHidden={isMenuHidden}
              onToggleMenu={toggleMenu}
            />
          </div>
        </div>
      ) : (
        // Inbox view: Sidebar + ConversationList in one container, ConversationPanel in another
        <div className="flex flex-row flex-1 gap-2 h-full">
          <div className="flex bg-[#fbfbf9] rounded-2xl shadow-card overflow-hidden shrink-0">
            <InboxSidebar
              isHidden={isMenuHidden}
              activeItem={activeItem}
              onItemClick={setActiveItem}
            />
            <ConversationList
              isMenuHidden={isMenuHidden}
              onToggleMenu={toggleMenu}
              selectedId={selectedConversationId}
              onSelectConversation={handleSelectConversation}
            />
          </div>
          {selectedConversation && (
            <>
              <ConversationPanel
                conversationId={selectedConversationId}
                conversationTitle={selectedConversation.name}
                channel={selectedConversation.channel}
              />
              {isDetailsPanelOpen && (
                <ContactDetailsPanel
                  conversationId={selectedConversationId || undefined}
                  contactName={selectedConversation.name}
                  contactEmail={selectedConversation.contactEmail || undefined}
                  contactPhone={selectedConversation.contactPhone}
                  channel={selectedConversation.channel || undefined}
                  onClose={toggleDetailsPanel}
                />
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
