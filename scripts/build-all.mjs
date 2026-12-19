import { buildLanding } from "./build-landing.mjs";
import { buildArArchiveDist } from "./build-ar-archive-dist.mjs";

// /workshop (Repo emissary) und /archive (Repo archive) sind eigene Vercel-Projekte
// und kommen per Rewrite (vercel.json). Sie sind kein Teil dieses Builds.
console.log("Copying landing → dist/…");
buildLanding();

console.log("Building apps/ar-archive…");
buildArArchiveDist();

console.log("Build complete → dist/");
