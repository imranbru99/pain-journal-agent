import { entryWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { mostCommonSite, siteLabel, averageOf } from "@/lib/pain";
import { requireUser } from "@/server/session";

export const metadata = { title: "Sites" };

export default async function HotspotsPage() {
  const user = await requireUser();
  const entries = await prisma.painEntry.findMany({ where: entryWhere(user), select: { site: true, score: true } });
  const groups = new Map<string, number[]>();
  for (const entry of entries) {
    const scores = groups.get(entry.site) ?? [];
    scores.push(entry.score);
    groups.set(entry.site, scores);
  }
  const rows = [...groups.entries()]
    .map(([site, scores]) => ({ site, count: scores.length, average: averageOf(scores) }))
    .sort((a, b) => b.count - a.count || siteLabel(a.site).localeCompare(siteLabel(b.site)));
  const top = mostCommonSite(entries.map((entry) => entry.site));
  const max = rows[0]?.count ?? 1;

  return (
    <article>
      <p className="kicker">Sites</p>
      <h1>Where the lines sit</h1>
      <p className="lede">
        {top
          ? `The most common site in view is ${siteLabel(top.site)}, on ${top.count} ${top.count === 1 ? "line" : "lines"}.`
          : "No lines yet, so there is no most common site."}
      </p>
      <ul className="bars">
        {rows.map((row) => (
          <li key={row.site}>
            <div className="bar-meta">
              <span>{siteLabel(row.site)}</span>
              <span>
                {row.count} · average {row.average.toFixed(1)}
              </span>
            </div>
            <div className="track" aria-hidden="true">
              <div className="fill" style={{ width: `${(row.count / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
