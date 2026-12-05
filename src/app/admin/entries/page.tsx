import Link from "next/link";
import { Flash } from "@/components/bits";
import { EntryFilters, EntryTable } from "@/components/entry-table";
import { prisma } from "@/lib/db";
import { withEntryFilters } from "@/lib/filters";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All lines" };

export default async function AdminEntriesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("entries.read.all");
  const query = await searchParams;
  const site = one(query.site);
  const min = one(query.min);
  const entries = await prisma.painEntry.findMany({
    where: withEntryFilters({}, site, min),
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
  });
  return (
    <article>
      <p className="kicker">Entries</p>
      <h1>Every margin line</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="The list was updated." />
      <Link className="btn btn-rust" href="/admin/entries/new">
        Log a line for someone
      </Link>
      <EntryFilters site={site} min={min} action="/admin/entries" />
      {entries.length ? <EntryTable entries={entries} hrefBase="/admin/entries" showPerson /> : <p>No lines match.</p>}
    </article>
  );
}
