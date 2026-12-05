import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNotificationsPage() {
  await requirePermission("notifications.read");
  const notices = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true },
    take: 80,
  });
  return (
    <article>
      <p className="kicker">Notices</p>
      <h1>In-app notices</h1>
      <table className="ledger">
        <thead>
          <tr>
            <th>When</th>
            <th>Person</th>
            <th>Title</th>
            <th>Read</th>
          </tr>
        </thead>
        <tbody>
          {notices.map((notice) => (
            <tr key={notice.id}>
              <td>{formatDayTime(notice.createdAt)}</td>
              <td>{notice.user.email}</td>
              <td>
                {notice.title}
                <div className="muted">{notice.body}</div>
              </td>
              <td>{notice.read ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
