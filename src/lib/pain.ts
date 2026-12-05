export const CLINICIAN_LINE = "Contact your clinician.";
export const NO_MEDICINE = "Pain Margin does not prescribe pain medicine.";

export const DISCLAIMER = `Pain Margin stores a body site, a score from 0 to 10, and a note you write. A week insight is the average score and the most common site for a Monday-start week. A score of 9 or 10 shows the line "${CLINICIAN_LINE}" ${NO_MEDICINE} It does not diagnose, and it is not a medical device.`;

export const SITES = [
  { key: "lower-back", label: "Lower back", hint: "The belt line and the small of the back." },
  { key: "neck", label: "Neck", hint: "From the base of the skull to the shoulders." },
  { key: "left-shoulder", label: "Left shoulder", hint: "The left shoulder joint and the cap of the muscle." },
  { key: "right-shoulder", label: "Right shoulder", hint: "The right shoulder joint and the cap of the muscle." },
  { key: "left-knee", label: "Left knee", hint: "The left knee, front or behind, as one site." },
  { key: "right-knee", label: "Right knee", hint: "The right knee, front or behind, as one site." },
  { key: "left-hip", label: "Left hip", hint: "The left hip crease and the outer hip." },
  { key: "right-hip", label: "Right hip", hint: "The right hip crease and the outer hip." },
  { key: "head", label: "Head", hint: "The head as one site. The note can say where it sat." },
  { key: "jaw", label: "Jaw", hint: "Either jaw or both, logged as jaw." },
  { key: "left-wrist", label: "Left wrist", hint: "The left wrist and the base of the hand." },
  { key: "right-wrist", label: "Right wrist", hint: "The right wrist and the base of the hand." },
  { key: "abdomen", label: "Abdomen", hint: "The belly, as one site. The note can name the side." },
  { key: "chest", label: "Chest", hint: "The chest wall as one site. A high score still means contact a clinician." },
  { key: "left-ankle", label: "Left ankle", hint: "The left ankle and the top of the foot." },
  { key: "right-ankle", label: "Right ankle", hint: "The right ankle and the top of the foot." },
] as const;

export type SiteKey = (typeof SITES)[number]["key"];

const SITE_LABELS = new Map(SITES.map((site) => [site.key, site.label]));

export function isSiteKey(value: string): value is SiteKey {
  return SITE_LABELS.has(value as SiteKey);
}

export function siteLabel(key: string) {
  return SITE_LABELS.get(key as SiteKey) ?? key;
}

export function scoreBand(score: number) {
  if (score <= 0) return "Quiet";
  if (score <= 3) return "Light";
  if (score <= 6) return "Mid";
  if (score <= 8) return "Heavy";
  return "Severe";
}

export function needsClinician(score: number) {
  return score >= 9;
}

export function formatAverage(value: number) {
  return (Math.round(value * 10) / 10).toFixed(1);
}

export type SiteTally = { site: string; count: number };

export function mostCommonSite(sites: string[]): SiteTally | null {
  if (!sites.length) return null;
  const counts = new Map<string, number>();
  for (const site of sites) counts.set(site, (counts.get(site) ?? 0) + 1);
  const ranked = [...counts.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return siteLabel(a[0]).localeCompare(siteLabel(b[0]));
  });
  return { site: ranked[0][0], count: ranked[0][1] };
}

export function averageOf(scores: number[]) {
  if (!scores.length) return 0;
  const raw = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return Math.round(raw * 10) / 10;
}

export function summarize(entries: Array<{ site: string; score: number }>) {
  const common = mostCommonSite(entries.map((entry) => entry.site));
  if (!common) return null;
  const severeCount = entries.filter((entry) => needsClinician(entry.score)).length;
  return {
    average: averageOf(entries.map((entry) => entry.score)),
    commonSite: common.site,
    siteCount: common.count,
    entryCount: entries.length,
    severeCount,
  };
}
