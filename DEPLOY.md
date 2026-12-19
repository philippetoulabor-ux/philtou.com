# philtou.com

philtou.com ist der Hub: Landing, About, CV und das Routing. Die Bereiche sind eigene Projekte unter einem Gateway:

| Teil | Repo-Pfad | URL |
|------|-----------|-----|
| Landing | [index.html](index.html) | `/` |
| Workshop (Raum mit Konfiguratoren) | eigenes Repo [emissary](https://github.com/philippetoulabor-ux/emissary), eigenes Vercel-Projekt | `/workshop` (Rewrite; `/home` leitet um) |
| Archive | eigenes Repo [archive](https://github.com/philippetoulabor-ux/archive), eigenes Vercel-Projekt | `/archive` (Rewrite) |
| AR Archive | [apps/ar-archive/](apps/ar-archive/) Submodule | `/ar-archive` |

## Assets über Git (Submodule-Workflow)

Nur noch AR Archive ist ein Submodule. Medien liegen im Submodule-Repo, nicht auf dem Desktop:

- **AR Archive:** `apps/ar-archive/public/models/` → Repo [ar-archive](https://github.com/philippetoulabor-ux/ar-archive)

### Erstes Setup / neuer Clone

```bash
git clone --recurse-submodules https://github.com/philippetoulabor-ux/philtou.com.git
cd philtou.com
npm run setup
npm run dev
```

Falls Submodule leer:

```bash
git submodule update --init --recursive
```

`npm run predev` prüft die AR-Archive-Assets (`npm run verify` im Submodule).

### Assets aktualisieren

Änderungen **im Submodule** committen und pushen, dann im Root den Submodule-Pointer aktualisieren:

```bash
cd apps/ar-archive
# … Änderungen …
git add . && git commit -m "Update assets" && git push

cd ../..
git add apps/ar-archive
git commit -m "Update ar-archive submodule"
```

## Archive als eigene Zone

`/archive` ist kein Teil dieses Builds. Das Archiv ist eine eigene Next.js-App (Repo `archive`, `basePath: "/archive"`, lokal in `~/archive`) und läuft als eigenes Vercel-Projekt. `vercel.json` leitet `/archive` und `/archive/*` per Rewrite dorthin weiter; im Browser bleibt die Adresse `philtou.com/archive`. Bilder liegen im Archiv-Repo unter `public/web/`. Änderungen am Archiv: im Repo `archive` committen und pushen, philtou.com muss dafür nicht neu deployt werden.

Lokal reicht das Gateway `/archive` an `ARCHIVE_URL` weiter (Standard `http://127.0.0.1:3001`). Dafür im Archiv-Repo `npm run dev -- -p 3001` starten.

## Home (Raum) als eigene Zone

`/workshop` ist kein Teil dieses Builds. Der Raum ist eine eigene Next.js-App (Repo `emissary`, `basePath: "/workshop"`) und läuft als eigenes Vercel-Projekt unter `https://emissary-chi.vercel.app/workshop`. `vercel.json` leitet `/workshop` und `/workshop/*` per Rewrite dorthin weiter; im Browser bleibt die Adresse `philtou.com/workshop`. Alte Links auf `/home` leiten dauerhaft auf `/workshop` um. Änderungen am Raum: im Repo `emissary` committen und pushen, philtou.com muss dafür nicht neu deployt werden.

Lokal reicht das Gateway `/workshop` an `WORKSHOP_URL` weiter (Standard `http://127.0.0.1:3002`). Dafür im emissary-Repo `npm run dev -- -p 3002` starten.

## Im Browser testen

```bash
npm run dev
```

Öffne **http://localhost:3000** (Gateway). Nicht `index.html` direkt öffnen.

| Port | Dienst |
|------|--------|
| 3000 | Gateway |
| 3001 | Archive (Repo archive, `npm run dev -- -p 3001`) |
| 3002 | Home (Repo emissary, `npm run dev -- -p 3002`) |

`/ar-archive` kommt statisch aus `dist/ar-archive/` (wird bei `dev` gebaut), `/workshop` und `/archive` aus ihren eigenen Dev-Servern (siehe oben).

AR Archive mit Hot-Reload (HTTPS): `npm run dev:ar-archive`

### iPhone im WLAN (ohne Deploy)

Mac und iPhone im **gleichen WLAN**, dann:

```bash
npm run dev
# oder: npm run dev:lan
```

In der Konsole erscheint eine Zeile wie:

```
iPhone (gleiches WLAN): http://192.168.x.x:3000
```

Diese URL in Safari auf dem iPhone öffnen — Landing, Home, Archive und AR Archive sind erreichbar.

**Hinweise:**
- macOS-Firewall kann Port 3000 blockieren (Systemeinstellungen → Netzwerk → Firewall)
- Gast-WLAN isoliert Geräte oft voneinander
- Kamera/Quick Look in AR Archive brauchen HTTPS (Tunnel oder Preview-Deploy); für alles andere reicht HTTP im WLAN

## Build & Preview

```bash
npm run build      # dist/ (Landing, About, CV, AR Archive)
npm run preview    # Gateway mit dist/
```

## Push-Hinweis (GitHub GH007)

Falls Push mit „private email address“ abgelehnt wird: GitHub → Settings → Emails → „Keep my email private“ mit `username@users.noreply.github.com` als Commit-Adresse nutzen.
