import { Empty } from "@/components/bits";
import { WeekCard } from "@/components/week-card";
import { insightWhere, seesAllEntries } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Week insights" };

export default async function InsightsPage() {
  const user = await requireUser();
  const insights = await prisma.weekInsight.findMany({
    where: insightWhere(user),
    orderBy: { weekStart: "desc" },
    include: { user: { select: { name: true, email: true } } },
  });

  return (
    <article>
      <p className="kicker">Filed by PAIN_WEEK</p>
      <h1>Week insights</h1>
      <p className="lede">Each card is an average score and a most common site for one Monday-start week.</p>
      {insights.length ? (
        <div className="fields">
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
      ) : (
        <Empty
          title="No insight filed yet"
          body="Log a line, then run PAIN_WEEK from the studio desk or with npm run jobs. If insightEnabled is off, the job skips the write."
          href="/entries/new"
          action="Log a line"
        />
      )}
    </article>
  );
}
