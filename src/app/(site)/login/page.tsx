import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";
import { safeNext } from "@/lib/validators";

export const metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const next = safeNext(one(query.next) || "/dashboard");
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem", maxWidth: 640 }}>
      <PageIntro kicker="Sign in" title="Open the margin" lede="Use the email on the account. Demo sign-ins are listed in the README." />
      <LoginForm next={next} />
      <p>
        No margin yet? <Link href="/register">Open one</Link>.
      </p>
    </article>
  );
}
