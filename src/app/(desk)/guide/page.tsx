import { PageIntro } from "@/components/bits";
import { SITES } from "@/lib/pain";

export const metadata = { title: "How to log" };

export default function GuidePage() {
  return (
    <article className="prose">
      <PageIntro
        kicker="Guide"
        title="How to log a line"
        lede="Pick the day, the site, and a whole number from 0 to 10. Add a note if you want one. Save. The week job does the rest."
      />
      <ol>
        <li>Open Log a line. The day cannot be in the future.</li>
        <li>Choose one of the {SITES.length} sites. Left and right are different labels.</li>
        <li>Choose a score. 9 and 10 say contact your clinician on the saved page.</li>
        <li>Write a note about the day if it helps you remember. Leave it blank if it does not.</li>
        <li>After save, a PAIN_WEEK job waits for that Monday. Run it from the studio desk when you want the insight filed.</li>
      </ol>
      <p>
        The average is the sum of the week’s scores divided by the number of lines, rounded to one decimal. The most common
        site is the label with the highest count. Pain Margin does not prescribe pain medicine.
      </p>
    </article>
  );
}
