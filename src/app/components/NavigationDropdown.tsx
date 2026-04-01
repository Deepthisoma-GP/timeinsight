import { ChevronDown, LogIn, Users } from "lucide-react";
import { useNavigate } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface NavigationDropdownProps {
  label?: string;
  triggerClassName?: string;
  align?: "start" | "end";
}

export function NavigationDropdown({
  label = "Navigate",
  triggerClassName = "",
  align = "end",
}: NavigationDropdownProps) {
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-2 ${triggerClassName}`}
        >
          <span>{label}</span>
          <ChevronDown size={16} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        className="min-w-[13rem] rounded-xl border border-[#161916]/10 bg-white p-2 text-[#161916] shadow-[0_18px_48px_rgba(15,23,42,0.14)]"
      >
        <DropdownMenuLabel className="text-xs uppercase tracking-[0.2em] text-[#6D7069]">
          Navigate
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[#161916]/10" />
        <DropdownMenuItem
          onSelect={() => navigate("/personas")}
          className="cursor-pointer rounded-lg px-3 py-2.5"
        >
          <Users size={16} className="text-[#FD4E59]" />
          <span>Personas</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => navigate("/extension/login")}
          className="cursor-pointer rounded-lg px-3 py-2.5"
        >
          <LogIn size={16} className="text-[#FD4E59]" />
          <span>Extension Login</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
