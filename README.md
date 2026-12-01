# 🐧 Frostformel – Mathe im ewigen Eis

Ein Lernspiel im Stil von „Among Us“ für den Matheunterricht, Klasse 5 bis 13. Es läuft komplett im Browser, auf PC, Tablet und Handy, und braucht keine Installation und kein Konto.

Auf der Polarforschungsstation **Nordlicht** ist einiges kaputt. Die **Crew-Pinguine** reparieren alles, indem sie an 18 Stationen Mathe-Aufgaben lösen. Unter ihnen verstecken sich **Schummel-Pinguine**, die andere in Eisblöcke einfrieren.

## So geht's

1. Der Host (z. B. die Lehrkraft) klickt **„Online-Raum für die Klasse erstellen“** und teilt den Raum-Code oder den Einladungslink.
2. In der Lobby wählt der Host **Klasse** und **Thema**, zum Beispiel:
   - „Klasse 12 · Normalverteilung“, oder
   - „Klasse 7 · alle Themen gemischt“ (optional mit Wiederholung früherer Klassen).
3. Auf **Spiel starten** klicken, und los geht's.

Weitere Spielweisen:
- **Spielen mit Bots:** allein gegen Computer-Pinguine.
- **Übungsmodus:** ohne Schummler, alle 18 Stationen nacheinander lösen.

## Aufgaben

- **51 Themen** von Klasse 5 bis 13, angelehnt an die KMK-Bildungsstandards und den Hamburger Bildungsplan (Sek I und Studienstufe).
- Jede Aufgabe wird zufällig erzeugt und ist in unter 30 Sekunden lösbar.
- **Falsche Antwort:** Es erscheinen die richtige Lösung und ein kurzer Lösungsweg. Danach kommt eine neue Aufgabe zum selben Thema.
- **Eingabe:** Dezimalkomma oder -punkt, Brüche wie `3/4` und der ±-Knopf für negative Zahlen funktionieren.
- **Auswertung am Ende:** richtig/falsch pro Person und pro Thema, mit dem Hinweis „nochmal üben“.

## Spielregeln

| Rolle | Was tun? |
|---|---|
| Crew-Pinguin | Aufgaben an den gelben **!** lösen. Eingefrorene melden. Mitdiskutieren und abstimmen. |
| Schummel-Pinguin | Einfrieren (Q), durch Lüftungsschächte rutschen (V) und sabotieren. Sabotage gibt es nur mit gelöster Rechenaufgabe. Rechnen an Stationen lädt Frost-Energie auf. |
| Frostgeist (eingefroren) | Kann weiter Aufgaben lösen. Jede gelöste Aufgabe hilft der Crew. |

Sabotagen:
- **Schneesturm-Stromausfall:** wird am Sicherungskasten im Generatorraum repariert.
- **Funkstörung:** Die Aufgabenliste verschwindet für 30 Sekunden.

Wer rausgewählt wird, treibt auf einer Eisscholle davon. Das Spiel ist ohne Gewalt: Es wird nur eingefroren.

**Steuerung:** WASD/Pfeiltasten · E benutzen · R melden · Q einfrieren · V Schacht · M Karte. Auf dem Handy dient die linke Bildschirmhälfte als Joystick. Ansicht in 2D oder 3D, auch im Spiel umschaltbar.

## Online stellen (GitHub Pages)

1. Repository `frostformel` anlegen.
2. `index.html` (und diese README) hochladen.
3. **Settings → Pages → Branch: main / root → Save**.
4. Nach ca. 1 Minute läuft das Spiel unter `https://<dein-name>.github.io/frostformel/`.

Multiplayer läuft direkt zwischen den Browsern (WebRTC über den öffentlichen PeerJS-Server), ein eigener Server ist nicht nötig. Der Host-Browser muss während des Spiels offen bleiben. In sehr restriktiven Schulnetzen kann WebRTC blockiert sein. Dann funktionieren „Spielen mit Bots“ und der Übungsmodus trotzdem.

## Datenschutz

Es gibt keine Anmeldung, keine Speicherung auf einem Server und kein Tracking. Name, Farbe und Ansicht werden nur lokal im Browser gespeichert (localStorage). Der Chat in der Besprechung ist Freitext und wird nicht gespeichert.

## Quellcode

Die `index.html` wird aus den Dateien in `src/` erzeugt:

```
python3 build.py
```

Das schreibt eine neue `index.html` ins Hauptverzeichnis. Die Mathe-Aufgaben stehen in `src/tasks.js`.
