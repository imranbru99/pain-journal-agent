import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Media" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <article>
      <p className="kicker">Media</p>
      <h1>Register</h1>
      <p className="lede">Paths point at files already in the public folder. This desk does not upload binaries.</p>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Media register updated." />
      {assets.map((asset) => (
        <form key={asset.id} action={saveMedia} className="panel fields">
          <input type="hidden" name="id" value={asset.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={asset.name} />
            </label>
            <label>
              Path
              <input name="path" defaultValue={asset.path} />
            </label>
          </div>
          <label>
            MIME
            <input name="mime" defaultValue={asset.mime} />
          </label>
          <label>
            Note
            <textarea name="note" defaultValue={asset.note} />
          </label>
          <button className="btn btn-rust" type="submit">
            Save asset
          </button>
        </form>
      ))}
      {assets.map((asset) => (
        <form key={`del-${asset.id}`} action={deleteMedia}>
          <input type="hidden" name="id" value={asset.id} />
          <label>
            <span style={{ display: "flex", gap: "0.5rem" }}>
              <input type="checkbox" name="confirm" /> Remove {asset.name} from the register
            </span>
          </label>
          <button className="btn btn-ghost" type="submit">
            Remove
          </button>
        </form>
      ))}
      <form action={saveMedia} className="panel fields">
        <h2>New register row</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" placeholder="/brand/mark.svg" required />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label>
          Note
          <textarea name="note" />
        </label>
        <button className="btn" type="submit">
          Add to register
        </button>
      </form>
    </article>
  );
}
