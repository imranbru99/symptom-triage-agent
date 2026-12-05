import { URGENCY_LABEL, type Urgency } from "@/lib/constants";

export function UrgencyStamp({ urgency, classified }: { urgency: string; classified: boolean }) {
  if (!classified) return <span className="stamp stamp-wait">Waiting</span>;
  const band = (urgency === "emergency" || urgency === "soon" || urgency === "routine" ? urgency : "routine") as Urgency;
  return <span className={`stamp stamp-${band}`}>{URGENCY_LABEL[band]}</span>;
}
