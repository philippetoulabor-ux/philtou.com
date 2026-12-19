#!/usr/bin/env node
/**
 * Gateway mit dem gebauten dist/. /workshop und /archive gehen an WORKSHOP_URL und
 * ARCHIVE_URL (eigene Projekte, lokal jeweils dort starten).
 */
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const gateway = spawn("node", ["scripts/gateway.mjs"], {
  cwd: root,
  env: process.env,
  stdio: "inherit",
});

function shutdown() {
  gateway.kill("SIGTERM");
}

gateway.on("exit", (code) => process.exit(code ?? 0));
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

console.log("\nPreview: http://localhost:3000\n");
