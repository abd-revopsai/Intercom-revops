"use client";

import { useState } from "react";
import Link from "next/link";
import { Boxes, ChevronsUpDown, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { HomeIcon } from "../Sidebar/icons";

const teams = [
  { id: "1", name: "Acme Corp", initials: "AC" },
  { id: "2", name: "Design Team", initials: "DT" },
  { id: "3", name: "Engineering", initials: "EN" },
];

export default function Header() {
  const [selectedTeam, setSelectedTeam] = useState(teams[0]);

  return (
    <header className="fixed top-2 left-2 right-2 flex items-center h-11 px-4 bg-[#fbfbf9] rounded-[16px] shadow-card z-[100]">
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center justify-center w-7 h-7 text-[#1f1f1f] no-underline [&_svg]:w-[22px] [&_svg]:h-[22px]"
      >
        <HomeIcon />
      </Link>

      {/* Divider */}
      <div className="w-px h-5 bg-[#e9eae6] mx-3 shrink-0" />

      {/* Team Selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1 py-1.5 px-2 bg-transparent border-none rounded-lg cursor-pointer transition-colors duration-150 hover:bg-[#f0f1ef]">
            <span className="flex items-center justify-center text-[#1a1a1a]">
              <Boxes className="w-4 h-4" />
            </span>
            <span className="text-sm font-semibold text-[#1a1a1a] leading-5">
              {selectedTeam.name}
            </span>
            <span className="flex items-center justify-center text-[#6b6b6b]">
              <ChevronsUpDown className="w-3.5 h-3.5" />
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {teams.map((team) => (
            <DropdownMenuItem
              key={team.id}
              onClick={() => setSelectedTeam(team)}
              className={cn(
                selectedTeam.id === team.id &&
                  "bg-white shadow-active hover:bg-white focus:bg-white"
              )}
            >
              {team.name}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <span className="flex items-center justify-center w-[18px] h-[18px] bg-[#1a1a1a] rounded-full text-white">
              <Plus className="w-3 h-3" />
            </span>
            Create new team
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
