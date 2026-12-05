import { WeekCard } from "@/components/week-card";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All insights" };

export default async function AdminInsightsPage() {
  await requirePermission("entries.read.all");
  const insights = await prisma.weekInsight.findMany({
    orderBy: [{ weekStart: "desc" }, { user: { name: "asc" } }],
    include: { user: { select: { name: true } } },
  });
  return (
    <article>
      <p className="kicker">PAIN_WEEK</p>
      <h1>Filed week insights</h1>
      <div className="fields">
        {insights.map((insight) => (
          <WeekCard
            key={insight.id}
            href={`/admin/insights/${insight.id}`}
            weekStart={insight.weekStart}
            averageScore={insight.averageScore}
            commonSite={insight.commonSite}
            entryCount={insight.entryCount}
            severeCount={insight.severeCount}
            detail={`${insight.user.name}. ${insight.detail}`}
          />
        ))}
      </div>
      {insights.length ? null : <p>No insights filed. Run the queue after lines exist, and keep insightEnabled on.</p>}
    </article>
  );
}
