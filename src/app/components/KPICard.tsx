import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  color?: string;
}

export function KPICard({ 
  title, 
  value, 
  change, 
  changeType = "neutral", 
  icon: Icon,
  color = "#FD4E59"
}: KPICardProps) {
  const changeColors = {
    positive: "text-green-600",
    negative: "text-[#FD4E59]",
    neutral: "text-[#6D7069]",
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-[#494949]/10 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[#6D7069] mb-1">{title}</p>
          <p className="text-3xl font-bold text-[#161916] mb-2">{value}</p>
          {change && (
            <p className={`text-sm ${changeColors[changeType]}`}>
              {change}
            </p>
          )}
        </div>
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: color + "20" }}
        >
          <Icon size={24} style={{ color }} />
        </div>
      </div>
    </div>
  );
}
