# PMAim

Aimtrainer für Valorant – läuft komplett im Browser (eine HTML-Datei, Three.js via CDN).

- Modi: Gridshot, Flick, Microflick, Tracking, Headshot-Bots, Reaktion
- Reaktionstest (5 Runden, Warte auf Grün): zwei Rekorde (bester Durchlauf-Schnitt und schnellster Einzelklick), Konstanz und Vergleich mit dem Weltschnitt (Human Benchmark: Median 273 ms, Ø 284 ms)
- Valorant-Sensitivität (0,07° pro Count), eDPI & cm/360°-Rechner, FOV 103°
- Anpassbares Fadenkreuz, Highscores (lokal im Browser)

## Starten
`index.html` im Browser öffnen (für Pointer Lock am besten über einen lokalen Server oder GitHub Pages).

Steuerung: Esc = Pause, R = Neustart.

`pm-kit.js` und `pm-setup.js` liefern die gemeinsame peppigminze-Leiste (Rück-Link zum Hub, Ton, Anleitung), die alle Spiele auf peppigminze.com teilen.

## Sensitivität
Yaw pro Maus-Count = 0,07° × Valorant-Sens × Trainer-DPI ÷ Counts pro Zoll, die im Browser ankommen. Die Trainer-DPI wird so simuliert; die Browser-Skalierung wird automatisch erkannt. „Maus kalibrieren“ (10-cm-Lineal-Test) misst die Counts pro Zoll exakt.
