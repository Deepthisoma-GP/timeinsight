import {
  Activity,
  Brain,
  Globe,
  Settings,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type PersonaKey = "agent" | "supervisor" | "admin";

export interface PersonaNavItem {
  path: string;
  label: string;
  icon: LucideIcon;
}

export interface PersonaConfig {
  key: PersonaKey;
  label: string;
  title: string;
  description: string;
  landingPath: string;
  icon: LucideIcon;
  navItems: PersonaNavItem[];
  allowedPrefixes: string[];
}

const PRODUCTIVITY_NAV: PersonaNavItem = {
  path: "/agent",
  label: "Productivity",
  icon: Activity,
};

const WORKFORCE_NAV: PersonaNavItem = {
  path: "/workforce",
  label: "Workforce Dashboard",
  icon: Users,
};

const LIVE_TRACKING_NAV: PersonaNavItem = {
  path: "/live-productivity",
  label: "Live Productivity Tracking",
  icon: Globe,
};

const INSIGHTS_NAV: PersonaNavItem = {
  path: "/insights",
  label: "Insights",
  icon: Brain,
};

const ADMIN_NAV: PersonaNavItem = {
  path: "/admin",
  label: "Admin",
  icon: Settings,
};

export const PERSONA_STORAGE_KEY = "timeinsight.persona";

export const personaConfigs: Record<PersonaKey, PersonaConfig> = {
  agent: {
    key: "agent",
    label: "Agent",
    title: "Individual productivity workspace",
    description: "Focused access to the personal productivity experience for a single employee.",
    landingPath: "/agent",
    icon: Activity,
    navItems: [PRODUCTIVITY_NAV],
    allowedPrefixes: ["/agent", "/notifications", "/profile"],
  },
  supervisor: {
    key: "supervisor",
    label: "Supervisor",
    title: "Team oversight workspace",
    description: "View the workforce dashboard, live tracking, and AI insights.",
    landingPath: "/workforce",
    icon: Users,
    navItems: [WORKFORCE_NAV, LIVE_TRACKING_NAV, INSIGHTS_NAV],
    allowedPrefixes: ["/workforce", "/live-productivity", "/insights", "/notifications", "/profile"],
  },
  admin: {
    key: "admin",
    label: "Admin",
    title: "Operational control workspace",
    description: "Access the workforce dashboard, live tracking, AI insights, and admin tools.",
    landingPath: "/workforce",
    icon: ShieldCheck,
    navItems: [WORKFORCE_NAV, LIVE_TRACKING_NAV, INSIGHTS_NAV, ADMIN_NAV],
    allowedPrefixes: ["/workforce", "/live-productivity", "/insights", "/admin", "/notifications", "/profile"],
  },
};

export function getPersonaConfig(persona: PersonaKey) {
  return personaConfigs[persona];
}

export function getStoredPersona(): PersonaKey | null {
  if (typeof window === "undefined") return null;

  const storedPersona = window.localStorage.getItem(PERSONA_STORAGE_KEY);
  if (storedPersona === "agent" || storedPersona === "supervisor" || storedPersona === "admin") {
    return storedPersona;
  }

  return null;
}

export function setStoredPersona(persona: PersonaKey) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PERSONA_STORAGE_KEY, persona);
}

export function isPathAllowedForPersona(persona: PersonaKey, pathname: string) {
  return personaConfigs[persona].allowedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
