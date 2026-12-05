import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Stories" };

export default async function StoriesPage() {
  const stories = await prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
  return (
    <section className="section">
      <div className="wrap stack">
        <PageHeader
          kicker="Stories"
          title="What people say about the stamp"
          lede="These notes are about the sorter. They are not reports of a clinical result."
        />
        <div className="grid-2">
          {stories.map((story) => (
            <blockquote key={story.id} className="card stack">
              <p>{story.quote}</p>
              <p className="fine">
                {story.name}, {story.role}, {story.company}
              </p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
