import { Bell } from "lucide-react";
import { useNavigate } from "react-router";
import { getStoredPersona } from "../persona";
import { getUnreadCount } from "../notificationsData";

interface NotificationBellProps {
  triggerClassName?: string;
}

export function NotificationBell({ triggerClassName = "" }: NotificationBellProps) {
  const navigate = useNavigate();
  const persona = getStoredPersona() ?? "agent";
  const unreadCount = getUnreadCount(persona);

  return (
    <button
      type="button"
      onClick={() => navigate("/notifications")}
      aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} pending` : ""}`}
      className={`relative inline-flex items-center justify-center ${triggerClassName}`}
    >
      <Bell size={20} className="text-[#161916]" />
      {unreadCount > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex min-w-[18px] items-center justify-center rounded-full bg-[#FD4E59] px-1 text-[10px] font-semibold leading-[18px] text-white shadow-sm">
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </button>
  );
}
