# Memoria by LJV

Progressive Web App für Lernkarten, Decks und Lernfortschritt mit XP, Quests und Statistik.

[Eigenständige Fassung öffnen](https://larajacqueline-volkmer.github.io/memoria-by-ljv/) · [App-Studio-Fassung](https://larajacqueline-volkmer.github.io/studio-apps/memoria/)

## Funktionen
- Decks und Lernkarten erstellen, importieren und exportieren.
- Lernkarten bewerten und XP sammeln.
- Quests und Lernstatistik verwalten.
- Einstellungen und Daten werden lokal im Browser gespeichert.

## Technik
Statisches HTML, CSS und JavaScript; Web App Manifest und Service Worker. Lokal im Projektordner `python -m http.server 8000` starten. Service Worker benötigen localhost oder HTTPS.

## Versionsstand und Grenzen
Dieses Repository enthält eine ältere, eigenständige PWA-Fassung. Die App-Studio-Fassung ist nicht bytegleich und besitzt eine echte lokale PDF-Vorschau. In dieser Fassung ist das PDF-Panel ein UI-Prototyp: Zusammenfassung und Stichpunkte arbeiten mit Beispieltext; PDF-Rendering, OCR, Vorlesen und Exporte sind nicht implementiert. Die vorbereitete KI-Schnittstelle ist kein integrierter KI-Dienst. Die Paket-READMEs sind historische Aufbauanleitungen, keine Nachweise vollständiger Funktionalität.

## Qualitätssicherung
Deck-Erstellung, Import/Export, Kartenbewertung, XP, Offline-Start und Datenpersistenz dieser eigenständigen Fassung separat testen. Die aktuelleren Studio-Funktionstests sind kein Nachweis für dieses Repository. Vor Konsolidierung lokale Datenschemata und Migration prüfen.

