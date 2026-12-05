import Link from "next/link";
import { PageIntro } from "@/components/bits";
import { Disclaimer } from "@/components/disclaimer";
import { RegisterForm } from "@/components/forms";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem", maxWidth: 640 }}>
      <PageIntro
        kicker="Register"
        title="Open a personal margin"
        lede="A new account is a member. You can log your own sites and scores. An admin assigns staff later, if a household needs a desk."
      />
      <Disclaimer />
      <RegisterForm />
      <p>
        Already have a margin? <Link href="/login">Sign in</Link>.
      </p>
    </article>
  );
}
