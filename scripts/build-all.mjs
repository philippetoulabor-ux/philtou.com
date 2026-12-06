import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLanding } from "./build-landing.mjs";
import { buildArArchiveDist } from "./build-ar-archive-dist.mjs";
import { buildArchiveDist } from "./build-archive-dist.mjs";
import { ensureArchiveExportPrereqs } from "./ensure-submodules.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const isVercel = Boolean(process.env.VERCEL);

console.log("Copying landing → dist/ (/home kommt als eigene Zone per Rewrite)…");
buildLanding();

console.log("Building apps/ar-archive…");
buildArArchiveDist();

ensureArchiveExportPrereqs();

console.log(`Building apps/archive (${isVercel ? "export" : "standalone"})…`);
execSync("npm run build", {
  cwd: join(root, "apps/archive"),
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});

if (isVercel) {
  buildArchiveDist();
} else {
  console.log("Preparing standalone bundle…");
  execSync("node scripts/prepare-standalone.mjs", { cwd: root, stdio: "inherit" });
}

console.log(
  isVercel
    ? "Build complete → dist/"
    : "Build complete → dist/ + apps/archive/.next/standalone/"
);
