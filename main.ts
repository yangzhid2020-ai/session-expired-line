// Entry for the "Your Session Has Expired" one-line contest.
//
// Joke design notes:
// - The setup borrows the flat, official voice of a real expiry notice,
//   so the reader expects a security explanation to follow.
// - The punchline treats "security" as the cause of the damage instead of
//   the excuse for it: the account was kept safe by deleting the user's work.
// - That reversal lands because everyone has filled in a long form, pressed
//   submit, and been bounced to a login screen with nothing preserved.
// - "everything you just typed" names the concrete loss, which hurts more
//   than an abstract complaint about being logged out.
// - The closing "Please log in again" restores the polite corporate tone,
//   as if nothing unreasonable just happened.
// - Short enough to read in one breath, which keeps the timing tight.
// - No exclamation marks: deadpan delivery is what sells the cruelty.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const notice =
  "Session expired: we kept your account safe by forgetting everything you just typed. Please log in again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), notice + "\n", "utf8");
console.log(`wrote entry.txt (${notice.length} characters)`);
