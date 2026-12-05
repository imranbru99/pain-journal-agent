import { DISCLAIMER } from "@/lib/pain";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="disclaimer" role="note">
      <strong>{compact ? "Not a prescription." : "A journal, not a prescription."}</strong>
      {compact ? <p>Scores of 9 or 10 say: contact your clinician. Pain Margin does not prescribe pain medicine.</p> : <p>{DISCLAIMER}</p>}
    </aside>
  );
}
