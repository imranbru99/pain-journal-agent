import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <article>
      <p className="kicker">Messages</p>
      <h1>Contact form</h1>
      <p className="lede">These notes are about the journal. They are not requests the software can answer with a medicine.</p>
      <table className="ledger">
        <thead>
          <tr>
            <th>When</th>
            <th>From</th>
            <th>Subject</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((message) => (
            <tr key={message.id}>
              <td>{formatDayTime(message.createdAt)}</td>
              <td>{message.name}</td>
              <td>
                <Link href={`/admin/contacts/${message.id}`}>{message.subject}</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
