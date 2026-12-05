import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);

  return (
    <article>
      <p className="kicker">Role</p>
      <h1>{role.name}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Role permissions saved." />
      {admin ? (
        <form action={saveRole} className="fields">
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} required />
          </label>
          <div className="check-list">
            {permissions.map((permission) => (
              <label key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={held.has(permission.id)} />
                <span>
                  <strong>{permission.name}</strong>
                  <br />
                  <span className="muted">
                    {permission.key} — {permission.description}
                  </span>
                </span>
              </label>
            ))}
          </div>
          <button className="btn btn-rust" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div>
          <p>{role.description}</p>
          <p className="note-ok">Staff can read this role. Only an admin can change it.</p>
          <ul>
            {permissions
              .filter((permission) => held.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name} <span className="muted">({permission.key})</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </article>
  );
}
