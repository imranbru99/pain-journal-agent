import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Journal admin" };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <article>
      <p className="kicker">Journal</p>
      <h1>Posts</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Journal updated." />
      <Link className="btn btn-rust" href="/admin/blog/new">
        New post
      </Link>
      <table className="ledger">
        <thead>
          <tr>
            <th>Title</th>
            <th>Slug</th>
            <th>Published</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>
                <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
              </td>
              <td>{post.slug}</td>
              <td>{post.published ? "Yes" : "Draft"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}
