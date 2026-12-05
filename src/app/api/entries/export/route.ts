import { NextResponse } from "next/server";
import { canViewEntry } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { CLINICIAN_LINE, needsClinician, scoreBand, siteLabel } from "@/lib/pain";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where: { userId?: string } = {};
  if (scope === "all") {
    if (!can(user, "export.entries") && !can(user, "entries.read.all")) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.painEntry.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ loggedOn: "desc" }, { createdAt: "desc" }],
  });
  const visible = rows.filter((row) => canViewEntry(user, row.userId));
  const csv = toCsv([
    ["date", "site", "site_label", "score", "band", "clinician_line", "note", "person", "email"],
    ...visible.map((row) => [
      isoDate(row.loggedOn),
      row.site,
      siteLabel(row.site),
      row.score,
      scoreBand(row.score),
      needsClinician(row.score) ? CLINICIAN_LINE : "",
      row.note,
      row.user.name,
      row.user.email,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pain-margin.csv"',
    },
  });
}
