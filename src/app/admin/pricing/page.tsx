import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Pricing admin" };

export default async function PricingAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article>
      <p className="kicker">Pricing</p>
      <h1>Tiers</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Pricing saved." />
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="panel fields">
          <input type="hidden" name="id" value={plan.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={plan.name} />
            </label>
            <label>
              Price
              <input name="price" defaultValue={plan.price} />
            </label>
          </div>
          <div className="inline-fields">
            <label>
              Period
              <input name="period" defaultValue={plan.period} />
            </label>
            <label>
              Sort
              <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
            </label>
          </div>
          <label>
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features, one per line
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label>
            <span style={{ display: "flex", gap: "0.5rem" }}>
              <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} /> Highlight
            </span>
          </label>
          <button className="btn btn-rust" type="submit">
            Save tier
          </button>
        </form>
      ))}
      <form action={savePlan} className="panel fields">
        <h2>New tier</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Price
          <input name="price" required />
        </label>
        <label>
          Period
          <input name="period" defaultValue="month" />
        </label>
        <label>
          Description
          <textarea name="description" />
        </label>
        <label>
          Features, one per line
          <textarea name="features" />
        </label>
        <button className="btn" type="submit">
          Add tier
        </button>
      </form>
    </article>
  );
}
