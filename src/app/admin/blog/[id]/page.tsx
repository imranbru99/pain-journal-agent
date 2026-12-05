import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { one } from "@/lib/format";
import { deletePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <article style={{ maxWidth: 760 }}>
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} savedMessage="Post saved." />
      <PostForm
        post={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content: post.content,
          authorName: post.authorName,
          published: post.published,
        }}
      />
      <form action={deletePost} className="panel">
        <input type="hidden" name="id" value={post.id} />
        <label>
          <span style={{ display: "flex", gap: "0.5rem" }}>
            <input type="checkbox" name="confirm" /> Remove this post
          </span>
        </label>
        <button className="btn" type="submit">
          Delete post
        </button>
      </form>
    </article>
  );
}
