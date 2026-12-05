import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { prisma } from "@/lib/db";
import { publicBrand } from "@/lib/settings";

export default async function HomePage() {
  const [brand, quotes, plans, posts] = await Promise.all([
    publicBrand(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);

  return (
    <div className="wrap" style={{ paddingBottom: "2rem" }}>
      <section className="hero">
        <div>
          <p className="kicker">{brand.journalName}</p>
          <h1>Log the site, the score, and the note.</h1>
          <p className="lede">
            {brand.companyName} keeps a week as two facts: the average score, and the site that showed up most often. A 9
            or a 10 says contact your clinician. The book does not prescribe pain medicine.
          </p>
          <div className="row-actions">
            <Link className="btn btn-rust" href="/register">
              Open a margin
            </Link>
            <Link className="btn btn-ghost" href="/how-it-works">
              See the Monday job
            </Link>
          </div>
        </div>
        <div className="panel">
          <div className="rust-stamp" aria-hidden="true">
            <div>
              <div style={{ fontSize: "1.6rem" }}>0–10</div>
              <div style={{ fontSize: "0.85rem" }}>site + note</div>
            </div>
          </div>
          <h2>A worked example</h2>
          <p>Seven lines in one Monday-to-Sunday week. Scores 4, 5, 6, 3, 7, 9, and 2.</p>
          <p>
            <strong>Average 5.1.</strong> Most common site: <strong>Lower back</strong> (four of seven). The 9 carries one
            sentence: contact your clinician.
          </p>
          <p className="muted">This example is the studio notebook, not a chart from your account.</p>
        </div>
      </section>
      <Disclaimer />
      <section className="card-grid">
        <article className="card">
          <h2>Site</h2>
          <p>Pick from a fixed list so “lower back” is not split across three spellings. Left and right stay separate.</p>
        </article>
        <article className="card">
          <h2>Score</h2>
          <p>A whole number from 0 to 10. Quiet, light, mid, heavy, and severe are names for bands. Only 9 and 10 say to contact a clinician.</p>
        </article>
        <article className="card">
          <h2>Note</h2>
          <p>A short memory of the day. The note is yours. The software does not turn it into advice.</p>
        </article>
      </section>
      <section style={{ marginTop: "1.5rem" }}>
        <h2>What people use it for</h2>
        <div className="card-grid">
          {quotes.map((quote) => (
            <blockquote className="card" key={quote.id}>
              <p className="quote">“{quote.quote}”</p>
              <p>
                <strong>{quote.name}</strong>
                <br />
                <span className="muted">{quote.role}</span>
              </p>
            </blockquote>
          ))}
        </div>
      </section>
      <section style={{ marginTop: "1.5rem" }}>
        <h2>Tiers</h2>
        <div className="plan-grid">
          {plans.map((plan) => (
            <article className="card" key={plan.id}>
              <h3>{plan.name}</h3>
              <p className="figure">
                {plan.price} <span style={{ fontSize: "1rem" }}>/ {plan.period}</span>
              </p>
              <p>{plan.description}</p>
            </article>
          ))}
        </div>
        <p>
          <Link href="/pricing">Read the full tiers</Link>
        </p>
      </section>
      <section>
        <h2>From the journal</h2>
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              <span className="muted"> — {post.excerpt}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
