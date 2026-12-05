import Link from "next/link";
import { ScoreMark } from "@/components/bits";
import { formatDay } from "@/lib/format";
import { SITES, siteLabel } from "@/lib/pain";
import type { EntryRow } from "@/lib/types";

export function EntryTable({
  entries,
  hrefBase,
  showPerson = false,
}: {
  entries: EntryRow[];
  hrefBase: string;
  showPerson?: boolean;
}) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table className="ledger">
        <thead>
          <tr>
            <th>Day</th>
            {showPerson ? <th>Person</th> : null}
            <th>Site</th>
            <th>Score</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td>
                <Link href={`${hrefBase}/${entry.id}`}>{formatDay(entry.loggedOn)}</Link>
              </td>
              {showPerson ? <td>{entry.user?.name}</td> : null}
              <td>{siteLabel(entry.site)}</td>
              <td>
                <ScoreMark score={entry.score} />
              </td>
              <td>{entry.note || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function EntryFilters({
  site,
  min,
  action,
}: {
  site: string;
  min: string;
  action: string;
}) {
  return (
    <form className="inline-fields" method="get" action={action}>
      <label>
        Site
        <select name="site" defaultValue={site}>
          <option value="">Any site</option>
          {SITES.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Minimum score
        <input name="min" type="number" min={0} max={10} defaultValue={min} placeholder="0" />
      </label>
      <button className="btn" type="submit">
        Filter
      </button>
    </form>
  );
}
