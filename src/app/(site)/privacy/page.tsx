import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Privacy"
        title="What stays in the SQLite file"
        lede="This install keeps the journal on the machine that runs it. There is no separate analytics vendor in the demo."
      />
      <Disclaimer />
      <p>An account stores a name, email, optional phone and address, a password hash, a role, and whether week-insight notices are on.</p>
      <p>A margin line stores the day, the site key, the score, and the note. A week insight stores the average, the most common site, the counts, and the detail sentence.</p>
      <p>Contact messages store the name, email, subject, and message you submit. The audit log stores who did what, in short sentences.</p>
      <p>Session cookies are httpOnly and last seven days. Sign out deletes the cookie. CSV downloads include the lines you are allowed to see.</p>
      <p>To ask for a copy or a deletion on a hosted install, write to me@imrandev.bd. On this demo, an admin can delete an account from the studio desk. Staff cannot.</p>
    </article>
  );
}
