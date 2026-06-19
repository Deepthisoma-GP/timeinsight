import {
  BadgeCheck,
  Building2,
  IdCard,
  Mail,
  User as UserIcon,
} from "lucide-react";
import { getStoredPersona } from "../persona";
import { getInitials, personaProfiles } from "../profileData";

export function ProfileDetails() {
  const persona = getStoredPersona() ?? "agent";
  const profile = personaProfiles[persona];

  const details = [
    { label: "Employee ID", value: profile.employeeId, Icon: IdCard },
    { label: "Name", value: profile.name, Icon: UserIcon },
    { label: "Email", value: profile.email, Icon: Mail },
    { label: "Department / Account", value: profile.department, Icon: Building2 },
    { label: "Role", value: profile.role, Icon: BadgeCheck },
  ];

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#161916]">My Profile</h1>
        <p className="text-[#6D7069] mt-1">Your employee profile and role details.</p>
      </div>

      <div className="rounded-xl border border-[#494949]/10 bg-card shadow-sm">
        <div className="flex items-center gap-4 border-b border-[#494949]/15 p-6">
          <div className="flex size-16 items-center justify-center rounded-full bg-[#FD4E59] text-xl font-semibold text-white">
            {getInitials(profile.name)}
          </div>
          <div className="min-w-0">
            <p className="text-xl font-semibold text-[#161916]">{profile.name}</p>
            <p className="text-sm text-[#6D7069]">{profile.email}</p>
            <span className="mt-2 inline-block rounded-full bg-[#FFF0DC] px-3 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#6D7069]">
              {profile.role}
            </span>
          </div>
        </div>

        <dl className="divide-y divide-[#494949]/10">
          {details.map(({ label, value, Icon }) => (
            <div key={label} className="flex items-center gap-4 px-6 py-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF8F4] text-[#FD4E59]">
                <Icon size={18} />
              </div>
              <dt className="text-sm text-[#6D7069]">{label}</dt>
              <dd className="ml-auto text-right text-sm font-medium text-[#161916]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
