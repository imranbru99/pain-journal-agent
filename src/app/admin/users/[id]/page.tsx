import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const person = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!person) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const canWrite = isAdmin(actor) || actor.permissions.includes("users.write");
  return (
    <article style={{ maxWidth: 720 }}>
      <p className="kicker">{person.role.name}</p>
      <h1>{person.name}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Account saved." />
      {canWrite ? (
        <UserForm
          roles={roles.map((role) => ({ id: role.id, name: role.name }))}
          user={{
            id: person.id,
            name: person.name,
            email: person.email,
            phone: person.phone,
            address: person.address,
            roleId: person.roleId,
            active: person.active,
            notifyOnInsight: person.notifyOnInsight,
          }}
        />
      ) : (
        <p>{person.email}</p>
      )}
      {isAdmin(actor) ? (
        <form className="panel" action={deleteUser}>
          <h2>Delete account</h2>
          <p>Staff cannot use this action. Deleting removes the margin, the insights, and the notices.</p>
          <input type="hidden" name="id" value={person.id} />
          <label>
            <span style={{ display: "flex", gap: "0.5rem" }}>
              <input type="checkbox" name="confirm" /> I understand this removes the account
            </span>
          </label>
          <button className="btn" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff can edit this account when they have permission. Staff cannot delete it.</p>
      )}
    </article>
  );
}
