import { PageIntro, Flash } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { Disclaimer } from "@/components/disclaimer";
import { one } from "@/lib/format";
import { getSessionUser } from "@/server/session";

export const metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [user, query] = await Promise.all([getSessionUser(), searchParams]);
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem", maxWidth: 720 }}>
      <PageIntro
        kicker="Contact"
        title="Write to the studio"
        lede="Questions about the journal, the week job, or an account. This form is not a way to ask for pain medicine."
      />
      <Disclaimer />
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Message received. The studio desk can read it." />
      <ContactForm name={user?.name ?? ""} email={user?.email ?? ""} />
      <p>
        Software contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>,{" "}
        <a href="https://github.com/imranbru99">github.com/imranbru99</a>.
      </p>
    </article>
  );
}
