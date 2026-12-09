# ArchiTranscript – Betrieb

GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root).

Die Transkription nutzt Transformers.js 2.17.2 mit quantisiertem Whisper im Browser. Modelldateien und Laufzeit werden aus externen CDNs geladen. Browser-Kompatibilität und lange Aufnahmen müssen auf dem tatsächlichen Gerät getestet werden. Die gesamte Datei wird derzeit dekodiert, dann in 25-Sekunden-Abschnitten transkribiert; dies ist keine speichereffiziente Langzeitaufnahme. Bei gesperrtem Bildschirm ist kein Weiterbetrieb garantiert. Transkripte werden nur in localStorage gespeichert.

## Faktencheck-Schnittstelle (noch nicht gehostet)

Ein separater HTTPS-Dienst muss POST mit JSON `{text, subject}` akzeptieren und `{text: string, sources: [{title, url}]}` liefern. Er muss den persönlichen Bearer-Zugangscode serverseitig prüfen, CORS nur für https://jthalhammer-cloud.github.io erlauben, Eingabelänge und Anfragerate begrenzen und den OpenAI-API-Schlüssel ausschließlich serverseitig speichern. Der Dienst soll die Responses API mit Websuche einsetzen, Vorlesungstext als nicht vertrauenswürdige Daten behandeln, überprüfbare Aussagen zitieren, bestätigte/ungenau/widersprochen/ungeklärt unterscheiden, Korrekturen und Geltungsbereich angeben und tatsächliche URL-Zitationen der API extrahieren. Keine Quellen erfinden. Niemals Schlüssel im öffentlichen Repository hinterlegen. Bis ein solcher Dienst eingerichtet ist, funktioniert der Faktencheck nicht.

Aufnahmen nur mit entsprechender Zustimmung. Keine Audio- oder Transkriptdateien in das öffentliche Repository hochladen.
