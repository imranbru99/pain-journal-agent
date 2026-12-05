import Link from "next/link";
import { PageIntro } from "@/components/bits";

export const metadata = { title: "Something went wrong" };

export default function ServerErrorPage() {
  return (
    <article className="wrap prose" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Trouble"
        title="This is the friendly trouble page"
        lede="Pain Margin does not publish a /500 route. If a screen fails while rendering, the error view offers a retry and repeats the disclaimer."
      />
      <p>
        A failed page is not a reading of your scores. Nothing here prescribes pain medicine. A score of 9 or 10, on a
        page that did open, still means contact your clinician.
      </p>
      <p>
        <Link href="/">Return to the front page</Link>
      </p>
    </article>
  );
}
