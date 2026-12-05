import { PageIntro } from "@/components/bits";

export const metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Access"
        title="How the pages are built to be used"
        lede="Warm gray paper, a rust rule, and text that states the score instead of relying on colour alone."
      />
      <ul>
        <li>A skip link jumps to the main region.</li>
        <li>Scores of 9 or 10 use the words “Contact your clinician.”, not colour by itself.</li>
        <li>Focus rings are rust and offset from the control.</li>
        <li>Forms have visible labels. Buttons say what they do.</li>
        <li>The kiln-dark theme is optional. The default is warm paper.</li>
        <li>A line can be printed without the navigation.</li>
      </ul>
      <p>If a page blocks you, write to me@imrandev.bd and name the screen.</p>
    </article>
  );
}
