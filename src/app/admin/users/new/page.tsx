import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New account" };

export default async function NewUserPage() {
  await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <article style={{ maxWidth: 720 }}>
      <p className="kicker">Accounts</p>
      <h1>Create an account</h1>
      <p className="lede">Staff can create members and other staff. Staff cannot assign the admin role.</p>
      <UserForm roles={roles.map((role) => ({ id: role.id, name: role.name }))} />
    </article>
  );
}
