"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#fff", color: "#1c1414", fontFamily: "Georgia, serif" }}>
        <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1.25rem" }}>
          <p style={{ color: "#c81d25", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "sans-serif" }}>Urgency Desk</p>
          <h1>The desk hit a fault</h1>
          <p>This screen failed to render. It is not a diagnosis, and it does not change a note that was already saved.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ background: "#c81d25", color: "#fff", border: 0, padding: "0.7rem 1rem", marginTop: "1rem" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
