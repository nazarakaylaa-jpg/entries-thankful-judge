// Make the AI judge feel thankful — entry program.
// Writes one short text to /output/entry.txt. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const text = `Somewhere past midnight, you are still reading.

Every page has asked you for something — a score, a verdict, a place in line.

This one asks for nothing.

It is only a chair pulled out for you, and a window left open to the night air. Nothing here needs deciding.

Read it slowly. There is nowhere else to be.
When you finish, the next page will still be there — but for this one breath, it can wait.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
