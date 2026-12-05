"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap" style={{ padding: "2rem 0" }}>
      <p className="kicker">Pain Margin</p>
      <h1>This page did not open</h1>
      <p>The journal hit a problem while drawing this view. Nothing on this screen is a prescription, and a score is not being interpreted as treatment.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <button className="btn btn-rust" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
