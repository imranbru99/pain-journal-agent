import { writeAudit } from "@/lib/audit";
import { isoDate, parseDay, weekSpan } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { insightSentence } from "@/lib/format";
import { CLINICIAN_LINE, NO_MEDICINE, siteLabel, summarize } from "@/lib/pain";
import { insightEnabled } from "@/lib/settings";

export function parseWeekPayload(payload: string) {
  let parsed: { userId?: string; weekStart?: string };
  try {
    parsed = JSON.parse(payload) as { userId?: string; weekStart?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.userId || typeof parsed.userId !== "string") {
    throw new Error("Job payload is missing userId.");
  }
  const weekStart = parsed.weekStart ? parseDay(parsed.weekStart) : null;
  if (!weekStart) throw new Error("Job payload is missing a weekStart date.");
  if (weekStart.getDay() !== 1) throw new Error("weekStart must be a Monday.");
  return { userId: parsed.userId, weekStart };
}

export async function applyWeekInsight(userId: string, weekStart: Date, actorId: string | null) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("That account is no longer on the margin.");

  const { start, end } = weekSpan(weekStart);
  const when = isoDate(start);

  if (!(await insightEnabled())) {
    const detail = `Skipped the week of ${when} for ${user.email} because insightEnabled is off. No week insight was written or removed.`;
    await writeAudit(actorId, "insight.skip", "WeekInsight", null, detail);
    return detail;
  }

  const entries = await prisma.painEntry.findMany({
    where: { userId, loggedOn: { gte: start, lt: end } },
    orderBy: { loggedOn: "asc" },
  });

  const existing = await prisma.weekInsight.findUnique({
    where: { userId_weekStart: { userId, weekStart: start } },
  });

  if (!entries.length) {
    if (existing) await prisma.weekInsight.delete({ where: { id: existing.id } });
    const detail = `PAIN_WEEK for ${user.email} on ${when} removed the insight because the week has no entries.`;
    await writeAudit(actorId, "insight.clear", "WeekInsight", existing?.id ?? null, detail);
    return detail;
  }

  const summary = summarize(entries);
  if (!summary) throw new Error("The week had entries but no summary could be built.");

  const detail = insightSentence({
    email: user.email,
    weekStart: start,
    average: summary.average,
    site: summary.commonSite,
    siteCount: summary.siteCount,
    entryCount: summary.entryCount,
    severeCount: summary.severeCount,
  });

  const saved = await prisma.weekInsight.upsert({
    where: { userId_weekStart: { userId, weekStart: start } },
    create: {
      userId,
      weekStart: start,
      averageScore: summary.average,
      commonSite: summary.commonSite,
      entryCount: summary.entryCount,
      severeCount: summary.severeCount,
      detail,
    },
    update: {
      averageScore: summary.average,
      commonSite: summary.commonSite,
      entryCount: summary.entryCount,
      severeCount: summary.severeCount,
      detail,
    },
  });

  await writeAudit(actorId, "insight.write", "WeekInsight", saved.id, detail);

  const changed =
    !existing ||
    existing.averageScore !== summary.average ||
    existing.commonSite !== summary.commonSite ||
    existing.severeCount !== summary.severeCount;

  if (changed && user.notifyOnInsight && user.active) {
    const severe = summary.severeCount > 0 ? ` ${CLINICIAN_LINE}` : "";
    await prisma.notification.create({
      data: {
        userId,
        title: "Week insight filed",
        body: `Week of ${when}: average ${summary.average.toFixed(1)}, most common site ${siteLabel(summary.commonSite)}.${severe} ${NO_MEDICINE}`,
      },
    });
  }

  return detail;
}
