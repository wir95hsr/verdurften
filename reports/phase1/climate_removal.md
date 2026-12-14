# Dokumentation der Klima-Bereinigung (Entscheidung 4)

Stand: 2026-12-14

## Grund der Maßnahme
Im Schritt 1.0d wurde festgestellt, dass für die Klimawerte (`climateTable` und `avgTemp`) in `src/data/travelData.json` (15 Länder) und `src/data/worldCatalog.json` (54 Länder, synthetisch per mathematischer Kurve in `scripts/generateGlobalExpansion.mjs`) keine belegte meteorologische Quelle, kein Zeitraum und keine Lizenz vorliegt.

## Entfernte / abgeschaltete Stellen
1. **Startseite (`src/pages/index.astro`):**
   - Leiste „Reisewetter Ø im [Monat]“ (Mallorca, Kanaren, Hurghada, Türkische Riviera, Thailand, Malediven) entfernt.
   - Temperatur-Badges (`☀️ Ø ...`) auf allen 69 Länderkarten entfernt.
2. **Zentrale Klima-Funktion (`src/lib/travel.ts`):**
   - `getCurrentMonthClimate()` liefert `null`, solange keine verifizierte `climateSource` hinterlegt ist.
3. **Klimatabelle (`src/components/ClimateTable.astro`):**
   - Numerische Monatswerte (Lufttemperatur, Wassertemperatur, Sonnenstunden, Regentage) werden nur noch gerendert, wenn `climateSource` belegt ist; ansonsten erscheint der Hinweis *„Klimadaten werden durch geprüfte Daten ersetzt.“*
4. **„Wo ist es warm?“ (`src/pages/wo-ist-es-warm/index.astro` & `[monat]/index.astro`):**
   - Auf `noindex, follow` gesetzt mit sichtbarem Hinweis *„Klimadaten werden durch geprüfte Daten ersetzt.“*
5. **KI-Suche (`src/pages/api/ki-suche.ts`):**
   - Klima-/Temperatur-Scoring (`wantWarm` gegen `climateTable`) aus dem Hotel-Ranking entfernt.
