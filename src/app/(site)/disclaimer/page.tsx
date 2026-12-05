import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { DISCLAIMER } from "@/lib/pain";

export const metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Disclaimer"
        title="Read this before you log a 9"
        lede="The journal can hold a hard day. It cannot tell you what to take, and it will not try."
      />
      <Disclaimer />
      <p>{DISCLAIMER}</p>
      <p>
        If a score is 9 or 10, Pain Margin says: contact your clinician. If you think you need urgent help, use the
        emergency services where you live. Do not wait for this website to interpret a number.
      </p>
      <p>There is no page at /500. A failed render uses the ordinary error view and still carries this disclaimer.</p>
    </article>
  );
}
