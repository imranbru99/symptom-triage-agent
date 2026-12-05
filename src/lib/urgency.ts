import { NOT_A_DIAGNOSIS, type Urgency } from "@/lib/constants";

export const EMERGENCY_PHRASES = ["chest pain", "trouble breathing", "severe bleeding", "face droop"] as const;

export const SOON_PAIR = ["fever", "rash"] as const;

export const SOON_PHRASES = [
  "high fever",
  "spreading rash",
  "repeated vomiting",
  "sudden dizziness",
  "fainting",
  "new confusion",
  "vision change",
  "stiff neck",
  "painful swelling",
  "blood in urine",
] as const;

export function guidanceFor(urgency: Urgency, matched: string[]) {
  if (urgency === "emergency") {
    return `Call local emergency services. The note contains ${matched.join(", ")}. ${NOT_A_DIAGNOSIS}`;
  }
  if (urgency === "soon") {
    return `Contact a clinician the same day. The note matches ${matched.join(", ")}. ${NOT_A_DIAGNOSIS}`;
  }
  return `Plan a routine visit. The note did not match an emergency phrase or a soon keyword. ${NOT_A_DIAGNOSIS}`;
}

export function classifyUrgency(text: string): { urgency: Urgency; matched: string[]; guidance: string } {
  const hay = text.toLowerCase().replace(/\s+/g, " ");
  const emergency = EMERGENCY_PHRASES.filter((phrase) => hay.includes(phrase));
  if (emergency.length > 0) {
    const matched = [...emergency];
    return { urgency: "emergency", matched, guidance: guidanceFor("emergency", matched) };
  }
  const soon: string[] = [];
  if (SOON_PAIR.every((word) => hay.includes(word))) soon.push("fever + rash");
  for (const phrase of SOON_PHRASES) {
    if (hay.includes(phrase)) soon.push(phrase);
  }
  if (soon.length > 0) {
    return { urgency: "soon", matched: soon, guidance: guidanceFor("soon", soon) };
  }
  return { urgency: "routine", matched: [], guidance: guidanceFor("routine", []) };
}
