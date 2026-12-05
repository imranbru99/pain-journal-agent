import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <article>
      <p className="kicker">{formatDayTime(message.createdAt)}</p>
      <h1>{message.subject}</h1>
      <p>
        {message.name} · <a href={`mailto:${message.email}`}>{message.email}</a>
      </p>
      <div className="panel">
        <p>{message.message}</p>
      </div>
      <p className="muted">Reply in your own mail if you need to. Do not send pain-medicine advice from this desk.</p>
      <Link href="/admin/contacts">All messages</Link>
    </article>
  );
}
