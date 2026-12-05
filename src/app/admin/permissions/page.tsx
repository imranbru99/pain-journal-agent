import { prisma } from "@/lib/db";
import { STAFF_EXCLUDED } from "@/lib/permissions";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  await requireDesk();
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  const blocked = new Set<string>(STAFF_EXCLUDED);
  return (
    <article>
      <p className="kicker">Permissions</p>
      <h1>What each key allows</h1>
      <p className="lede">Staff never receive users.delete or roles.write, even if someone tries to tick them on the staff role from a non-admin seat. The save action checks the admin role.</p>
      <table className="ledger">
        <thead>
          <tr>
            <th>Key</th>
            <th>Name</th>
            <th>Roles</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((permission) => (
            <tr key={permission.id}>
              <td>
                {permission.key}
                {blocked.has(permission.key) ? <div className="chip">Admin only</div> : null}
              </td>
              <td>
                {permission.name}
                <div className="muted">{permission.description}</div>
              </td>
              <td>{permission.roles.map((row) => row.role.name).join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
