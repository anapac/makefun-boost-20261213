// Entry program for today's make.fun Boost bounty round.
// Reads the submitted X post list and copies it to the output
// directory, unchanged in meaning, so scoring reads the same list.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const parsed = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));

if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json needs a posts array");
}

const posts = parsed.posts.filter(
  (url) => typeof url === "string" && url.includes("x.com/") && url.includes("/status/"),
);

if (posts.length === 0) {
  throw new Error("POSTS.json lists no X status URL");
}

if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists a post twice");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "POSTS.json");
writeFileSync(target, JSON.stringify({ posts }, null, 2) + "\n");
console.log(`entry lists ${posts.length} post(s); copied to ${target}`);
