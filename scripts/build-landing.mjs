import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Landing in dist/: index.html, Favicons, About, CV (ohne private/) und Vorschaubilder. /workshop ist kein Teil dieses Builds
 * mehr: Es kommt als eigene Zone (Raum mit Konfiguratoren, Repo emissary) per Rewrite, siehe vercel.json.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");

export function buildLanding({ copyLanding = true } = {}) {
  mkdirSync(distDir, { recursive: true });
  // altes statisches Home aus früheren Builds entfernen, sonst gewänne es auf Vercel vor dem Rewrite
  rmSync(join(distDir, "home"), { recursive: true, force: true });
  if (copyLanding && existsSync(join(root, "index.html"))) {
    cpSync(join(root, "index.html"), join(distDir, "index.html"));
  }
  if (copyLanding) {
    for (const name of ["favicon.png", "favicon.ico", "apple-touch-icon.png"]) {
      const file = join(root, name);
      if (existsSync(file)) cpSync(file, join(distDir, name));
    }
  }
  const cvDir = join(root, "cv");
  if (copyLanding && existsSync(cvDir)) {
    const distCv = join(distDir, "cv");
    rmSync(distCv, { recursive: true, force: true });
    cpSync(cvDir, distCv, {
      recursive: true,
      filter: (src) => {
        const rel = relative(cvDir, src);
        if (!rel || rel === ".") return true;
        return rel.split(sep)[0] !== "private";
      },
    });
    const pdfjsBuild = join(root, "node_modules/pdfjs-dist/build");
    if (existsSync(pdfjsBuild)) {
      const vendor = join(distCv, "vendor");
      mkdirSync(vendor, { recursive: true });
      for (const name of ["pdf.min.mjs", "pdf.worker.min.mjs"]) {
        cpSync(join(pdfjsBuild, name), join(vendor, name));
      }
    }
  }
  const aboutDir = join(root, "about");
  if (copyLanding && existsSync(aboutDir)) {
    const distAbout = join(distDir, "about");
    rmSync(distAbout, { recursive: true, force: true });
    cpSync(aboutDir, distAbout, { recursive: true });
  }
  const previewsDir = join(root, "previews");
  if (copyLanding && existsSync(previewsDir)) {
    cpSync(previewsDir, join(distDir, "previews"), { recursive: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildLanding();
  console.log("dist/ landing ready.");
}
