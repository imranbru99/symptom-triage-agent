"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="wrap stack">
        <p className="kicker">Page fault</p>
        <h1>This screen could not finish</h1>
        <p className="lede">The view failed while loading. Notes already saved are unchanged. This is not a diagnosis.</p>
        <button className="btn btn-red" type="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </section>
  );
}
