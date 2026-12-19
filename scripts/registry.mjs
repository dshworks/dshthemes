#!/usr/bin/env node
// Pull the registry this site reads. The site is a reader of
// dshworks/awesome-dsh-themes, never a second source of truth: this fetches
// data/themes.json from the registry's default branch and writes it verbatim.
//
//   node scripts/registry.mjs                 # from GitHub
//   node scripts/registry.mjs --local=../awesome-dsh-themes   # from a checkout

import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "data", "themes.json");
const REPO = "dshworks/awesome-dsh-themes";
const local = (process.argv.find((a) => a.startsWith("--local=")) || "").split("=")[1];

mkdirSync(join(ROOT, "data"), { recursive: true });
if (local) {
  copyFileSync(join(ROOT, local, "data", "themes.json"), OUT);
  console.error(`copied ${local}/data/themes.json`);
} else {
  // raw.githubusercontent.com caches a branch URL for minutes, so a refresh
  // dispatched right after a registry merge read the old themes.json (12-19:
  // 1,085 rows served after the merge to 1,158). A commit URL is immutable, so
  // resolve main to its sha first; fall back to the branch if the API is down.
  const sha = await headSha().catch((e) => (console.error(`main sha: ${e.message}; reading the branch`), "main"));
  const SRC = `https://raw.githubusercontent.com/${REPO}/${sha}/data/themes.json`;
  const res = await fetch(SRC);
  if (!res.ok) throw new Error(`registry ${res.status}`);
  const text = await res.text();
  JSON.parse(text); // fail loudly on a bad body
  writeFileSync(OUT, text);
  console.error(`fetched ${SRC}`);
}

async function headSha() {
  const headers = { accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/repos/${REPO}/commits/main`, { headers });
  if (!res.ok) throw new Error(`api ${res.status}`);
  return (await res.json()).sha;
}
