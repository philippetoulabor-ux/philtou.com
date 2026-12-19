#!/usr/bin/env node
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildArArchiveDist } from "./build-ar-archive-dist.mjs";
import { formatLanUrls } from "./lan-address.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

console.log("Building ar-archive → dist/ar-archive…");
buildArArchiveDist();

const gateway = spawn("node", ["scripts/gateway.mjs"], {
  cwd: root,
  env: process.env,
  stdio: "inherit",
});

function shutdown() {
  if (!gateway.killed) gateway.kill("SIGTERM");
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

gateway.on("exit", (code, sig) => {
  if (sig) return;
  process.exit(code ?? 1);
});

console.log("\nOpen http://localhost:3000");
const lan = formatLanUrls(3000);
if (lan.length > 0) {
  console.log(`iPhone (gleiches WLAN): ${lan[0]}`);
}
console.log("");
console.log("  /            → index.html");
console.log(`  /workshop    → ${process.env.WORKSHOP_URL || process.env.HOME_URL || "http://127.0.0.1:3002"} (Repo emissary: dort npm run dev -- -p 3002)`);
console.log(`  /archive     → ${process.env.ARCHIVE_URL || "http://127.0.0.1:3001"} (Repo archive: dort npm run dev -- -p 3001)`);
console.log("  /ar-archive  → dist/ar-archive (static)");
console.log("");
