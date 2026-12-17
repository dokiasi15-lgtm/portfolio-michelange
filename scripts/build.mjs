import { cpSync, copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = process.cwd();
const dist = resolve(root, "dist");
copyFileSync(resolve(root, "source-index.html"), resolve(root, "index.html"));
cpSync(resolve(root, "public/assets"), resolve(root, "assets"), { recursive: true, force: true });

const vite = resolve(root, "node_modules/vite/bin/vite.js");
const result = spawnSync(process.execPath, [vite, "build"], { cwd: root, stdio: "inherit" });
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

// This repository's Pages setting serves the branch root. Keep a production-ready
// root entry there while preserving Vite's regular dist output for Actions deploys.
const rootHtml = readFileSync(resolve(dist, "index.html"), "utf8")
  .replaceAll("/portfolio-michelange/assets/index-", "/portfolio-michelange/assets/build/index-");
writeFileSync(resolve(root, "index.html"), rootHtml);
const builtAssets = resolve(dist, "assets");
const rootBuildAssets = resolve(root, "assets/build");
const distBuildAssets = resolve(dist, "assets/build");
mkdirSync(rootBuildAssets, { recursive: true });
mkdirSync(distBuildAssets, { recursive: true });
for (const name of readdirSync(builtAssets)) {
  const isEntry = /^index-.*\.(?:css|js)$/.test(name);
  const isPage = /^page-\d{2}-[A-Za-z0-9_-]+\.jpg$/.test(name);
  if (isEntry) {
    copyFileSync(resolve(builtAssets, name), resolve(rootBuildAssets, name));
    copyFileSync(resolve(builtAssets, name), resolve(distBuildAssets, name));
  }
  if (isPage) copyFileSync(resolve(builtAssets, name), resolve(root, "assets", name));
}
const distHtml = readFileSync(resolve(dist, "index.html"), "utf8")
  .replaceAll("/portfolio-michelange/assets/index-", "/portfolio-michelange/assets/build/index-");
writeFileSync(resolve(dist, "index.html"), distHtml);
