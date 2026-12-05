import { Flash } from "@/components/bits";
import { ProfileForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const fresh = await prisma.user.findUnique({ where: { id: user.id } });
  if (!fresh) return null;
  return (
    <article style={{ maxWidth: 640 }}>
      <p className="kicker">Profile</p>
      <h1>{fresh.name}</h1>
      <p className="muted">{fresh.email}</p>
      <Flash saved={one(query.saved)} error="" savedMessage="Profile saved." />
      <ProfileForm name={fresh.name} phone={fresh.phone} address={fresh.address} notifyOnInsight={fresh.notifyOnInsight} />
    </article>
  );
}
