import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Terms"
        title="How this journal may be used"
        lede="You keep the words you type. The software keeps the arithmetic. Neither one is clinical care."
      />
      <Disclaimer />
      <p>Use Pain Margin to record sites, scores, and notes for yourself or, on a staff seat, for accounts you are allowed to open. Do not use it to pretend the software has prescribed anything.</p>
      <p>Scores are the numbers you enter. The average is arithmetic. The most common site is a count. A score of 9 or 10 displays “Contact your clinician.” That sentence is not a referral written by a person.</p>
      <p>Demo passwords in the README are for this sample install. Change them before any real household uses the file.</p>
      <p>The software is provided as a journal. Imran Ahmed can be reached at me@imrandev.bd about the code, not about a person’s pain.</p>
    </article>
  );
}
