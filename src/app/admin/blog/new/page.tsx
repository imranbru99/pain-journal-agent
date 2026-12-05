import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <article style={{ maxWidth: 760 }}>
      <p className="kicker">Journal</p>
      <h1>New post</h1>
      <PostForm post={{ id: "", title: "", slug: "", excerpt: "", content: "", authorName: actor.name, published: false }} />
    </article>
  );
}
