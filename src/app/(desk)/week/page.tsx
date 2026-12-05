import Link from "next/link";
import { EntryTable } from "@/components/entry-table";
import { WeekCard } from "@/components/week-card";
import { seesAllEntries } from "@/lib/access";
import { isoDate, parseDay, weekSpan, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatWeek, one } from "@/lib/format";
import { summarize } from "@/lib/pain";
import { insightEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "This week" };

export default async function WeekPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const requested = parseDay(one(query.week));
  const start = weekStartOf(requested ?? new Date());
  const { end } = weekSpan(start);
  const people = seesAllEntries(user)
    ? await prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true } })
    : [{ id: user.id, name: user.name, email: user.email }];
  const enabled = await insightEnabled();
  const prev = new Date(start);
  prev.setDate(prev.getDate() - 7);
  const next = new Date(start);
  next.setDate(next.getDate() + 7);

  const blocks = (
    await Promise.all(
      people.map(async (person) => {
        const entries = await prisma.painEntry.findMany({
          where: { userId: person.id, loggedOn: { gte: start, lt: end } },
          include: { user: { select: { name: true, email: true } } },
          orderBy: { loggedOn: "asc" },
        });
        if (!entries.length && people.length > 1) return null;
        const summary = summarize(entries);
        const filed = await prisma.weekInsight.findUnique({
          where: { userId_weekStart: { userId: person.id, weekStart: start } },
        });
        return { person, entries, summary, filed };
      }),
    )
  ).filter((block) => block !== null);

  return (
    <article>
      <p className="kicker">Counted from the lines</p>
      <h1>Week of {formatWeek(start)}</h1>
      <p className="lede">
        {enabled
          ? "insightEnabled is on. PAIN_WEEK will file this count when the job runs."
          : "insightEnabled is off. This page still shows the average and the most common site. The job will not write or remove an insight."}
      </p>
      <div className="row-actions">
        <Link className="btn btn-ghost" href={`/week?week=${isoDate(prev)}`}>
          Previous week
        </Link>
        <Link className="btn btn-ghost" href={`/week?week=${isoDate(next)}`}>
          Next week
        </Link>
      </div>
      {blocks.length ? (
        blocks.map((block) => (
          <section key={block.person.id} style={{ marginTop: "1rem" }}>
            <h2>{block.person.name}</h2>
            {block.summary ? (
              <WeekCard
                weekStart={start}
                averageScore={block.summary.average}
                commonSite={block.summary.commonSite}
                entryCount={block.summary.entryCount}
                severeCount={block.summary.severeCount}
                detail={
                  block.filed
                    ? `Filed insight average ${block.filed.averageScore.toFixed(1)}, site ${block.filed.commonSite}.`
                    : "Not filed yet. Run PAIN_WEEK to store this count."
                }
                href={block.filed ? `/insights/${block.filed.id}` : undefined}
              />
            ) : (
              <p>No lines in this week.</p>
            )}
            {block.entries.length ? <EntryTable entries={block.entries} hrefBase="/entries" /> : null}
          </section>
        ))
      ) : (
        <p>No lines in this week for the accounts you can read.</p>
      )}
    </article>
  );
}
