import { isFutureDay, isoDate, parseDay } from "@/lib/dates";
import { isSiteKey } from "@/lib/pain";

export type EntryInput = {
  loggedOn: Date;
  site: string;
  score: number;
  note: string;
};

export function parseEntry(formData: FormData): { ok: true; data: EntryInput } | { ok: false; error: string } {
  const loggedOn = parseDay(String(formData.get("loggedOn") || ""));
  const site = String(formData.get("site") || "");
  const scoreRaw = String(formData.get("score") ?? "").trim();
  const note = String(formData.get("note") || "").trim().slice(0, 500);

  if (!loggedOn) return { ok: false, error: "Enter the day you are logging, as a calendar date." };
  if (isFutureDay(loggedOn)) return { ok: false, error: "The day cannot be in the future." };
  if (!isSiteKey(site)) return { ok: false, error: "Choose a site from the margin list." };
  if (!/^\d+$/.test(scoreRaw)) return { ok: false, error: "The score is a whole number from 0 to 10." };
  const score = Number(scoreRaw);
  if (score < 0 || score > 10) return { ok: false, error: "The score is a whole number from 0 to 10." };

  return { ok: true, data: { loggedOn, site, score, note } };
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/dashboard";
  return value;
}

export function entryDateValue(date: Date) {
  return isoDate(date);
}
