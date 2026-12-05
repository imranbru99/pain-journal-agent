import Link from "next/link";
import { formatWeek } from "@/lib/format";
import { CLINICIAN_LINE, formatAverage, siteLabel } from "@/lib/pain";

export function WeekCard({
  weekStart,
  averageScore,
  commonSite,
  entryCount,
  severeCount,
  detail,
  href,
}: {
  weekStart: Date;
  averageScore: number;
  commonSite: string;
  entryCount: number;
  severeCount: number;
  detail?: string;
  href?: string;
}) {
  return (
    <article className="panel">
      <p className="kicker">Week insight</p>
      <h2>{href ? <Link href={href}>{formatWeek(weekStart)}</Link> : formatWeek(weekStart)}</h2>
      <div className="stat-row">
        <div className="stat">
          <b>{formatAverage(averageScore)}</b>
          <span>Average score</span>
        </div>
        <div className="stat">
          <b>{siteLabel(commonSite)}</b>
          <span>Most common site</span>
        </div>
        <div className="stat">
          <b>{entryCount}</b>
          <span>Entries</span>
        </div>
        <div className="stat">
          <b>{severeCount}</b>
          <span>Scores of 9 or 10</span>
        </div>
      </div>
      {severeCount > 0 ? (
        <p className="clinician-banner">
          <strong>{CLINICIAN_LINE}</strong>
        </p>
      ) : null}
      {detail ? <p>{detail}</p> : null}
    </article>
  );
}
