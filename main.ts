// The Battery's Last Text to Its Charger
// One line, at most 200 characters: the phone battery's final message
// to the charger it waited for all day. Writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "hey. it's me. 1%. i waited all day and you show up at 9pm acting like a hero? plug me in, shut up, and don't unplug me at 87% again, coward.";

if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
