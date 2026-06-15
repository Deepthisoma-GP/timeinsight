import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  CalendarClock,
  CheckCircle,
  Clock3,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router";
import { ExtensionBrowserShell } from "./ExtensionBrowserShell";
import {
  awayReasons,
  employeeData,
  formatDurationMinutes,
  formatHourLabel,
  formatMeetingRange,
  getMeetingHours,
  getMeetingSchedule,
  isMinuteInMeeting,
} from "./extensionData";
import { AwayReasonModal } from "./AwayReasonModal";

type TrackingMode = "active" | "declared-away" | "undeclared-away";
type BrowserPromptMode = "confirm-return" | "capture-missed-reason" | null;

interface SessionUpdate {
  id: number;
  title: string;
  detail: string;
}

const initialTrackedSeconds = 4 * 3600 + 23 * 60;
const initialAwaySeconds = 42 * 60;
const defaultAwayReason = awayReasons[0] ?? "Break";
const meetingAwayReason = awayReasons.includes("Meeting") ? "Meeting" : defaultAwayReason;
const awayPromptDelaySeconds = 2 * 60;
const hourOptions = Array.from({ length: 24 }, (_, hour) => hour);

const formatClock = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};

const formatDuration = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0 && minutes > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  if (minutes > 0) {
    return `${minutes}m`;
  }

  return `${seconds}s`;
};

const createUpdate = (title: string, detail: string): SessionUpdate => ({
  id: Date.now() + Math.floor(Math.random() * 1000),
  title,
  detail,
});

export function ExtensionTracking() {
  const [meetingSchedule] = useState(() => getMeetingSchedule());
  const [trackingMode, setTrackingMode] = useState<TrackingMode>("active");
  const [trackedSeconds, setTrackedSeconds] = useState(initialTrackedSeconds);
  const [categorizedAwaySeconds, setCategorizedAwaySeconds] = useState(initialAwaySeconds);
  const [currentAwaySeconds, setCurrentAwaySeconds] = useState(0);
  const [currentAwayReason, setCurrentAwayReason] = useState<string | null>(null);
  const [showAwayModal, setShowAwayModal] = useState(false);
  const [browserPrompt, setBrowserPrompt] = useState<BrowserPromptMode>(null);
  const [selectedReturnReason, setSelectedReturnReason] = useState(defaultAwayReason);
  const [updates, setUpdates] = useState<SessionUpdate[]>([
    createUpdate(
      "Tracking started",
      `Identity confirmed for ${employeeData.employeeId}. Live tracking is running from the extension.`
    ),
    createUpdate(
      "Status update ready",
      "Use Update status before stepping away. If no status is selected, the extension prompts after 2 minutes away from the browser."
    ),
  ]);

  const hiddenAtRef = useRef<number | null>(null);
  const trackingModeRef = useRef<TrackingMode>("active");
  const currentAwayReasonRef = useRef<string | null>(null);
  const browserPromptRef = useRef<BrowserPromptMode>(null);

  useEffect(() => {
    trackingModeRef.current = trackingMode;
  }, [trackingMode]);

  useEffect(() => {
    currentAwayReasonRef.current = currentAwayReason;
  }, [currentAwayReason]);

  useEffect(() => {
    browserPromptRef.current = browserPrompt;
  }, [browserPrompt]);

  const addUpdate = useCallback((title: string, detail: string) => {
    setUpdates((previous) => [createUpdate(title, detail), ...previous].slice(0, 4));
  }, []);

  const meetingHours = getMeetingHours(meetingSchedule.meetings);
  const currentMeetingMinute = (() => {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "numeric",
        hour12: false,
        hourCycle: "h23",
        timeZone: meetingSchedule.timezone,
      }).formatToParts(new Date());
      const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
      const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);

      return (hour % 24) * 60 + minute;
    } catch {
      const now = new Date();

      return now.getHours() * 60 + now.getMinutes();
    }
  })();
  const currentMeetingHour = Math.floor(currentMeetingMinute / 60);
  const activeDeclaredMeeting = meetingSchedule.meetings.find((meeting) =>
    isMinuteInMeeting(meeting, currentMeetingMinute)
  );
  const undeclaredAwayMeetingDetail = activeDeclaredMeeting
    ? `This overlaps the declared ${activeDeclaredMeeting.title} block (${formatMeetingRange(
        activeDeclaredMeeting
      )} ${meetingSchedule.timezone}).`
    : "No declared meeting block is active, so the model flags this as a potential meeting hour until the user confirms the reason.";

  useEffect(() => {
    const interval = setInterval(() => {
      if (trackingMode === "active") {
        if (!document.hidden) {
          setTrackedSeconds((previous) => previous + 1);
        }

        return;
      }

      setCurrentAwaySeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [trackingMode]);

  const applyAwayReason = useCallback(
    (reason: string) => {
      const startingFromActive = trackingMode === "active";

      hiddenAtRef.current = null;
      setShowAwayModal(false);
      setBrowserPrompt(null);
      setTrackingMode("declared-away");
      setCurrentAwayReason(reason);

      if (startingFromActive) {
        setCurrentAwaySeconds(0);

        addUpdate(
          `${reason} selected`,
          "Away timer started. Click I'm back in browser when the user returns so tracking can resume."
        );
        return;
      }

      addUpdate(
        "Status updated",
        `${formatDuration(currentAwaySeconds)} is now categorized as ${reason}. Click I'm back in browser to resume tracking.`
      );
    },
    [addUpdate, currentAwaySeconds, trackingMode]
  );

  const openMissedStatusPrompt = useCallback(
    (awayDurationSeconds: number) => {
      setShowAwayModal(false);
      setBrowserPrompt("capture-missed-reason");
      setTrackingMode("undeclared-away");
      setCurrentAwayReason(null);
      setCurrentAwaySeconds(awayDurationSeconds);
      setSelectedReturnReason(meetingAwayReason);

      addUpdate(
        "Potential meeting hour",
        `TimeInsight detected ${formatDuration(
          awayDurationSeconds
        )} away from the browser without an aux. ${undeclaredAwayMeetingDetail}`
      );
    },
    [addUpdate, undeclaredAwayMeetingDetail]
  );

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (trackingModeRef.current === "active") {
          hiddenAtRef.current = Date.now();
        }

        return;
      }

      const hiddenAt = hiddenAtRef.current;
      hiddenAtRef.current = null;

      if (
        trackingModeRef.current === "declared-away" &&
        currentAwayReasonRef.current &&
        browserPromptRef.current !== "confirm-return"
      ) {
        setBrowserPrompt("confirm-return");

        addUpdate(
          "Return confirmation opened",
          `Browser prompt is asking whether the user is back from ${currentAwayReasonRef.current.toLowerCase()}.`
        );
        return;
      }

      if (trackingModeRef.current !== "active" || hiddenAt === null) {
        return;
      }

      const awayDurationSeconds = Math.floor((Date.now() - hiddenAt) / 1000);

      if (awayDurationSeconds >= awayPromptDelaySeconds) {
        openMissedStatusPrompt(awayDurationSeconds);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [addUpdate, openMissedStatusPrompt]);

  const openBrowserPrompt = () => {
    if (trackingMode === "declared-away") {
      setBrowserPrompt("confirm-return");

      addUpdate(
        "Return confirmation opened",
        `Browser prompt is asking whether the user is back from ${currentAwayReason?.toLowerCase()}.`
      );
    }

    if (trackingMode === "undeclared-away") {
      setSelectedReturnReason(meetingAwayReason);
      setBrowserPrompt("capture-missed-reason");

      addUpdate(
        "Potential meeting review reopened",
        "The browser pop-up is asking for confirmation because undeclared away time is treated as a potential meeting hour."
      );
    }
  };

  const resumeTracking = () => {
    const reason = currentAwayReason ?? meetingAwayReason;
    const awayDuration = currentAwaySeconds;

    hiddenAtRef.current = null;
    setBrowserPrompt(null);
    setTrackingMode("active");
    setCategorizedAwaySeconds((previous) => previous + awayDuration);
    setCurrentAwayReason(null);
    setCurrentAwaySeconds(0);

    addUpdate(
      "Tracking resumed",
      `${formatDuration(awayDuration)} captured as ${reason}. Live browser tracking is active again.`
    );
  };

  const statusConfig =
    trackingMode === "active"
      ? {
          title: "Tracking active",
          detail:
            "Use Update status before moving away from the browser or laptop. If the user changes tabs without an aux, TimeInsight prompts after 2 minutes.",
          badgeLabel: "Live",
          badgeClassName: "bg-white text-[#22c55e]",
          containerClassName: "border border-[#22c55e]/20 bg-[#22c55e]/10",
          iconClassName: "bg-[#161916] text-white",
        }
      : trackingMode === "declared-away"
      ? {
          title: `${currentAwayReason} selected`,
          detail:
            "Away time is paused and categorized. Confirm I'm back in browser to restart live tracking.",
          badgeLabel: "Paused",
          badgeClassName: "bg-white text-[#FF9E2C]",
          containerClassName: "border border-[#FF9E2C]/20 bg-[#FFF2E4]",
          iconClassName: "bg-[#FF9E2C] text-white",
        }
      : {
          title: "Potential meeting hour",
          detail:
            "Time away was detected without a prior status update. The model treats it as a potential meeting hour until the user confirms the category.",
          badgeLabel: "Review",
          badgeClassName: "bg-white text-[#FD4E59]",
          containerClassName: "border border-[#FD4E59]/20 bg-[#FFF0F1]",
          iconClassName: "bg-[#FD4E59] text-white",
        };

  const browserOverlay =
    browserPrompt === null ? null : (
      <div className="pointer-events-none absolute inset-x-0 top-6 z-30 flex justify-center px-4 sm:px-6">
        <div className="pointer-events-auto w-full max-w-md rounded-[28px] border border-[#DCE3EF] bg-white p-5 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#161916] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            <ShieldCheck size={14} />
            Browser pop-up
          </div>

          {browserPrompt === "confirm-return" ? (
            <>
              <h2 className="mt-4 text-xl font-semibold text-[#161916]">
                Are you back at the browser?
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#6D7069]">
                <span className="font-semibold text-[#161916]">{currentAwayReason}</span> is active.
                Confirm the user is back so TimeInsight can restart tracking.
              </p>

              <div className="mt-4 rounded-2xl bg-[#F7F9FC] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#7A8498]">Away timer</p>
                <p className="mt-2 text-2xl font-semibold text-[#161916]">
                  {formatDuration(currentAwaySeconds)}
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setBrowserPrompt(null)}
                  className="rounded-2xl border border-[#161916]/10 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#F7F9FC]"
                >
                  Not yet
                </button>
                <button
                  type="button"
                  onClick={resumeTracking}
                  className="rounded-2xl bg-[#22c55e] px-4 py-3 text-white transition hover:bg-[#16a34a]"
                >
                  Yes, I&apos;m back
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="mt-4 text-xl font-semibold text-[#161916]">
                Potential meeting hour
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#6D7069]">
                The user was away from the browser for more than 2 minutes without an aux. Confirm
                whether this was a meeting or choose the correct category.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {awayReasons.map((reason) => {
                  const isSelected = selectedReturnReason === reason;

                  return (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setSelectedReturnReason(reason)}
                      className={`rounded-2xl border px-4 py-4 text-left text-sm transition ${
                        isSelected
                          ? "border-[#FD4E59] bg-[#FD4E59] text-white"
                          : "border-[#161916]/10 bg-[#FDF8F4] text-[#161916] hover:border-[#FD4E59]/30 hover:bg-[#FFF2E4]"
                      }`}
                    >
                      <span className="font-semibold">{reason}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl bg-[#F7F9FC] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#7A8498]">Pending timer</p>
                <p className="mt-2 text-2xl font-semibold text-[#161916]">
                  {formatDuration(currentAwaySeconds)}
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setBrowserPrompt(null)}
                  className="rounded-2xl border border-[#161916]/10 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#F7F9FC]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => applyAwayReason(selectedReturnReason)}
                  className="rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
                >
                  Update
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );

  const selectedAwayLabel =
    trackingMode === "declared-away" && currentAwayReason ? currentAwayReason : null;

  return (
    <>
      <ExtensionBrowserShell
        currentStep="tracking"
        title="Live Tracking"
        description="The toolbar extension is now capturing activity from the active TikTok web session in real time, including status updates for time away."
        browserOverlay={browserOverlay}
      >
        <div className="space-y-5">
          <div
            className={`flex items-center justify-between rounded-3xl px-4 py-4 ${statusConfig.containerClassName}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`relative flex h-11 w-11 items-center justify-center rounded-2xl ${statusConfig.iconClassName}`}
              >
                <Activity size={20} />
                <span
                  className={`absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ${
                    trackingMode === "active" ? "bg-[#22c55e]" : "bg-[#FF9E2C]"
                  }`}
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#161916]">{statusConfig.title}</p>
                <p className="text-sm text-[#6D7069]">{statusConfig.detail}</p>
              </div>
            </div>
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${statusConfig.badgeClassName}`}
            >
              <CheckCircle size={14} />
              {statusConfig.badgeLabel}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#FD4E59] to-[#FF9E2C] p-5 text-center text-white">
            <p className="text-xs uppercase tracking-[0.22em] text-white/80">
              {trackingMode === "active" ? "Tracked session time" : "Current away timer"}
            </p>

            {selectedAwayLabel && (
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <div className="rounded-full border border-white bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FD4E59]">
                  {selectedAwayLabel}
                </div>
              </div>
            )}

            <p className="mt-3 font-mono text-4xl font-semibold">
              {formatClock(trackingMode === "active" ? trackedSeconds : currentAwaySeconds)}
            </p>
            <p className="mt-3 text-sm text-white/85">
              {trackingMode === "active"
                ? "Tracking runs live until the user declares time away or the extension detects more than 2 minutes away without a status update."
                : trackingMode === "declared-away"
                ? `${currentAwayReason} is selected and highlighted above. Confirm I'm back in browser when the user returns.`
                : "This undeclared away time is marked as a potential meeting hour until the user confirms a category."}
            </p>
          </div>

          <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
            <p className="text-sm font-semibold text-[#161916]">Status controls</p>

            {trackingMode === "active" ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowAwayModal(true)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#161916] px-4 py-3 text-white transition hover:bg-[#2A3044]"
                >
                  <span>Update status</span>
                  <ArrowRight size={16} />
                </button>
                <p className="mt-3 text-sm leading-6 text-[#6D7069]">
                  Declare time away before moving away from the browser or laptop.
                </p>
              </>
            ) : trackingMode === "declared-away" ? (
              <>
                <button
                  type="button"
                  onClick={openBrowserPrompt}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#22c55e] px-4 py-3 text-white transition hover:bg-[#16a34a]"
                >
                  <span>I&apos;m back in browser</span>
                  <ArrowRight size={16} />
                </button>
                <p className="mt-3 text-sm leading-6 text-[#6D7069]">
                  The selected aux stays highlighted with the timer until you confirm the user is
                  back in browser.
                </p>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={openBrowserPrompt}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
                >
                  <span>Update status</span>
                  <ArrowRight size={16} />
                </button>
                <p className="mt-3 text-sm leading-6 text-[#6D7069]">
                  TimeInsight opened a pop-up after 2 minutes away without a status update and
                  flagged the window as a potential meeting hour.
                </p>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
                <CalendarClock size={16} className="text-[#FD4E59]" />
                Declared meeting plan
              </div>
              <div className="rounded-full bg-[#FFF2E4] px-3 py-1.5 text-xs font-semibold text-[#FD4E59]">
                {meetingSchedule.timezone}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-6 gap-1.5">
              {hourOptions.map((hour) => {
                const isMeetingHour = meetingHours.has(hour);
                const isCurrentHour = hour === currentMeetingHour;

                return (
                  <div
                    key={hour}
                    className={`rounded-lg px-1.5 py-2 text-center text-[10px] font-semibold ${
                      isMeetingHour
                        ? "bg-[#FD4E59] text-white"
                        : "bg-[#F7F9FC] text-[#7A8498]"
                    } ${isCurrentHour ? "ring-2 ring-[#161916]" : ""}`}
                  >
                    {formatHourLabel(hour)}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 space-y-2">
              {meetingSchedule.meetings.length > 0 ? (
                meetingSchedule.meetings.map((meeting) => (
                  <div key={meeting.id} className="rounded-2xl bg-[#F7F9FC] p-3">
                    <p className="text-sm font-semibold text-[#161916]">{meeting.title}</p>
                    <p className="mt-1 text-xs text-[#6D7069]">
                      {formatMeetingRange(meeting)} ({formatDurationMinutes(meeting.durationMinutes)})
                    </p>
                  </div>
                ))
              ) : (
                <p className="rounded-2xl bg-[#F7F9FC] p-3 text-sm leading-6 text-[#6D7069]">
                  No meetings were declared for today. Unscheduled browser-away time will still be
                  reviewed as a potential meeting hour.
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
                <TrendingUp size={16} className="text-[#FD4E59]" />
                Productive time
              </div>
              <p className="mt-2 text-2xl font-semibold text-[#161916]">
                {formatDuration(trackedSeconds)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
                <Clock3 size={16} className="text-[#FF9E2C]" />
                Away categorized
              </div>
              <p className="mt-2 text-2xl font-semibold text-[#161916]">
                {formatDuration(categorizedAwaySeconds)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#161916]">Return and categorization log</p>
                <p className="mt-1 text-sm text-[#6D7069]">
                  Recent updates from the extension and browser prompts.
                </p>
              </div>
              {trackingMode !== "active" && (
                <div className="rounded-full bg-[#FFF2E4] px-3 py-1.5 text-xs font-semibold text-[#FD4E59]">
                  Pending {formatDuration(currentAwaySeconds)}
                </div>
              )}
            </div>

            <div className="mt-4 space-y-3">
              {updates.map((update) => (
                <div key={update.id} className="rounded-2xl bg-[#F7F9FC] p-4">
                  <p className="text-sm font-semibold text-[#161916]">{update.title}</p>
                  <p className="mt-1 text-sm leading-6 text-[#6D7069]">{update.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/personas"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#161916] px-4 py-3 text-white transition hover:bg-[#2A3044]"
          >
            <span>Open dashboard</span>
            <ExternalLink size={16} />
          </Link>
        </div>
      </ExtensionBrowserShell>

      <AwayReasonModal
        open={showAwayModal}
        title="Update status"
        description="Declare time away before moving away from the browser or laptop."
        initialReason={currentAwayReason ?? defaultAwayReason}
        submitLabel={trackingMode === "active" ? "Done" : "Update"}
        closeLabel="Cancel"
        onClose={() => setShowAwayModal(false)}
        onSubmit={applyAwayReason}
      />
    </>
  );
}
