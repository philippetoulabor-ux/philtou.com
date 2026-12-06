# philtou.com

Getrennte Teile unter einem Gateway:

| Teil | Repo-Pfad | URL |
|------|-----------|-----|
| Landing | [index.html](index.html) | `/` |
| Home (Raum mit Konfiguratoren) | eigenes Repo [emissary](https://github.com/philippetoulabor-ux/emissary), eigenes Vercel-Projekt | `/home` (Rewrite) |
| Archive | [apps/archive/](apps/archive/) Submodule | `/archive` |
| AR Archive | [apps/ar-archive/](apps/ar-archive/) Submodule | `/ar-archive` |

## Assets über Git (Submodule-Workflow)

Medien liegen **in den Submodule-Repos**, nicht auf dem Desktop:

- **Archive:** `apps/archive/public/web/` → Repo [archive](https://github.com/philippetoulabor-ux/archive) (Build verlinkt `database-archive/` dorthin)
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

`npm run predev` prüft `public/web/buttons` und `home-transformed.glb`. Nur wenn etwas fehlt, wird ein Desktop-Fallback (`rsync`) versucht.

### Assets aktualisieren

Änderungen **im Submodule** committen und pushen, dann im Root den Submodule-Pointer aktualisieren:

```bash
cd apps/archive
# … Änderungen an public/web …
git add public/web && git commit -m "Update web assets" && git push

cd ../..
git add apps/archive
git commit -m "Update archive submodule"
```

Gleiches Muster für `apps/ar-archive`.

## Home (Raum) als eigene Zone

`/home` ist kein Teil dieses Builds. Der Raum ist eine eigene Next.js-App (Repo `emissary`, `basePath: "/home"`) und läuft als eigenes Vercel-Projekt unter `https://emissary-chi.vercel.app/home`. `vercel.json` leitet `/home` und `/home/*` per Rewrite dorthin weiter; im Browser bleibt die Adresse `philtou.com/home`. Änderungen am Raum: im Repo `emissary` committen und pushen, philtou.com muss dafür nicht neu deployt werden.

Lokal reicht das Gateway `/home` an `HOME_URL` weiter (Standard `http://127.0.0.1:3002`). Dafür im emissary-Repo `npm run dev -- -p 3002` starten.

## Im Browser testen

```bash
npm run dev
```

Öffne **http://localhost:3000** (Gateway). Nicht `index.html` direkt öffnen.

| Port | Dienst |
|------|--------|
| 3000 | Gateway |
| 3001 | Archive (Next.js, intern) |

`/ar-archive` kommt statisch aus `dist/ar-archive/` (wird bei `dev` gebaut), `/home` aus dem emissary-Dev-Server (siehe oben).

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
npm run build      # dist/ + archive standalone
npm run preview    # Gateway + Production-Server
```

## Push-Hinweis (GitHub GH007)

Falls Push mit „private email address“ abgelehnt wird: GitHub → Settings → Emails → „Keep my email private“ mit `username@users.noreply.github.com` als Commit-Adresse nutzen.
