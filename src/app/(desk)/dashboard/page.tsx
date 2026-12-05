import Link from "next/link";
import { ClinicianBanner } from "@/components/bits";
import { EntryTable } from "@/components/entry-table";
import { WeekCard } from "@/components/week-card";
import { entryWhere, insightWhere, seesAllEntries } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const where = entryWhere(user);
  const [entries, insights, severeCount, unread] = await Promise.all([
    prisma.painEntry.findMany({
      where,
      include: { user: { select: { name: true, email: true } } },
      orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
      take: 6,
    }),
    prisma.weekInsight.findMany({
      where: insightWhere(user),
      orderBy: { weekStart: "desc" },
      take: 2,
      include: { user: { select: { name: true } } },
    }),
    prisma.painEntry.count({ where: { ...where, score: { gte: 9 } } }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
  ]);
  const total = await prisma.painEntry.count({ where });

  return (
    <article>
      <p className="kicker">Dashboard</p>
      <h1>{seesAllEntries(user) ? "Margins you can open" : "Your margin"}</h1>
      <p className="lede">
        {total} lines in view. {unread} unread notice{unread === 1 ? "" : "s"}. A week insight is the average and the most
        common site.
      </p>
      <ClinicianBanner show={severeCount > 0} />
      <div className="stat-row">
        <div className="stat">
          <b>{total}</b>
          <span>Lines</span>
        </div>
        <div className="stat">
          <b>{severeCount}</b>
          <span>Scores of 9 or 10</span>
        </div>
        <div className="stat">
          <b>{insights.length}</b>
          <span>Recent insights shown</span>
        </div>
        <div className="stat">
          <b>{unread}</b>
          <span>Unread notices</span>
        </div>
      </div>
      <div className="fields" style={{ marginTop: "1rem" }}>
        {insights.map((insight) => (
          <WeekCard
            key={insight.id}
            href={`/insights/${insight.id}`}
            weekStart={insight.weekStart}
            averageScore={insight.averageScore}
            commonSite={insight.commonSite}
            entryCount={insight.entryCount}
            severeCount={insight.severeCount}
            detail={seesAllEntries(user) ? `${insight.user.name}. ${insight.detail}` : insight.detail}
          />
        ))}
      </div>
      <h2>Latest lines</h2>
      {entries.length ? (
        <EntryTable entries={entries} hrefBase="/entries" showPerson={seesAllEntries(user)} />
      ) : (
        <p>
          No lines yet. <Link href="/entries/new">Log the first one</Link>.
        </p>
      )}
    </article>
  );
}
