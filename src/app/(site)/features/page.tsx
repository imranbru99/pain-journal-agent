import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="The book"
        title="What the margin actually stores"
        lede="Three fields on a line, one insight on a week, and a queue you can see."
      />
      <Disclaimer />
      <ul>
        <li>A line is a day, a site from the fixed list, a score from 0 to 10, and a note of up to 500 characters.</li>
        <li>Several lines can share a day. Morning and evening stay separate if you log them that way.</li>
        <li>PAIN_WEEK files the average score to one decimal place and the most common site for Monday through Sunday.</li>
        <li>A score of 9 or 10 prints “Contact your clinician.” on the line and, when the week contains one, on the insight.</li>
        <li>The insightEnabled flag can pause filing. Turning it off does not invent or delete an insight.</li>
        <li>CSV export lists date, site, score, band, the clinician line when it applies, the note, and the person.</li>
        <li>Roles are admin, staff, and member. Permissions sit in their own table. Staff lack delete-account and edit-role.</li>
        <li>An audit row records sign-in, edits, job runs, and setting changes.</li>
      </ul>
    </article>
  );
}
