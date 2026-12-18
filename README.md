# Mein Lauftagebuch | Portfolio Page Finja

**Web Engineering (EWEB) | Berner Fachhochschule | HS 2026**

**Autorin:** Finja Wisch

[Zur Website](https://fwsh9.github.io/portfolio-page-finja/)

## Projektbeschreibung

Im Rahmen des Moduls Web Engineering (EWEB) habe ich eine persönliche Website zur Dokumentation und Visualisierung meiner Laufaktivitäten, Fortschritte und Wettkämpfe entwickelt.

## Funktionen

- **Home:** Übersicht über die letzten drei Laufaktivitäten und dynamischer Countdown zum nächsten Wettkampf.
- **Progress:** Automatisch berechnete Laufstatistiken, Visualisierung der monatlich gelaufenen Kilometer und Übersicht aller Laufaktivitäten.
- **Races:** Dynamische Darstellung des nächsten geplanten Wettkampfs sowie vergangener Wettkampfergebnisse.
- Responsives Design für Desktop, Tablet und Smartphone.

## Technologien

| Technologie    | Verwendung                                      |
| -------------- | ----------------------------------------------- |
| HTML5          | Struktur und Inhalte                            |
| CSS3           | Gestaltung, Flexbox, Grid und Responsive Design |
| JavaScript     | Dynamische Inhalte und Datenverarbeitung        |
| Chart.js       | Visualisierung der Laufstatistiken              |
| Python         | Abruf und Aufbereitung der Laufdaten            |
| Strava API     | Anbindung der Laufaktivitäten                   |
| JSON           | Datenspeicherung und Datenaustausch             |
| Git            | Versionsverwaltung                              |
| GitHub Actions | Automatisierte Datensynchronisation             |
| GitHub Secrets | Sichere Verwaltung der API-Zugangsdaten         |
| GitHub Pages   | Veröffentlichung der Website                    |

## Datenintegration

Die Laufaktivitäten werden über die Strava API mithilfe einer OAuth-Authentifizierung abgerufen. Ein Python-Skript verarbeitet die Daten und speichert die relevanten Informationen in einer JSON-Datei.

Die Datensynchronisation erfolgt automatisiert über GitHub Actions. Mittels JavaScript und der Fetch API werden die Daten geladen, ausgewertet und auf der Website visualisiert.

## Design

Bei der Gestaltung wurde besonderer Wert auf eine konsistente Farbpalette, eine intuitive Navigation, ausreichende Farbkontraste und eine responsive Darstellung gelegt.

## Projektstand

Abgabeversion vom 18.12.2026
