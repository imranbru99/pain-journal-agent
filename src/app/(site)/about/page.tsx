import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="About"
        title="A margin beside the day"
        lede="Pain Margin is a journal from a small studio in Ironbridge. It keeps the place, the number, and the sentence you wrote."
      />
      <Disclaimer />
      <p>
        The name comes from the rust rule on a workshop notebook: a line down the left, and the rest of the page for the
        day. The software copies that habit. It does not add a diagnosis on the other side of the rule.
      </p>
      <p>
        Mara Ellison keeps the install. Jules Okonkwo runs the studio desk. Members such as Helen Voss keep their own
        week. Staff can review lines and run the Monday job. Staff cannot edit roles or delete accounts.
      </p>
      <p>
        Software questions go to Imran Ahmed at me@imrandev.bd. The public source list is at https://github.com/imranbru99.
        Desk mail for this demo is hello@painmargin.test.
      </p>
      <p>Pain Margin is not a clinic, and the people named in the seed data are demo accounts.</p>
    </article>
  );
}
