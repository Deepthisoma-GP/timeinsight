import { ChevronDown, User, LogOut } from "lucide-react";
import { useNavigate } from "react-router";
import { getStoredPersona } from "../persona";
import { getInitials, personaProfiles } from "../profileData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface UserProfileDropdownProps {
  triggerClassName?: string;
  align?: "start" | "end";
}

export function UserProfileDropdown({
  triggerClassName = "",
  align = "end",
}: UserProfileDropdownProps) {
  const navigate = useNavigate();
  const activePersona = getStoredPersona() ?? "agent";
  const profile = personaProfiles[activePersona];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-3 ${triggerClassName}`}
        >
          <Avatar className="size-9 border border-[#FD4E59]/30">
            <AvatarFallback className="bg-[#FD4E59] text-sm font-semibold text-white">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-semibold leading-tight text-[#161916]">
              {profile.name}
            </span>
            <span className="block text-xs leading-tight text-[#6D7069]">
              {profile.role}
            </span>
          </span>
          <ChevronDown size={16} className="text-[#6D7069]" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        className="min-w-[16rem] rounded-xl border border-[#161916]/10 bg-white p-2 text-[#161916] shadow-[0_18px_48px_rgba(15,23,42,0.14)]"
      >
        <div className="flex items-center gap-3 px-3 py-3">
          <Avatar className="size-11 border border-[#FD4E59]/30">
            <AvatarFallback className="bg-[#FD4E59] text-base font-semibold text-white">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#161916]">{profile.name}</p>
            <p className="truncate text-xs text-[#6D7069]">{profile.email}</p>
            <span className="mt-1 inline-block rounded-full bg-[#FFF0DC] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6D7069]">
              {profile.role}
            </span>
          </div>
        </div>

        <DropdownMenuSeparator className="bg-[#161916]/10" />

        <DropdownMenuItem
          onSelect={() => navigate("/profile")}
          className="cursor-pointer rounded-lg px-3 py-2.5"
        >
          <User size={16} className="text-[#FD4E59]" />
          <span>My Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => navigate("/extension/login")}
          className="cursor-pointer rounded-lg px-3 py-2.5 text-[#FD4E59] focus:text-[#FD4E59]"
        >
          <LogOut size={16} className="text-[#FD4E59]" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
