import Link from "next/link";
import { Flash } from "@/components/bits";
import { EntryFilters, EntryTable } from "@/components/entry-table";
import { entryWhere, seesAllEntries } from "@/lib/access";
import { prisma } from "@/lib/db";
import { withEntryFilters } from "@/lib/filters";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Margin" };

export default async function EntriesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const site = one(query.site);
  const min = one(query.min);
  const entries = await prisma.painEntry.findMany({
    where: withEntryFilters(entryWhere(user), site, min),
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
  });

  return (
    <article>
      <p className="kicker">Margin</p>
      <h1>Every line in view</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="The margin was updated." />
      <div className="row-actions no-print">
        <Link className="btn btn-rust" href="/entries/new">
          Log a line
        </Link>
      </div>
      <EntryFilters site={site} min={min} action="/entries" />
      {entries.length ? (
        <EntryTable entries={entries} hrefBase="/entries" showPerson={seesAllEntries(user)} />
      ) : (
        <p>No lines match this filter.</p>
      )}
    </article>
  );
}
