# swiyu Ecosystem Discovery Catalog · Ausgabe VIANDAR Consulting

Welche digitalen Nachweise es in der Schweiz gibt, wer sie ausstellt, wie sie
standardisiert werden und wo sie akzeptiert werden.

Diese Ausgabe kommt ohne Live-Demos. Betriebsangebote wie Heidi4Gov von Ubique
sind als Beispiele genannt.

## Entwickeln

```
npm install
npm run dev
```

## Bauen

```
npm run build
```

Das Ergebnis liegt in `dist/`. Die Seite läuft in jedem Unterordner eines
Webspace, zum Beispiel unter `viandar-consulting.ch/katalog/`. Die Navigation
läuft über einen HashRouter, der Server braucht keine Umleitungsregeln.

## Publizieren

Jeder Push auf `main` baut die Seite und publiziert sie über GitHub Pages
(Workflow `.github/workflows/pages.yml`).

## Herausgeber

VIANDAR Consulting, Viandar GmbH, Giassa 7, 7482 Bergün
reto@viandar-consulting.ch
