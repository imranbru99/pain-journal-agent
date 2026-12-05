import Link from "next/link";
import { notFound } from "next/navigation";
import { ClinicianBanner, Flash, ScoreMark } from "@/components/bits";
import { PrintButton } from "@/components/print-button";
import { canViewEntry } from "@/lib/access";
import { weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatDay, formatWeek, one } from "@/lib/format";
import { needsClinician, siteLabel } from "@/lib/pain";
import { deleteEntry } from "@/server/entry-actions";
import { requirePermission, requireUser } from "@/server/session";

export async function EntryDetail({
  id,
  surface,
  searchParams,
}: {
  id: string;
  surface: "desk" | "admin";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = surface === "admin" ? await requirePermission("entries.read.all") : await requireUser();
  const entry = await prisma.painEntry.findUnique({ where: { id }, include: { user: true } });
  if (!entry || !canViewEntry(actor, entry.userId)) notFound();
  const query = await searchParams;
  const weekStart = weekStartOf(entry.loggedOn);
  const insight = await prisma.weekInsight.findUnique({
    where: { userId_weekStart: { userId: entry.userId, weekStart } },
  });
  const base = surface === "admin" ? "/admin/entries" : "/entries";
  const insightBase = surface === "admin" ? "/admin/insights" : "/insights";

  return (
    <article>
      <p className="kicker">{surface === "admin" ? "Studio desk" : "Margin line"}</p>
      <h1>{formatDay(entry.loggedOn)}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="The line is saved. Run PAIN_WEEK to refresh the week insight." />
      <ClinicianBanner show={needsClinician(entry.score)} />
      <div className="stat-row">
        <div className="stat">
          <b>{siteLabel(entry.site)}</b>
          <span>Site</span>
        </div>
        <div className="stat">
          <b>
            <ScoreMark score={entry.score} />
          </b>
          <span>Score</span>
        </div>
        <div className="stat">
          <b>{entry.user.name}</b>
          <span>{entry.user.email}</span>
        </div>
        <div className="stat">
          <b>{insight ? insight.averageScore.toFixed(1) : "—"}</b>
          <span>Filed week average</span>
        </div>
      </div>
      <div className="panel">
        <h2>Note</h2>
        <p>{entry.note || "No note on this line."}</p>
      </div>
      {insight ? (
        <p>
          Week of {formatWeek(insight.weekStart)}: most common site {siteLabel(insight.commonSite)}.{" "}
          <Link href={`${insightBase}/${insight.id}`}>Open the insight</Link>.
        </p>
      ) : (
        <p className="muted">No filed week insight for this Monday yet. PAIN_WEEK writes the average and the most common site.</p>
      )}
      <div className="row-actions no-print">
        <Link className="btn btn-rust" href={`${base}/${entry.id}/edit`}>
          Edit
        </Link>
        <PrintButton />
        <Link className="btn btn-ghost" href={base}>
          Back to the list
        </Link>
      </div>
      <form className="panel no-print" action={deleteEntry}>
        <input type="hidden" name="id" value={entry.id} />
        <input type="hidden" name="surface" value={surface} />
        <label>
          <span style={{ display: "flex", gap: "0.5rem" }}>
            <input type="checkbox" name="confirm" /> Remove this line
          </span>
        </label>
        <button className="btn" type="submit">
          Remove
        </button>
      </form>
    </article>
  );
}
