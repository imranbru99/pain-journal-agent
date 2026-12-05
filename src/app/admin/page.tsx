import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata = { title: "Studio desk" };

export default async function AdminHomePage() {
  const user = await requireDesk();
  const [people, entries, insights, severe, pending, messages] = await Promise.all([
    prisma.user.count(),
    prisma.painEntry.count(),
    prisma.weekInsight.count(),
    prisma.painEntry.count({ where: { score: { gte: 9 } } }),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count(),
  ]);

  return (
    <article>
      <p className="kicker">Overview</p>
      <h1>Studio desk</h1>
      <p className="lede">
        Signed in as {user.name}. Staff can run PAIN_WEEK and edit lines. Staff cannot edit roles or delete accounts.
      </p>
      <div className="stat-row">
        <div className="stat">
          <b>{people}</b>
          <span>Accounts</span>
        </div>
        <div className="stat">
          <b>{entries}</b>
          <span>Lines</span>
        </div>
        <div className="stat">
          <b>{insights}</b>
          <span>Week insights</span>
        </div>
        <div className="stat">
          <b>{severe}</b>
          <span>Scores of 9 or 10</span>
        </div>
      </div>
      <p>
        {pending} job{pending === 1 ? "" : "s"} waiting. {messages} contact message{messages === 1 ? "" : "s"}.
      </p>
      <div className="row-actions">
        <Link className="btn btn-rust" href="/admin/jobs">
          Open the queue
        </Link>
        <Link className="btn" href="/admin/entries">
          All lines
        </Link>
        <Link className="btn btn-ghost" href="/admin/insights">
          Insights
        </Link>
      </div>
    </article>
  );
}
