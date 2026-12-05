import { classifyUrgency } from "../src/lib/urgency";

function expectUrgency(text: string, urgency: "emergency" | "soon" | "routine") {
  const result = classifyUrgency(text);
  if (result.urgency !== urgency) {
    throw new Error(`"${text}" sorted to ${result.urgency}, expected ${urgency}.`);
  }
  return result;
}

const emergency = expectUrgency("Sudden chest pain while sitting", "emergency");
expectUrgency("I have trouble breathing", "emergency");
expectUrgency("There is severe bleeding from the cut", "emergency");
expectUrgency("The left side shows a face droop", "emergency");
expectUrgency("chest pain plus a fever and a rash", "emergency");

const soon = expectUrgency("I have a fever and a rash", "soon");
expectUrgency("Fever with a rash on my trunk", "soon");
expectUrgency("high fever since dawn", "soon");

const routine = expectUrgency("I have a fever", "routine");
expectUrgency("I have a rash on my arm", "routine");
expectUrgency("A scratchy throat since yesterday and I feel tired after work.", "routine");

if (!emergency.guidance.includes("Call local emergency services")) {
  throw new Error("Emergency guidance must tell the person to call local emergency services.");
}
if (!emergency.guidance.toLowerCase().includes("not a diagnosis")) {
  throw new Error("Emergency guidance must say this is not a diagnosis.");
}
if (soon.guidance.includes("Call local emergency services")) {
  throw new Error("Soon guidance must not use the emergency line.");
}
if (routine.guidance.includes("Call local emergency services")) {
  throw new Error("Routine guidance must not use the emergency line.");
}

const banned = ["dosage", "tablet", "aspirin", "ibuprofen", "antibiotic", "apply pressure", "take two"];
for (const sample of [emergency, soon, routine]) {
  const hay = sample.guidance.toLowerCase();
  for (const word of banned) {
    if (hay.includes(word)) throw new Error(`Guidance contains forbidden wording: ${word}`);
  }
}

console.log("Urgency checks passed.");
