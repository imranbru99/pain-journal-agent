import { notFound, redirect } from "next/navigation";
import { EntryForm } from "@/components/forms";
import { activePeople, canEditEntry, canWriteAll, canWriteEntries } from "@/lib/access";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission, requireUser } from "@/server/session";

export async function EntryEditor({ id, surface }: { id?: string; surface: "desk" | "admin" }) {
  const actor = surface === "admin" ? await requirePermission("entries.write.all") : await requireUser();
  if (surface === "desk" && !canWriteEntries(actor)) redirect("/forbidden");

  const entry = id
    ? await prisma.painEntry.findUnique({ where: { id } })
    : null;
  if (id && !entry) notFound();
  if (entry && !canEditEntry(actor, entry.userId)) redirect("/forbidden");

  const owners = canWriteAll(actor) ? await activePeople() : [];
  return (
    <article>
      <p className="kicker">{entry ? "Edit" : "New line"}</p>
      <h1>{entry ? "Revise a margin line" : "Log a site, a score, and a note"}</h1>
      <p className="lede">The score runs from 0 to 10. A 9 or a 10 shows “Contact your clinician.” Nothing here names a medicine.</p>
      <EntryForm
        surface={surface}
        canAssign={canWriteAll(actor)}
        defaultOwnerId={actor.id}
        owners={owners}
        entry={
          entry
            ? {
                id: entry.id,
                loggedOn: isoDate(entry.loggedOn),
                site: entry.site,
                score: entry.score,
                note: entry.note,
                userId: entry.userId,
              }
            : undefined
        }
      />
    </article>
  );
}
