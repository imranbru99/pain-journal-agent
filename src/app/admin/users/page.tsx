import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Accounts" };

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("users.read");
  const query = await searchParams;
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { name: "asc" } });
  return (
    <article>
      <p className="kicker">Accounts</p>
      <h1>People on this install</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Account list updated." />
      <Link className="btn btn-rust" href="/admin/users/new">
        New account
      </Link>
      <table className="ledger">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Active</th>
            <th>Opened</th>
          </tr>
        </thead>
        <tbody>
          {users.map((person) => (
            <tr key={person.id}>
              <td>
                <Link href={`/admin/users/${person.id}`}>{person.name}</Link>
              </td>
              <td>{person.email}</td>
              <td>{person.role.name}</td>
              <td>{person.active ? "Yes" : "No"}</td>
              <td>{formatDay(person.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
