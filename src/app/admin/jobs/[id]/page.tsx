import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime, one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article>
      <p className="kicker">{job.type}</p>
      <h1>{job.status}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Job queued." />
      <div className="panel">
        <p>Created {formatDayTime(job.createdAt)} by {job.createdBy?.name ?? "the system"}.</p>
        <p>Attempts: {job.attempts}</p>
        <h2>Payload</h2>
        <pre>{job.payload}</pre>
        <h2>Result</h2>
        <p>{job.result || "No result yet."}</p>
        {job.lastError ? <p className="note-bad">{job.lastError}</p> : null}
      </div>
      <Link href="/admin/jobs">Back to the queue</Link>
    </article>
  );
}
