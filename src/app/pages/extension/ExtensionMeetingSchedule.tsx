import { useMemo, useState, type PointerEvent } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle,
  Clock3,
  Globe2,
  Plus,
  Trash2,
} from "lucide-react";
import { ExtensionBrowserShell } from "./ExtensionBrowserShell";
import {
  formatDurationMinutes,
  formatHourLabel,
  formatMeetingRange,
  formatTimeLabel,
  getMeetingHours,
  getMeetingSchedule,
  saveMeetingSchedule,
  timezoneOptions,
  type MeetingDeclaration,
} from "./extensionData";

type ScheduleStep = "entry" | "details" | "final-confirm";

const hourOptions = Array.from({ length: 24 }, (_, hour) => hour);
const minutesPerDay = 24 * 60;

const createMeeting = (): MeetingDeclaration => ({
  id: `meeting-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  title: "Meeting",
  startMinutes: 9 * 60,
  durationMinutes: 30,
});

const getEndMinutes = (meeting: MeetingDeclaration) =>
  (meeting.startMinutes + meeting.durationMinutes) % minutesPerDay;

const toClockValue = (minutes: number) => formatTimeLabel(minutes);

const fromClockValue = (value: string) => {
  const [hour = "0", minute = "0"] = value.split(":");

  return Number(hour) * 60 + Number(minute);
};

const normalizeDialMinutes = (minutes: number) =>
  ((minutes % minutesPerDay) + minutesPerDay) % minutesPerDay;

const calculateDuration = (startMinutes: number, endMinutes: number) => {
  if (endMinutes > startMinutes) {
    return endMinutes - startMinutes;
  }

  return endMinutes + minutesPerDay - startMinutes;
};

export function ExtensionMeetingSchedule() {
  const navigate = useNavigate();
  const savedSchedule = useMemo(() => getMeetingSchedule(), []);
  const [timezone, setTimezone] = useState(savedSchedule.timezone);
  const [meetings, setMeetings] = useState<MeetingDeclaration[]>(savedSchedule.meetings);
  const [draftMeeting, setDraftMeeting] = useState<MeetingDeclaration>(() => createMeeting());
  const [draftEndMinutes, setDraftEndMinutes] = useState(() => getEndMinutes(createMeeting()));
  const [lastAddedMeeting, setLastAddedMeeting] = useState<MeetingDeclaration | null>(null);
  const [step, setStep] = useState<ScheduleStep>(
    savedSchedule.meetings.length > 0 ? "details" : "entry"
  );

  const draftDurationMinutes = calculateDuration(draftMeeting.startMinutes, draftEndMinutes);
  const draftPreview = {
    ...draftMeeting,
    durationMinutes: draftDurationMinutes,
  };
  const meetingHours = useMemo(() => getMeetingHours(meetings), [meetings]);
  const declaredMinutes = meetings.reduce((total, meeting) => total + meeting.durationMinutes, 0);

  const updateDraftStart = (startMinutes: number) => {
    setDraftMeeting((meeting) => ({
      ...meeting,
      startMinutes,
    }));
    setDraftEndMinutes((startMinutes + draftDurationMinutes) % minutesPerDay);
  };

  const addDraftMeeting = () => {
    const confirmedMeeting = {
      ...draftMeeting,
      title: draftMeeting.title.trim() || "Meeting",
      durationMinutes: draftDurationMinutes,
      id: `meeting-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    };
    const nextDraftMeeting = createMeeting();

    setMeetings((currentMeetings) => [...currentMeetings, confirmedMeeting]);
    setLastAddedMeeting(confirmedMeeting);
    setStep("final-confirm");
    setDraftMeeting(nextDraftMeeting);
    setDraftEndMinutes(getEndMinutes(nextDraftMeeting));
  };

  const removeMeeting = (id: string) => {
    setMeetings((currentMeetings) => currentMeetings.filter((meeting) => meeting.id !== id));
  };

  const handleConfirmSchedule = (nextMeetings = meetings) => {
    saveMeetingSchedule({
      timezone,
      meetings: nextMeetings,
      updatedAt: new Date().toISOString(),
    });

    navigate("/extension/tracking");
  };

  const renderHourGrid = () => (
    <div className="rounded-3xl border border-[#161916]/10 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
          <Clock3 size={16} className="text-[#FF9E2C]" />
          Calendar view
        </div>
        <div className="rounded-full bg-[#FFF2E4] px-3 py-1.5 text-xs font-semibold text-[#FD4E59]">
          {formatDurationMinutes(declaredMinutes)} declared
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2">
        {hourOptions.map((hour) => {
          const isMeetingHour = meetingHours.has(hour);

          return (
            <div
              key={hour}
              className={`rounded-xl px-2 py-2 text-center text-xs font-semibold ${
                isMeetingHour ? "bg-[#FD4E59] text-white" : "bg-[#F7F9FC] text-[#7A8498]"
              }`}
            >
              {formatHourLabel(hour)}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderMeetingList = () => (
    <div className="space-y-2">
      {meetings.map((meeting, index) => (
        <div
          key={meeting.id}
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#161916]/10 bg-white p-3"
        >
          <div>
            <p className="text-sm font-semibold text-[#161916]">
              {index + 1}. {meeting.title}
            </p>
            <p className="mt-1 text-xs text-[#6D7069]">
              {formatMeetingRange(meeting)} ({formatDurationMinutes(meeting.durationMinutes)})
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeMeeting(meeting.id)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#161916]/10 bg-white text-[#6D7069] transition hover:border-[#FD4E59]/30 hover:text-[#FD4E59]"
            aria-label={`Remove meeting ${index + 1}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      ))}
    </div>
  );

  const renderEntryScreen = () => (
    <>
      <div>
        <h1 className="text-xl font-semibold text-[#161916]">Declare today&apos;s meetings</h1>
        <p className="mt-1 text-sm leading-6 text-[#6D7069]">
          If you don&apos;t have meetings today, choose no meetings. Otherwise add a new meeting schedule.
        </p>
      </div>

      <div className="rounded-3xl border border-[#161916]/10 bg-white p-8 text-center">
        <p className="text-sm text-[#6D7069]">No meeting slot setup is required yet.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setStep("final-confirm")}
          className="rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#FFF2E4]"
        >
          No meetings for today
        </button>
        <button
          type="button"
          onClick={() => setStep("details")}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
        >
          <span>Add new meeting</span>
          <Plus size={16} />
        </button>
      </div>
    </>
  );

  const renderComposer = () => (
    <>
      <div>
        <h1 className="text-xl font-semibold text-[#161916]">Declare today&apos;s meetings</h1>
        <p className="mt-1 text-sm leading-6 text-[#6D7069]">
          Select start and end clock times in hh:mm format, then add the meeting.
        </p>
      </div>

      <div className="rounded-3xl border border-[#161916]/10 bg-white p-4">
        <label className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
          <Globe2 size={16} className="text-[#FD4E59]" />
          Time zone
        </label>
        <select
          value={timezone}
          onChange={(event) => setTimezone(event.target.value)}
          className="mt-3 w-full rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-sm text-[#161916] outline-none transition focus:border-[#FD4E59] focus:ring-2 focus:ring-[#FD4E59]/20"
        >
          {timezoneOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-3xl border border-[#161916]/10 bg-white p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
          <CalendarClock size={16} className="text-[#FD4E59]" />
          Meeting slot
        </div>

        <div className="mt-4">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#6D7069]">
            Title
          </label>
          <input
            type="text"
            value={draftMeeting.title}
            onChange={(event) => {
              setLastAddedMeeting(null);
              setDraftMeeting((meeting) => ({ ...meeting, title: event.target.value }));
            }}
            className="w-full rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-sm text-[#161916] outline-none transition focus:border-[#FD4E59] focus:ring-2 focus:ring-[#FD4E59]/20"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#6D7069]">
              Start clock
            </label>
            <input
              type="time"
              step={60}
              value={toClockValue(draftMeeting.startMinutes)}
              onChange={(event) => updateDraftStart(fromClockValue(event.target.value))}
              className="w-full rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-lg font-semibold text-[#161916] outline-none transition focus:border-[#FD4E59] focus:ring-2 focus:ring-[#FD4E59]/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#6D7069]">
              End clock
            </label>
            <input
              type="time"
              step={60}
              value={toClockValue(draftEndMinutes)}
              onChange={(event) => setDraftEndMinutes(fromClockValue(event.target.value))}
              className="w-full rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-lg font-semibold text-[#161916] outline-none transition focus:border-[#FD4E59] focus:ring-2 focus:ring-[#FD4E59]/20"
            />
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-[#F7F9FC] p-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[#7A8498]">Selected slot</p>
          <p className="mt-2 text-lg font-semibold text-[#161916]">
            {formatMeetingRange(draftPreview)}
          </p>
          <p className="mt-1 text-sm text-[#6D7069]">
            Duration auto-calculated as {formatDurationMinutes(draftDurationMinutes)} in {timezone}.
          </p>
        </div>
      </div>

      {lastAddedMeeting && (
        <div className="rounded-3xl border border-[#22c55e]/10 bg-[#F7F9FC] p-4">
          <p className="text-sm font-semibold text-[#161916]">Meeting summary</p>
          <p className="mt-2 text-sm text-[#6D7069]">
            {lastAddedMeeting.title} is scheduled for {formatMeetingRange(lastAddedMeeting)} ({formatDurationMinutes(lastAddedMeeting.durationMinutes)}).
          </p>
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={addDraftMeeting}
          className="rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#FFF2E4]"
        >
          Confirm and add
        </button>
        <button
          type="button"
          onClick={() => setStep("final-confirm")}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
        >
          <span>Review meetings</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Removed duplicate bottom action buttons: use the primary controls above */}
    </>
  );

  const renderFinalConfirmation = () => (
    <>
      <div>
        <h1 className="text-xl font-semibold text-[#161916]">Confirm meeting schedule</h1>
        <p className="mt-1 text-sm leading-6 text-[#6D7069]">
          Review the declared meetings before live tracking starts.
        </p>
      </div>

      <div className="rounded-3xl border border-[#161916]/10 bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
            <Globe2 size={16} className="text-[#FD4E59]" />
            {timezone}
          </div>
          <div className="rounded-full bg-[#FFF2E4] px-3 py-1.5 text-xs font-semibold text-[#FD4E59]">
            {meetings.length} {meetings.length === 1 ? "meeting" : "meetings"}
          </div>
        </div>

        <div className="mt-4">
          {meetings.length > 0 ? (
            renderMeetingList()
          ) : (
            <p className="rounded-2xl bg-[#F7F9FC] p-3 text-sm leading-6 text-[#6D7069]">
              No meetings declared for today. Undeclared browser-away time will still be reviewed
              as a potential meeting hour.
            </p>
          )}

          {meetings.length > 0 && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setStep("details")}
                className="w-full rounded-2xl bg-[#FD4E59] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#E54551]"
              >
                Add meetings
              </button>
            </div>
          )}
        </div>
      </div>

      {renderHourGrid()}

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setStep(meetings.length > 0 ? "details" : "entry")}
          className="flex items-center justify-center gap-2 rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#FFF2E4]"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={() => handleConfirmSchedule()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
        >
          <span>{meetings.length > 0 ? "Confirm meetings" : "Confirm no meetings"}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </>
  );

  return (
    <ExtensionBrowserShell
      currentStep="schedule"
      title="Meeting Declaration"
      description="Declare scheduled meetings for today so TimeInsight can anticipate browser-away windows before live tracking starts."
      compactPopup
    >
      <div className="space-y-5">
        {step === "entry" && renderEntryScreen()}
        {step === "details" && renderComposer()}
        {step === "final-confirm" && renderFinalConfirmation()}
      </div>
    </ExtensionBrowserShell>
  );
}
