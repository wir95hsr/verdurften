# Rechtliche Prüfung & Änderungsvorschläge (www.verduften.de)

> **Hinweis:** Gemäß Vorgabe wurden die bestehenden Rechtstexte (`src/pages/impressum/index.astro`, `src/pages/agb/index.astro`, `src/pages/widerruf/index.astro`, `src/pages/datenschutz/index.astro`) **nicht direkt geändert**. Alle rechtlichen Änderungsbedarfe sind nachfolgend als Entwurf/Diff mit Begründung für Rechtsanwalt und Datenschutzbeauftragten dokumentiert.

---

## 1. Rollenklarheit: ZAQQ GmbH vs. travianet GmbH (D4)

- **Ist-Zustand:** Im Code war teilweise von „Direkte Online-Buchung auf verduften.de“ die Rede, während die Buchungsstrecke unter `/buchen/` per iFrame (`partner-app.tbe2.io`, Agentur-ID `A-30562-0`) von der **travianet GmbH** betrieben wird.
- **Technisch umgesetzt:** Im Header, auf `/buchen/`, auf der Startseite und auf Hotelkarten wurde die Formulierung auf *„Reiseportal der ZAQQ GmbH · Buchung über travianet GmbH als Vermittler“* angepasst.
- **Offene Entscheidung für Anwalt (D1–D2):**
  1. Ist die ZAQQ GmbH rechtlich **reiner Werbepartner / Tippgeber** (Portalbetreiber, der lediglich Traffic an travianet GmbH vermittelt) oder selbst **Reisevermittler nach § 651v BGB**?
  2. Falls Reisevermittler nach § 651v BGB: Sicherstellen, dass vor Abschluss der Buchung das gesetzliche **Formblatt nach Art. 250 § 2 EGBGB** sowie die vorvertraglichen Informationspflichten durch travianet bzw. ZAQQ nachweisbar bereitgestellt werden.

---

## 2. Streichpreise, Rabatte & Werbeclaims (D1, D3, D9)

- **Technisch umgesetzt:**
  - Synthetische Streichpreise (`originalPrice`) und berechnete Ersparnisprozente (`-38 %`) wurden aus `src/lib/travel.ts` entfernt (`RECHTLICH PRÜFEN: § 11 PAngV / UWG`), da kein historischer 30-Tage-Referenzpreis mit Zeitstempel belegt ist.
  - Unbelegte Claims (*„Bestpreis“*, *„100 % kostenlos & unverbindlich“*, *„Viele Tarife kostenlos stornierbar“*, *„TUI, DERTOUR, Alltours & Co.“*) wurden im Header/Hero entfernt bzw. mit `RECHTLICH PRÜFEN` markiert.
- **Entwurf / Diff-Vorschlag für AGB & Impressum:**
  - Prüfen, welche Reiseveranstalter tatsächlich über die travianet-ID `A-30562-0` buchbar sind (TUI fehlte im bisherigen Impressum).

---

## 3. Ranking & Bewertungen nach § 5b Abs. 2 und 3 UWG (D5)

- **Technisch umgesetzt:**
  - Neue Transparenzseite `/so-sortieren-wir/` (`src/pages/so-sortieren-wir/index.astro`) erstellt und im Footer sowie auf Hotelkarten verlinkt.
  - Bewertungs-Schema (`AggregateRating`) auf Hotelseiten wird nur ausgegeben, wenn echte Bewertungsdaten (`rating > 0 && reviewCount > 0`) vorliegen.
  - Affiliate-/Buchungslinks einheitlich mit `rel="sponsored noopener noreferrer"` und Hinweis *„Anzeige/Provisionslink“* versehen.

---

## 4. Datenschutz, TDDDG & Drittanbieter-Datenflüsse (D7)

### Inventar der Datenflüsse
| Feature / Host | Zweck | Speicher / Cookies | Rechtsgrundlage / Maßnahme (Entwurf) |
| :--- | :--- | :--- | :--- |
| **travianet Buchungs-iFrame** (`partner-app.tbe2.io`) unter `/buchen/` | Eingebettete Reisebuchung | Partner-Cookies / Session | **RECHTLICH PRÜFEN:** 2-Klick-Consent oder Hinweis vor Laden des iFrames, falls nicht technisch erforderlich i. S. d. § 25 Abs. 2 Nr. 2 TDDDG. |
| **Interhome / Kreuzfahrt-Widgets** (`/ferienhaeuser/`, `/kreuzfahrten/`) | Suche & Buchung von Ferienhäusern / Kreuzfahrten | Drittanbieter-Cookies (Interhome zeigt eigenen Cookie-Dialog im iFrame) | **RECHTLICH PRÜFEN:** Lazy-Load erst nach aktivem Klick („Widget laden“) empfehlen. |
| **Hotelbilder** (`media.traffics-switch.de`) | Auslieferung von Hotel- und Regionsfotos | Server-Log (IP-Adresse) | In Datenschutzerklärung als externer Bild-Host (traffics) dokumentieren. |
| **Google Fonts** (`fonts.googleapis.com` / `fonts.gstatic.com`) | Webfonts (Inter, Plus Jakarta Sans) | IP-Übertragung an Google LLC (USA) | **Empfehlung (D7d):** Google Fonts lokal unter `public/fonts/` hosten, um Abmahnrisiko zu eliminieren. |
| **Merkliste** (`localStorage: verduften_favorites_v1`) | Lokales Merken von Hotels durch Nutzer | `localStorage` (kein Server-Transfer) | Technisch erforderlich für ausdrücklich gewünschten Dienst (§ 25 Abs. 2 Nr. 2 TDDDG); in DSE beschreiben. |
| **Feedback-Umfrage** (`/api/umfrage/` + `formsubmit.co`) | Produktfeedback (Gründe, optional Freitext & E-Mail) | Cloudflare D1 (`survey_responses`) + E-Mail an `info@verduften.de` | **Empfängeradresse auf `info@verduften.de` umgestellt.** Speicherdauer (z. B. 6 Monate) und Zweck in DSE ergänzen. |
| **KI-Suche** (`/api/ki-suche/`) | Verarbeitung von Reise-Suchanfragen | Aktuell lokale Auswertung + optional Cloudflare Workers AI | Hinweis *„Keine personenbezogenen Daten eingeben“* ergänzt; bei Aktivierung von Workers AI / OpenAI / Gemini Drittlandtransfer in DSE aufnehmen. |
| **Google Tag Manager** (`GTM-MZ6L9Q6Q`) | Tag-Steuerung | Je nach GTM-Tags | **RECHTLICH PRÜFEN:** GTM lädt aktuell ohne vorheriges Consent-Banner. Falls Analyse-/Marketing-Tags in GTM aktiv sind, Consent Management (CMP) zwingend vorschalten! |

### Diff-Vorschlag für `src/pages/datenschutz/index.astro`
```diff
+ ## Eingebettete Buchungsstrecke (travianet GmbH)
+ Auf /buchen/ binden wir die Buchungsstrecke der travianet GmbH (partner-app.tbe2.io) per iFrame ein.
+ Bei Aufruf werden Ihre IP-Adresse sowie gewählte Suchparameter an die travianet GmbH übermittelt.
+
+ ## Merkliste (LocalStorage)
+ Wenn Sie Angebote über das Herz-Symbol merken, werden diese ausschließlich lokal im Speicher
+ Ihres Browsers (localStorage) abgelegt. Eine Übertragung an unsere Server findet nicht statt.
+
+ ## Kundenumfrage & KI-Reiseberater
+ Angaben aus dem Umfrage-Banner (ausgewählte Gründe, optional Freitext und E-Mail-Adresse) werden
+ zur Verbesserung des Angebots an info@verduften.de übermittelt und in unserer Datenbank gespeichert.
+ Eingaben in der KI-Suche werden ausschließlich zur passenden Hotel-Auswahl verarbeitet; bitte geben
+ Sie dort keine personenbezogenen Daten ein.
+
+ ## Externe Bild- und Widget-Anbieter
+ Hotelbilder werden über media.traffics-switch.de geladen; Ausflugs-, Mietwagen-, Ferienhaus-
+ und Kreuzfahrt-Angebote binden Partnerinhalte (z. B. Interhome, GetYourGuide) ein.
```

---

## 5. Barrierefreiheitsstärkungsgesetz – BFSG (D8)

- **Prüfpunkt für Geschäftsführung / Anwalt:** Greift die Kleinstunternehmen-Ausnahme nach § 3 Abs. 3 BFSG (weniger als 10 Beschäftigte **und** höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme) für die Dienstleistungen der ZAQQ GmbH?
- **Falls nicht ausgenommen:** WCAG-2.1-AA-Audit der Kernstrecken (Suche, Buchungsrahmen `/buchen/`, Merkliste) abschließen und eine Barrierefreiheitserklärung nach Anlage 3 BFSG mit Feedback-Kontakt (`info@verduften.de`) veröffentlichen.
