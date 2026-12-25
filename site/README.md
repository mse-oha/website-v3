# Münchner Sporttheater Ensemble - statische Seite

Eine Seite, kein Build, keine Abhängigkeiten. Beim Laden geht genau eine Anfrage an einen Dritten: das Plausible-Skript (`plausible.io`, Reichweitenmessung ohne Cookies).

## Vorschau

    cd site && python3 -m http.server 8000   # http://localhost:8000

Ohne `_headers`-Auswertung, also ohne CSP. Zum Testen mit CSP einen kleinen Server nehmen, der den `/*`-Block aus `_headers` mitsendet.

## Deployment (Cloudflare Pages)

1. Neues Pages-Projekt per Git-Anbindung. Framework: keins, Build-Befehl: leer, Ausgabeverzeichnis: `site` (liegt das Repo-Root in `site/`, dann `/`).
2. Erst auf `*.pages.dev` prüfen. `_headers` setzt dort `X-Robots-Tag: noindex`.
3. Custom Domain `www.sporttheater.de` im Pages-Projekt hinzufügen; optional vorher ein Probelauf mit `neu.sporttheater.de`.
4. DNS bleibt bei Strato. Nur der CNAME `www` (bisher `web.jimdosite.com`) zeigt danach auf das Pages-Ziel. MX, SPF, DMARC und die Google-Verifizierung bleiben unberührt. Zurück zu Jimdo geht über denselben CNAME (TTL vorher auf 60 s senken).
5. Apex `sporttheater.de` -> `https://www.sporttheater.de/`: Weiterleitung bei Strato (301, Pfad behalten), sie muss HTTPS können. Sonst Nameserver zu Cloudflare verlegen und per Redirect Rule weiterleiten; dann vorher alle Mail-Einträge (MX, SPF, DMARC, TXT, `autodiscover`) als "DNS only" nachbauen.
6. Danach: `curl -I` auf Startseite, `/robots.txt`, eine alte URL wie `/historie/sammelsuria/` (Header `Location` muss `#s-sam` enthalten, `Cache-Control` genau einmal). Lighthouse auf der echten Domain, Search Console: URL prüfen, `sitemap.xml` einreichen.

Cloudflare-Einstellungen, die aus bleiben müssen (sie injizieren Skripte oder verändern Dateien): Web Analytics / Browser Insights, Email Address Obfuscation, Rocket Loader, Auto Minify, Polish und Mirage, Managed `robots.txt` und AI-Bot-Blocking (sonst bekommen GPTBot, ClaudeBot, PerplexityBot ein 403). Bot Fight Mode aus oder nachweislich ohne Challenge für Googlebot, Bingbot und Lighthouse. HSTS startet mit `max-age=300` in `_headers`; nach einer sauberen Woche auf `31536000` anheben (nur an einer Stelle setzen, entweder dort oder im Cloudflare-Schalter).

## Dateien

- `index.html`, `styles.css`, `script.js` (optional: Lightbox, Menü-Schließen, Öffnen von Impressum/Datenschutz per Link)
- `404.html` (noindex, Pages liefert sie für unbekannte Pfade mit Status 404), `robots.txt`, `sitemap.xml` (`lastmod` bei Inhaltsänderungen anpassen), `llms.txt`
- `_headers`: CSP, Sicherheits-Header, Cache-Regeln. `_redirects`: alte Jimdo-URLs auf `/` mit Anker. Kein Catch-all auf `index.html`, sonst gibt es keine echten 404.
- `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`
- `fonts/` Raleway und Roboto (SIL OFL, lokal, Latin-Subset als Variable Fonts)
- `img/` WebP, `og.jpg` 1200x630 als Share-Bild. Bilder behalten ihre Namen, daher nur 30 Tage Cache (kein `immutable`); `fonts/` ein Jahr.
- `img/logo.svg`, `img/logo-mark.svg`: Logo als Vektor-Nachzeichnung (Potrace-Verfahren) des Rasterbilds `MSE-Logo-2000-lang-3226x1476.jpg` aus dem alten Archiv. Es ist eine Trace, keine Originaldatei. Sven: Falls der Verein das Original als Vektor hat (AI/EPS/SVG), bitte liefern, dann ersetzen wir die Trace.

## Analytics (Plausible Cloud)

- Kein Consent-Banner, Offenlegung im Abschnitt Datenschutz. Das Skript ist cookielos, liest nur den localStorage-Schlüssel `plausible_ignore`.
- Der Snippet steht am Ende von `<head>`. Die CSP erlaubt `plausible.io` für Skript und `connect-src` und lässt das Inline-Init per Hash zu. Ändert sich dessen Text (auch nur Leerzeichen), den `sha256` in `_headers` neu berechnen: Hash über den Text zwischen `<script>` und `</script>` inklusive führendem und folgendem Zeilenumbruch, base64 des SHA-256.
- Ziele im Plausible-Dashboard anlegen: `Film anfragen` (Button "Film zu „Im Bann des Glücks“ anfragen" im Show-Feature `#aktuell`; Anker bleibt `#aktuell`, damit alte Links und `_redirects` gelten), `Kontakt Mail` (CSS-Klassen `plausible-event-name=...` an den zwei mailto-Buttons, ohne Skript wirkungslos) und `Outbound Link: Click`.
- Kein Proxy. Läuft das Skript lokal (`localhost`) oder unter Automation, sendet es nichts.
- `connect-src 'self'` ist nötig, weil Lighthouse `robots.txt` und `llms.txt` im Seitenkontext lädt; ohne fällt der SEO-Wert auf 92.

## TODO-Marker (im HTML als Kommentar)

- `TODO Sven: have the club's Datenschutzbeauftragter confirm the Plausible wording` - Datenschutz, Abschnitt Reichweitenmessung (kein Banner, Rechtsgrundlage, AV-Vertrag, Cloudflare als Empfänger).
- `TODO Sven: log retention at Cloudflare and EU-US transfer basis ...` - Datenschutz, Server-Logfiles.

Weitere offene Punkte: Bildrechte an den Ensemble-Fotos ("Privat"), Club-Domain: `.de` leitet auf `.org` weiter, Webseiten-Links zeigen auf `.org`, Mailadressen bleiben `@tsv-oberhaching.de`, Telefonnummer im JSON-LD ist die des Vereins, `geo` im JSON-LD fehlt (Koordinaten Kastanienallee 20 eintragen), Event-Markup erst bei datiertem Termin.

## Lighthouse neu messen

Lighthouse 13 braucht Node 22 (`URL.parse`); unter Node 20 liefert die SEO-Kategorie `null`. Der Browser kommt über `CHROME_PATH`, `--chrome-path` gibt es nicht.

    cd site && python3 -m http.server 8000 &
    export CHROME_PATH="/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
    fnm exec --using=22 npx lighthouse http://localhost:8000/ --chrome-flags="--headless=new" --output=json --output=html --output-path=lh-mobile
    fnm exec --using=22 npx lighthouse http://localhost:8000/ --preset=desktop --chrome-flags="--headless=new" --output=json --output=html --output-path=lh-desktop

Auf `localhost` fehlen Kompression, Cache-Header und CSP; `canonical` zeigt auf `www.sporttheater.de` und gehört auf der echten Domain gemessen. Mobile Performance schwankt um +-1.

## Deployment per Cloudflare Git integration

- The Pages project `sporttheater` is connected to `mse-oha/website-v3` (production branch `main`, build command empty, output directory `site`). No token or secret lives in GitHub.
- Pull request: Cloudflare builds a preview at `<branch>.sporttheater.pages.dev`, comments the URL on the PR and reports a check run.
- Merge to `main`: Cloudflare deploys production (`www.sporttheater.de`).
- `main` is protected: PR required, one approval (org admins may bypass), Cloudflare check must pass, squash merge only.
- Manual deploy stays possible as a fallback: `npx wrangler@latest pages deploy site --project-name sporttheater --branch main`.
