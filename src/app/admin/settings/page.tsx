import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <article style={{ maxWidth: 720 }}>
      <p className="kicker">Settings</p>
      <h1>Install settings</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Settings saved." />
      <form action={saveSettings} className="fields">
        <label>
          Company name
          <input name="companyName" defaultValue={map.get("companyName") ?? "Pain Margin"} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.get("supportEmail") ?? "hello@painmargin.test"} />
        </label>
        <label>
          Journal name
          <input name="journalName" defaultValue={map.get("journalName") ?? "Personal margin"} />
        </label>
        <label>
          <span style={{ display: "flex", gap: "0.5rem" }}>
            <input type="checkbox" name="insightEnabled" defaultChecked={(map.get("insightEnabled") ?? "true") === "true"} />
            insightEnabled — PAIN_WEEK may write week insights
          </span>
        </label>
        <p className="muted">
          When the flag is off, the job records a skip and does not write or remove an insight. The week page still shows the live average and the most common site.
        </p>
        <button className="btn btn-rust" type="submit">
          Save settings
        </button>
      </form>
    </article>
  );
}
