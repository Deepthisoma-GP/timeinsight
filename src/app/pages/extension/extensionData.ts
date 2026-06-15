export const employeeData = {
  name: "Michael Rodriguez",
  employeeId: "EMP-2847",
  department: "Ad Operations",
  supervisor: "Jennifer Walsh",
  shift: "09:00 - 18:00 UTC",
};

export const awayReasons = [
  "Break",
  "Lunch",
  "Coaching",
  "Huddle",
  "Meeting",
  "Restroom",
];

export interface MeetingDeclaration {
  id: string;
  title: string;
  startMinutes: number;
  durationMinutes: number;
  startHour?: number;
  durationHours?: number;
}

export interface MeetingScheduleDeclaration {
  timezone: string;
  meetings: MeetingDeclaration[];
  updatedAt: string;
}

export const meetingScheduleStorageKey = "timeinsight-meeting-schedule";

export const timezoneOptions = [
  { label: "UTC", value: "UTC" },
  { label: "Eastern Time", value: "America/New_York" },
  { label: "Central Time", value: "America/Chicago" },
  { label: "Mountain Time", value: "America/Denver" },
  { label: "Pacific Time", value: "America/Los_Angeles" },
  { label: "India Standard Time", value: "Asia/Kolkata" },
  { label: "Singapore Time", value: "Asia/Singapore" },
  { label: "London Time", value: "Europe/London" },
];

export const defaultMeetingSchedule: MeetingScheduleDeclaration = {
  timezone: "UTC",
  meetings: [],
  updatedAt: "",
};

const minutesPerDay = 24 * 60;

const normalizeMinutes = (minutes: number) => ((minutes % minutesPerDay) + minutesPerDay) % minutesPerDay;

export const formatHourLabel = (hour: number) => `${hour.toString().padStart(2, "0")}:00`;

export const formatTimeLabel = (minutes: number) => {
  const normalizedMinutes = normalizeMinutes(minutes);
  const hour = Math.floor(normalizedMinutes / 60);
  const minute = normalizedMinutes % 60;

  return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
};

export const formatDurationMinutes = (minutes: number) => {
  if (minutes < 60) {
    return `${minutes} mins`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} ${hours === 1 ? "hour" : "hours"}`;
  }

  return `${hours}h ${remainingMinutes}m`;
};

export const formatMeetingRange = (
  meeting: Pick<MeetingDeclaration, "startMinutes" | "durationMinutes">
) => {
  const endMinutes = meeting.startMinutes + meeting.durationMinutes;

  return `${formatTimeLabel(meeting.startMinutes)} - ${formatTimeLabel(endMinutes)}`;
};

export const getMeetingHours = (meetings: MeetingDeclaration[]) => {
  const hours = new Set<number>();

  meetings.forEach((meeting) => {
    const startMinutes = normalizeMinutes(meeting.startMinutes);
    const endMinutes = meeting.startMinutes + meeting.durationMinutes;

    for (let minute = meeting.startMinutes; minute < endMinutes; minute += 15) {
      hours.add(Math.floor(normalizeMinutes(minute) / 60));
    }

    hours.add(Math.floor(startMinutes / 60));
  });

  return hours;
};

export const isMinuteInMeeting = (meeting: MeetingDeclaration, minuteOfDay: number) => {
  const normalizedMinute = normalizeMinutes(minuteOfDay);

  for (let index = 0; index < meeting.durationMinutes; index += 1) {
    if (normalizeMinutes(meeting.startMinutes + index) === normalizedMinute) {
      return true;
    }
  }

  return false;
};

const normalizeMeeting = (meeting: Partial<MeetingDeclaration>): MeetingDeclaration | null => {
  if (typeof meeting.id !== "string" || typeof meeting.title !== "string") {
    return null;
  }

  const startMinutes = Number.isInteger(meeting.startMinutes)
    ? meeting.startMinutes
    : Number.isInteger(meeting.startHour)
    ? meeting.startHour * 60
    : null;
  const durationMinutes = Number.isInteger(meeting.durationMinutes)
    ? meeting.durationMinutes
    : Number.isInteger(meeting.durationHours)
    ? meeting.durationHours * 60
    : null;

  if (startMinutes === null || durationMinutes === null || durationMinutes <= 0) {
    return null;
  }

  return {
    id: meeting.id,
    title: meeting.title,
    startMinutes: normalizeMinutes(startMinutes),
    durationMinutes,
  };
};

export const getMeetingSchedule = (): MeetingScheduleDeclaration => {
  if (typeof window === "undefined") {
    return defaultMeetingSchedule;
  }

  const savedSchedule = window.localStorage.getItem(meetingScheduleStorageKey);

  if (!savedSchedule) {
    return defaultMeetingSchedule;
  }

  try {
    const parsedSchedule = JSON.parse(savedSchedule) as MeetingScheduleDeclaration;

    if (!parsedSchedule.timezone || !Array.isArray(parsedSchedule.meetings)) {
      return defaultMeetingSchedule;
    }

    return {
      timezone: parsedSchedule.timezone,
      meetings: parsedSchedule.meetings
        .map((meeting) => normalizeMeeting(meeting))
        .filter((meeting): meeting is MeetingDeclaration => meeting !== null),
      updatedAt: parsedSchedule.updatedAt ?? "",
    };
  } catch {
    return defaultMeetingSchedule;
  }
};

export const saveMeetingSchedule = (schedule: MeetingScheduleDeclaration) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(meetingScheduleStorageKey, JSON.stringify(schedule));
};
