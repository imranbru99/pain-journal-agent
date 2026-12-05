import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Pricing" };

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="wrap" style={{ padding: "2rem 0 3rem" }}>
      <PageIntro
        kicker="Pricing"
        title="Three ways to keep the margin"
        lede="Field notes is free for one person. Kiln desk adds a staff seat. Foundry is a private install. None of them prescribe."
      />
      <Disclaimer />
      <div className="plan-grid">
        {plans.map((plan) => (
          <article className="card" key={plan.id} style={plan.highlighted ? { outline: "2px solid var(--rust)" } : undefined}>
            <h2>{plan.name}</h2>
            <p className="figure">
              {plan.price}
              <span style={{ fontSize: "1rem" }}> / {plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p>
        Ready to start on Field notes? <Link href="/register">Open a margin</Link>.
      </p>
    </article>
  );
}
