export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="disclaimer" role="note">
      <strong>Not a diagnosis.</strong>
      <p>
        Urgency Desk only sorts the words you typed. It does not diagnose, and it does not give treatment, doses, or procedures.
        {compact ? "" : " If the words match an emergency phrase, the result tells you to call local emergency services and then stops."}
      </p>
    </aside>
  );
}
