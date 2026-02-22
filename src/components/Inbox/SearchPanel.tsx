"use client";

import {
  SearchIcon,
  PanelLeftIcon,
  UserIcon,
  UsersIcon,
  TagIcon,
  BuildingIcon,
  CalendarIcon,
  StatusIcon,
  StarIcon,
  TitleIcon,
  TopicIcon,
  PlusIcon,
  ChevronDownIcon,
} from "./icons";

interface SearchPanelProps {
  onToggleMenu?: () => void;
  isMenuHidden?: boolean;
}

export default function SearchPanel({
  onToggleMenu,
  isMenuHidden = false,
}: SearchPanelProps) {
  return (
    <div className="flex-1 flex flex-col bg-transparent">
      {/* Search Header */}
      <div className="flex items-center py-4 pr-6 pl-4 h-[65px] border-b border-[#e9eae6] box-border gap-2">
        <button
          className="flex items-center justify-center w-8 h-8 p-2 border-none bg-[#f8f8f7] rounded-full text-[#6b6b6b] cursor-pointer shrink-0 transition-colors duration-150 hover:bg-[#f0f1ef]"
          onClick={onToggleMenu}
          title={isMenuHidden ? "Show menu" : "Hide menu"}
        >
          <PanelLeftIcon />
        </button>
        <div className="w-px h-5 bg-[#e9eae6] mx-2 ml-1 shrink-0" />
        <SearchIcon />
        <input
          type="text"
          placeholder="Search"
          className="flex-1 border-none bg-transparent text-lg font-normal text-[#1a1a1a] leading-5 outline-none p-0 ml-2 placeholder:text-[#1a1a1a]"
          aria-label="Search"
        />
      </div>

      {/* Filter Bar */}
      <div className="flex justify-between items-start pt-3 pb-4 pr-6 pl-4 gap-2 shrink-0">
        <div className="flex flex-wrap gap-1 items-center flex-1">
          <button className="flex items-center justify-center px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            All
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <UserIcon />
            <span>Assigned to</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <UsersIcon />
            <span>Team</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <TagIcon />
            <span>Tag</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <UserIcon />
            <span>User</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <BuildingIcon />
            <span>Company</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <CalendarIcon />
            <span>Created</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <StatusIcon />
            <span>Status</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <StarIcon />
            <span>Priority</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <TitleIcon />
            <span>Title</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-[#f8f8f7] text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <TopicIcon />
            <span>Topic</span>
          </button>
          <button className="flex items-center gap-1 px-3 py-2 h-8 bg-transparent text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer transition-colors duration-150 hover:bg-[#f8f8f7]">
            <PlusIcon />
            <span>filters</span>
          </button>
        </div>
        <button className="flex items-center gap-1 px-3 py-2 h-8 bg-transparent text-[#1a1a1a] text-sm font-semibold leading-5 border-none rounded-full cursor-pointer shrink-0 transition-colors duration-150 hover:bg-[#f8f8f7]">
          <span>Relevance</span>
          <ChevronDownIcon />
        </button>
      </div>

      {/* Empty State */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="flex flex-col items-center text-center max-w-96">
          <div className="w-6 h-6 text-[#646462] mb-4 [&_svg]:w-6 [&_svg]:h-6">
            <SearchIcon />
          </div>
          <div className="text-lg font-semibold text-[#1a1a1a] leading-6 mb-2">
            Search conversations or tickets
          </div>
          <div className="text-[13px] font-normal text-[#646462] leading-5 text-center">
            Type in a keyword, email or a conversation/ticket ID. Tip: Use double
            quotes to only search for exact keyword matches.{" "}
            <a
              href="https://www.intercom.com/help/en/articles/7256569-how-to-use-inbox-search"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#646462] underline hover:text-[#1a1a1a]"
            >
              Learn more
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
