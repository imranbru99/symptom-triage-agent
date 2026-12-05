import Link from "next/link";
import { Disclaimer } from "@/components/disclaimer";
import { UrgencyStamp } from "@/components/urgency-stamp";
import { prisma } from "@/lib/prisma";
import { classifyUrgency } from "@/lib/urgency";

const samples = [
  "Sudden chest pain while I was sitting.",
  "I have a fever and a rash across my stomach.",
  "A scratchy throat since yesterday and I feel tired after work.",
];

export default async function HomePage() {
  const [posts, plans, stories] = await Promise.all([
    prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" }, take: 2 }),
    prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" }, take: 3 }),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 2 }),
  ]);
  const cards = samples.map((text) => ({ text, ...classifyUrgency(text) }));

  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div className="stack">
            <p className="kicker">White paper, clinic red</p>
            <h1>Sort the symptoms you type.</h1>
            <p className="lede">
              Urgency Desk reads a note in your own words and stamps it emergency, soon, or routine. Emergency phrases stop the page on one line: call local emergency services.
            </p>
            <Disclaimer />
            <div className="cluster">
              <Link className="btn btn-red" href="/register">
                Record a note
              </Link>
              <Link className="btn" href="/phrases">
                Read the phrase lists
              </Link>
            </div>
          </div>
          <aside className="stack card">
            <p className="kicker">Three bands</p>
            <h2>Where a note can land</h2>
            <p>Chest pain, trouble breathing, severe bleeding, or face droop is emergency.</p>
            <p>Fever together with rash is soon. Fever alone stays routine.</p>
            <p>Everything else that misses those lists is a routine visit.</p>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="wrap stack">
          <p className="kicker">Sample wording</p>
          <h2>The stamp, and then a stop</h2>
          <div className="grid-3">
            {cards.map((card) => (
              <article key={card.text} className="card stack">
                <UrgencyStamp urgency={card.urgency} classified />
                <p>{card.text}</p>
                {card.urgency === "emergency" ? <strong>Call local emergency services.</strong> : null}
                {card.urgency === "soon" ? <strong>Contact a clinician the same day.</strong> : null}
                {card.urgency === "routine" ? <strong>Plan a routine visit.</strong> : null}
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid-3">
          <article className="card stack">
            <p className="kicker">You type</p>
            <h3>A note, not a form of checkboxes</h3>
            <p>The desk stores the sentence you wrote. It does not turn that sentence into a care plan.</p>
          </article>
          <article className="card stack">
            <p className="kicker">A job sorts</p>
            <h3>URGENCY_CLASSIFY</h3>
            <p>The job runs when triageEnabled is on. When the flag is off, the note waits.</p>
          </article>
          <article className="card stack">
            <p className="kicker">The page stops</p>
            <h3>No doses, no procedures</h3>
            <p>The result names a band and, for emergency phrases, tells you to call local emergency services.</p>
          </article>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid-2">
          <div className="stack">
            <p className="kicker">Journal</p>
            <h2>How the desk is built</h2>
            {posts.map((post) => (
              <article key={post.id} className="stack">
                <h3>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
              </article>
            ))}
            <Link className="btn btn-small" href="/blog">
              All posts
            </Link>
          </div>
          <div className="stack">
            <p className="kicker">From the waiting room</p>
            {stories.map((story) => (
              <blockquote key={story.id} className="card">
                <p>{story.quote}</p>
                <p className="fine">
                  {story.name}, {story.role}, {story.company}
                </p>
              </blockquote>
            ))}
            <Link href="/stories">More stories</Link>
          </div>
        </div>
      </section>
      {plans.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap cluster">
            <p className="fine">Plans from {plans.map((plan) => plan.name).join(", ")}.</p>
            <Link className="btn btn-small" href="/pricing">
              See pricing
            </Link>
          </div>
        </section>
      ) : null}
    </>
  );
}
