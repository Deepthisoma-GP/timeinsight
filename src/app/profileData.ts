import type { PersonaKey } from "./persona";

export interface ProfileInfo {
  name: string;
  email: string;
  employeeId: string;
  department: string;
  role: string;
}

export const personaProfiles: Record<PersonaKey, ProfileInfo> = {
  agent: {
    name: "Michael Rodriguez",
    email: "michael.rodriguez@timeinsight.com",
    employeeId: "EMP-10482",
    department: "Ad Operations — Account Nexus",
    role: "Agent",
  },
  supervisor: {
    name: "Jennifer Walsh",
    email: "jennifer.walsh@timeinsight.com",
    employeeId: "EMP-20917",
    department: "Workforce Operations — Account Nexus",
    role: "Supervisor",
  },
  admin: {
    name: "Priya Sharma",
    email: "priya.sharma@timeinsight.com",
    employeeId: "EMP-30055",
    department: "Platform Administration",
    role: "Admin",
  },
};

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
