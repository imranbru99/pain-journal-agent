import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryTable } from "@/components/entry-table";
import { WeekCard } from "@/components/week-card";
import { weekSpan } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Insight" };

export default async function AdminInsightPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("entries.read.all");
  const { id } = await params;
  const insight = await prisma.weekInsight.findUnique({ where: { id }, include: { user: true } });
  if (!insight) notFound();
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
      <p>
        {insight.user.name} · {insight.user.email}
      </p>
      <EntryTable entries={entries} hrefBase="/admin/entries" showPerson />
      <Link href="/admin/insights">All insights</Link>
    </article>
  );
}
