// Boost-X Daily, edition 20261219.
// The submission is the four X quote posts recorded in POSTS.json.
// This program validates that list, mirrors it into the output
// directory the grader reads, and prints it back unchanged.
// Deterministic: same input, same bytes, exit 0 on every run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
const posts = parsed.posts;

if (!Array.isArray(posts) || posts.length !== 4) {
  throw new Error("POSTS.json must contain exactly four post URLs");
}
const seen = new Set<string>();
for (const url of posts) {
  if (typeof url !== "string") throw new Error("post entry is not a string");
  if (!/^https:\/\/x\.com\/Anusahaa\/status\/\d+$/.test(url)) {
    throw new Error(`unexpected post URL: ${url}`);
  }
  if (seen.has(url)) throw new Error(`duplicate post URL: ${url}`);
  seen.add(url);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(targetDir, "POSTS.json"));
process.stdout.write(
  JSON.stringify({ edition: "20261219", count: posts.length, posts }, null, 2) + "\n",
);
