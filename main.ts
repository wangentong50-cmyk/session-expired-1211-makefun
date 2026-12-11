import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The notice, rewritten so the protection is ours and the loss is yours.
const notice = "Your session expired, so we logged you out for your protection";
const sting = "and kept your 47 minutes of unsaved work for ours.";
const entry = `${notice} ${sting}`;
// Gate: one line, 1-199 chars, and it must still read as an expired-session notice.
if (!/session expired/i.test(entry) || !/logged you out/i.test(entry)) throw new Error("gate: not an expired-session notice");
if (entry.length < 1 || entry.length > 199 || entry.includes("\n")) throw new Error(`gate: ${entry.length} chars outside 1-199`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
