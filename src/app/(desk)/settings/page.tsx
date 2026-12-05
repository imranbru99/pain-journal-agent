import { Flash } from "@/components/bits";
import { PasswordForm } from "@/components/forms";
import { one } from "@/lib/format";

export const metadata = { title: "Password" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  return (
    <article style={{ maxWidth: 640 }}>
      <p className="kicker">Password</p>
      <h1>Change the password on this account</h1>
      <p className="lede">Install-wide settings, including insightEnabled, live on the studio desk.</p>
      <Flash saved={one(query.saved)} error="" savedMessage="Password updated." />
      <PasswordForm />
    </article>
  );
}
