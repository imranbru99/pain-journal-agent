import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "FAQ" };

const FAQ = [
  ["What does a week insight contain?", "The average score to one decimal place, and the most common site. The detail line also counts how many scores were 9 or 10."],
  ["What if two sites tie?", "The label that comes first in the alphabet is filed, so the result stays stable."],
  ["Does a 9 mean I should take something?", "No. The page says contact your clinician. Pain Margin does not prescribe pain medicine."],
  ["Can I log two sites on one day?", "Yes. Each line is its own site and score. Both count toward the week."],
  ["What happens if insightEnabled is off?", "PAIN_WEEK records a skip. It does not write a new insight and it does not delete the one already filed."],
  ["Who can delete an account?", "Only an admin. Staff can edit lines and run jobs. Staff cannot edit role permissions or delete users."],
  ["Is this a medical device?", "No. It is a journal with a Monday summary. It does not diagnose."],
  ["Where do software questions go?", "Imran Ahmed, me@imrandev.bd, and https://github.com/imranbru99."],
];

export default function FaqPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro kicker="FAQ" title="Straight answers" lede="The questions we hear before someone opens a margin." />
      <Disclaimer />
      {FAQ.map(([question, answer]) => (
        <section key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
    </article>
  );
}
