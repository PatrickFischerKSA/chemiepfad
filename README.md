# Chemiepfad – Vom Atom zum Molekül

Interaktives Selbsttraining zur Chemieprüfung HS26 am 22.12.2026. Die 30 Etappen enthalten je drei Aufgaben. Alle Kapitel sind frei anwählbar. Die Lernzielübersicht verknüpft alle 36 Punkte des Lernzielblatts mit passenden Übungen. Der Fortschritt zählt bearbeitete und gelöste Aufgaben, keine unabhängige Kompetenzmessung.

## Starten

Den vollständigen Ordner entpacken und index.html in einem modernen Browser öffnen. Keine Installation, externen Dienste oder Zugangsdaten erforderlich.

## Auf GitHub Pages veröffentlichen

1. Ein leeres GitHub-Repository anlegen, beispielsweise chemiepfad.
2. Die entpackten Dateien direkt ins Hauptverzeichnis des Branches main hochladen und committen. index.html muss dort direkt liegen.
3. Unter Settings → Pages → Build and deployment die Option Deploy from a branch wählen.
4. Branch main und Ordner / (root) wählen und speichern. Nach dem Deployment erscheint dort der Link.

Alternativ beim bereits initialisierten lokalen Repository im Projektordner ausführen und die Platzhalter ersetzen.

```sh
git remote add origin https://github.com/NAME/REPO.git
git push -u origin main
```

Anschliessend Pages wie oben aktivieren. Die veröffentlichten Dateien enthalten die Lösungen und eignen sich zum Üben. Die Originalskripte sind nicht Teil der Website.

## Lernweg

| Etappen | Schwerpunkt |
| --- | --- |
| 1–7 | 6.3 · Schalen, Rumpfladung, PSE, Trends |
| 8–14 | 6.4 · Experimente, Orbitale, Kugelwolken, Lewis |
| 15–19 | 7.1 · Stoffklassen, Bindungsarten, Gitter |
| 20–26 | 7.2 · Elektronenpaare, Formeln, Mehrfachbindungen, S₈ und P₄ |
| 27–30 | Gemischte Fälle, Fehleranalyse und Strukturformeln |

Für eine kurze Lerneinheit eine Etappe bearbeiten. Danach unter Wiederholen die unsicheren Aufgaben erneut versuchen. Für den Prüfungscheck zunächst ohne Tipps arbeiten. Das PSE ist jederzeit verfügbar.

Fortschritt und Wiederholungsliste werden im lokalen Browserspeicher abgelegt, sofern verfügbar. Beim direkten Öffnen lokaler Dateien hängt die Speicherung vom Browser ab. Kein Abgleich zwischen Geräten. Skizzen und Texte werden anhand von Musterlösungen selbst beurteilt und beim Verlassen der Aufgabe verworfen. Ein Tipp oder Fehlversuch merkt die Aufgabe bis zur nächsten eigenständigen Lösung vor.

## Aufbau

- index.html enthält die Seitenstruktur.
- tasks.js enthält Fragen, Hilfen und Lösungen in der Reihenfolge des Lernpfads.
- app.js steuert Übungen, Auswertung, Periodensystem und Zeichnungen.
- style.css enthält das responsive Layout.

Die Aufgaben orientieren sich an den bereitgestellten Lernzielen und den Skripten 6.3, 6.4, 7.1 und 7.2. Modellregeln gelten für die behandelten Beispiele. Frühere Kapitel und die vertiefende Berechnung von Formalladungen werden nicht systematisch geprüft.

## Prüfungssimulation

Die eigenständige Probeprüfung in exam.js umfasst zwölf Aufgaben zu allen 36 Lernzielen. 60 Minuten und 60 Punkte sind Übungswerte. Es gibt keine offizielle Notenskala. Jede Aufgabe zählt fünf Punkte. Für Skizzen wird Papier benötigt. Das PSE steht während der Prüfung ohne Zusatzinformationen bereit.

Antworten und Markierungen werden lokal gespeichert. Der optionale Countdown läuft beim Neuladen und bei geschlossenem Tab weiter. Die Abgabe sperrt die Eingaben. Formeln, Zahlen und Zuordnungen werden automatisch korrigiert. Für offene Antworten wird jedes Kriterium mit 0 oder 1 Punkt selbst bewertet. Bis alle Kriterien bewertet sind, erscheint ein Zwischenstand. Die Lösungen können ausgedruckt werden. Ein neuer Versuch verwendet denselben Aufgabensatz.

25 Punkte entfallen auf die automatische Auswertung, 35 auf das Kriterienraster. Die Simulation dient dem Selbsttraining. Aufgaben, Lösungen und Zeitmessung liegen im Browser. Es gibt keine serverseitige Prüfungsaufsicht.
