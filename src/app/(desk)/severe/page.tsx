import { ClinicianBanner, Empty } from "@/components/bits";
import { EntryTable } from "@/components/entry-table";
import { entryWhere, seesAllEntries } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Scores 9 and 10" };

export default async function SeverePage() {
  const user = await requireUser();
  const entries = await prisma.painEntry.findMany({
    where: { ...entryWhere(user), score: { gte: 9 } },
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ loggedOn: "desc" }],
  });

  return (
    <article>
      <p className="kicker">Severe band</p>
      <h1>Scores of 9 or 10</h1>
      <ClinicianBanner show={entries.length > 0} />
      {entries.length ? (
        <EntryTable entries={entries} hrefBase="/entries" showPerson={seesAllEntries(user)} />
      ) : (
        <Empty title="No severe scores in view" body="A 9 or a 10 would appear here with the line: contact your clinician." />
      )}
    </article>
  );
}
