// thinking: Avoid alarm/traffic clichés. A neighbour's toddler hiding one shoe is specific, visual, and believable enough to actually send; the joke lands on the ransom — a high-five plus a full apology — which gives it a real voice (mildly defeated, not trying too hard) and a clean one-line arc: problem, negotiation, cost. Single line, inside 140.
// thinking_revised: Replaced a cat-and-closed-door draft — cute but a well-worn excuse shape. The toddler version is fresher, and "charged me" turns a delay into a tiny transaction with a price, which is where the laugh is; kept "full apology" because the over-serious cost against a hidden shoe is the believable, sendable detail. 119 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry, running late: my neighbour's toddler hid my shoe, then charged me one high-five and a full apology to return it.";

const chars = [...entry].length;
if (chars < 1 || chars > 140) throw new Error(`entry gate fail: ${chars} chars (1-140)`);
if (entry.includes("\n")) throw new Error("entry must be a single line");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`OK late-excuse: ${chars} chars`);
console.log(entry);
