import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { SITES } from "@/lib/pain";

export const metadata = { title: "Sites" };

export default function SitesPage() {
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Sites"
        title="Sixteen labels, no free spelling"
        lede="Each site is a place you can point to. The note can add detail. The label stays stable so a week can name a most common site."
      />
      <Disclaimer />
      <div className="card-grid">
        {SITES.map((site) => (
          <article className="card" key={site.key}>
            <h2>{site.label}</h2>
            <p>{site.hint}</p>
          </article>
        ))}
      </div>
      <p className="prose">
        Choosing chest or head does not start an assessment inside Pain Margin. If the score is 9 or 10, the only added
        sentence is: contact your clinician.
      </p>
    </article>
  );
}
