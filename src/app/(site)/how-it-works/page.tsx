import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "How it works" };

export default function HowPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="How it works"
        title="From a line to a Monday insight"
        lede="You write the day. The job files the week. The page tells you when a score is 9 or 10."
      />
      <Disclaimer />
      <ol>
        <li>Sign in and log a site, a score, and a note. Future dates are refused.</li>
        <li>Saving a line queues PAIN_WEEK for that person and that Monday.</li>
        <li>Someone with the jobs permission runs the queue from the studio desk, or you run npm run jobs.</li>
        <li>If insightEnabled is on, the job writes the average and the most common site. If it is off, the job records a skip.</li>
        <li>Open the week page to see the count even before the job runs. The filed insight is the row the job stored.</li>
      </ol>
      <p>
        Ties on the most common site use alphabetical order of the labels, so Lower back beats Neck when the counts match.
        The demo week does not need the tie rule: lower back appears four times.
      </p>
    </article>
  );
}
