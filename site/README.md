# Münchner Sporttheater Ensemble - statische Seite

Eine Seite, kein Build, keine Abhängigkeiten, keine Anfragen an Dritte beim Laden.

## Vorschau

    cd site && python3 -m http.server 8000   # http://localhost:8000

## Deployment

Den Ordner `site/` unverändert auf einen beliebigen statischen Host legen (Wurzel der Domain `www.sporttheater.de`). Es gibt keine Server-Konfiguration. Empfohlen: HTTPS, Cache-Header für `img/` und `fonts/` (lange Laufzeit).

## Inhalt

- `index.html`, `styles.css`, `script.js` (optional: Lightbox, Menü-Schließen, Öffnen von Impressum/Datenschutz per Link)
- `fonts/` Raleway und Roboto (SIL OFL, lokal, Latin-Subset als Variable Fonts)
- `img/` WebP aus `_research/img` (Originale unverändert), `og.jpg` 1200x630 als Share-Bild
- `favicon.svg`, `apple-touch-icon.png` (Zelt-Marke aus dem Logo, gelb auf Dunkel)
- `img/logo.svg`, `img/logo-mark.svg`: Logo als Vektor-Nachzeichnung (Potrace-Verfahren) des Rasterbilds `MSE-Logo-2000-lang-3226x1476.jpg` aus dem alten Archiv (`beta.sporttheater.de/images/`, Originale unverändert). Es ist eine Trace, keine Originaldatei. Sven: Falls der Verein das Original als Vektor hat (AI/EPS/SVG), bitte liefern, dann ersetzen wir die Trace.

## TODO-Marker (im HTML als Kommentar)

- `TODO Sven: confirm contact address` - Abschnitt "Mitmachen": mailto an vkanoldt@aol.com.
- `TODO Sven: hoster name and log retention` - Datenschutz, Abschnitt Server-Logfiles.
- `TODO Sven: confirm datenschutz@sporttheater.de` - Datenschutz, Postfach existiert und wird gelesen?

Weitere offene Punkte: Ticketshop-Link entfernt (die Live-Seite bewirbt ihn nicht mehr), Bildrechte an den Ensemble-Fotos ("Privat") klären.
