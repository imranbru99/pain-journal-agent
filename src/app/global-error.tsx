"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#1c1917", color: "#f6f1ea", padding: "2rem" }}>
        <h1>Pain Margin needs a moment</h1>
        <p>The page failed before it could render. This journal does not prescribe pain medicine. A score of 9 or 10 means contact your clinician.</p>
        {error.digest ? <p>Reference {error.digest}</p> : null}
        <button type="button" onClick={() => reset()}>
          Try again
        </button>
      </body>
    </html>
  );
}
