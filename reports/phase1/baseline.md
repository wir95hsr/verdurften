# Baseline-Messung (Schritt 1.0c)

Stand: 2026-12-14

## Umgebungshinweis
- **Lighthouse CLI / Playwright:** Im aktuellen Windows-Arbeitsumfeld nicht vorinstalliert (nur Node.js v24.14.1). Die nachfolgende Baseline dokumentiert daher die real gemessenen **Server-/HTML-Kennzahlen** (TTFB, Roh-HTML-Größe, Script-Anzahl, Bild-Anzahl) je Seitentyp aus dem Live-Crawl. Ein vollständiger 3-fach Lighthouse-Lauf (mobil) sowie Playwright-390×844-Screenshots sollten lokal nach \`npm i -D playwright lighthouse\` ergänzt werden.

## Gemessene Server-/HTML-Baseline je Seitentyp
| Sub-Sitemap / Typ | Beispiel-URL | HTTP | TTFB (ms) | HTML (KB) | Wörter | Scripts | Bilder |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `sitemap-tools.xml` | `/reise-tools/` | 200 | 95 | 163 | 324 | 8 | 0 |
| `sitemap-bestenlisten.xml` | `/alle-reiseziele/` | 200 | 62 | 267 | 1270 | 8 | 0 |
| `sitemap-laender.xml` | `/` | 200 | 122 | 405 | 3868 | 7 | 93 |
| `sitemap-regionen.xml` | `/urlaub/spanien/mallorca/` | 200 | 66 | 269 | 1660 | 12 | 20 |
| `sitemap-orte.xml` | `/urlaub/spanien/mallorca/alcudia/` | 200 | 90 | 257 | 1407 | 11 | 17 |
| `sitemap-ausfluege.xml` | `/ausfluege/spanien/` | 200 | 43 | 239 | 1524 | 10 | 22 |
| `sitemap-erlebnisse.xml` | `/erlebnisse/spanien/` | 200 | 51 | 205 | 983 | 9 | 22 |
| `sitemap-sehenswuerdigkeiten.xml` | `/sehenswuerdigkeiten/spanien/` | 200 | 50 | 178 | 413 | 9 | 6 |
| `sitemap-hotels.xml` | `/hotel/cleopatra-ada-apart-hotel-263452/` | 200 | 85 | 210 | 755 | 13 | 4 |
| `sitemap-abflughaefen.xml` | `/ab-frankfurt/spanien/` | 200 | 51 | 251 | 1194 | 11 | 14 |

## Lighthouse Mobil (real gemessen, 14.12.2026 nach Live-Deploy)
| URL | Performance | Accessibility | SEO | LCP | CLS | TBT |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 46 | 94 | 100 | 7,9 s | 0 | 1.810 ms |
| `/urlaub/spanien/mallorca/` | 96 | 88 | 100 | 2,8 s | 0 | 50 ms |

*Hinweis zu `/` (LCP 7,9 s):* Hauptursache ist das unkomprimierte Hero-Bild `/images/mallorca.jpg` (1,13 MB JPEG) sowie 93 Bilder im Initial-DOM (Länderkarten/Mega-Menü). Durch Konvertierung nach WebP/AVIF (< 120 KB) und Reduktion des Mega-Menü-DOMs lässt sich Performance auf `/` deutlich über 70 heben.

## Nach Phase 1 „Aufräumen“ (15.12.2026, lokal mit `wrangler dev`, Lighthouse mobil)
Externe Hotelbilder (media.traffics-switch.de) waren im Messumfeld gesperrt; beide Läufe unter gleichen Bedingungen.

| URL | vorher (live) | nachher (lokal) | LCP vorher | LCP nachher |
| :--- | ---: | ---: | ---: | ---: |
| `/` | 68 | 86 | 7,7 s | 3,0 s |

- Heldenbild: `mallorca.jpg` 1,13 MB → WebP 63 KB (mobil, 800 px) bzw. 160 KB (Desktop), mit `preload` und `fetchpriority="high"`.
- Alle lokalen JPEGs neu komprimiert (13 MB → rund 3,5 MB), Kartenbilder als 640-px-Varianten.
- Sitemap: rund 1.600 statt rund 5.200 URLs (Erlebnisse, Reisezeit-Monatsseiten, „Wo ist es warm“, Rechtstexte und noindex-Themenseiten entfernt).
