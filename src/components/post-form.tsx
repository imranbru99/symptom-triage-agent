import { ActionForm } from "@/components/action-form";
import { SubmitButton } from "@/components/submit-button";
import { savePostAction } from "@/server/content-actions";

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  return (
    <ActionForm action={savePostAction} className="stack card">
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        <span>Title</span>
        <input name="title" defaultValue={post?.title ?? ""} required />
      </label>
      <label>
        <span>Slug</span>
        <input name="slug" defaultValue={post?.slug ?? ""} placeholder="left blank, the title is used" />
      </label>
      <label>
        <span>Excerpt</span>
        <textarea name="excerpt" defaultValue={post?.excerpt ?? ""} required />
      </label>
      <label>
        <span>Body</span>
        <textarea name="content" defaultValue={post?.content ?? ""} required style={{ minHeight: "16rem" }} />
      </label>
      <label>
        <span>Author name</span>
        <input name="authorName" defaultValue={post?.authorName ?? "Urgency Desk"} required />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} /> Published
      </label>
      <SubmitButton>{post ? "Save post" : "Create post"}</SubmitButton>
    </ActionForm>
  );
}
