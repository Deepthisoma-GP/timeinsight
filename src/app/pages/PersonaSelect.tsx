import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";
import { NavigationDropdown } from "../components/NavigationDropdown";
import {
  getPersonaConfig,
  personaConfigs,
  setStoredPersona,
  type PersonaKey,
} from "../persona";

const personaOrder: PersonaKey[] = ["agent", "supervisor", "admin"];

export function PersonaSelect() {
  const navigate = useNavigate();

  const handlePersonaSelect = (persona: PersonaKey) => {
    const config = getPersonaConfig(persona);
    setStoredPersona(persona);
    navigate(config.landingPath);
  };

  return (
    <div className="min-h-screen bg-[#0B0D17] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(253,78,89,0.24),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(255,171,40,0.18),_transparent_28%),linear-gradient(180deg,_rgba(11,13,23,0.96)_0%,_rgba(8,10,18,1)_100%)]" />

      <div className="relative px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="fixed right-4 top-4 z-50">
            <NavigationDropdown
              label="Navigate"
              triggerClassName="rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm text-white/90 shadow-[0_16px_36px_rgba(0,0,0,0.16)] backdrop-blur-sm transition hover:bg-white/12"
            />
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-white/12 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
              Dashboard Access
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Choose any persona to explore.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
              Each persona lands on its own starting tab and only sees the navigation items allowed for
              that role.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {personaOrder.map((personaKey) => {
              const persona = personaConfigs[personaKey];
              const Icon = persona.icon;

              return (
                <div
                  key={persona.key}
                  className="flex h-full flex-col rounded-[32px] border border-white/10 bg-white/8 p-6 shadow-[0_26px_80px_rgba(0,0,0,0.22)] backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#161916]">
                      <Icon size={26} />
                    </div>
                    <div className="rounded-full border border-white/12 bg-black/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                      {persona.label}
                    </div>
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold text-white">{persona.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-white/70">{persona.description}</p>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                      Visible tabs
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {persona.navItems.map((item) => (
                        <div
                          key={item.path}
                          className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-sm text-white/85"
                        >
                          {item.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-8">
                    <button
                      type="button"
                      onClick={() => handlePersonaSelect(persona.key)}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
                    >
                      <span>Enter as {persona.label}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
