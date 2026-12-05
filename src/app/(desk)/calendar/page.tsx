import Link from "next/link";
import { entryWhere } from "@/lib/access";
import { isoDate, monthKey, monthStart, parseMonth } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatMonth, one } from "@/lib/format";
import { siteLabel } from "@/lib/pain";
import { requireUser } from "@/server/session";

export const metadata = { title: "Calendar" };

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const requested = parseMonth(one(query.month));
  const latest = requested
    ? null
    : await prisma.painEntry.findFirst({ where: entryWhere(user), orderBy: { loggedOn: "desc" } });
  const focus = monthStart(requested ?? latest?.loggedOn ?? new Date());
  const nextMonth = new Date(focus.getFullYear(), focus.getMonth() + 1, 1);
  const prevMonth = new Date(focus.getFullYear(), focus.getMonth() - 1, 1);
  const entries = await prisma.painEntry.findMany({
    where: {
      ...entryWhere(user),
      loggedOn: { gte: focus, lt: nextMonth },
    },
    orderBy: { loggedOn: "asc" },
  });
  const byDay = new Map<string, typeof entries>();
  for (const entry of entries) {
    const key = isoDate(entry.loggedOn);
    const list = byDay.get(key) ?? [];
    list.push(entry);
    byDay.set(key, list);
  }
  const lead = (focus.getDay() + 6) % 7;
  const daysInMonth = new Date(focus.getFullYear(), focus.getMonth() + 1, 0).getDate();
  const cells: Array<{ label: string; items: typeof entries } | null> = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = new Date(focus.getFullYear(), focus.getMonth(), index + 1);
      return { label: String(index + 1), items: byDay.get(isoDate(day)) ?? [] };
    }),
  ];

  return (
    <article>
      <p className="kicker">Calendar</p>
      <h1>{formatMonth(focus)}</h1>
      <div className="row-actions">
        <Link className="btn btn-ghost" href={`/calendar?month=${monthKey(prevMonth)}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/calendar?month=${monthKey(nextMonth)}`}>
          Next
        </Link>
      </div>
      <div className="month" style={{ marginTop: "0.8rem" }}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name) => (
          <div key={name} className="day-name">
            {name}
          </div>
        ))}
        {cells.map((cell, index) =>
          cell ? (
            <div className="day-cell" key={`${cell.label}-${index}`}>
              <strong>{cell.label}</strong>
              {cell.items.map((item) => (
                <div key={item.id}>
                  <Link href={`/entries/${item.id}`}>
                    {siteLabel(item.site)} {item.score}
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="day-cell empty" key={`empty-${index}`} />
          ),
        )}
      </div>
    </article>
  );
}
