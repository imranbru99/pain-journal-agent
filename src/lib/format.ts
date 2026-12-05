import { addDays } from "@/lib/dates";
import { CLINICIAN_LINE, NO_MEDICINE, formatAverage, siteLabel } from "@/lib/pain";

export function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(date);
}

export function formatDayTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(date);
}

export function formatWeek(start: Date) {
  return `${formatDay(start)} – ${formatDay(addDays(start, 6))}`;
}

export function one(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function errorText(code: string | undefined) {
  if (!code) return "";
  const known: Record<string, string> = {
    confirm: "Tick the confirm box before removing that row.",
    self: "You cannot delete the account you are signed in with.",
    "last-admin": "Keep at least one active admin.",
    description: "Describe the role in at least a short sentence.",
    email: "Enter a valid support email.",
    person: "Choose an active account.",
    entry: "Choose a margin line that is still in the book.",
    fields: "Check the fields and try again.",
    forbidden: "Staff cannot change roles or delete accounts.",
    week: "Choose a date inside a week that should be filed.",
  };
  return known[code] ?? "That action could not be completed.";
}

export function insightSentence(input: {
  email: string;
  weekStart: Date;
  average: number;
  site: string;
  siteCount: number;
  entryCount: number;
  severeCount: number;
}) {
  const severe =
    input.severeCount > 0
      ? `${input.severeCount} ${input.severeCount === 1 ? "entry scored" : "entries scored"} 9 or 10. ${CLINICIAN_LINE}`
      : "No entry scored 9 or 10.";
  const entryWord = input.entryCount === 1 ? "entry" : "entries";
  return `Week of ${formatDay(input.weekStart)} for ${input.email}. ${input.entryCount} ${entryWord}. Average score ${formatAverage(input.average)}. Most common site: ${siteLabel(input.site)} (${input.siteCount} of ${input.entryCount}). ${severe} ${NO_MEDICINE}`;
}
