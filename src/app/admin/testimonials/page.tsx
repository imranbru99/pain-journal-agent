import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article>
      <p className="kicker">Quotes</p>
      <h1>Public quotes</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Quotes updated." />
      {rows.map((row) => (
        <form key={row.id} action={saveTestimonial} className="panel fields">
          <input type="hidden" name="id" value={row.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={row.name} />
            </label>
            <label>
              Role
              <input name="role" defaultValue={row.role} />
            </label>
          </div>
          <label>
            Quote
            <textarea name="quote" defaultValue={row.quote} />
          </label>
          <div className="inline-fields">
            <label>
              Sort
              <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
            </label>
            <label>
              <span style={{ display: "flex", gap: "0.5rem" }}>
                <input type="checkbox" name="published" defaultChecked={row.published} /> Published
              </span>
            </label>
          </div>
          <button className="btn btn-rust" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form key={`delete-${row.id}`} action={deleteTestimonial}>
          <input type="hidden" name="id" value={row.id} />
          <label>
            <span style={{ display: "flex", gap: "0.5rem" }}>
              <input type="checkbox" name="confirm" /> Remove {row.name}
            </span>
          </label>
          <button className="btn btn-ghost" type="submit">
            Remove quote
          </button>
        </form>
      ))}
      <form action={saveTestimonial} className="panel fields">
        <h2>New quote</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" />
        </label>
        <label>
          Quote
          <textarea name="quote" required />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue={rows.length + 1} />
        </label>
        <label>
          <span style={{ display: "flex", gap: "0.5rem" }}>
            <input type="checkbox" name="published" defaultChecked /> Published
          </span>
        </label>
        <button className="btn" type="submit">
          Add quote
        </button>
      </form>
    </article>
  );
}
