export interface AirlineBaggage {
  name: string;
  cabinSize: string;
  cabinWeight: string;
  personalItem: string;
  note: string;
}

export const AIRLINE_BAGGAGE: AirlineBaggage[] = [
  { name: 'Lufthansa', cabinSize: '55 × 40 × 23 cm', cabinWeight: '8 kg', personalItem: '40 × 30 × 10 cm (inkl.)', note: 'Großes Handgepäck in Economy Classic & Light meist inklusive' },
  { name: 'Eurowings', cabinSize: '55 × 40 × 23 cm (SMART)', cabinWeight: '8 kg', personalItem: '40 × 30 × 25 cm (BASIC)', note: 'Im BASIC-Tarif ist nur die kleine Tasche unter dem Vordersitz gratis' },
  { name: 'Ryanair', cabinSize: '55 × 40 × 20 cm (Priority)', cabinWeight: '10 kg', personalItem: '40 × 20 × 25 cm (Standard)', note: 'Ohne Priority nur kleine Tasche unter dem Sitz erlaubt' },
  { name: 'easyJet', cabinSize: '56 × 45 × 25 cm (Zubuchbar)', cabinWeight: '15 kg', personalItem: '45 × 36 × 20 cm (Standard)', note: 'Standardmäßig nur kleines Unter-Sitz-Gepäckstück inklusive' },
  { name: 'Condor', cabinSize: '55 × 40 × 20 cm', cabinWeight: '8 kg (Zero: nur Tasche)', personalItem: '40 × 30 × 10 cm', note: 'Im Economy Zero-Tarif ist nur ein kleines Personal Item enthalten' },
  { name: 'TUI fly', cabinSize: '55 × 40 × 20 cm', cabinWeight: '6 kg', personalItem: '40 × 30 × 20 cm (kleine Tasche)', note: 'Bei vielen Pauschalreisen sind 15–20 kg Aufgabegepäck direkt inklusive' },
  { name: 'SunExpress', cabinSize: '55 × 40 × 23 cm', cabinWeight: '8 kg (SunClassic/Premium)', personalItem: '40 × 30 × 20 cm (SunLight)', note: 'Tarif SunLight enthält nur 4 kg kleine Tasche; SunClassic hat 8 kg Handgepäck' },
  { name: 'Turkish Airlines', cabinSize: '55 × 40 × 23 cm', cabinWeight: '8 kg', personalItem: '40 × 30 × 15 cm (inkl.)', note: 'Großzügiges Handgepäck + meist 20–30 kg Freigepäck' },
  { name: 'Emirates', cabinSize: '55 × 38 × 22 cm', cabinWeight: '7 kg', personalItem: 'Im Gesamtgewicht enthalten', note: 'In Economy mindestens 20–35 kg Aufgabegepäck inklusive' },
];

export interface AirlineSeatInfo {
  name: string;
  pitchCm: string;
  widthCm: string;
  catering: string;
  entertainment: string;
}

export const AIRLINE_SEATS: AirlineSeatInfo[] = [
  { name: 'Lufthansa (Kurz-/Mittelstrecke)', pitchCm: '74 – 76 cm', widthCm: '43 – 45 cm', catering: 'Wasser & kleine Schokolade (Rest gegen Aufpreis)', entertainment: 'FlyNet WLAN (kostenpflichtig)' },
  { name: 'Condor (Ferienflug / A330neo)', pitchCm: '76 cm (Economy) / 89 cm (Premium)', widthCm: '43 – 46 cm', catering: 'Auf Langstrecke warme Mahlzeit inkl.', entertainment: 'Bildschirm auf Langstrecke' },
  { name: 'TUI fly', pitchCm: '74 – 76 cm', widthCm: '43 cm', catering: 'Snacks & Getränke gegen Bezahlung', entertainment: 'Eigenes Gerät / Bordmagazin' },
  { name: 'Eurowings', pitchCm: '74 – 76 cm (More Legroom: 81 cm)', widthCm: '44 cm', catering: 'Buy-on-Board Bistro', entertainment: 'Wings Entertain per App (je nach Flieger)' },
  { name: 'Ryanair', pitchCm: '76 cm', widthCm: '43 cm', catering: 'Buy-on-Board', entertainment: 'Kein Bordunterhaltungsprogramm' },
  { name: 'Turkish Airlines', pitchCm: '78 – 81 cm', widthCm: '44 – 46 cm', catering: 'Kostenlose warme Mahlzeit & Getränke', entertainment: 'Bildschirm an vielen Sitzen' },
  { name: 'Emirates', pitchCm: '81 – 86 cm', widthCm: '45 – 46 cm', catering: 'Mehrere Gänge & Getränke inklusive', entertainment: 'ice-System (6.500+ Kanäle)' },
];

export const JETLAG_ZONES = [
  { slug: 'usa-ost', name: 'USA Ostküste / Karibik (New York, Miami, Dom. Rep., Kuba)', diffHours: -6, direction: 'Westen', advice: 'Am Ankunftstag bis mindestens 21:00 Uhr Ortszeit wach bleiben, nachmittags viel Tageslicht tanken.' },
  { slug: 'usa-west', name: 'USA Westküste / Mexiko (Los Angeles, Las Vegas, Cancún)', diffHours: -9, direction: 'Westen', advice: 'Möglichst schon im Flugzeug auf Ortszeit umstellen, am ersten Abend leicht essen und erst nach 21:00 Uhr schlafen.' },
  { slug: 'dubai-oman', name: 'Dubai, Abu Dhabi & Oman / Mauritius', diffHours: 3, direction: 'Osten', advice: 'Nur geringe Zeitverschiebung (+3 Std.) — am ersten Morgen direkt helles Sonnenlicht nutzen.' },
  { slug: 'thailand-bali', name: 'Thailand, Vietnam & Bali (Südostasien)', diffHours: 6, direction: 'Osten', advice: 'Nachtflug nutzen, im Flieger schlafen. Morgens viel Licht, abends ab 22:00 Uhr Ruhe.' },
  { slug: 'japan-korea', name: 'Japan & Südkorea (Tokio, Kyoto, Seoul)', diffHours: 8, direction: 'Osten', advice: 'Schon 2 Tage vor Abflug 1 Stunde früher schlafen gehen; am ersten Tag Spaziergang im Tageslicht.' },
  { slug: 'australien', name: 'Australien & Neuseeland', diffHours: 10, direction: 'Osten', advice: 'Zwischenstopp in Singapur oder Dubai hilft enorm; viel Wasser trinken und Alkohol im Flug meiden.' },
];

export const TIPPING_COUNTRIES = [
  { slug: 'spanien', name: 'Spanien (Mallorca, Kanaren)', currency: 'EUR', ratePerEur: 1, pct: 7, rule: '5–10 % bei gutem Service; Trinkgeld bar auf dem Tisch liegen lassen.' },
  { slug: 'tuerkei', name: 'Türkei', currency: 'TRY', ratePerEur: 38, pct: 10, rule: 'Ca. 10 % in Restaurants; in All-Inclusive-Resorts freuen sich Zimmermädchen & Kellner über 1–2 € am Tag.' },
  { slug: 'aegypten', name: 'Ägypten', currency: 'EGP', ratePerEur: 53, pct: 10, rule: 'Bakschisch ist üblich: 10 % im Restaurant, 1–2 € für Kofferträger & Reinigung.' },
  { slug: 'griechenland', name: 'Griechenland', currency: 'EUR', ratePerEur: 1, pct: 8, rule: '5–10 % in Tavernen; meist wird aufgerundet oder bar auf dem Tisch gelassen.' },
  { slug: 'italien', name: 'Italien', currency: 'EUR', ratePerEur: 1, pct: 5, rule: 'Oft steht „Coperto“ (Gedeck) auf der Rechnung — 5 % extra für guten Service genügen.' },
  { slug: 'usa', name: 'USA', currency: 'USD', ratePerEur: 1.08, pct: 18, rule: '15–20 % im Restaurant sind fester Lohnbestandteil (vor Steuern) und werden erwartet.' },
  { slug: 'thailand', name: 'Thailand', currency: 'THB', ratePerEur: 37, pct: 10, rule: 'In einfachen Garküchen unüblich, in Restaurants & bei Massagen 10 % bzw. 50–100 THB.' },
  { slug: 'japan', name: 'Japan', currency: 'JPY', ratePerEur: 162, pct: 0, rule: 'Kein Trinkgeld! Wird in Japan als unhöflich empfunden — perfekter Service ist im Preis enthalten.' },
  { slug: 'grossbritannien', name: 'Großbritannien', currency: 'GBP', ratePerEur: 0.85, pct: 10, rule: '10–12,5 % im Restaurant, sofern nicht bereits „Service Charge“ auf der Rechnung steht.' },
  { slug: 'schweiz', name: 'Schweiz', currency: 'CHF', ratePerEur: 0.94, pct: 5, rule: 'Service ist im Preis enthalten; Aufrunden um 5 % bei gutem Service üblich.' },
  { slug: 'vereinigte-arabische-emirate', name: 'Dubai / VAE', currency: 'AED', ratePerEur: 3.95, pct: 10, rule: '10 % bei gutem Service, falls Servicegebühr nicht schon inkludiert ist.' },
];

export const TOURIST_TAXES = [
  { slug: 'mallorca', name: 'Mallorca & Balearen (Ecotasa)', perNight3: 2.2, perNight4: 3.3, perNight5: 4.4, note: 'Nebensaison (Nov–Apr) oft 75 % günstiger; Kinder unter 16 frei.' },
  { slug: 'barcelona', name: 'Barcelona / Katalonien', perNight3: 5.0, perNight4: 5.7, perNight5: 7.5, note: 'Setzt sich aus regionaler Touristensteuer + Stadtzuschlag Barcelona zusammen.' },
  { slug: 'rom', name: 'Rom (Italien)', perNight3: 6.0, perNight4: 7.5, perNight5: 10.0, note: 'Pro Person/Nacht (max. 10 Nächte); Kinder unter 10 frei.' },
  { slug: 'venedig', name: 'Venedig (Italien)', perNight3: 3.5, perNight4: 4.5, perNight5: 5.0, note: 'Pro Person/Nacht (max. 5 Nächte) + ggf. Tagesbesuchergebühr an Spitzentagen.' },
  { slug: 'griechenland', name: 'Griechenland (Klimasteuer)', perNight3: 3.0, perNight4: 7.0, perNight5: 10.0, note: 'Pro Zimmer/Nacht in der Sommersaison (April–Oktober); im Winter deutlich niedriger.' },
  { slug: 'dubai', name: 'Dubai (Tourism Dirham)', perNight3: 2.5, perNight4: 3.8, perNight5: 5.0, note: '10–20 AED pro Zimmer/Nacht (umgerechnet ca. 2,50–5,00 €).' },
  { slug: 'ostsee', name: 'Deutschland / Ostsee & Nordsee (Kurtaxe)', perNight3: 2.8, perNight4: 3.2, perNight5: 3.5, note: 'Je nach Seebad ca. 2,50–3,50 € pro Erwachsenem/Tag.' },
];

export const ROAMING_DATA: Record<string, { zone: 'eu' | 'warn'; label: string; tip: string }> = {
  spanien: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause ohne Roaming-Gebühren.' },
  griechenland: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause; nur auf Fähren in internationalen Gewässern aufpassen.' },
  italien: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  portugal: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause (auch auf Madeira & Azoren).' },
  kroatien: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  frankreich: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  niederlande: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  oesterreich: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  bulgarien: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  zypern: { zone: 'eu', label: 'EU-Roaming im Südteil inklusive', tip: 'Im Norden Zyperns greift oft das türkische Netz (teure Weltzone!) — manuelle Netzwahl nutzen.' },
  malta: { zone: 'eu', label: 'EU-Roaming inklusive (0 € Aufpreis)', tip: 'Deutscher Tarif gilt wie zuhause.' },
  norwegen: { zone: 'eu', label: 'EWR-Roaming inklusive (0 € Aufpreis)', tip: 'Norwegen und Island sind im EU/EWR-Roaming enthalten.' },
  island: { zone: 'eu', label: 'EWR-Roaming inklusive (0 € Aufpreis)', tip: 'Island ist im EU/EWR-Roaming enthalten.' },
  tuerkei: { zone: 'warn', label: 'Kostenfalle! Kein EU-Roaming', tip: 'Unbedingt vor Abflug eine Reise-eSIM (z. B. 5–10 GB) oder ein Türkei-Datenpaket buchen.' },
  aegypten: { zone: 'warn', label: 'Kostenfalle! Kein EU-Roaming', tip: 'Mobiles Datenroaming deaktivieren und vor Ort/vorab eSIM nutzen.' },
  schweiz: { zone: 'warn', label: 'Achtung: Bei vielen Anbietern kein EU-Roaming!', tip: 'Telekom-Verträge enthalten die Schweiz oft, viele Discounter & o2-Tarife berechnen jedoch teure Gebühren.' },
  grossbritannien: { zone: 'warn', label: 'Achtung: Tarifabhängig (Brexit)', tip: 'Viele Anbieter gewähren noch Kulanz-Roaming, manche verlangen 2–3 €/Tag. Vorab prüfen!' },
  usa: { zone: 'warn', label: 'Kostenfalle! Weltzone 2/3', tip: 'Prepaid-eSIM für die USA nutzen — spart oft 80–90 % gegenüber deutschen Roaming-Pässen.' },
  thailand: { zone: 'warn', label: 'Kostenfalle! Weltzone 3', tip: 'Lokale SIM am Flughafen oder vorab eSIM aktivieren.' },
  'vereinigte-arabische-emirate': { zone: 'warn', label: 'Kostenfalle! Weltzone 3', tip: 'Hotel-WLAN + günstige Reise-eSIM nutzen.' },
};

export const PASSPORT_RULES: Record<string, { minMonths: number; idCardOk: boolean; note: string }> = {
  spanien: { minMonths: 0, idCardOk: true, note: 'Personalausweis reicht für die Dauer des Aufenthalts.' },
  griechenland: { minMonths: 0, idCardOk: true, note: 'Personalausweis reicht für die Dauer des Aufenthalts.' },
  italien: { minMonths: 0, idCardOk: true, note: 'Personalausweis reicht.' },
  portugal: { minMonths: 0, idCardOk: true, note: 'Personalausweis reicht.' },
  frankreich: { minMonths: 0, idCardOk: true, note: 'Personalausweis reicht.' },
  kroatien: { minMonths: 0, idCardOk: true, note: 'Personalausweis reicht.' },
  tuerkei: { minMonths: 5, idCardOk: true, note: 'Personalausweis oder Reisepass möglich; Ausweisdokument sollte bei Einreise mind. 150 Tage gültig sein.' },
  aegypten: { minMonths: 6, idCardOk: true, note: 'Mind. 6 Monate Gültigkeit über das Reiseende hinaus! Bei Personalausweis sind 2 biometrische Passfotos nötig.' },
  thailand: { minMonths: 6, idCardOk: false, note: 'Reisepass zwingend erforderlich, mindestens 6 Monate gültig bei Einreise.' },
  usa: { minMonths: 0, idCardOk: false, note: 'Biometrischer Reisepass (gültig für gesamte Reisedauer) + ESTA erforderlich.' },
  'vereinigte-arabische-emirate': { minMonths: 6, idCardOk: false, note: 'Reisepass zwingend erforderlich, mindestens 6 Monate gültig bei Einreise.' },
  japan: { minMonths: 0, idCardOk: false, note: 'Reisepass zwingend erforderlich (gültig für die gesamte Aufenthaltsdauer).' },
  indonesien: { minMonths: 6, idCardOk: false, note: 'Reisepass zwingend erforderlich, mindestens 6 Monate gültig + Visa on Arrival.' },
  malediven: { minMonths: 6, idCardOk: false, note: 'Reisepass mind. 6 Monate gültig + IMUGA-Einreiseformular vorab.' },
  'dominikanische-republik': { minMonths: 6, idCardOk: false, note: 'Reisepass mind. 6 Monate gültig empfohlen + kostenloses E-Ticket online.' },
};

export const SKI_REGIONS = [
  { name: 'Tirol (Sölden, Ischgl, Zillertal)', country: 'Österreich', slug: '/urlaub/oesterreich/tirol/', altitude: 'bis 3.340 m', bestMonths: 'Dezember – April', snowScore: '98 % Schneesicher (Gletscher)' },
  { name: 'Salzburger Land (Obertauern, Saalbach)', country: 'Österreich', slug: '/urlaub/oesterreich/salzburger-land/', altitude: 'bis 2.313 m', bestMonths: 'Dezember – März', snowScore: '94 % Schneesicher' },
  { name: 'Zermatt & Wallis', country: 'Schweiz', slug: '/urlaub/schweiz/berner-oberland-wallis/', altitude: 'bis 3.883 m', bestMonths: 'November – Mai', snowScore: '99 % Schneesicher (Ganzjahresski)' },
  { name: 'Kärnten (Nassfeld, Bad Kleinkirchheim)', country: 'Österreich', slug: '/urlaub/oesterreich/kaernten/', altitude: 'bis 2.020 m', bestMonths: 'Dezember – März', snowScore: '88 % (sonnenverwöhnte Südseite)' },
  { name: 'Bayerischer Wald & Zugspitze', country: 'Deutschland', slug: '/urlaub/deutschland/bayerischer-wald-alpen/', altitude: 'bis 2.962 m', bestMonths: 'Dezember – März', snowScore: '90 % (Zugspitzplatt)' },
];

export const HOTEL_STAR_TRANSLATIONS = [
  { slug: 'spanien', name: 'Spanien (Mallorca, Kanaren)', summary: 'Strenge & verlässliche Klassifizierung: 4★ entspricht meist deutschem 4★-Niveau; moderne Adults-Only- & Boutique-Häuser übertreffen oft die Erwartung.' },
  { slug: 'tuerkei', name: 'Türkei (Antalya, Side, Belek)', summary: '5★-Resorts an der Türkischen Riviera bieten gigantische All-Inclusive-Anlagen; ältere 3★-Häuser fallen manchmal etwas schlichter aus als in Deutschland.' },
  { slug: 'aegypten', name: 'Ägypten (Hurghada, Marsa Alam)', summary: 'Faustregel: ca. 0,5 bis 1 Stern abziehen im Vergleich zu Westeuropa. Für verlässlichen 4★-Komfort empfehlen wir gezielt gut bewertete 4,5★–5★ Resorts.' },
  { slug: 'griechenland', name: 'Griechenland (Kreta, Rhodos, Kos)', summary: 'Viele familiengeführte 3★–4★ Hotels mit sehr persönlichem Service; neue 5★-Design-Resorts auf Kreta und Rhodos spielen auf Top-Niveau.' },
  { slug: 'italien', name: 'Italien', summary: 'In Großstädten (Rom, Venedig) sind 3★–4★ Zimmer oft kompakter; an der Adria und auf Sardinien bieten 4★-Resorts tollen Familienstandard.' },
  { slug: 'usa', name: 'USA', summary: 'Motels/2,5★ sind oft sehr geräumig mit großen Betten, dafür schlicht; in Metropolen wie New York kommen oft noch lokale „Resort Fees“ vor Ort hinzu.' },
];
