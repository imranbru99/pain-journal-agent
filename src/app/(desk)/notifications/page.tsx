import { Empty } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { markAllNotifications, markNotification } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NotificationsPage() {
  const user = await requireUser();
  const notices = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <article>
      <p className="kicker">Notices</p>
      <h1>Week insight notices</h1>
      {notices.some((notice) => !notice.read) ? (
        <form action={markAllNotifications}>
          <button className="btn" type="submit">
            Mark all read
          </button>
        </form>
      ) : null}
      {notices.length ? (
        <div className="fields" style={{ marginTop: "1rem" }}>
          {notices.map((notice) => (
            <article className="panel" key={notice.id}>
              <h2>{notice.title}</h2>
              <p>{notice.body}</p>
              <p className="muted">
                {formatDayTime(notice.createdAt)} · {notice.read ? "Read" : "Unread"}
              </p>
              {notice.read ? null : (
                <form action={markNotification}>
                  <input type="hidden" name="id" value={notice.id} />
                  <button className="btn btn-ghost" type="submit">
                    Mark read
                  </button>
                </form>
              )}
            </article>
          ))}
        </div>
      ) : (
        <Empty title="No notices" body="A notice appears when a filed week insight changes and your profile allows it." />
      )}
    </article>
  );
}
