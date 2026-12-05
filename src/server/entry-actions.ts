"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditEntry, canWriteAll, canWriteEntries, resolveOwnerId } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { isoDate, weekStartOf } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueuePainWeek } from "@/lib/jobs";
import { siteLabel } from "@/lib/pain";
import type { FormState } from "@/lib/types";
import { parseEntry } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/dashboard");
  revalidatePath("/entries");
  revalidatePath("/insights");
  revalidatePath("/week");
  revalidatePath("/hotspots");
  revalidatePath("/severe");
  revalidatePath("/calendar");
  revalidatePath("/admin");
  revalidatePath("/admin/entries");
  revalidatePath("/admin/insights");
}

export async function saveEntry(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!canWriteEntries(actor)) return { error: "Your role cannot write margin lines." };

  const parsed = parseEntry(formData);
  if (!parsed.ok) return { error: parsed.error };

  const id = String(formData.get("id") || "");
  const surface = formData.get("surface") === "admin" ? "admin" : "desk";
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose a person who has an active account." };

  const data = parsed.data;

  if (id) {
    const existing = await prisma.painEntry.findUnique({ where: { id } });
    if (!existing) return { error: "That line is no longer in the margin." };
    if (!canEditEntry(actor, existing.userId)) return { error: "You can edit only your own lines." };
    const userId = canWriteAll(actor) ? ownerId : existing.userId;
    await prisma.painEntry.update({ where: { id }, data: { ...data, userId } });
    await writeAudit(
      actor.id,
      "entry.update",
      "PainEntry",
      id,
      `Updated ${isoDate(data.loggedOn)} ${siteLabel(data.site)} score ${data.score}.`,
    );
    await enqueuePainWeek(userId, weekStartOf(data.loggedOn), actor.id);
    if (existing.userId !== userId || isoDate(existing.loggedOn) !== isoDate(data.loggedOn)) {
      await enqueuePainWeek(existing.userId, weekStartOf(existing.loggedOn), actor.id);
    }
    refresh();
    redirect(surface === "admin" ? `/admin/entries/${id}?saved=1` : `/entries/${id}?saved=1`);
  }

  const created = await prisma.painEntry.create({ data: { ...data, userId: ownerId } });
  await writeAudit(
    actor.id,
    "entry.create",
    "PainEntry",
    created.id,
    `Wrote ${isoDate(data.loggedOn)} ${siteLabel(data.site)} score ${data.score}.`,
  );
  await enqueuePainWeek(ownerId, weekStartOf(data.loggedOn), actor.id);
  refresh();
  redirect(surface === "admin" ? `/admin/entries/${created.id}?saved=1` : `/entries/${created.id}?saved=1`);
}

export async function deleteEntry(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const surface = formData.get("surface") === "admin" ? "admin" : "desk";
  const back = surface === "admin" ? `/admin/entries/${id}` : `/entries/${id}`;
  if (formData.get("confirm") !== "on") redirect(`${back}?error=confirm`);
  const existing = await prisma.painEntry.findUnique({ where: { id } });
  if (!existing) redirect(surface === "admin" ? "/admin/entries" : "/entries");
  if (!canEditEntry(actor, existing.userId)) redirect("/forbidden");
  await prisma.painEntry.delete({ where: { id } });
  await enqueuePainWeek(existing.userId, weekStartOf(existing.loggedOn), actor.id);
  await writeAudit(actor.id, "entry.delete", "PainEntry", id, `Removed ${isoDate(existing.loggedOn)} ${siteLabel(existing.site)}.`);
  refresh();
  redirect(surface === "admin" ? "/admin/entries?saved=1" : "/entries?saved=1");
}
