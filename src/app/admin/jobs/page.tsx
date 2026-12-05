import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { can } from "@/lib/permissions";
import { enqueueWeek, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, people] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.user.findMany({ where: { active: true }, orderBy: { name: "asc" } }),
  ]);
  const processed = one(query.processed);
  const completed = one(query.completed);
  const failed = one(query.failed);
  return (
    <article>
      <p className="kicker">PAIN_WEEK</p>
      <h1>Job queue</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Queue updated." />
      {processed ? (
        <p className="note-ok">
          Processed {processed}. Completed {completed}. Failed {failed}.
        </p>
      ) : null}
      {can(actor, "jobs.process") ? (
        <div className="split">
          <form action={processJobs} className="panel">
            <h2>Run due jobs</h2>
            <p>Each pending PAIN_WEEK writes the average and the most common site, unless insightEnabled is off.</p>
            <button className="btn btn-rust" type="submit">
              Process the queue
            </button>
          </form>
          <form action={enqueueWeek} className="panel fields">
            <h2>Enqueue a week</h2>
            <label>
              Person
              <select name="userId" required>
                {people.map((person) => (
                  <option key={person.id} value={person.id}>
                    {person.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Any day in the week
              <input name="weekOf" type="date" required />
            </label>
            <p className="muted">The date snaps to that week’s Monday.</p>
            <button className="btn" type="submit">
              Queue PAIN_WEEK
            </button>
          </form>
        </div>
      ) : null}
      <table className="ledger">
        <thead>
          <tr>
            <th>When</th>
            <th>Type</th>
            <th>Status</th>
            <th>By</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>
                <Link href={`/admin/jobs/${job.id}`}>{formatDayTime(job.createdAt)}</Link>
              </td>
              <td>{job.type}</td>
              <td>{job.status}</td>
              <td>{job.createdBy?.name ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
