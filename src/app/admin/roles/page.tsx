import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({
    include: { permissions: true, _count: { select: { users: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <article>
      <p className="kicker">Roles</p>
      <h1>Admin, staff, and member</h1>
      <p className="lede">Staff can read this list. Only an admin can change which permissions a role holds.</p>
      <table className="ledger">
        <thead>
          <tr>
            <th>Role</th>
            <th>People</th>
            <th>Permissions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>
                <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                <div className="muted">{role.description}</div>
              </td>
              <td>{role._count.users}</td>
              <td>{role.permissions.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
