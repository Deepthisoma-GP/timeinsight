import { useState, type ReactNode } from "react";
import {
  Bell,
  Clock3,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import { NavigationDropdown } from "../../components/NavigationDropdown";

type ExtensionStepId = "login" | "identity" | "schedule" | "tracking";

interface ExtensionBrowserShellProps {
  currentStep: ExtensionStepId;
  title: string;
  description: string;
  children: ReactNode;
  browserOverlay?: ReactNode;
  defaultOpen?: boolean;
  compactPopup?: boolean;
}

const toolbarState = {
  login: {
    label: "Extension ready",
    detail: "Click to sign in",
    accent: "bg-[#FFF2E4] text-[#FD4E59]",
  },
  identity: {
    label: "Verification open",
    detail: "Confirm operator",
    accent: "bg-[#EAFBF7] text-[#0F9E82]",
  },
  schedule: {
    label: "Meetings open",
    detail: "Declare schedule",
    accent: "bg-[#FFF2E4] text-[#FD4E59]",
  },
  tracking: {
    label: "Tracking live",
    detail: "Session is active",
    accent: "bg-[#EAFBF7] text-[#0F9E82]",
  },
} as const;

const leftMenu = ["For You", "Explore", "LIVE", "Messages", "Analytics", "Creator Tools"];

const moderationQueue = [
  {
    title: "Brand safety review",
    meta: "12 clips waiting",
    status: "Priority",
  },
  {
    title: "Livestream comments",
    meta: "48 flagged items",
    status: "In progress",
  },
  {
    title: "Creator approvals",
    meta: "9 pending decisions",
    status: "Queued",
  },
];

const trendingTopics = [
  "#launchweek",
  "#officetok",
  "#creatoreconomy",
  "#streamsetup",
];

export function ExtensionBrowserShell({
  currentStep,
  title,
  description,
  children,
  browserOverlay,
  defaultOpen = true,
  compactPopup = false,
}: ExtensionBrowserShellProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const state = toolbarState[currentStep];

  return (
    <div className="min-h-screen overflow-hidden bg-[#0B0D17] text-[#161916]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,56,92,0.24),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(37,244,238,0.14),_transparent_24%),linear-gradient(180deg,_rgba(11,13,23,0.94)_0%,_rgba(8,10,18,1)_100%)]" />

      <div className="relative px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1920px]">
          <div className="aspect-[16/9] overflow-hidden rounded-[32px] border border-white/10 bg-[#F3F5FA] shadow-[0_36px_140px_rgba(0,0,0,0.38)]">
            <div className="flex h-full flex-col">
            <div className="border-b border-[#D7DDEA] bg-white px-4 py-4 sm:px-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                  <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                  <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                </div>

                <div className="hidden min-w-[11rem] items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFD] px-4 py-2 text-sm text-[#50607B] md:flex">
                  <Search size={14} />
                  Search TikTok
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-[#DEE4F0] bg-[#F8FAFD] px-4 py-2 text-sm text-[#50607B]">
                  <Lock size={14} className="shrink-0" />
                  <span className="truncate">https://www.tiktok.com/foryou</span>
                </div>

                <div className="ml-auto flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsOpen((open) => !open)}
                    className={`relative inline-flex items-center gap-3 rounded-2xl border px-3 py-2 transition ${
                      isOpen
                        ? "border-[#FD4E59]/25 bg-[#FFF2E4] shadow-[0_8px_24px_rgba(253,78,89,0.18)]"
                        : "border-[#D9E0EC] bg-white hover:border-[#FD4E59]/25 hover:bg-[#FFF7F0]"
                    }`}
                  >
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#161916] text-white">
                      <ShieldCheck size={18} />
                      <span
                        className={`absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-white ${
                          currentStep === "tracking" ? "bg-[#22C55E]" : "bg-[#FD4E59]"
                        }`}
                      />
                    </div>
                    <div className="hidden text-left sm:block">
                      <p className="text-sm font-semibold text-[#161916]">TimeInsight</p>
                      <p className="text-xs text-[#6D7069]">{state.detail}</p>
                    </div>
                  </button>

                  <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#161916] text-white md:flex">
                    <Bell size={16} />
                  </div>
                  <NavigationDropdown
                    label="Navigate"
                    triggerClassName="rounded-full border border-[#DEE4F0] bg-[#F8FAFD] px-3 py-2 text-sm font-medium text-[#50607B] transition hover:bg-white hover:text-[#161916]"
                  />
                </div>
              </div>
            </div>

            <div className="relative">
              {browserOverlay}

              {!isOpen && currentStep === "login" && (
                <div className="absolute right-4 top-4 z-30 max-w-[16rem] rounded-2xl border border-[#161916]/10 bg-white px-4 py-3 text-sm text-[#161916] shadow-[0_18px_44px_rgba(14,22,39,0.18)] sm:right-6 sm:top-6">
                  Click the TimeInsight extension button to open the employee login flow.
                </div>
              )}

              {isOpen && (
                <div className="absolute right-4 top-4 bottom-4 z-40 w-[22rem] max-w-[calc(100%-2rem)] sm:right-6 sm:top-6 sm:bottom-6">
                  <div className="absolute right-10 top-0 h-4 w-4 -translate-y-1/2 rotate-45 border-l border-t border-[#E9DCCB] bg-[#FFF8F0]" />
                  <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-[#E9DCCB] bg-[#FFF8F0] shadow-[0_28px_90px_rgba(9,16,33,0.28)]">
                    {!compactPopup && (
                      <div className="border-b border-[#E9DCCB] bg-white/90 px-5 py-5 backdrop-blur-sm">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6D7069]">
                              TimeInsight extension
                            </p>
                            <h1 className="mt-2 text-2xl font-semibold text-[#161916]">{title}</h1>
                            <p className="mt-2 text-sm leading-6 text-[#6D7069]">{description}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="rounded-full border border-[#161916]/10 px-3 py-1 text-xs font-semibold text-[#6D7069] transition hover:border-[#161916]/20 hover:text-[#161916]"
                          >
                            Close
                          </button>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <div className={`rounded-full px-3 py-1.5 text-xs font-semibold ${state.accent}`}>
                            {state.label}
                          </div>
                          <div className="rounded-full bg-[#161916] px-3 py-1.5 text-xs font-semibold text-white">
                            tiktok.com
                          </div>
                          <div className="rounded-full bg-[#F3E7D9] px-3 py-1.5 text-xs font-semibold text-[#6D7069]">
                            Browser popup
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="min-h-0 overflow-y-auto p-5">{children}</div>
                  </div>
                </div>
              )}

              <div className="grid h-full gap-0 lg:grid-cols-[15rem_minmax(0,1fr)_18rem]">
                <aside className="border-b border-[#D7DDEA] bg-white p-5 lg:h-full lg:border-b-0 lg:border-r">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#161916] text-white">
                      <Video size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#161916]">TikTok Workspace</p>
                      <p className="text-xs text-[#6D7069]">For You web experience</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    {leftMenu.map((item, index) => (
                      <div
                        key={item}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm ${
                          index === 0
                            ? "bg-[#FFF2E4] font-semibold text-[#FD4E59]"
                            : "text-[#50607B] hover:bg-[#F7F9FC]"
                        }`}
                      >
                        <span>{item}</span>
                        {index === 0 && <span className="h-2.5 w-2.5 rounded-full bg-[#FD4E59]" />}
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-[24px] bg-[#F6F8FC] p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#7A8498]">
                      Session summary
                    </p>
                    <div className="mt-4 space-y-3">
                      <div className="rounded-2xl bg-white p-3">
                        <p className="text-xs text-[#7A8498]">Live viewers</p>
                        <p className="mt-1 text-xl font-semibold text-[#161916]">18.4k</p>
                      </div>
                      <div className="rounded-2xl bg-white p-3">
                        <p className="text-xs text-[#7A8498]">Open moderation tasks</p>
                        <p className="mt-1 text-xl font-semibold text-[#161916]">42</p>
                      </div>
                    </div>
                  </div>
                </aside>

                <main className="h-full overflow-auto bg-[#F3F5FA] p-5 sm:p-6">
                  <div className="rounded-[28px] border border-[#DCE3EF] bg-white p-6">
                    <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF2E4] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FD4E59]">
                          <Sparkles size={14} />
                          Trending now
                        </div>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#161916]">
                          For You feed performance and creator review queue
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6D7069]">
                          This mock page shows a normal TikTok desktop workflow while the extension
                          lives in the browser toolbar and captures authenticated activity outside of
                          the page itself.
                        </p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3 xl:w-[24rem]">
                        <div className="rounded-2xl bg-[#F7F9FC] p-4">
                          <p className="text-xs text-[#7A8498]">Creators online</p>
                          <p className="mt-2 text-2xl font-semibold text-[#161916]">126</p>
                        </div>
                        <div className="rounded-2xl bg-[#F7F9FC] p-4">
                          <p className="text-xs text-[#7A8498]">Flagged posts</p>
                          <p className="mt-2 text-2xl font-semibold text-[#161916]">18</p>
                        </div>
                        <div className="rounded-2xl bg-[#F7F9FC] p-4">
                          <p className="text-xs text-[#7A8498]">Avg. review time</p>
                          <p className="mt-2 text-2xl font-semibold text-[#161916]">2.8m</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
                    <div className="space-y-4">
                      {moderationQueue.map((item, index) => (
                        <div
                          key={item.title}
                          className="rounded-[28px] border border-[#DCE3EF] bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                        >
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex gap-4">
                              <div
                                className={`h-24 w-28 rounded-[22px] ${
                                  index === 0
                                    ? "bg-[linear-gradient(135deg,#111827_0%,#FD4E59_100%)]"
                                    : index === 1
                                    ? "bg-[linear-gradient(135deg,#0F172A_0%,#25F4EE_100%)]"
                                    : "bg-[linear-gradient(135deg,#1F2937_0%,#FF9E2C_100%)]"
                                }`}
                              />
                              <div>
                                <div className="inline-flex rounded-full bg-[#F7F9FC] px-3 py-1 text-xs font-semibold text-[#50607B]">
                                  {item.status}
                                </div>
                                <h3 className="mt-3 text-xl font-semibold text-[#161916]">
                                  {item.title}
                                </h3>
                                <p className="mt-2 text-sm text-[#6D7069]">{item.meta}</p>
                                <p className="mt-3 max-w-xl text-sm leading-6 text-[#6D7069]">
                                  Review clips, comments, and creator actions without leaving the TikTok
                                  desktop workspace.
                                </p>
                              </div>
                            </div>

                            <div className="grid gap-3 sm:min-w-[11rem]">
                              <div className="rounded-2xl bg-[#F7F9FC] px-4 py-3">
                                <p className="text-xs text-[#7A8498]">Completion</p>
                                <p className="mt-1 text-lg font-semibold text-[#161916]">
                                  {index === 0 ? "76%" : index === 1 ? "54%" : "33%"}
                                </p>
                              </div>
                              <div className="rounded-2xl bg-[#F7F9FC] px-4 py-3">
                                <p className="text-xs text-[#7A8498]">Queue owner</p>
                                <p className="mt-1 text-lg font-semibold text-[#161916]">Ops team</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <aside className="space-y-4">
                      <div className="rounded-[28px] border border-[#DCE3EF] bg-white p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
                          <TrendingUp size={16} className="text-[#FD4E59]" />
                          Trending topics
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {trendingTopics.map((topic) => (
                            <div
                              key={topic}
                              className="rounded-full bg-[#F7F9FC] px-3 py-2 text-sm text-[#50607B]"
                            >
                              {topic}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[28px] border border-[#DCE3EF] bg-white p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
                          <Users size={16} className="text-[#FD4E59]" />
                          Team activity
                        </div>
                        <div className="mt-4 space-y-3">
                          <div className="rounded-2xl bg-[#F7F9FC] p-4">
                            <p className="text-xs text-[#7A8498]">Moderators active</p>
                            <p className="mt-1 text-2xl font-semibold text-[#161916]">34</p>
                          </div>
                          <div className="rounded-2xl bg-[#F7F9FC] p-4">
                            <p className="text-xs text-[#7A8498]">Creators streaming</p>
                            <p className="mt-1 text-2xl font-semibold text-[#161916]">12</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-[28px] border border-[#DCE3EF] bg-white p-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
                          <Clock3 size={16} className="text-[#FD4E59]" />
                          Browser note
                        </div>
                        <p className="mt-3 text-sm leading-6 text-[#6D7069]">
                          TimeInsight stays outside the web page as a browser extension popup in the
                          toolbar, then walks through login, validation, and tracking.
                        </p>
                      </div>
                    </aside>
                  </div>
                </main>

                <aside className="border-t border-[#D7DDEA] bg-white p-5 lg:h-full lg:border-l lg:border-t-0">
                  <div className="rounded-[28px] bg-[#161916] p-5 text-white">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                      Creator status
                    </p>
                    <p className="mt-3 text-3xl font-semibold">Session stable</p>
                    <p className="mt-3 text-sm leading-6 text-white/70">
                      Review pipelines, creators, and moderation teams are active across this workspace.
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-[24px] bg-[#F7F9FC] p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-[#7A8498]">
                        Assigned queue
                      </p>
                      <p className="mt-2 text-lg font-semibold text-[#161916]">
                        For You content operations
                      </p>
                    </div>

                    <div className="rounded-[24px] bg-[#F7F9FC] p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-[#7A8498]">
                        Extension state
                      </p>
                      <p className="mt-2 text-lg font-semibold text-[#161916]">{state.label}</p>
                    </div>

                    <div className="rounded-[24px] bg-[#F7F9FC] p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-[#7A8498]">
                        Active domain
                      </p>
                      <p className="mt-2 text-lg font-semibold text-[#161916]">tiktok.com</p>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
