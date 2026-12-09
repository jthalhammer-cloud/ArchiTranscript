# GPT-Transcribe aktivieren

Die GitHub-Pages-Web-App benötigt einen HTTPS-Dienst, der den OpenAI-Schlüssel serverseitig schützt. Der vorbereitete Cloudflare Worker ist noch nicht bereitgestellt.

1. In https://platform.openai.com/ ein API-Projekt mit Abrechnung einrichten und einen API-Schlüssel unter https://platform.openai.com/api-keys erstellen. ChatGPT Plus beinhaltet keine API-Nutzung. Schlüssel niemals in GitHub, Chat oder Web-App einfügen.
2. In https://dash.cloudflare.com/ anmelden. Unter Workers & Pages einen Worker erstellen (Hello World / Starter). Den Editor öffnen und den Beispielcode vollständig durch den Inhalt von [cloudflare-worker.js](cloudflare-worker.js) ersetzen. Deploy auswählen.
3. In den Worker-Einstellungen unter Variables and Secrets zwei Variablen vom Typ Secret hinzufügen: OPENAI_API_KEY (dein API-Schlüssel) und ACCESS_TOKEN (ein zufälliger, langer persönlicher Zugangscode mit mindestens 24 Zeichen, z. B. aus einem Passwortmanager). Änderungen deployen. Keine Werte ins Repository schreiben. API-Ausgaben überwachen und ggf. Nutzungsgrenzen und zusätzliche Rate Limits einrichten.
4. Die Worker-HTTPS-Adresse kopieren und /transcribe anhängen, z. B. https://mein-worker.meine-subdomain.workers.dev/transcribe (Beispiel, keine echte Adresse).
5. https://jthalhammer-cloud.github.io/ArchiTranscript/ öffnen, „Beste Qualität · OpenAI GPT-Transcribe“ auswählen, „OpenAI-Verbindung einrichten“ öffnen, Worker-Adresse und persönlichen Zugangscode eingeben. Nur den ACCESS_TOKEN, niemals den OPENAI_API_KEY. Die Zustimmung zur Audioübermittlung nur bei entsprechender Berechtigung erteilen.
6. Mit einer kurzen Sprachaufnahme testen. Anschließend längere Aufnahmen ausprobieren.

Der Worker akzeptiert nur den vorgesehenen Origin und prüft den persönlichen Zugangscode. Die Browser-App übermittelt maximal drei Minuten PCM-Audio pro Anfrage und speichert Teilergebnisse lokal. Die Datei wird weiterhin vollständig im Browser dekodiert; lange Aufnahmen können den Arbeitsspeicher mobiler Geräte überlasten. Kein verlässlicher Hintergrundbetrieb bei gesperrtem Bildschirm. Die API kann Kosten verursachen; bei Abbruch einer bereits übermittelten Anfrage können weiterhin Kosten anfallen. Der Code ist noch nicht im Live-Betrieb getestet. Der Faktencheck benötigt weiterhin einen eigenen Dienst gemäß BACKEND.md.

Dokumentation: https://developers.openai.com/api/docs/guides/speech-to-text und https://developers.cloudflare.com/workers/configuration/secrets/
