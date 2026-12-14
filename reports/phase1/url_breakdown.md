# URL-Aufschlüsselung je Sub-Sitemap (Schritt 1.0b)

Stand: 2026-12-14 · Gesamtsumme: **7744 URLs** in **10 Sub-Sitemaps**

| Sub-Sitemap | URLs | Stichproben | Ø Wörter (Min–Max) | Ø Datenpunkte | Ø Nachbar-Ähnlichkeit | Herkunft |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| `sitemap-tools.xml` | 51 | 20 | 762 (48–2138) | 114 | 33 % | Statische Astro-Tool-Seiten (`src/pages/*-rechner`, `travelTools.ts`) |
| `sitemap-bestenlisten.xml` | 1010 | 20 | 332 (112–1270) | 34 | 57 % | Kuratierte/generierte Listen (`urlaub-unter-[budget]-euro`, `beste-hotels`) |
| `sitemap-laender.xml` | 89 | 20 | 2620 (415–14471) | 314 | 57 % | `travelData.json` (15) + `worldCatalog.json` (54) = 69 Länder |
| `sitemap-regionen.xml` | 438 | 20 | 901 (541–1660) | 78 | 67 % | `travelData.json` (45) + `worldCatalog.json` (63) = 108 Regionen |
| `sitemap-orte.xml` | 266 | 20 | 1094 (653–1455) | 93 | 65 % | `travelData.json` + `worldCatalog.json` = 266 Orte |
| `sitemap-ausfluege.xml` | 177 | 20 | 724 (314–1524) | 58 | 66 % | `travelData.json` + `worldCatalog.json` (`excursions`) |
| `sitemap-erlebnisse.xml` | 2447 | 20 | 334 (156–983) | 36 | 31 % | `worldCatalog.json` / `travelData.json` (`excursions` je Ziel & Detail) |
| `sitemap-sehenswuerdigkeiten.xml` | 193 | 20 | 350 (190–466) | 28 | 57 % | `worldCatalog.json` (`sights`) |
| `sitemap-hotels.xml` | 568 | 20 | 748 (499–905) | 85 | 68 % | `travelData.json` (353) + `worldCatalog.json` (175) = 528 Hotels |
| `sitemap-abflughaefen.xml` | 2505 | 20 | 792 (573–1194) | 54 | 82 % | Kombinatorik `GERMAN_AIRPORTS` (16) × Ziele + `SEO_THEMES` (5) × Ziele |

## Details je Sub-Sitemap
### `sitemap-tools.xml` (51 URLs)
- **Herkunft:** Statische Astro-Tool-Seiten (`src/pages/*-rechner`, `travelTools.ts`)
- **Stichprobe (20 URLs):** Ø 762 Wörter, Ø 114 Datenpunkte, Ø Nachbar-Ähnlichkeit 33 %
- **Beispiele:** `/reise-tools/`, `/brueckentage/`, `/wo-ist-es-warm/januar/`

### `sitemap-bestenlisten.xml` (1010 URLs)
- **Herkunft:** Kuratierte/generierte Listen (`urlaub-unter-[budget]-euro`, `beste-hotels`)
- **Stichprobe (20 URLs):** Ø 332 Wörter, Ø 34 Datenpunkte, Ø Nachbar-Ähnlichkeit 57 %
- **Beispiele:** `/alle-reiseziele/`, `/beste-hotels/finnland/`, `/beste-hotels/puerto-plata/`

### `sitemap-laender.xml` (89 URLs)
- **Herkunft:** `travelData.json` (15) + `worldCatalog.json` (54) = 69 Länder
- **Stichprobe (20 URLs):** Ø 2620 Wörter, Ø 314 Datenpunkte, Ø Nachbar-Ähnlichkeit 57 %
- **Beispiele:** `/`, `/hotels/`, `/mietwagen/`

### `sitemap-regionen.xml` (438 URLs)
- **Herkunft:** `travelData.json` (45) + `worldCatalog.json` (63) = 108 Regionen
- **Stichprobe (20 URLs):** Ø 901 Wörter, Ø 78 Datenpunkte, Ø Nachbar-Ähnlichkeit 67 %
- **Beispiele:** `/urlaub/spanien/mallorca/`, `/urlaub/malediven/nord-male-atoll/`, `/urlaub/bulgarien/sonnenstrand/`

### `sitemap-orte.xml` (266 URLs)
- **Herkunft:** `travelData.json` + `worldCatalog.json` = 266 Orte
- **Stichprobe (20 URLs):** Ø 1094 Wörter, Ø 93 Datenpunkte, Ø Nachbar-Ähnlichkeit 65 %
- **Beispiele:** `/urlaub/spanien/mallorca/alcudia/`, `/urlaub/griechenland/kreta/elounda/`, `/urlaub/tuerkei/tuerkische-riviera/antalya-lara/`

### `sitemap-ausfluege.xml` (177 URLs)
- **Herkunft:** `travelData.json` + `worldCatalog.json` (`excursions`)
- **Stichprobe (20 URLs):** Ø 724 Wörter, Ø 58 Datenpunkte, Ø Nachbar-Ähnlichkeit 66 %
- **Beispiele:** `/ausfluege/spanien/`, `/ausfluege/dominikanische-republik/`, `/ausfluege/grossbritannien/`

### `sitemap-erlebnisse.xml` (2447 URLs)
- **Herkunft:** `worldCatalog.json` / `travelData.json` (`excursions` je Ziel & Detail)
- **Stichprobe (20 URLs):** Ø 334 Wörter, Ø 36 Datenpunkte, Ø Nachbar-Ähnlichkeit 31 %
- **Beispiele:** `/erlebnisse/spanien/`, `/erlebnisse/thailand/khao-lak-ausflug-2/`, `/erlebnisse/vereinigte-arabische-emirate/ras-al-khaimah-ausflug-4/`

### `sitemap-sehenswuerdigkeiten.xml` (193 URLs)
- **Herkunft:** `worldCatalog.json` (`sights`)
- **Stichprobe (20 URLs):** Ø 350 Wörter, Ø 28 Datenpunkte, Ø Nachbar-Ähnlichkeit 57 %
- **Beispiele:** `/sehenswuerdigkeiten/spanien/`, `/sehenswuerdigkeiten/schweiz/`, `/sehenswuerdigkeiten/singapur/`

### `sitemap-hotels.xml` (568 URLs)
- **Herkunft:** `travelData.json` (353) + `worldCatalog.json` (175) = 528 Hotels
- **Stichprobe (20 URLs):** Ø 748 Wörter, Ø 85 Datenpunkte, Ø Nachbar-Ähnlichkeit 68 %
- **Beispiele:** `/hotel/cleopatra-ada-apart-hotel-263452/`, `/hotel/houda-yasmine-marina-spa-17173/`, `/hotel/smy-santa-eulalia-algarve-234565/`

### `sitemap-abflughaefen.xml` (2505 URLs)
- **Herkunft:** Kombinatorik `GERMAN_AIRPORTS` (16) × Ziele + `SEO_THEMES` (5) × Ziele
- **Stichprobe (20 URLs):** Ø 792 Wörter, Ø 54 Datenpunkte, Ø Nachbar-Ähnlichkeit 82 %
- **Beispiele:** `/ab-frankfurt/spanien/`, `/ab-frankfurt/hanoi-halong-phu-quoc/`, `/ab-muenchen/sizilien/`
