// Boost make.fun's newest posts on X — entry program, 12 Dec 2026 round.
// Node 22, standard library only. Copies POSTS.json to the output directory
// and exits 0. The entry is the X posts themselves, by @leo_thoomaz, each
// quoting a different valid @makefunai pool post with make.fun / @makefunai
// and a play code in its own words. Nothing this program writes is scored.

// Post 1 today quotes the token launch radar thread post (12 Dec).
// Posts 2-4 will be added to POSTS.json one per hour, resubmitting the whole list.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const source = join(botDir, "POSTS.json");

if (!existsSync(source)) {
  throw new Error(`POSTS.json not found in ${botDir}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
