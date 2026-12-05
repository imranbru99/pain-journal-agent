import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryTable } from "@/components/entry-table";
import { WeekCard } from "@/components/week-card";
import { canViewEntry } from "@/lib/access";
import { weekSpan } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Week insight" };

export default async function InsightPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const insight = await prisma.weekInsight.findUnique({ where: { id }, include: { user: true } });
  if (!insight || !canViewEntry(user, insight.userId)) notFound();
  const { start, end } = weekSpan(insight.weekStart);
  const entries = await prisma.painEntry.findMany({
    where: { userId: insight.userId, loggedOn: { gte: start, lt: end } },
    include: { user: { select: { name: true, email: true } } },
    orderBy: { loggedOn: "asc" },
  });

  return (
    <article>
      <WeekCard
        weekStart={insight.weekStart}
        averageScore={insight.averageScore}
        commonSite={insight.commonSite}
        entryCount={insight.entryCount}
        severeCount={insight.severeCount}
        detail={insight.detail}
      />
      <p className="muted">
        Filed for {insight.user.name}. Pain Margin does not prescribe pain medicine.
      </p>
      <h2>Lines in the week</h2>
      <EntryTable entries={entries} hrefBase="/entries" />
      <p>
        <Link href="/insights">All insights</Link>
      </p>
    </article>
  );
}
