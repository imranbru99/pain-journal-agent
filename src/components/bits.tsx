import Link from "next/link";
import { errorText } from "@/lib/format";
import { needsClinician, scoreBand } from "@/lib/pain";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="brand" style={light ? { color: "inherit" } : undefined}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#3f3a36" />
        <rect x="7" y="6" width="4" height="24" rx="1" fill="#b4532a" />
        <rect x="15" y="11" width="14" height="2" rx="1" fill="#f3eee8" />
        <rect x="15" y="17" width="11" height="2" rx="1" fill="#f3eee8" />
        <rect x="15" y="23" width="8" height="2" rx="1" fill="#e08a62" />
      </svg>
      <strong>
        Pain <span>Margin</span>
      </strong>
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({
  saved,
  error,
  savedMessage,
}: {
  saved?: string;
  error?: string;
  savedMessage: string;
}) {
  return (
    <>
      {saved ? (
        <p className="note-ok" role="status">
          {savedMessage}
        </p>
      ) : null}
      {errorText(error) ? (
        <p className="note-bad" role="alert">
          {errorText(error)}
        </p>
      ) : null}
    </>
  );
}

export function Empty({ title, body, href, action }: { title: string; body: string; href?: string; action?: string }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p className="muted">{body}</p>
      {href && action ? (
        <Link className="btn btn-rust" href={href}>
          {action}
        </Link>
      ) : null}
    </div>
  );
}

export function ScoreMark({ score }: { score: number }) {
  return (
    <span>
      <strong>{score}</strong> <span className="chip">{scoreBand(score)}</span>
      {needsClinician(score) ? <span className="chip chip-alert">Contact your clinician.</span> : null}
    </span>
  );
}

export function ClinicianBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <aside className="clinician-banner" role="note">
      <strong>Contact your clinician.</strong>
      <p>A score of 9 or 10 is on this page. Pain Margin does not prescribe pain medicine.</p>
    </aside>
  );
}
