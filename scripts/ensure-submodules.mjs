import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export function ensureSubmodules() {
  if (!existsSync(join(root, ".gitmodules"))) {
    return;
  }

  const arArchivePkg = join(root, "apps/ar-archive/package.json");
  if (existsSync(arArchivePkg)) {
    return;
  }

  console.log("Initializing git submodules…");
  execSync("git submodule update --init --recursive", {
    cwd: root,
    stdio: "inherit",
  });
}
