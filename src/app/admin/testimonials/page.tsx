import { ActionForm } from "@/components/action-form";
import { Flash } from "@/components/flash";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { requirePermission } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteTestimonialAction, saveTestimonialAction } from "@/server/content-actions";

export default async function TestimonialsAdminPage({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  await requirePermission("content.manage");
  const query = await searchParams;
  const stories = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <PageHeader kicker="Stories" title="Testimonials" lede="Quotes about the sorter. Do not invent a clinical outcome." />
      <Flash notice={query.notice} />
      <ActionForm action={saveTestimonialAction} className="stack card">
        <h2>Add a story</h2>
        <label>
          <span>Name</span>
          <input name="name" required />
        </label>
        <label>
          <span>Role</span>
          <input name="role" />
        </label>
        <label>
          <span>Organization</span>
          <input name="company" />
        </label>
        <label>
          <span>Quote</span>
          <textarea name="quote" required />
        </label>
        <label>
          <span>Sort</span>
          <input name="sortOrder" type="number" defaultValue={stories.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked /> Published
        </label>
        <SubmitButton>Save story</SubmitButton>
      </ActionForm>
      {stories.map((story) => (
        <article key={story.id} className="card stack">
          <p>{story.quote}</p>
          <p className="fine">
            {story.name}, {story.role}, {story.company} · {story.published ? "Published" : "Hidden"}
          </p>
          <form action={deleteTestimonialAction}>
            <input type="hidden" name="id" value={story.id} />
            <button className="btn btn-small" type="submit">
              Delete
            </button>
          </form>
        </article>
      ))}
    </div>
  );
}
