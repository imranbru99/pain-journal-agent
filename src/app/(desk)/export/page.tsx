import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const allowAll = can(user, "export.entries") || can(user, "entries.read.all");
  return (
    <article>
      <PageIntro
        kicker="CSV"
        title="Download the lines"
        lede="The file has date, site, score, band, the clinician line when the score is 9 or 10, the note, and the person. It does not contain a medicine."
      />
      <div className="row-actions">
        <a className="btn btn-rust" href="/api/entries/export">
          Download my lines
        </a>
        {allowAll ? (
          <a className="btn" href="/api/entries/export?scope=all">
            Download every margin
          </a>
        ) : null}
      </div>
    </article>
  );
}
