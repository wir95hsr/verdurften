import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, '../src/data/travelData.json');

const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/á|à|â/g, 'a')
    .replace(/é|è|ê/g, 'e')
    .replace(/í|ì/g, 'i')
    .replace(/ó|ò|ô/g, 'o')
    .replace(/ú|ù/g, 'u')
    .replace(/ñ/g, 'n')
    .replace(/ç|č|ć/g, 'c')
    .replace(/š/g, 's')
    .replace(/ž/g, 'z')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// 1. Structured practical travelFacts for ALL 15 countries
const COUNTRY_FACTS = {
  spanien: {
    entryVisa: 'Kein Visum erforderlich (EU/Schengen). Gültiger Personalausweis oder Reisepass genügt für deutsche Staatsbürger.',
    currencyTipping: 'Euro (EUR). Kartenzahlung fast überall möglich. Im Restaurant sind 5–10 % Trinkgeld bei gutem Service üblich.',
    powerSockets: 'Typ F (Schuko) wie in Deutschland (230 V) — kein Reiseadapter nötig.',
    healthWater: 'Europäische Krankenversicherungskarte (EHIC) gilt. Leitungswasser ist gechlort – zum Trinken besser günstiges Mineralwasser kaufen.',
    rentalCarTip: 'Mietwagen auf Mallorca & Kanaren frühzeitig ab Flughafen buchen und Vollkasko ohne Selbstbeteiligung wählen.',
  },
  griechenland: {
    entryVisa: 'Visumfrei innerhalb der EU/Schengen mit gültigem Personalausweis oder Reisepass.',
    currencyTipping: 'Euro (EUR). Kartenzahlung gesetzlich weit verbreitet. In Tavernen rundet man gern um 5–10 % auf.',
    powerSockets: 'Typ C & F (230 V) wie in Deutschland — kein Adapter erforderlich.',
    healthWater: 'Gute medizinische Versorgung; EHIC gültig. Auf den Inseln Leitungswasser nicht trinken, sondern Flaschenwasser nutzen.',
    rentalCarTip: 'Für Buchten-Hopping auf Kreta, Rhodos und Kos ideal; kleinere Autos passen perfekt durch enge Bergdörfer.',
  },
  tuerkei: {
    entryVisa: 'Visumfrei bis 90 Tage für deutsche Staatsbürger. Ein gültiger Personalausweis oder Reisepass reicht für die Einreise aus.',
    currencyTipping: 'Türkische Lira (TRY), in Urlaubsregionen werden oft auch Euro akzeptiert. 5–10 % Trinkgeld für Service & Hotelpersonal sind gern gesehen.',
    powerSockets: 'Typ C & F (230 V) wie in Deutschland — kein Adapter notwendig.',
    healthWater: 'Auslandskrankenversicherung dringend empfohlen! Leitungswasser nicht trinken; in All-Inclusive-Resorts steht überall Trinkwasser bereit.',
    rentalCarTip: 'Hauptstraßen an der Riviera sind sehr gut ausgebaut. Vor Ort reicht oft der günstige Dolmuş-Minibus oder organisierte Ausflüge.',
  },
  aegypten: {
    entryVisa: 'Touristenvisum erforderlich (ca. 25 USD bei Ankunft am Flughafen oder vorab als E-Visum). Reisepass noch mind. 6 Monate gültig.',
    currencyTipping: 'Ägyptisches Pfund (EGP); Euro-Scheine werden in Resorts akzeptiert (keine Münzen). Bakschisch (1–2 €) für Kofferträger & Zimmerreinigung ist üblich.',
    powerSockets: 'Typ C & F (230 V) — deutsche Stecker passen fast überall ohne Adapter.',
    healthWater: 'Reisekrankenversicherung unbedingt abschließen. Leitungswasser niemals trinken und Eiswürfel außerhalb guter 5*-Resorts meiden.',
    rentalCarTip: 'Selbstfahren in Ägypten ist nicht empfehlenswert — nutze günstige Hotel-Transfers, geprüfte Ausflüge oder Uber/Careem.',
  },
  italien: {
    entryVisa: 'EU/Schengen-Mitglied: Einreise unkompliziert mit gültigem Personalausweis oder Reisepass.',
    currencyTipping: 'Euro (EUR). Beachte das „Coperto“ (Gedeckgebühr) auf Restaurantrechnungen; 5 % Trinkgeld extra nur bei top Service.',
    powerSockets: 'Meist Typ F & L (230 V). Eurostecker passen fast immer; für dicke Schukostecker kann ein einfacher Italien-Adapter (Typ L) hilfreich sein.',
    healthWater: 'Sehr gute medizinische Versorgung (EHIC). Leitungswasser ist auf dem Festland und Inseln meist trinkbar, schmeckt aber oft kalkig.',
    rentalCarTip: 'Auf Sardinien & Sizilien extrem lohnenswert! Achte in Altstädten zwingend auf „ZTL“-Fahrverbotszonen (hohe Bußgelder).',
  },
  portugal: {
    entryVisa: 'Kein Visum nötig (EU/Schengen). Gültiger Personalausweis oder Reisepass reicht.',
    currencyTipping: 'Euro (EUR). Kartenzahlung überall Standard. Im Restaurant sind 5–10 % Trinkgeld üblich; kleine Vorspeisen (Couvert) sind meist kostenpflichtig.',
    powerSockets: 'Typ C & F (230 V) wie in Deutschland — kein Adapter erforderlich.',
    healthWater: 'EU-Standard (EHIC). Leitungswasser ist hygienisch unbedenklich, geschmacklich bevorzugen viele Flaschenwasser.',
    rentalCarTip: 'Für Algarve-Klippen und Madeira ein Traum! Achte bei Mietwagen auf das elektronische Mautgerät (Via Verde) für Autobahnen.',
  },
  thailand: {
    entryVisa: 'Visumfrei für touristische Aufenthalte bis 60 Tage (Reisepass mind. 6 Monate gültig, Rückflugticket bereithalten).',
    currencyTipping: 'Thailändischer Baht (THB). Bargeld für Garküchen & Märkte mitführen; im Restaurant 20–50 THB bzw. 5–10 % Trinkgeld.',
    powerSockets: 'Typ A, B, C & O (220 V). Flache Eurostecker passen meist direkt; ein Universaladapter ist dennoch empfehlenswert.',
    healthWater: 'Auslandskrankenversicherung Pflicht! Leitungswasser nicht trinken; auf Mückenschutz (DEET) am Abend achten.',
    rentalCarTip: 'Linksverkehr! Internationaler Führerschein (1968er) erforderlich. Für entspanntes Reisen sind günstige Privatfahrer & Grab-Taxis ideal.',
  },
  malediven: {
    entryVisa: 'Kostenloses 30-Tage-Touristenvisum bei Ankunft (Reisepass mind. 6 Monate gültig + Online-Einreiseformular IMUGA vorab ausfüllen).',
    currencyTipping: 'In Resorts wird in US-Dollar (USD) abgerechnet (Kreditkarte Standard). Trinkgeld (2–5 USD/Tag) für Roomboy & Kellner sehr geschätzt.',
    powerSockets: 'Typ G (britischer 3-Pol-Stecker, 230 V) — Adapter nötig, viele 5*-Resorts bieten jedoch Universalsteckdosen.',
    healthWater: 'Reisekrankenversicherung inkl. Rücktransport wichtig. Resorts bereiten entsalztes Trinkwasser in Glasflaschen direkt auf der Insel auf.',
    rentalCarTip: 'Keine Autos auf Resort-Inseln! Fortbewegung erfolgt barfuß, per Fahrrad, Speedboot oder Wasserflugzeug.',
  },
  'dominikanische-republik': {
    entryVisa: 'Kein Visum bis 30 Tage. Reisepass mind. 6 Monate gültig + kostenloses elektronisches Einreiseformular (E-Ticket) vor Abflug ausfüllen.',
    currencyTipping: 'Dominikanischer Peso (DOP) & US-Dollar (USD). Kleine 1- und 5-USD-Scheine für Trinkgeld im All-Inclusive-Resort einpacken.',
    powerSockets: 'Typ A & B (110 V, US-Flachstecker) — Reiseadapter erforderlich! Moderne Handys/Netzteile unterstützen 110–240 V.',
    healthWater: 'Auslandskrankenversicherung unverzichtbar. Kein Leitungswasser trinken; hoher Sonnenschutz (LSF 50) wegen starker Karibiksonne.',
    rentalCarTip: 'Verkehr außerhalb der Resorts ist gewöhnungsbedürftig — geführte Ausflüge (z. B. Isla Saona) und Hoteltransfers sind entspannter.',
  },
  kroatien: {
    entryVisa: 'EU- und Schengen-Mitglied: Einreise ohne Grenzkontrollen mit gültigem Personalausweis oder Reisepass.',
    currencyTipping: 'Euro (EUR) seit 2023. Kartenzahlung weit verbreitet; 10 % Trinkgeld in Konobas und Restaurants sind üblich.',
    powerSockets: 'Typ C & F (230 V) wie in Deutschland — kein Adapter nötig.',
    healthWater: 'EHIC gültig; gute Versorgung. Leitungswasser ist in ganz Kroatien sehr sauber und bedenkenlos trinkbar.',
    rentalCarTip: 'Hervorragende Küsten- und Autobahnstraßen. Für Inselhopping in Dalmatien Autofähren (Jadrolinija) im Sommer vorab reservieren.',
  },
  oesterreich: {
    entryVisa: 'EU/Schengen: Gültiger Personalausweis oder Reisepass bei Grenzübertritt mitführen.',
    currencyTipping: 'Euro (EUR). Kartenzahlung fast überall (auf urigen Berghütten etwas Bargeld einpacken). 5–10 % Trinkgeld üblich.',
    powerSockets: 'Typ C & F (230 V) identisch zu Deutschland — kein Adapter notwendig.',
    healthWater: 'Hervorragende Versorgung (EHIC). Das österreichische Alpen-Leitungswasser hat beste Quellwasserqualität!',
    rentalCarTip: 'Für Autobahnen ist die österreichische Vignette Pflicht (digital vorab buchbar). Im Winter auf Winterreifenpflicht achten.',
  },
  deutschland: {
    entryVisa: 'Inlandsreise — kein Visum oder Reisepass erforderlich (Personalausweis für Hotel-Check-in mitführen).',
    currencyTipping: 'Euro (EUR). Girocard/Kreditkarte weit verbreitet; 5–10 % Trinkgeld im Restaurant sind Standard.',
    powerSockets: 'Typ C & F (230 V) — Standard-Heimsteckdosen.',
    healthWater: 'Gesetzliche/private Krankenversicherung gilt regulär. Leitungswasser unterliegt strengsten Kontrollen und ist bestens trinkbar.',
    rentalCarTip: 'Mit eigenem Pkw oder komfortabel per ICE/Bahn erreichbar; an Ostsee & Nordsee Kurkarte/Gästekarte vor Ort nutzen.',
  },
  'vereinigte-arabische-emirate': {
    entryVisa: 'Kostenloses 90-Tage-Visum bei Ankunft für deutsche Staatsbürger. Reisepass muss bei Einreise noch mind. 6 Monate gültig sein.',
    currencyTipping: 'VAE-Dirham (AED). Kredit-/Debitkarten werden praktisch überall akzeptiert (auch für Kleinstbeträge). 10 % Trinkgeld im Restaurant üblich.',
    powerSockets: 'Typ G (britischer 3-Pol-Stecker, 230 V) — Adapter mitnehmen (in 5*-Hotels oft auch an der Rezeption leihbar).',
    healthWater: 'Exzellente Kliniken, aber sehr teuer → Auslandskrankenversicherung Pflicht! Leitungswasser nicht trinken (Flaschenwasser nutzen).',
    rentalCarTip: 'Straßennetz ist top-modern, allerdings sind Taxis, Metro (Dubai) und Uber so günstig, dass man oft gar keinen Mietwagen braucht.',
  },
  tunesien: {
    entryVisa: 'Visumfrei bis 90 Tage für deutsche Urlauber. Bei Pauschalreisen mit Flug+Hotel-Voucher genügt teils Personalausweis, Reisepass wird jedoch klar empfohlen.',
    currencyTipping: 'Tunesischer Dinar (TND — darf nicht ein-/ausgeführt werden, erst vor Ort tauschen!). Kleine Euro-Scheine/Dinar als Trinkgeld (5–10 %) sind gern gesehen.',
    powerSockets: 'Typ C & E (230 V) — deutsche Euro- und Schukostecker passen in der Regel direkt.',
    healthWater: 'Auslandskrankenversicherung sehr ratsam. Leitungswasser nicht trinken; in All-Inclusive-Hotels gibt es Trinkwasser gratis.',
    rentalCarTip: 'Für Ausflüge ab Djerba oder Hammamet sind lizenzierte gelbe Taxis und organisierte Touren günstiger und stressfreier als ein Mietwagen.',
  },
  bulgarien: {
    entryVisa: 'EU-Mitglied: Einreise mit gültigem Personalausweis oder Reisepass problemlos möglich.',
    currencyTipping: 'Bulgarischer Lew (BGN, fest an Euro gekoppelt: ca. 1 € = 1,95 BGN). Kartenzahlung in Hotels & Restaurants üblich; 5–10 % Trinkgeld.',
    powerSockets: 'Typ C & F (230 V) wie in Deutschland — kein Adapter erforderlich.',
    healthWater: 'EHIC gilt, private Reisekrankenversicherung für moderne Privatkliniken am Sonnen-/Goldstrand empfehlenswert. Zum Trinken Flaschenwasser nutzen.',
    rentalCarTip: 'Günstige Busverbindungen zwischen Sonnenstrand, Nessebar und Burgas; Mietwagen lohnt vor allem für Touren ins Landesinnere.',
  },
};

// 2. Real curated cities/towns (3-4 per EVERY one of the 45 regions -> 160+ real Urlaubsorte!)
const REGION_CITIES = {
  mallorca: [
    { name: 'Alcúdia', transfer: 'ca. 50 Min. ab Palma (PMI)', beach: '10 km feiner, flach abfallender Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Morgens durch die historische Stadtmauer von Alcúdia spazieren', 'Sonnenuntergang am Holzsteg der Playa de Muro erleben', 'Dienstags & sonntags den großen Wochenmarkt besuchen'] },
    { name: 'Cala Millor', transfer: 'ca. 60 Min. ab Palma (PMI)', beach: '1,8 km breiter, feinsandiger Ostküstenstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 3 }, tips: ['Radtour entlang der Strandpromenade bis zum Naturschutzgebiet Punta de n’Amer', 'Frische Tapas abseits der Hauptstraße in den kleinen Seitenstraßen genießen', 'Ausflug zu den nahegelegenen Drachenhöhlen Cuevas del Drach'] },
    { name: 'Playa de Palma', transfer: 'ca. 15 Min. ab Palma (PMI)', beach: '6 km langer, breiter Sandstrand mit Palmenpromenade', price: 'Günstig', scores: { familien: 3, paare: 3, aktiv: 4, nachtleben: 5 }, tips: ['In nur 15 Minuten mit dem Bus direkt in die Altstadt von Palma fahren', 'Am ruhigeren Abschnitt bei Can Pastilla entspannt baden', 'Sonnenuntergangs-Spaziergang bis zum kleinen Hafen von Portixol'] },
    { name: 'Sóller', transfer: 'ca. 40 Min. ab Palma (PMI)', beach: 'Malerische Sandbucht in Port de Sóller mit Bergkulisse', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Mit der historischen Holzeisenbahn „Roter Blitz“ von Palma nach Sóller fahren', 'Frischen Orangensaft direkt an der Plaça Constitució probieren', 'Küstenwanderung zum Leuchtturm Far des Cap Gros zum Sonnenuntergang'] },
    { name: "Cala d'Or", transfer: 'ca. 55 Min. ab Palma (PMI)', beach: 'Mehrere geschützte, türkisblaue Felsbuchten (Calas)', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 3 }, tips: ['Früh morgens an die Cala Esmeralda oder Cala Serena gehen', 'Abends an der schicken Marina von Cala d’Or direkt am Wasser essen', 'Kurzer Ausflug in den Naturpark Mondragó mit zwei Traumstränden'] },
  ],
  kanaren: [
    { name: 'Costa Adeje', transfer: 'ca. 20 Min. ab Teneriffa Süd (TFS)', beach: 'Gepflegte goldene Sandstrände (Playa del Duque)', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Am stilvollen Playa del Duque entspannen', 'Katamaran-Tour zur Wal- und Delfinbeobachtung direkt ab Puerto Colón', 'Besuch im weltberühmten Siam Park gleich um die Ecke'] },
    { name: 'Maspalomas', transfer: 'ca. 30 Min. ab Las Palmas (LPA)', beach: 'Kilometerlanger Sandstrand an berühmter Dünenlandschaft', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Barfuß zum Sonnenuntergang durch die Sanddünen von Maspalomas wandern', 'Spaziergang entlang des Boulevard Faro bei Meloneras', 'Besuch der grünen Lagune La Charca am Leuchtturm'] },
    { name: 'Morro Jable & Jandía', transfer: 'ca. 75 Min. ab Fuerteventura (FUE)', beach: 'Endloser, karibisch heller Atlantik-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 2 }, tips: ['Kilometerlange Strandspaziergänge bis zum Leuchtturm von Jandía', 'Frischen gegrillten Fisch direkt im alten Ortskern von Morro Jable essen', 'Geländewagen-Ausflug zum wilden Traumstrand Cofete'] },
    { name: 'Puerto de la Cruz', transfer: 'ca. 25 Min. ab Teneriffa Nord / 70 Min. Süd', beach: 'Schwarzer Vulkansand (Playa Jardín) & Meerwasser-Pools', price: 'Günstig', scores: { familien: 4, paare: 4, aktiv: 5, nachtleben: 3 }, tips: ['Die Meerwasser-Schwimmbäder Lago Martiánez besuchen', 'Durch das bunte Fischerviertel La Ranilla schlendern', 'Perfekter Ausgangspunkt für das grüne Orotava-Tal & den Loro Parque'] },
  ],
  andalusien: [
    { name: 'Novo Sancti Petri', transfer: 'ca. 45 Min. ab Jerez (XRY)', beach: '8 km breiter, goldener Atlantik-Sandstrand (La Barrosa)', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Sonnenuntergänge über dem offenen Atlantik an der Playa de la Barrosa', 'Tagesausflug in die älteste Hafenstadt Europas: Cádiz', 'Erstklassige Golf- und Strandresorts direkt in den Dünen'] },
    { name: 'Marbella', transfer: 'ca. 40 Min. ab Málaga (AGP)', beach: 'Gepflegte Sandstrände entlang der Goldenen Meile', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 3, nachtleben: 5 }, tips: ['Die blumengeschmückte Altstadt (Casco Antiguo) rund um den Orangenplatz entdecken', 'Yacht-Spotting im glamourösen Hafen Puerto Banús', 'Churros zum Frühstück auf der Plaza de los Naranjos'] },
    { name: 'Conil de la Frontera', transfer: 'ca. 55 Min. ab Jerez (XRY)', beach: 'Weite Dünenstrände & versteckte Klippenbuchten', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Authentische weiße Gassen und entspanntes Surfer-Flair genießen', 'Zur Ebbe in den malerischen Calas de Roche baden', 'Roten Thunfisch (Atún de Almadraba) in einer lokalen Taberna probieren'] },
    { name: 'Torremolinos', transfer: 'ca. 15 Min. ab Málaga (AGP)', beach: 'Langer Sandstrand mit lebhafter Chiringuito-Promenade', price: 'Günstig', scores: { familien: 4, paare: 3, aktiv: 3, nachtleben: 4 }, tips: ['Im alten Fischerviertel La Carihuela frische Sardinenspieße (Espetos) essen', 'Mit der S-Bahn in 20 Min. direkt ins Picasso-Museum nach Málaga', 'Kurzer Transfer vom Flughafen – perfekt auch für Kurztrips'] },
  ],
  kreta: [
    { name: 'Elounda', transfer: 'ca. 60 Min. ab Heraklion (HER)', beach: 'Geschützte türkise Lagunen & Hotelbuchten', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Per kleinem Fischerboot zur historischen Insel Spinalonga übersetzen', 'Abendessen in einer Fischtaverne direkt an der ruhigen Hafenpromenade', 'Perfekte Lage für 5*-Swim-Up- und Boutique-Resorts'] },
    { name: 'Chania', transfer: 'ca. 25 Min. ab Chania (CHQ)', beach: 'Feine Sandstrände westlich der Altstadt (Agia Marina)', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 4 }, tips: ['Abends am venezianischen Hafen mit Leuchtturm-Kulisse flanieren', 'Ausflug zu den Traumstränden Balos und Elafonissi früh morgens starten', 'Lokalen Bergkäse & Honig in den Gassen der Altstadt probieren'] },
    { name: 'Rethymno', transfer: 'ca. 65 Min. ab Heraklion (HER)', beach: '12 km langer, goldener Sandstrand direkt am Ort', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Sonnenuntergang von der venezianischen Festung Fortezza genießen', 'Durch die romantische Altstadt mit osmanischen & venezianischen Häusern schlendern', 'Ideal zentral gelegen für Ausflüge in den Westen und Süden Kretas'] },
    { name: 'Georgioupolis', transfer: 'ca. 45 Min. ab Chania (CHQ)', beach: '9 km langer, sehr flacher Familien-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Über den kleinen Steg zur weißen Kapelle Agios Nikolaos im Meer spazieren', 'Tretboot fahren auf dem nahen Süßwassersee Kournas (Schildkröten!)', 'Besonders beliebt bei deutschen Familien dank flachem Strand'] },
  ],
  rhodos: [
    { name: 'Lindos', transfer: 'ca. 55 Min. ab Rhodos (RHO)', beach: 'Windgeschützte Bilderbuch-Sandbucht & St.-Pauls-Bay', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Die Akropolis von Lindos direkt zur Öffnung um 8 Uhr besuchen', 'In der herzförmigen St. Paul’s Bay schwimmen & schnorcheln', 'Abendessen auf einer der berühmten Dachterrassen im weißen Dorf'] },
    { name: 'Kolymbia', transfer: 'ca. 35 Min. ab Rhodos (RHO)', beach: 'Zwei ruhige, flache Sand-/Kiesbuchten', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 2 }, tips: ['Durch die 2 km lange schattige Eukalyptusallee spazieren', 'Kurzer Abstecher zum goldenen Traumstrand Tsambika Beach', 'Perfekte Mitte zwischen Rhodos-Stadt und Lindos'] },
    { name: 'Faliraki', transfer: 'ca. 20 Min. ab Rhodos (RHO)', beach: '4 km breiter, feinsandiger Strand mit klarem Wasser', price: 'Günstig', scores: { familien: 5, paare: 3, aktiv: 4, nachtleben: 4 }, tips: ['Nur 5 Fahrminuten zur smaragdgrünen Anthony-Quinn-Bucht', 'Einer der größten Wasserparks Griechenlands direkt am Ort', 'Sehr kurzer Transfer vom Flughafen Rhodos'] },
    { name: 'Kallithea', transfer: 'ca. 20 Min. ab Rhodos (RHO)', beach: 'Fels- & Sandbuchten mit glasklarem Schnorchelwasser', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Die prachtvoll restaurierten historischen Thermen von Kallithea besuchen', 'Mit dem Bus in 15 Min. in die mittelalterliche Altstadt von Rhodos', 'Ideal für ruhige 5*-Adults-Only-Resorts'] },
  ],
  kos: [
    { name: 'Marmari', transfer: 'ca. 20 Min. ab Kos (KGS)', beach: 'Schneeweißer, feiner Dünen-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Fahrrad mieten und über den flachen Küstenradweg bis Kos-Stadt radeln', 'Am benachbarten Salzsee Alykes im Frühjahr Flamingos beobachten', 'Herrlich entspannte Strandbars mit Blick auf die Insel Pserimos'] },
    { name: 'Tigaki', transfer: 'ca. 20 Min. ab Kos (KGS)', beach: 'Flach abfallender, weißer Familien-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 3 }, tips: ['Perfekt für Familien mit Kleinkindern dank extrem flachem Einstieg', 'Sonnenuntergang mit Blick auf die Nachbarinsel Kalymnos', 'Kurzer Ausflug ins malerische Bergdorf Zia zum Abendessen'] },
    { name: 'Kardamena', transfer: 'ca. 15 Min. ab Kos (KGS)', beach: 'Langer Sandstrand an der windgeschützten Südküste', price: 'Günstig', scores: { familien: 4, paare: 3, aktiv: 4, nachtleben: 4 }, tips: ['Tagesboot direkt vom Hafen zur Vulkaninsel Nisyros nehmen', 'Sehr kurzer Flughafentransfer von nur 15 Minuten', 'Lebhafte Hafenpromenade mit vielen griechischen Tavernen'] },
    { name: 'Mastichari', transfer: 'ca. 12 Min. ab Kos (KGS)', beach: 'Karibisch heller, breiter Sandstrand mit Beachbars', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Nur 12 Min. ab Flughafen – perfekt ohne Transferstress', 'Direkte Fährverbindung zur Schwammtaucher-Insel Kalymnos', 'Authentische Fischtavernen direkt im Sand zum Sonnenuntergang'] },
  ],
  'tuerkische-riviera': [
    { name: 'Belek', transfer: 'ca. 35 Min. ab Antalya (AYT)', beach: 'Feiner, kilometerlanger Sandstrand mit Badestegen', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Europas Top-Adresse für 5*-Ultra-All-Inclusive-Flaggschiffe', 'Ausflug in den riesigen Themen- & Wasserpark The Land of Legends', 'Weltklasse-Golfplätze direkt im Pinienwald'] },
    { name: 'Antalya-Lara', transfer: 'ca. 20 Min. ab Antalya (AYT)', beach: 'Breiter, feiner Sandstrand direkt vor Themenresorts', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 3 }, tips: ['Kürzester Transfer ab Flughafen Antalya (nur 15–20 Min.)', 'Ausflug zu den spektakulären Düden-Wasserfällen, die ins Meer stürzen', 'Abends durch die historische Altstadt Kaleiçi in Antalya bummeln'] },
    { name: 'Kemer', transfer: 'ca. 55 Min. ab Antalya (AYT)', beach: 'Glasklares türkises Wasser am Kiesstrand vor Bergkulisse', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Mit der Olympos-Seilbahn auf den 2.365 m hohen Tahtalı-Gipfel fahren', 'Bootstour zu den versunkenen Ruinen von Phaselis & einsamen Buchten', 'Dank Kiesstrand extrem klares Wasser perfekt zum Schwimmen'] },
    { name: 'Tekirova', transfer: 'ca. 65 Min. ab Antalya (AYT)', beach: 'Traumhafte Pinienbucht am Fuße des Taurusgebirges', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 1 }, tips: ['Exklusive grüne Resort-Bucht mit glasklarem Wasser', 'Kurzer Ausflug zur antiken Hafenstadt Phaselis', 'Besonders ruhig und beliebt bei Familien & Ruhesuchenden'] },
  ],
  aegaeis: [
    { name: 'Bodrum', transfer: 'ca. 35 Min. ab Bodrum (BJV)', beach: 'Piniengrüne Buchten & stylische Beach-Piers', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 4, nachtleben: 5 }, tips: ['Das Kastell St. Peter und die schicke Marina besuchen', 'Per Gulet-Holzsegler zu den türkisen Buchten der Halbinsel segeln', 'Sundowner-Drinks in einem Beachclub in Türkbükü oder Yalıkavak'] },
    { name: 'Marmaris', transfer: 'ca. 90 Min. ab Dalaman (DLM)', beach: 'Lange geschützte Bucht umrahmt von Pinienbergen', price: 'Mittel', scores: { familien: 4, paare: 4, aktiv: 5, nachtleben: 4 }, tips: ['Bootstour zur Kleopatra-Insel (Sedir) mit einzigartigem Muschelsand', 'Tagesausflug mit der Fähre auf die griechische Insel Rhodos', 'Abends entlang der palmenbestandenen Hafenpromenade spazieren'] },
    { name: 'Kusadasi', transfer: 'ca. 65 Min. ab Izmir (ADB)', beach: 'Goldene Sandstrände (Ladies Beach & Long Beach)', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 3 }, tips: ['Nur 20 Minuten bis zur weltberühmten antiken Stadt Ephesos', 'Riesige Wasserparks direkt vor den Toren der Stadt', 'Sonnenuntergang an der Taubeninsel (Güvercinada) genießen'] },
    { name: 'Turgutreis', transfer: 'ca. 50 Min. ab Bodrum (BJV)', beach: 'Feiner Sandstrand mit Blick auf die Insel Kos', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Berühmt für die spektakulärsten Sonnenuntergänge der Bodrum-Halbinsel', 'Samstags über den großen lokalen Basar schlendern', 'Gepflegte D-Marin Marina mit gemütlichen Cafés'] },
  ],
  'side-alanya': [
    { name: 'Side & Evrenseki', transfer: 'ca. 55 Min. ab Antalya (AYT)', beach: 'Extrem flacher, puderfeiner Familien-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 3 }, tips: ['Zum Sonnenuntergang den antiken Apollon-Tempel direkt am Meer besuchen', 'Spaziergang über die lange, gepflegte Strandpromenade von Evrenseki', 'Kurzer Ausflug zu den grünen Manavgat-Wasserfällen'] },
    { name: 'Colakli', transfer: 'ca. 50 Min. ab Antalya (AYT)', beach: 'Sehr breiter, feinsandiger Strand mit viel Platz', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 2 }, tips: ['Hervorragendes Preis-Leistungs-Verhältnis für 5*-Familien-Aquaparks', 'Mit dem Dolmuş für ca. 2 € in 15 Min. nach Side-Altstadt fahren', 'Perfekt zum entspannten Strandurlaub mit Kindern'] },
    { name: 'Alanya', transfer: 'ca. 110 Min. ab Antalya / 40 Min. Gazipaşa', beach: 'Berühmter Kleopatra-Strand mit goldgelbem Sand', price: 'Günstig', scores: { familien: 4, paare: 4, aktiv: 4, nachtleben: 5 }, tips: ['Mit der Seilbahn hoch zum imposanten Burgberg von Alanya fahren', 'Abstecher in die kühle Tropfsteinhöhle Damlataş direkt am Strand', 'Sehr günstige 4*- & 5*-Deals ganzjährig'] },
    { name: 'Kumköy', transfer: 'ca. 55 Min. ab Antalya (AYT)', beach: 'Goldgelber, flach abfallender Sandstrand direkt vor 5*-Resorts', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 3 }, tips: ['Nur 4 km westlich der Altstadt von Side – perfekt zu Fuß am Strand entlang', 'Zahlreiche erstklassige 5*-All-Inclusive-Familienresorts', 'Große Einkaufsmeile direkt hinter der Hotelzone'] },
  ],
  hurghada: [
    { name: 'Makadi Bay', transfer: 'ca. 35 Min. ab Hurghada (HRG)', beach: 'Geschützte Sandbucht mit buntem Korallen-Hausriff', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Schnorchelmaske einpacken – das Hausriff beginnt direkt am Hotelsteg', 'Besonders gepflegte, verkehrsarme Resort-Bucht', 'Top-Wahl für Familien & Winterflucht mit beheizten Pools'] },
    { name: 'Sahl Hasheesh', transfer: 'ca. 25 Min. ab Hurghada (HRG)', beach: '12 km langer, feiner Sandstrand mit luxuriöser Promenade', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Am Abend über die beleuchtete Strandpromenade und die „Sunken City“ flanieren', 'Exklusive 5*-Adults-Only- und Luxusresorts direkt am Riff', 'Per E-Golfcart die gesamte Bucht erkunden'] },
    { name: 'El Gouna', transfer: 'ca. 35 Min. ab Hurghada (HRG)', beach: 'Türkise künstliche Lagunen & Kitesurf-Strände', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 4 }, tips: ['Das „Venedig Ägyptens“ per günstigem Tuk-Tuk erkunden', 'Abendessen an der stilvollen Abu Tig Marina', 'Europas beliebtester Winter-Hotspot für Kitesurfer'] },
    { name: 'Soma Bay', transfer: 'ca. 45 Min. ab Hurghada (HRG)', beach: 'Puderweißer Halbinsel-Strand & glasklares Hausriff', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Über den 420 m langen Steg direkt ans spektakuläre Außenriff schnorcheln', 'Ruhige, exklusive Halbinsel ohne Straßenlärm', 'Weltklasse-Thalasso-Spa & Kitesurf-Lagune'] },
  ],
  'marsa-alam': [
    { name: 'Port Ghalib', transfer: 'ca. 15 Min. ab Marsa Alam (RMF)', beach: 'Korallenstrand & riesige Salzwasser-Lagunen', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Nur 15 Minuten ab Flughafen – perfekt ohne langen Bustransfer', 'Abends gemütlich an der gepflegten Yachthafen-Promenade bummeln', 'Tages-Bootstouren zum berühmten Delfinriff Sataya starten hier'] },
    { name: 'Abu Dabbab', transfer: 'ca. 35 Min. ab Marsa Alam (RMF)', beach: 'Flacher Sand-Einstieg direkt in die Schildkröten-Bucht', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Früh morgens schnorcheln – höchste Chance auf riesige Meeresschildkröten!', 'Mit etwas Glück sogar den seltenen Dugong (Seekuh) entdecken', 'Kein Steg nötig dank sanftem Sandeinstieg'] },
    { name: 'Madinat Coraya', transfer: 'ca. 10 Min. ab Marsa Alam (RMF)', beach: 'Windgeschützte Naturbucht mit erstklassigem Hausriff', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Nur 10 Minuten vom Flughafen entfernt – extrem entspannte Anreise', 'Auch bei stärkerem Wind dank geschützter Bucht super schnorchelbar', 'Top 5*-Adults-Only- und Familien-Resorts unter deutscher Leitung'] },
  ],
  'sharm-el-sheikh': [
    { name: 'Sharks Bay', transfer: 'ca. 15 Min. ab Sharm El Sheikh (SSH)', beach: 'Korallenbucht mit Steg & Blick auf die Insel Tiran', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Abends am Soho Square mit Restaurants, Brunnen-Show & Eisbar bummeln', 'Schnorcheln direkt an steil abfallenden, extrem bunten Korallenwänden', 'Nur 10–15 Minuten Transfer ab Flughafen'] },
    { name: 'Naama Bay', transfer: 'ca. 20 Min. ab Sharm El Sheikh (SSH)', beach: 'Flach abfallende, windgeschützte Sandbucht', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 4 }, tips: ['Einer der wenigen Natur-Sandstrände ohne Riffdach-Einstieg in Sharm', 'Lebendige Uferpromenade mit Cafés und Shisha-Lounges', 'Perfekt für Winter-Badeurlaub bei angenehmen 25 °C'] },
    { name: 'Nabq Bay', transfer: 'ca. 20 Min. ab Sharm El Sheikh (SSH)', beach: 'Weitläufige Strände mit langen Stegen & Aquaparks', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Großzügige 5*-All-Inclusive-Anlagen zu besonders attraktiven Preisen', 'Kurzer Ausflug in den Mangroven-Nationalpark Nabq', 'Große Wasserparks perfekt für Familien'] },
  ],
  sardinien: [
    { name: 'Baja Sardinia & Costa Smeralda', transfer: 'ca. 40 Min. ab Olbia (OLB)', beach: 'Smaragdgrüne Granitbuchten & weißer Sand', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Per Schlauchboot den Nationalpark La Maddalena auf eigene Faust erkunden', 'Aperitivo zum Sonnenuntergang auf der Piazzetta von Baja Sardinia', 'Im Mai/Juni & September bis zu 45 % günstiger als im August'] },
    { name: 'San Teodoro', transfer: 'ca. 25 Min. ab Olbia (OLB)', beach: 'Puderzuckerweißer Traumstrand La Cinta (3 km)', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Früh morgens zum karibischen Traumstrand Cala Brandinchi („Tahiti“) fahren', 'Abends über den lebhaften Kunsthandwerks-Nachtmarkt schlendern', 'In der Lagune hinter La Cinta rosa Flamingos entdecken'] },
    { name: 'Villasimius', transfer: 'ca. 55 Min. ab Cagliari (CAG)', beach: 'Kristallklare Traumstrände wie Porto Giunco', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Vom alten Aragoneser-Turm den Blick über zwei türkise Meere genießen', 'Schnorcheln im Meeresschutzgebiet Capo Carbonara', 'Authentische sardische Küche mit frischem Fisch & Culurgiones'] },
    { name: 'Alghero', transfer: 'ca. 15 Min. ab Alghero (AHO)', beach: 'Pinienbestandener weißer Sandstrand Maria Pia', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Abendspaziergang entlang der katalanisch geprägten Stadtmauer am Meer', 'Bootstour zur spektakulären Tropfsteinhöhle Grotta di Nettuno am Capo Caccia', 'Kurzer Transfer und romantische Altstadtgassen'] },
  ],
  sizilien: [
    { name: 'Taormina & Giardini Naxos', transfer: 'ca. 55 Min. ab Catania (CTA)', beach: 'Malerische Kieselbucht Isola Bella & Sandbucht Naxos', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Das antike griechische Theater mit rauchendem Ätna im Hintergrund besuchen', 'Mit der Seilbahn direkt hinunter zur Trauminsel Isola Bella fahren', 'Frische Granita con Brioche zum Frühstück genießen'] },
    { name: 'Cefalù', transfer: 'ca. 75 Min. ab Palermo (PMO)', beach: 'Goldener Sandstrand direkt vor mittelalterlicher Altstadt', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Aufstieg auf den Hausberg La Rocca für den besten Fotoblick Siziliens', 'Baden direkt vor der Kulisse des normannischen Doms (UNESCO)', 'Abends einen Aperitivo direkt auf den Felsen am Meer trinken'] },
    { name: 'San Vito Lo Capo', transfer: 'ca. 70 Min. ab Palermo (PMO)', beach: 'Karibisch weißer Sandstrand vor markantem Berg Monte Monaco', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Wanderung durch das unberührte Küsten-Naturreservat Zingaro mit Traumbuchten', 'Das lokale Spezialgericht Fisch-Couscous probieren', 'Wärmstes Wasser Siziliens oft bis Ende Oktober'] },
    { name: 'Syrakus (Ortigia)', transfer: 'ca. 50 Min. ab Catania (CTA)', beach: 'Weiße Badebucht Fontane Bianche & Sonnenplateaus auf Ortigia', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Durch die zauberhafte Barock-Altstadtinsel Ortigia schlendern', 'Morgens den bunten Straßenmarkt mit Pistazien & Käse besuchen', 'Das antike griechische Theater & Ohr des Dionysios besichtigen'] },
  ],
  'gardasee-adria': [
    { name: 'Limone sul Garda', transfer: 'ca. 75 Min. ab Verona / Auto', beach: 'Kieselstrände & spektakulärer Steilwand-Radweg', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Über den spektakulären, am Fels schwebenden Rad- und Fußweg spazieren', 'Zitronengarten Limonaia del Castel besuchen', 'Per Fähre in 20 Min. hinüber nach Malcesine & auf den Monte Baldo'] },
    { name: 'Sirmione', transfer: 'ca. 35 Min. ab Verona (VRN)', beach: 'Flache Kalksteinplatten (Jamaica Beach) & Thermalquellen', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 3 }, tips: ['Früh morgens durch die Wasserburg in die autofreie Altstadt laufen', 'Am berühmten Jamaica Beach im türkisblauen See baden', 'Legendäres italienisches Gelato in der Altstadt probieren'] },
    { name: 'Lido di Jesolo', transfer: 'ca. 35 Min. ab Venedig (VCE)', beach: '15 km breiter, extrem flacher Familien-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 3, aktiv: 4, nachtleben: 4 }, tips: ['Per Schiff ab Punta Sabbioni in 35 Min. direkt zum Markusplatz nach Venedig', 'Deutschlands & Italiens Familien-Favorit mit Caribe Bay Wasserpark', 'Abends über Europas längste autofreie Einkaufsstraße flanieren'] },
  ],
  algarve: [
    { name: 'Albufeira & Falésia', transfer: 'ca. 35 Min. ab Faro (FAO)', beach: '6 km rot-goldene Steilküste Praia da Falésia', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 5 }, tips: ['Spaziergang oben auf den roten Klippen der Praia da Falésia zum Sonnenuntergang', 'Bootstour ab Marina zur weltberühmten Felsgrotte von Benagil', 'Ruhige 5*-Resorts im grünen Osten (Olhos de Água)'] },
    { name: 'Lagos', transfer: 'ca. 60 Min. ab Faro (FAO)', beach: 'Goldene Felsbuchten (Praia Dona Ana & Camilo)', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 4 }, tips: ['Kajak-Tour durch die spektakulären Felsbögen der Ponta da Piedade', 'Über die Holztreppe hinunter zur Traumbucht Praia do Camilo', 'Charmante Altstadt mit erstklassigen Cafés und Surf-Flair'] },
    { name: 'Tavira', transfer: 'ca. 35 Min. ab Faro (FAO)', beach: 'Kilometerlange autofreie Sandinsel Ilha de Tavira', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Per kleiner Fähre auf die ruhige Düneninsel Ilha de Tavira übersetzen', 'Authentisches Portugal ohne Hochhäuser und Massentourismus', 'Römische Brücke & Salinen mit Flamingos erkunden'] },
    { name: 'Carvoeiro', transfer: 'ca. 45 Min. ab Faro (FAO)', beach: 'Malerische weiße Fischerdorf-Bucht zwischen Ockerfelsen', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Über den spektakulären Holzsteg Algar Seco Boardwalk wandern', 'Startpunkt des weltberühmten Seven Hanging Valleys Küstenwanderwegs', 'Nur 10 Min. bis zur berühmten Benagil-Grotte'] },
  ],
  madeira: [
    { name: 'Funchal', transfer: 'ca. 20 Min. ab Funchal (FNC)', beach: 'Meerwasser-Freibäder & elegante Hotel-Badeterrassen', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 4 }, tips: ['Mit der Seilbahn hinauf zum Tropengarten Monte & per Korbschlitten zurück', 'Exotische Früchte in der Markthalle Mercado dos Lavradores probieren', 'Abends durch die bemalte Altstadt-Gasse Rua de Santa Maria schlendern'] },
    { name: 'Caniço de Baixo', transfer: 'ca. 15 Min. ab Funchal (FNC)', beach: 'Glasklares Meeresschutzgebiet Garajau zum Schnorcheln', price: 'Mittel', scores: { familien: 3, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Nur 15 Minuten ab Flughafen & 15 Minuten bis Funchal', 'Direkt im Unterwasser-Naturschutzgebiet schnorcheln & tauchen', 'Ruhige, sonnige Südostlage mit top Wellnesshotels'] },
    { name: 'Calheta', transfer: 'ca. 45 Min. ab Funchal (FNC)', beach: 'Einer der wenigen goldenen Sandstrände Madeiras', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 2 }, tips: ['Sonnenverwöhnteste Ecke Madeiras an der Südwestküste', 'Perfekter Startpunkt für die berühmte 25-Fontes-Levada-Wanderung', 'Die historische Rum-Destillerie Engenhos da Calheta besuchen'] },
  ],
  'lissabon-kueste': [
    { name: 'Cascais', transfer: 'ca. 35 Min. ab Lissabon (LIS)', beach: 'Gepflegte Stadtbuchten & wilder Surferstrand Guincho', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Mit dem Küstenzug in 35 Min. entspannt ins Zentrum von Lissabon fahren', 'Fahrradtour hinaus zur dramatischen Felsformation Boca do Inferno', 'Märchenschlösser von Sintra nur 20 Fahrminuten entfernt'] },
    { name: 'Estoril', transfer: 'ca. 30 Min. ab Lissabon (LIS)', beach: 'Geschützter Sandstrand Tamariz mit Promenade bis Cascais', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 3 }, tips: ['Über die 3 km lange Uferpromenade direkt nach Cascais spazieren', 'Historisches Grandhotel-Flair & elegante Gärten genießen', 'Top-Kombi aus Städtetrip Lissabon und Badeurlaub'] },
    { name: 'Sesimbra', transfer: 'ca. 45 Min. ab Lissabon (LIS)', beach: 'Ruhige, von grünen Bergen geschützte Sandbucht', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Eines der besten Fisch- und Meeresfrüchte-Ziele Portugals', 'Ausflug zu den karibischen Buchten des Naturparks Arrábida', 'Geheimtipp deutlich ruhiger als Cascais'] },
  ],
  phuket: [
    { name: 'Bang Tao Beach', transfer: 'ca. 30 Min. ab Phuket (HKT)', beach: '6 km langer, ruhiger Palmen-Sandstrand', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Entspannte Beachclubs am Südende & ruhige Luxusresorts im Norden', 'Freitags den Boat Avenue Nachtmarkt mit genialem Streetfood besuchen', 'Perfekte Balance aus Ruhe, Komfort & Infrastruktur'] },
    { name: 'Kata Noi & Kata', transfer: 'ca. 55 Min. ab Phuket (HKT)', beach: 'Puderfeiner Sand & kristallklares Wasser in Postkarten-Bucht', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Vom Karon Viewpoint über alle drei Westküsten-Buchten blicken', 'Schnorcheln an den Felsen am Südende der Kata Noi Bucht', 'Deutlich entspannter und schöner als Patong'] },
    { name: 'Kamala Beach', transfer: 'ca. 40 Min. ab Phuket (HKT)', beach: 'Geschützte, ruhige Sandbucht mit Palmen', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Sonnenuntergang direkt mit den Füßen im Sand in einem Strandrestaurant', 'Ruhige, familiäre Atmosphäre mit erstklassigen Beachfront-Resorts', 'Nur 15 Minuten zum berühmten Cafe del Mar & Surin Beach'] },
    { name: 'Mai Khao Beach', transfer: 'ca. 15 Min. ab Phuket (HKT)', beach: '11 km langer, unberührter Nationalpark-Sandstrand', price: 'Luxus', scores: { familien: 5, paare: 5, aktiv: 3, nachtleben: 1 }, tips: ['Nur 15 Minuten ab Flughafen – exklusive 5*-Resorts mitten im Sirinat-Nationalpark', 'Kult-Fotospot: Flugzeuge beim tiefen Landeanflug über dem türkisen Meer beobachten', 'Absolute Ruhe fernab vom Trubel'] },
  ],
  'khao-lak': [
    { name: 'Khuk Khak Beach', transfer: 'ca. 75 Min. ab Phuket (HKT)', beach: 'Endloser, naturbelassener goldener Palmenstrand', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 1 }, tips: ['Kilometerlange Strandspaziergänge fast ganz für sich allein', 'Günstige Thai-Massagen direkt unter Palmen am Strand', 'Traumhafte 5*-Resorts mit riesigen Lagunenpools'] },
    { name: 'Bang Niang', transfer: 'ca. 70 Min. ab Phuket (HKT)', beach: 'Langer Sandstrand mit charmanten lokalen Strandbars', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 3 }, tips: ['Den berühmten Bang Niang Night Market (Mo/Mi/Do/Sa) nicht verpassen!', 'Perfekte Auswahl an authentischen Thai-Restaurants zu Mini-Preisen', 'Ausflüge zum Khao-Sok-Nationalpark & den Similan Islands starten direkt vor der Tür'] },
    { name: 'Pak Weep Beach', transfer: 'ca. 85 Min. ab Phuket (HKT)', beach: 'Feinster heller Sand & tropische Kokospalmen-Kulisse', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 1 }, tips: ['Einer der fotogensten Strände ganz Khao Laks', 'Ideal für ruhige Pool-Villen und romantische Auszeiten', 'Unbedingt frische Kokosnuss in einer der kleinen Bambushütten trinken'] },
  ],
  'koh-samui': [
    { name: 'Bophut', transfer: 'ca. 15 Min. ab Koh Samui (USM)', beach: 'Ruhiger Palmenstrand mit Blick auf Koh Phangan', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 3 }, tips: ['Im historischen Fisherman’s Village über den abendlichen Walking-Street-Markt bummeln', 'Stilvolle Beach-Lounges mit Feuer-Shows am Abend', 'Nur 15 Minuten Transfer vom tropischen Flughafen Samui'] },
    { name: 'Choeng Mon', transfer: 'ca. 15 Min. ab Koh Samui (USM)', beach: 'Geschützte, weiße Sandbucht mit flachem Wasser', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Bei Ebbe zu Fuß zur kleinen vorgelagerten Insel Koh Fan Noi spazieren', 'Perfekt für luxuriöse Boutique-Villen & ruhigen Badeurlaub', 'Nur 10 Min. bis zum berühmten Big Buddha Tempel'] },
    { name: 'Lamai Beach', transfer: 'ca. 25 Min. ab Koh Samui (USM)', beach: '4 km langer, feiner Sandstrand mit tiefem Schwimmwasser', price: 'Mittel', scores: { familien: 4, paare: 4, aktiv: 4, nachtleben: 4 }, tips: ['Die kuriosen Hin Ta & Hin Yai Felsen am Südende besuchen', 'Sonntags über den bunten Lamai Night Market schlendern', 'Gute Mischung aus Entspannung, Restaurants & fairen Hotelpreisen'] },
  ],
  'nord-male-atoll': [
    { name: 'Kurumba & Süd-Nord-Malé', transfer: 'ca. 15 Min. Speedboot ab Malé (MLE)', beach: 'Puderweißer Korallensand & türkise Hausriff-Lagune', price: 'Luxus', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Schnellste Anreise der Malediven – 15 Min. nach Landung bereits am Strand!', 'Kein teurer Wasserflugzeug-Zuschlag', 'Tägliches Schnorcheln mit Baby-Riffhaien direkt am Strand'] },
    { name: 'Meeru & Ost-Riff', transfer: 'ca. 50 Min. Speedboot ab Malé (MLE)', beach: '1,5 km schneeweißer Sand & riesige türkise Lagune', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Separater Adults-Only-Inselteil und eigener Familienbereich', 'Sonnenuntergangs-Bootstour mit wilden Spinner-Delfinen', 'Hervorragendes Preis-Leistungs-Verhältnis für All-Inclusive-Malediven'] },
    { name: 'Helengeli & Nord-Außenriff', transfer: 'ca. 50 Min. Speedboot ab Malé (MLE)', beach: 'Barfuß-Koralleninsel direkt am fischreichen Außenriff', price: 'Luxus', scores: { familien: 3, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Weltklasse-Hausriff nur wenige Flossenschläge vom Strand entfernt', 'Perfekt für leidenschaftliche Schnorchler & Taucher', 'All-Inclusive-Konzepte inkl. Schnorchelausrüstung & Ausflügen'] },
  ],
  'sued-ari-atoll': [
    { name: 'Dhigurah & Südspitze', transfer: 'ca. 25 Min. Wasserflugzeug ab Malé', beach: '3 km lange, strahlend weiße Sandbank', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Einer der wenigen Orte weltweit mit ganzjährigen Walhai-Sichtungen!', 'Barfuß über die endlose weiße Sandspitze in den Sonnenuntergang laufen', 'Spektakulärer Panoramablick beim Anflug im Wasserflugzeug'] },
    { name: 'Vilamendhoo & Ost-Atoll', transfer: 'ca. 25 Min. Wasserflugzeug ab Malé', beach: 'Rundum-Koralleninsel mit spektakulärem Hausriff', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Perfekte Kombi aus Strandvillen & Jacuzzi-Wasservillen', 'Zehn markierte Riff-Einstiege rund um die gesamte Insel', 'Manta-Point per Ausflugsboot leicht erreichbar'] },
    { name: 'Nalaguraidhoo Lagune', transfer: 'ca. 30 Min. Inlandsflug + Boot', beach: 'Weitläufige, seichte türkise Traumlagune', price: 'Gehoben', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Großzügige Barfuß-Insel – Fahrräder stehen für Erkundungen bereit', 'Ideal für Malediven-Einsteiger & Familien mit Kindern', 'Abendliche Stachelrochen-Beobachtung am Steg'] },
  ],
  'baa-atoll': [
    { name: 'Hanifaru Bay Umgebung', transfer: 'ca. 35 Min. Wasserflugzeug ab Malé', beach: 'Unberührte UNESCO-Biosphären-Korallenstrände', price: 'Luxus', scores: { familien: 3, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Von Juni bis Oktober sammeln sich in der Hanifaru Bay Dutzende Mantarochen!', 'Höchste Riff-Biodiversität der gesamten Malediven', 'Exklusive Barfuß-Luxusresorts mit viel Privatsphäre'] },
    { name: 'Dharavandhoo & Zentral-Baa', transfer: 'ca. 25 Min. Inlandsflug + 10 Min. Boot', beach: 'Schneeweiße Koralleninseln mit intakten Riffen', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Schnelle Anreise über den lokalen Inlandsflughafen Dharavandhoo', 'Traumhafte Sandbank-Picknicks mitten im Indischen Ozean', 'Ideal für Honeymooner & Ruhesuchende'] },
    { name: 'Kihaadhoo & Süd-Baa', transfer: 'ca. 30 Min. Wasserflugzeug ab Malé', beach: 'Üppig grüne Palmeninseln mit breiter Lagune', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 1 }, tips: ['Sehr attraktive All-Inclusive-Angebote für das exklusive Baa-Atoll', 'Wunderschöne Sonnenuntergangs-Wasservillen', 'Schnorchel-Safaris mit Meeresbiologen direkt ab Resort'] },
  ],
  'punta-cana': [
    { name: 'Playa Bávaro', transfer: 'ca. 25 Min. ab Punta Cana (PUJ)', beach: 'Endloser schneeweißer Palmenstrand am Korallenriff', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Das Herzstück von Punta Cana mit weltberühmter Palmenkulisse', 'Katamaran-Ausflug zur natürlichen Sandbank „Piscina Natural“', 'Riesige Auswahl an 24h-Ultra-All-Inclusive-Resorts'] },
    { name: 'Cap Cana', transfer: 'ca. 15 Min. ab Punta Cana (PUJ)', beach: 'Exklusiver, ruhiger Juanillo-Traumstrand', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Gehobene Privat-Enklave mit erstklassigen 5*-Adults-Only-Resorts', 'Schwimmen in der smaragdgrünen Cenote Hoyo Azul im Scape Park', 'Nur 15 Minuten ab Flughafen Punta Cana'] },
    { name: 'Uvero Alto', transfer: 'ca. 45 Min. ab Punta Cana (PUJ)', beach: 'Weitläufiger, naturbelassener goldener Palmenstrand', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Deutlich ruhiger und weniger bebaut als Bávaro', 'Tolle moderne Familienresorts mit großen Wasserparks', 'Perfekt für lange Strandspaziergänge unter Kokospalmen'] },
    { name: 'Playa Macao', transfer: 'ca. 35 Min. ab Punta Cana (PUJ)', beach: 'Naturbelassener Surf- & Palmenstrand ohne Bettenburgen', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Von der UNESCO zu einem der schönsten Strände der Karibik gekürt', 'Beliebter Spot für Anfänger-Surfkurse und Buggy-Touren', 'Neueste Generation an 5*-All-Inclusive-Resorts direkt am Naturstrand'] },
  ],
  bayahibe: [
    { name: 'Playa Dominicus', transfer: 'ca. 50 Min. ab Punta Cana (PUJ)', beach: 'Spiegelglattes, kristallklares Karibisches Meer (Blaue Flagge)', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Kein Seegras, kaum Wellen – echtes karibisches Badewannen-Gefühl!', 'Der ikonische rot-weiß gestreifte Leuchtturm direkt am Strand', 'Sonnenuntergänge direkt über dem Meer'] },
    { name: 'Bayahibe Dorf', transfer: 'ca. 50 Min. ab Punta Cana (PUJ)', beach: 'Malerischer Fischerhafen & kleine Palmenbuchten', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Direkter Startpunkt für Speedboot- & Katamaran-Touren zur Isla Saona', 'Abends authentische karibische Fischrestaurants direkt am Wasser', 'Ausflug in den Nationalpark Cotubanamá mit Süßwasser-Höhlen'] },
    { name: 'La Romana Küste', transfer: 'ca. 55 Min. ab Punta Cana (PUJ)', beach: 'Gepflegte Privatstrände & türkises Karibikwasser', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Das mittelalterlich anmutende Künstlerdorf Altos de Chavón besuchen', 'Schnorchelausflug zur unbewohnten Koralleninsel Isla Catalina', 'Ruhige, hochwertige All-Inclusive-Clubs'] },
  ],
  'puerto-plata': [
    { name: 'Playa Dorada', transfer: 'ca. 20 Min. ab Puerto Plata (POP)', beach: 'Goldener Sandstrand vor grüner Bergkulisse', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 3 }, tips: ['Gepflegte Resort-Zone mit Golfplatz & kurzem Flughafentransfer', 'Mit der einzigen Seilbahn der Karibik auf den Hausberg Pico Isabel de Torres', 'Top-Karibik-Schnäppchen deutlich günstiger als Punta Cana'] },
    { name: 'Cabarete', transfer: 'ca. 30 Min. ab Puerto Plata (POP)', beach: 'Langer Surf- & Kitesurf-Strand mit lässigen Beachbars', price: 'Günstig', scores: { familien: 3, paare: 5, aktiv: 5, nachtleben: 4 }, tips: ['Weltberühmtes Kitesurf-Mekka mit coolem Boho-Lifestyle', 'Abendessen direkt im Sand mit Live-Musik', 'Ausflug in die grüne Lagune El Choco mit Höhlen'] },
    { name: 'Sosúa', transfer: 'ca. 15 Min. ab Puerto Plata (POP)', beach: 'Halbmondförmige, windgeschützte Schnorchelbucht', price: 'Günstig', scores: { familien: 4, paare: 4, aktiv: 4, nachtleben: 4 }, tips: ['Glasklares, ruhiges Wasser ideal zum Schnorcheln direkt vom Strand', 'Kurzer Ausflug zu den 27 Wasserfällen von Damajagua', 'Lebendige kleine Bucht mit farbenfrohen Strandbuden'] },
  ],
  istrien: [
    { name: 'Rovinj', transfer: 'ca. 40 Min. ab Pula (PUY) / Auto', beach: 'Pinienbuchten (Goldenes Kap) & Fels-/Kiesstrände', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Zum Sonnenuntergang durch die romantische Altstadt zur Kirche St. Euphemia', 'Fahrradtour durch den schattigen Waldpark Zlatni Rt (Goldenes Kap)', 'Trüffel-Pasta und Malvazija-Wein in einer Konoba genießen'] },
    { name: 'Poreč', transfer: 'ca. 45 Min. ab Pula (PUY) / Auto', beach: 'Gepflegte Kiesbuchten & Pinien-Liegewiesen (Blaue Flagge)', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 3 }, tips: ['Die UNESCO-geschützte Euphrasius-Basilika in der Altstadt besichtigen', 'Spaß für Kinder im riesigen Wasserpark Aquacolors Poreč', 'Per kleinem Taxiboot auf die vorgelagerte autofreie Insel Sveti Nikola'] },
    { name: 'Umag', transfer: 'ca. 60 Min. ab Pula / Triest / Auto', beach: 'Flache Familienbuchten & kleine Sandabschnitte', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 2 }, tips: ['Schnellste Anreise aus Deutschland & Österreich', 'Perfekt für Familien- und Aktivurlaub (Tennis & Radfahren)', 'Ausflug ins malerische Künstlerdorf Grožnjan im Hinterland'] },
    { name: 'Medulin', transfer: 'ca. 15 Min. ab Pula (PUY)', beach: '1 km langer, flacher Sandstrand Bijeca', price: 'Günstig', scores: { familien: 5, paare: 3, aktiv: 4, nachtleben: 3 }, tips: ['Einer der seltenen echten Sandstrände Istriens – top für Kleinkinder!', 'Nur 15 Minuten zum imposanten römischen Amphitheater in Pula', 'Tagesausflug an das wilde Natur-Kap Kamenjak mit Klippensprüngen'] },
  ],
  dalmatien: [
    { name: 'Makarska', transfer: 'ca. 75 Min. ab Split (SPU)', beach: 'Schneeweiße Feinkies-Traumbuchten unter dem Biokovo-Gebirge', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Über den gläsernen Skywalk Biokovo in 1.228 m Höhe spazieren', 'Im kristallklaren Wasser am Traumstrand Punta Rata in Brela baden', 'Per Fähre in 50 Min. auf die Insel Brač übersetzen'] },
    { name: 'Bol (Insel Brač)', transfer: 'ca. 90 Min. inkl. Fähre ab Split', beach: 'Weltberühmtes Goldenes Horn (Zlatni Rat)', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Früh morgens zum berühmten Kies-Horn Zlatni Rat für leere Fotomotive', 'Wanderung auf den Vidova Gora – höchster Inselgipfel der Adria', 'Top-Revier für Wind- & Kitesurfer'] },
    { name: 'Dubrovnik', transfer: 'ca. 25 Min. ab Dubrovnik (DBV)', beach: 'Spektakuläre Stadtbuchten (Banje Beach) & Insel Lokrum', price: 'Luxus', scores: { familien: 3, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Spaziergang über die weltberühmte Stadtmauer direkt um 8 Uhr morgens', 'Per Seilbahn auf den Berg Srđ zum schönsten Sonnenuntergang Dalmatiens', 'Kurze Bootsfahrt auf die autofreie Pfauen-Insel Lokrum'] },
    { name: 'Zadar', transfer: 'ca. 20 Min. ab Zadar (ZAD)', beach: 'Gepflegte Kiesbuchten & Sandstrand im nahen Nin', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Dem Klang der einzigartigen Meeresorgel beim Sonnenuntergang lauschen', 'Tagesausflug zu den türkisen Krka-Wasserfällen oder Kornati-Inseln', 'Flache Sandlagune im nur 15 Min. entfernten Königsstädtchen Nin'] },
  ],
  'kvarner-bucht': [
    { name: 'Opatija', transfer: 'ca. 45 Min. ab Rijeka (RJK) / Auto', beach: 'Elegante Badeplateaus & gepflegte kleine Buchten', price: 'Gehoben', scores: { familien: 3, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Über die 12 km lange Kaiser-Promenade Lungomare direkt am Meer flanieren', 'Kaffeehaus-Kultur in historischen K.-u.-k.-Grandhotels genießen', 'Perfekt für stilvollen Wellness- & Paarurlaub'] },
    { name: 'Lopar (Insel Rab)', transfer: 'ca. 90 Min. ab Rijeka inkl. Fähre', beach: '1,5 km langer, extrem flacher Paradies-Sandstrand (Rajska Plaža)', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Kroatiens berühmtester Sandstrand – 100 m weit knietiefes Wasser!', 'Die mittelalterliche Altstadt von Rab mit ihren vier Glockentürmen besuchen', 'Bootstour zu den einsamen Sandbuchten im Norden der Insel'] },
    { name: 'Baška (Insel Krk)', transfer: 'ca. 45 Min. ab Rijeka (RJK) / Auto', beach: '2 km langer, halbmondförmiger Feinkies-Traumstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 3 }, tips: ['Ohne Fähre direkt über die Krk-Brücke erreichbar', 'Traumhafte Küstenwanderung auf das Mondplateau über Baška', 'Ausflug ins Winzerdorf Vrbnik für ein Glas Žlahtina-Weißwein'] },
  ],
  tirol: [
    { name: 'Mayrhofen (Zillertal)', transfer: 'ca. 60 Min. ab Innsbruck / Auto', beach: 'Bergseen, Erlebnisbad & 5*-Infinity-Spa-Pools', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 4 }, tips: ['Mit der Penkenbahn oder Ahornbahn direkt in die hochalpine Wanderwelt', 'Ausflug zum spektakulären Schlegeis-Stausee & zur Olpererhütte', 'Ganzjähriges Top-Ziel für Wellness, Wandern & Ski'] },
    { name: 'Pertisau am Achensee', transfer: 'ca. 45 Min. ab Innsbruck / 90 Min. München', beach: 'Glasklarer „Fjord der Alpen“ mit Badebuchten', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Mit dem historischen Dampfschiff über den türkisblauen Achensee fahren', 'Flache Wanderung in die idyllischen Karwendeltäler (Gramaialm)', 'Erstklassige Adults-Only- & See-Wellnesshotels'] },
    { name: 'Serfaus-Fiss-Ladis', transfer: 'ca. 75 Min. ab Innsbruck / Auto', beach: 'Sonnenplateau mit Berg-Erlebnisparks & Badeseen', price: 'Gehoben', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 2 }, tips: ['Deutschlands & Österreichs Nr. 1 für Familienurlaub in den Bergen', 'Super.Sommer.Card inkl. Bergbahnen & Kinderanimation oft im Hotelpreis', 'Autofreies Dorfzentrum mit eigener kleiner Dorf-U-Bahn'] },
    { name: 'Längenfeld (Ötztal)', transfer: 'ca. 60 Min. ab Innsbruck / Auto', beach: 'Futuristische Schwebeschalen-Therme Aqua Dome', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Abends im warmen Thermalwasser unter Sternenhimmel & Dreitausendern schweben', 'Ausflug zum 159 m hohen Stuibenfall – Tirols größtem Wasserfall', 'Perfekt für Wellness-Wochenenden zu jeder Jahreszeit'] },
  ],
  'salzburger-land': [
    { name: 'Zell am See', transfer: 'ca. 75 Min. ab Salzburg / Auto', beach: 'Trinkwasser-Zeller See & Gletscher Kitzsteinhorn', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Vormittags auf 3.029 m am Gletscher, nachmittags im 23 °C warmen See baden', 'Abends die kostenlose Wasser-, Licht- & Musikshow am See erleben', 'Schmittenhöhe-Seilbahn für 360°-Dreitausender-Panorama'] },
    { name: 'Saalbach-Hinterglemm', transfer: 'ca. 90 Min. ab Salzburg / Auto', beach: 'Alpine Erlebnisbäder & 400 km Bike-/Wanderwege', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 4 }, tips: ['Joker Card oft kostenlos im Hotel inkl. 6 Sommer-Bergbahnen!', 'Baumzipfelweg & Golden Gate Bridge der Alpen im Talschluss', 'Europas führende Region für Mountainbiker & aktive Familien'] },
    { name: 'Großarl', transfer: 'ca. 65 Min. ab Salzburg / Auto', beach: 'Tal der 40 bewirtschafteten Almen & 5*-Spa-Pools', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Frische Brettljause auf einer der 40 urigen Almen genießen', 'Weltklasse-Wellnesshotels mit Rooftop-Infinity-Pools', 'Riesiger Abenteuerspielplatz „Gaudi-Alm“ kostenlos für Familien'] },
  ],
  kaernten: [
    { name: 'Velden am Wörthersee', transfer: 'ca. 25 Min. ab Klagenfurt / Auto', beach: '27 °C warmer, türkisblauer Wörthersee mit Beachclubs', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Flanieren rund um das ikonische gelbe Schlosshotel Velden', 'Auf den weltweit höchsten Holzaussichtsturm Pyramidenkogel fahren', 'Mediterranes Sommer-Feeling südlich der Alpen'] },
    { name: 'Seeboden (Millstätter See)', transfer: 'ca. 60 Min. ab Klagenfurt / Auto', beach: 'Flache, sonnige Seebäder & ruhige Buchten', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Ruderboot mieten und ans unverbaute Südufer des Sees paddeln', 'Panoramafahrt über die nahe Nockalmstraße', 'Kärnten Card sichert über 100 kostenlose Ausflugsziele'] },
    { name: 'Weißensee', transfer: 'ca. 90 Min. ab Klagenfurt / Auto', beach: 'Glasklarer Natur-Fjordsee (2/3 unverbautes Ufer)', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 1 }, tips: ['Einer der saubersten & ruhigsten Badeseen der gesamten Alpen', 'Im Winter Europas größte präparierte Natureisfläche zum Schlittschuhlaufen', 'Traumhaft für nachhaltige Genießer & Natur-Wellness'] },
  ],
  'ostsee-ruegen': [
    { name: 'Ostseebad Binz', transfer: 'Auto / ICE direkt bis Bahnhof Binz', beach: '5 km feinster, steinfreier weißer Sandstrand', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Über die 370 m lange Seebrücke spazieren & historische Bäderarchitektur bestaunen', 'Mit der nostalgischen Dampflok „Rasender Roland“ ins Jagdschloss Granitz', 'Sonnenaufgang im Strandkorb mit frischem Fischbrötchen'] },
    { name: 'Heringsdorf (Usedom)', transfer: 'Auto / Bahn / Flughafen Heringsdorf', beach: '42 km breiter, weißer Kaiserbäder-Sandstrand', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Deutschlands längste überdachte Seebrücke (508 m) besuchen', 'Über die 12 km lange Strandpromenade bis ins polnische Swinemünde radeln', 'Sonnenreichste Insel Deutschlands mit herrlichen Spa-Hotels'] },
    { name: 'Timmendorfer Strand', transfer: 'ca. 20 Min. ab Lübeck / 60 Min. Hamburg', beach: '6,5 km feiner Sandstrand an der Lübecker Bucht', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Über die spektakuläre neue Maritim-Seebrücke in Loop-Form spazieren', 'Frische Krabbenbrötchen im urigen Niendorfer Hafen essen', 'Perfekt für spontane Wochenend- & Wellness-Auszeiten'] },
    { name: 'Ostseebad Sellin', transfer: 'Auto / Bahn bis Binz + Bus', beach: 'Steilküsten-Traumstrand unter ikonischer Seebrücke', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Das berühmteste Fotomotiv Rügens: das weiße Seebrückenhaus von Sellin', 'In der Tauchgondel trocken auf den Grund der Ostsee abtauchen', 'Prachtvolle weiße Villen entlang der Wilhelmstraße bewundern'] },
  ],
  'nordsee-sylt': [
    { name: 'Westerland & Wenningstedt', transfer: 'Sylt-Shuttle / Bahn / Flughafen Sylt (GWT)', beach: '40 km endloser, weißer Westküsten-Sandstrand', price: 'Luxus', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Sonnenuntergang am Roten Kliff bei Kampen & Wenningstedt erleben', 'Fischbrötchen-Klassiker bei Gosch am Strand probieren', 'Radtour durch die blühende Braderuper Heide zum Wattenmeer'] },
    { name: 'St. Peter-Ording', transfer: 'Auto / Bahn bis Bad St. Peter-Ording', beach: '12 km langer, bis zu 2 km breiter Dünen-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Essen in einem der legendären Pfahlbauten direkt auf dem Strand', 'Kitesurfer und Strandsegler an der endlosen Sandbank beobachten', 'Heilsame Dünen-Therme perfekt für windige Tage'] },
    { name: 'Insel Norderney', transfer: 'Fähre ab Norddeich Mole (55 Min.)', beach: '14 km feiner Nordsee-Sandstrand & autofreie Zonen', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Entspannen im größten Thalasso-Haus Europas: dem bade:haus Norderney', 'Sundowner in der Kult-Strandbar Milchbar direkt am Meer', 'Radtour bis zum unberührten Ostende und zum historischen Schiffswrack'] },
  ],
  'bayerischer-wald-alpen': [
    { name: 'Bodenmais', transfer: 'Auto / Waldbahn direkt ins Ortszentrum', beach: '5*-Spa-Infinity-Pools & Wanderparadies Großer Arber', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 2 }, tips: ['Deutschlands Hotspot für bezahlbare 5*-Wellness- & Verwöhnhotels', 'Mit der Gondel auf den 1.456 m hohen Großen Arber fahren', 'Glaskunst im berühmten JOSKA Glasparadies erleben'] },
    { name: 'Oberstaufen (Allgäu)', transfer: 'Auto / Bahn / ca. 45 Min. ab Memmingen', beach: 'Alpsee, Erlebnisbad Aquaria & Allgäuer Bergbahnen', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Oberstaufen PLUS Karte inkl. Bergbahnen & Erlebnisbad oft gratis im Hotel!', 'Mit der Hochgratbahn zum atemberaubenden Alpen-Sonnenuntergang', 'Authentischer Allgäuer Bergkäse direkt von der Sennalpe'] },
    { name: 'Rottach-Egern (Tegernsee)', transfer: 'ca. 50 Min. südlich von München', beach: 'Glasklarer Tegernsee mit Strandbädern & Bergkulisse', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 5, nachtleben: 3 }, tips: ['Mit der Wallbergbahn hoch über den Tegernsee schweben', 'Einkehr im historischen Bräustüberl Tegernsee direkt am Seeufer', 'Exklusive bayerische 5*-Boutique- & Spa-Hotellerie'] },
  ],
  dubai: [
    { name: 'Palm Jumeirah', transfer: 'ca. 30 Min. ab Dubai (DXB)', beach: 'Private 5*-Sandstrände mit Blick auf die Marina-Skyline', price: 'Luxus', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 4 }, tips: ['Den 360°-Ausblick von „The View at The Palm“ zum Sonnenuntergang buchen', 'Einen Tag im gigantischen Aquaventure Waterpark verbringen', 'Abends über den neuen Palm West Beach mit Top-Beachclubs flanieren'] },
    { name: 'Dubai Marina & JBR', transfer: 'ca. 30 Min. ab Dubai (DXB)', beach: 'Lebhafter Stadtstrand direkt vor spektakulärer Skyline', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 5 }, tips: ['Abendliche Yacht- oder Dhow-Fahrt durch die beleuchtete Dubai Marina', 'Spaziergang hinüber auf Bluewaters Island zum Riesenrad Ain Dubai', 'Direkte Metro- & Tram-Anbindung zum Burj Khalifa'] },
    { name: 'Downtown Dubai', transfer: 'ca. 15 Min. ab Dubai (DXB)', beach: '15 Min. zum Kite Beach & spektakuläre Rooftop-Pools', price: 'Luxus', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 4 }, tips: ['Die kostenlose Dubai Fountain Wassershow ab 18 Uhr alle 30 Min. erleben', 'Tickets für den Burj Khalifa (124. Etage) unbedingt vorab online buchen', 'Nur 15 Minuten zum kultigen Kite Beach mit Blick auf das Burj Al Arab'] },
  ],
  'abu-dhabi': [
    { name: 'Saadiyat Island', transfer: 'ca. 20 Min. ab Abu Dhabi (AUH)', beach: '9 km puderweißer Naturstrand (Schildkröten-Schutzgebiet)', price: 'Luxus', scores: { familien: 5, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Einer der schönsten Naturstrände am gesamten Persischen Golf!', 'Den architektonisch atemberaubenden Louvre Abu Dhabi besuchen', 'Oft morgens freilebende Delfine direkt vor dem Strand sichtbar'] },
    { name: 'Yas Island', transfer: 'ca. 15 Min. ab Abu Dhabi (AUH)', beach: 'Gepflegter Yas Beach & weltgrößte Freizeitparks', price: 'Gehoben', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 3 }, tips: ['Bei vielen Yas-Island-Hotels ist der Eintritt zu Ferrari World / Warner Bros. inklusive!', 'Abends an der schicken Yas Bay Waterfront direkt am Wasser essen', 'Nur 15 Minuten vom Flughafen entfernt'] },
    { name: 'Corniche Beach', transfer: 'ca. 30 Min. ab Abu Dhabi (AUH)', beach: '8 km gepflegte Strandpromenade mit türkiser Lagune', price: 'Gehoben', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Besuch des majestätischen Präsidentenpalastes Qasr Al Watan gleich nebenan', 'Kaffee mit Blattgold im legendären Emirates Palace', 'Sonnenuntergangs-Spaziergang entlang der grünen Corniche'] },
  ],
  'ras-al-khaimah': [
    { name: 'Al Marjan Island', transfer: 'ca. 50 Min. ab Dubai (DXB)', beach: 'Breite, ruhige Privatstrände an künstlicher Koralleninsel', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 2 }, tips: ['Bestes Preis-Leistungs-Verhältnis für 5*-Ultra-All-Inclusive in den Emiraten', 'Abends über die familienfreundliche Inselpromenade spazieren', 'Nur 50 Minuten für einen Tagesausflug nach Dubai'] },
    { name: 'Al Hamra Village', transfer: 'ca. 45 Min. ab Dubai (DXB)', beach: '1,5 km feiner Sandstrand mit Lagunen- & Golfblick', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Direkter Zugang zur Al Hamra Mall und zum 18-Loch-Championship-Golfplatz', 'Perfekter Ausgangspunkt für Wüstensafaris in die roten Dünen', 'Sehr entspannte Resort-Atmosphäre ohne Großstadt-Hektik'] },
    { name: 'Mina Al Arab', transfer: 'ca. 55 Min. ab Dubai (DXB)', beach: 'Naturgeschützte Mangroven-Lagunen & feiner Sandstrand', price: 'Gehoben', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 1 }, tips: ['Kajak-Tour durch die grünen Mangroven mit Flamingos', 'Tagesausflug auf den Jebel Jais mit der längsten Zipline der Welt', 'Moderne 5*-Eco- und Strandresorts direkt am Arabischen Golf'] },
  ],
  djerba: [
    { name: 'Sidi Mahrez', transfer: 'ca. 25 Min. ab Djerba (DJE)', beach: 'Kilometerlanger, schneeweißer Puderzuckerstrand', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 2 }, tips: ['Die schönste Strandzone Djerbas mit erstklassigen All-Inclusive-Clubs', 'Besuch im Djerba Explore Park (Krokodilfarm) gleich in der Nähe', 'Spaziergang entlang der endlosen, flachen Sandküste'] },
    { name: 'Midoun', transfer: 'ca. 30 Min. ab Djerba (DJE)', beach: '5 Min. zu den feinen Ostküstenstränden', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 3 }, tips: ['Freitags den farbenfrohen, traditionellen Wochenmarkt in Midoun besuchen', 'Besuch im berühmten Street-Art-Dorf Djerbahood (Erriadh)', 'Hervorragende Thalasso-Wellness-Pakete zu kleinen Preisen'] },
    { name: 'Houmt Souk', transfer: 'ca. 15 Min. ab Djerba (DJE)', beach: 'Nahe Stadtstrände & historischer Fischerhafen', price: 'Günstig', scores: { familien: 3, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Durch die weiß getünchten Souks & historischen Karawansereien schlendern', 'Piraten- oder Flamingohalbinsel-Bootstour direkt ab dem Hafen starten', 'Frischen Fisch direkt auf dem kleinen Fischmarkt bestaunen'] },
  ],
  hammamet: [
    { name: 'Yasmine Hammamet', transfer: 'ca. 40 Min. ab Enfidha (NBE)', beach: 'Breiter, feiner Sandstrand mit moderner Promenade', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 3 }, tips: ['Abends an der schicken Marina und durch die neue Medina Mediterranea bummeln', 'Spaß für Kinder im Themenpark Carthage Land', 'Viele große 5*-Hotels direkt an der Strandpromenade'] },
    { name: 'Hammamet Altstadt', transfer: 'ca. 45 Min. ab Enfidha (NBE)', beach: 'Malerischer Sandstrand direkt unter der historischen Kasbah', price: 'Günstig', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 3 }, tips: ['Minztee im legendären Café Sidi Bouhdid direkt auf der Festungsmauer trinken', 'Durch die duftende historische Medina schlendern', 'Gute Ausgangslage für Tagesausflüge nach Tunis & Sidi Bou Saïd'] },
    { name: 'Hammamet Nord (Nabeul)', transfer: 'ca. 50 Min. ab Enfidha (NBE)', beach: 'Ruhiger, feiner Sandstrand mit gepflegten Gartenhotels', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 2 }, tips: ['Freitags den riesigen Keramik- & Gewürzmarkt im nahen Nabeul besuchen', 'Deutlich entspannter als das moderne Yasmine', 'Sehr günstige Familien-All-Inclusive-Clubs'] },
  ],
  'mahdia-sousse': [
    { name: 'Mahdia', transfer: 'ca. 50 Min. ab Monastir (MIR)', beach: 'Karibisch weißer, superfeiner Traumstrand', price: 'Günstig', scores: { familien: 5, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Gilt unter Kennern als der allerschönste Sandstrand ganz Tunesiens!', 'Die historische Halbinsel mit dem imposanten Tor Skifa el Kahla erkunden', 'Herrlich authentisch, ruhig und extrem preiswert'] },
    { name: 'Port El Kantaoui', transfer: 'ca. 35 Min. ab Monastir (MIR)', beach: 'Feinsandiger, gepflegter Strand am Yachthafen', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 4 }, tips: ['Mediterranes Hafenflair mit hübschen weißen Häusern & Restaurants', 'Tagesausflug zum weltberühmten römischen Amphitheater von El Jem', 'Kurzer Transfer und tolle 4*-/5*-Clubanlagen'] },
    { name: 'Sousse', transfer: 'ca. 25 Min. ab Monastir (MIR)', beach: 'Langer Stadt-Sandstrand mit lebendiger Corniche', price: 'Günstig', scores: { familien: 4, paare: 3, aktiv: 4, nachtleben: 4 }, tips: ['Die UNESCO-Welterbe-Medina und den Ribat-Wehrturm besteigen', 'Sehr kurzer Flughafentransfer von nur 25 Minuten', 'Lebhaftes lokales Flair & günstige Last-Minute-Preise'] },
  ],
  sonnenstrand: [
    { name: 'Sonnenstrand Nord', transfer: 'ca. 30 Min. ab Burgas (BOJ)', beach: 'Breiter, feinsandiger & ruhigerer Abschnitt des 8 km Strands', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 4, nachtleben: 3 }, tips: ['Deutlich ruhiger als das Zentrum – perfekt für 5*-All-Inclusive-Familienurlaub', 'Mit dem kleinen Bummelzug bequem die gesamte Promenade abfahren', 'Riesiger Action Aquapark nur wenige Minuten entfernt'] },
    { name: 'Sveti Vlas', transfer: 'ca. 35 Min. ab Burgas (BOJ)', beach: 'Gepflegte Sandbuchten am Fuße des Balkangebirges', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Schicker Yachthafen Marina Dinevi mit tollen Restaurants', 'Gesundes Mikroklima durch das Zusammentreffen von Berg- und Seeluft', 'Ruhige Alternative mit Panoramablick auf die Bucht von Nessebar'] },
    { name: 'Sonnenstrand Zentrum', transfer: 'ca. 30 Min. ab Burgas (BOJ)', beach: 'Bis zu 100 m breiter goldener Sandstrand', price: 'Günstig', scores: { familien: 4, paare: 3, aktiv: 4, nachtleben: 5 }, tips: ['Unschlagbar günstige Sommerferien-Deals inkl. Flug', 'Großes Wassersport-Angebot direkt am Strand', 'In 15 Min. per Bus auf der historischen Halbinsel Nessebar'] },
  ],
  goldstrand: [
    { name: 'Goldstrand Nord', transfer: 'ca. 30 Min. ab Varna (VAR)', beach: 'Goldener feiner Sandstrand vor grünem Naturpark', price: 'Günstig', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Ruhiger, grüner Abschnitt mit modernen 5*-Ultra-All-Inclusive-Hotels', 'Wanderung ins mittelalterliche Felsenkloster Aladscha gleich hinter dem Ort', 'Spaß im Aquapolis Wasserpark im maurischen Stil'] },
    { name: 'Albena', transfer: 'ca. 40 Min. ab Varna (VAR)', beach: '6 km langer, 150 m breiter autofreier Natur-Sandstrand', price: 'Mittel', scores: { familien: 5, paare: 4, aktiv: 5, nachtleben: 1 }, tips: ['Bulgariens Vorzeige-Familienresort inmitten des Baltata-Naturreservats', 'Nachhaltige Hotels mit eigenem Obst- & Gemüseanbau', 'Eigener großer Aquapark Aquamania direkt im Resort'] },
    { name: 'St. Konstantin & Elena', transfer: 'ca. 20 Min. ab Varna (VAR)', beach: 'Kleine geschützte Sandbuchten & Thermal-Heilquellen', price: 'Mittel', scores: { familien: 4, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Ältestes Seebad Bulgariens mit warmen Mineral-Thermalbädern direkt am Meer', 'Nur 15 Minuten bis in die lebendige Hafenstadt Varna', 'Wunderbar entspannt und grün'] },
  ],
  'obzor-nessebar': [
    { name: 'Obzor', transfer: 'ca. 60 Min. ab Burgas / Varna', beach: '6 km langer, ruhiger und feiner Sandstrand', price: 'Günstig', scores: { familien: 5, paare: 5, aktiv: 3, nachtleben: 2 }, tips: ['Beliebter Geheimtipp für entspannten All-Inclusive-Familienurlaub', 'Kein Partytrubel – dafür viel Platz am endlosen Strand', 'Top-bewertete moderne Strandresorts zum Sparpreis'] },
    { name: 'Nessebar', transfer: 'ca. 25 Min. ab Burgas (BOJ)', beach: 'Feine Sandstrände südlich & nördlich der UNESCO-Halbinsel', price: 'Mittel', scores: { familien: 5, paare: 5, aktiv: 4, nachtleben: 3 }, tips: ['Abends durch die 3.000 Jahre alte UNESCO-Altstadt mit Holzhäusern schlendern', 'Frische Schwarzmeer-Muscheln mit Blick auf die Bucht genießen', 'Großer Aqua Paradise Wasserpark direkt vor den Toren der Stadt'] },
    { name: 'Pomorie', transfer: 'ca. 15 Min. ab Burgas (BOJ)', beach: 'Ruhige Sandstrände & berühmter Heilschlamm-Salzsee', price: 'Günstig', scores: { familien: 5, paare: 4, aktiv: 3, nachtleben: 2 }, tips: ['Nur 15 Minuten ab Flughafen Burgas', 'Besuch im interessanten Salzmuseum & kostenlose Heilschlamm-Anwendungen am See', 'Authentisches bulgarisches Küstenstädtchen mit günstigen Restaurants'] },
  ],
};

// 3. Generate 6 concrete, varied Excursions & Sights per EVERY one of the 45 regions -> 270 Excursions!
function buildExcursionsForRegion(country, region, regionCities) {
  const isAlps = country.slug === 'oesterreich' || region.slug === 'bayerischer-wald-alpen';
  const isNorthCoast = region.slug === 'ostsee-ruegen' || region.slug === 'nordsee-sylt';
  const isDesert = country.slug === 'aegypten' || country.slug === 'vereinigte-arabische-emirate' || country.slug === 'tunesien';
  const isTropical = ['thailand', 'malediven', 'dominikanische-republik'].includes(country.slug);

  const city1 = regionCities[0]?.name ?? region.name;
  const city2 = regionCities[1]?.name ?? region.name;
  const city3 = regionCities[2]?.name ?? region.name;
  const allCitySlugs = regionCities.map((c) => c.slug);

  const makeUrl = (provider, query) =>
    provider === 'GetYourGuide'
      ? `https://www.getyourguide.de/s/?q=${encodeURIComponent(query)}&partner_id=verduften`
      : `https://www.viator.com/de-DE/searchResults/all?text=${encodeURIComponent(query)}&pid=verduften`;

  const templates = isAlps
    ? [
        {
          title: `Gipfel-Panoramafahrt & geführte Almwanderung in ${region.name}`,
          category: 'Natur',
          duration: 'Halbtags (4 Std.)',
          bestTime: 'Vormittags (ab 9 Uhr)',
          price: 39,
          rating: 4.9,
          provider: 'GetYourGuide',
          desc: `Erlebe die beeindruckende Bergwelt rund um ${city1} mit Panoramablick, uriger Hütteneinkehr und lokalen Natur-Tipps vom Bergführer.`,
        },
        {
          title: `E-Bike-Genusstour durch die schönsten Täler bei ${city2}`,
          category: 'Abenteuer',
          duration: 'Halbtags (4,5 Std.)',
          bestTime: 'Morgens (ab 9:30 Uhr)',
          price: 59,
          rating: 4.8,
          provider: 'Viator',
          desc: `Entspannt mit dem modernen E-Mountainbike zu versteckten Bergseen, Wasserfällen und Panorama-Almen in ${region.name}.`,
        },
        {
          title: `Bergsee-Schifffahrt & Kulinarik-Ausflug rund um ${city1}`,
          category: 'Bootstour',
          duration: '2,5 Std.',
          bestTime: 'Nachmittags',
          price: 29,
          rating: 4.8,
          provider: 'GetYourGuide',
          desc: `Gleite über glasklares Alpenwasser und genieße spektakuläre Ausblicke auf die umliegenden Gipfel sowie regionale Spezialitäten.`,
        },
        {
          title: `Familien-Erlebnisberg, Sommerrodelbahn & Abenteuerpark ${region.name}`,
          category: 'Familie',
          duration: 'Ganztags (5–6 Std.)',
          bestTime: 'Vormittags (ab 10 Uhr)',
          price: 34,
          rating: 4.9,
          provider: 'GetYourGuide',
          desc: `Action für Groß und Klein: Erlebniswege, Sommerrodelbahn, Streichelzoo und Panoramaspielplätze rund um ${city2}.`,
        },
        {
          title: `Historische Ortsführung & regionale Käse-/Spezialitäten-Verkostung`,
          category: 'Kulinarik',
          duration: '3 Std.',
          bestTime: 'Spätnachmittags',
          price: 44,
          rating: 4.8,
          provider: 'Viator',
          desc: `Entdecke traditionelle Sennereien und Handwerkskunst in ${city3} inklusive Verkostung regionaler Alpen-Delikatessen.`,
        },
        {
          title: `Schluchtenwanderung & Wasserfall-Tour in ${region.name}`,
          category: 'Kultur',
          duration: '3,5 Std.',
          bestTime: 'Morgens',
          price: 27,
          rating: 4.7,
          provider: 'GetYourGuide',
          desc: `Beeindruckende Holzstege durch wilde Klammen, tosende Gebirgsbäche und spannende Geschichten aus der Alpenregion.`,
        },
      ]
    : isNorthCoast
    ? [
        {
          title: `Schifffahrt entlang der Küste & Seebrücken ab ${city1}`,
          category: 'Bootstour',
          duration: '2,5 Std.',
          bestTime: 'Nachmittags',
          price: 26,
          rating: 4.8,
          provider: 'GetYourGuide',
          desc: `Bewundere weiße Bäderarchitektur, Steilküsten und historische Seebrücken von ${city1} und ${city2} entspannt vom Wasser aus.`,
        },
        {
          title: `Geführte Natur- & Dünenwanderung im Nationalpark (${region.name})`,
          category: 'Natur',
          duration: '3 Std.',
          bestTime: 'Vormittags (ab 10 Uhr)',
          price: 22,
          rating: 4.9,
          provider: 'GetYourGuide',
          desc: `Spannende Ranger- und Naturführung durch einzigartige Küstenlandschaften, Kreidefelsen bzw. UNESCO-Wattenmeer.`,
        },
        {
          title: `E-Bike-Küstenrunde von ${city1} nach ${city2}`,
          category: 'Abenteuer',
          duration: 'Halbtags (4 Std.)',
          bestTime: 'Vormittags',
          price: 39,
          rating: 4.7,
          provider: 'Viator',
          desc: `Mit frischer Meeresbrise auf bestens ausgebauten Küstenradwegen durch Seebäder, Kiefernwälder und malerische Häfen.`,
        },
        {
          title: `Familien-Erlebnis: Meerestier-Aquarium & Seehund-Beobachtung`,
          category: 'Familie',
          duration: '3–4 Std.',
          bestTime: 'Vormittags',
          price: 28,
          rating: 4.8,
          provider: 'GetYourGuide',
          desc: `Ein unvergesslicher Ausflug für Kinder und Eltern rund um ${city3} mit faszinierender Unterwasserwelt und Küstentieren.`,
        },
        {
          title: `Historischer Bäder-Spaziergang & Fisch-Kulinarik in ${city1}`,
          category: 'Kultur',
          duration: '2,5 Std.',
          bestTime: 'Nachmittags',
          price: 32,
          rating: 4.8,
          provider: 'Viator',
          desc: `Entdecke prachtvolle Villen, Seefahrergeschichten und die besten Räucherfisch-Adressen an der Promenade.`,
        },
        {
          title: `Sonnenuntergangs-Segeltörn auf See ab ${city2}`,
          category: 'Bootstour',
          duration: '2 Std.',
          bestTime: 'Zum Sonnenuntergang',
          price: 45,
          rating: 4.9,
          provider: 'GetYourGuide',
          desc: `Romantischer Abendtörn unter Segeln mit Drink an Bord, während die Sonne glutrot im Meer versinkt.`,
        },
      ]
    : [
        {
          title: isTropical
            ? `Inselhopping & Schnorchel-Katamaran-Tour ab ${city1}`
            : `Katamaran- & Buchten-Bootstour mit Badestopp ab ${city1}`,
          category: 'Bootstour',
          duration: 'Ganztags (6–7 Std.)',
          bestTime: 'Morgens (ab 9 Uhr)',
          price: isTropical ? 69 : 49,
          rating: 4.9,
          provider: 'GetYourGuide',
          desc: `Segle entlang der schönsten Küsten von ${region.name}, schnorchle in glasklaren Traumlagunen und genieße Mittagessen & Drinks an Bord.`,
        },
        {
          title: isDesert
            ? `Wüstensafari im Jeep mit Dünenfahrt & Sonnenuntergangs-BBQ (${region.name})`
            : `Natur- & Panorama-Entdeckertour ins Hinterland von ${region.name}`,
          category: 'Natur',
          duration: 'Halbtags (5 Std.)',
          bestTime: isDesert ? 'Nachmittags bis Sonnenuntergang' : 'Morgens (ab 8:30 Uhr)',
          price: isDesert ? 45 : 54,
          rating: 4.8,
          provider: 'GetYourGuide',
          desc: isDesert
            ? `Abenteuerliche Fahrt in die goldenen Dünen bei ${city1} inklusive Fotostopps, traditionellem Tee und orientalischem Abendessen unter Sternen.`
            : `Entdecke versteckte Bergdörfer, spektakuläre Aussichtspunkte und unberührte Natur rund um ${city2} abseits der Hotelzonen.`,
        },
        {
          title: `Altstadt-Highlights & Kultur-Entdeckungstour rund um ${city2}`,
          category: 'Kultur',
          duration: 'Halbtags (3,5 Std.)',
          bestTime: 'Vormittags (ab 9:30 Uhr)',
          price: 35,
          rating: 4.8,
          provider: 'Viator',
          desc: `Deutschsprachige Führung zu den wichtigsten Sehenswürdigkeiten, historischen Gassen und Fotospots in ${region.name} ohne Anstehen.`,
        },
        {
          title: `Familien-Highlight: Wasserpark, Glasbodenboot & Strandspaß bei ${city1}`,
          category: 'Familie',
          duration: 'Ganztags (5–6 Std.)',
          bestTime: 'Vormittags (ab 10 Uhr)',
          price: 39,
          rating: 4.8,
          provider: 'GetYourGuide',
          desc: `Perfektes Familienprogramm in ${region.name} mit viel Abwechslung für Kinder, bequemer Hotelabholung und flexibler Stornierung.`,
        },
        {
          title: `Sunset-Bootstour mit Sundowner-Drinks entlang der Küste von ${city3}`,
          category: 'Bootstour',
          duration: '2,5 Std.',
          bestTime: 'Zum Sonnenuntergang',
          price: 42,
          rating: 4.9,
          provider: 'Viator',
          desc: `Unvergessliche goldene Stunde auf dem Meer: Entspannte Musik, kühle Getränke und traumhafter Blick auf die Küste von ${region.name}.`,
        },
        {
          title: `Kulinarische Spezialitäten- & Markt-Tour in ${city2}`,
          category: 'Kulinarik',
          duration: '3 Std.',
          bestTime: 'Spätnachmittags',
          price: 48,
          rating: 4.9,
          provider: 'GetYourGuide',
          desc: `Probiere authentische Gerichte, lokale Weine und Streetfood-Klassiker aus ${country.name} an echten Insider-Adressen.`,
        },
      ];

  return templates.map((t, idx) => ({
    id: `${region.slug}-ausflug-${idx + 1}`,
    title: t.title,
    countrySlug: country.slug,
    regionSlug: region.slug,
    citySlugs: allCitySlugs,
    category: t.category,
    duration: t.duration,
    bestTimeOfDay: t.bestTime,
    priceFrom: t.price,
    rating: t.rating,
    description: t.desc,
    provider: t.provider,
    bookingUrl: makeUrl(t.provider, `${region.name} ${t.category} ${country.name}`),
    image: region.heroImage,
  }));
}

// Enrich Countries with travelFacts
for (const c of data.countries) {
  c.travelFacts = COUNTRY_FACTS[c.slug] || COUNTRY_FACTS.spanien;
}

// Build cities[] and excursions[]
const cities = [];
const excursions = [];

for (const region of data.regions) {
  const country = data.countries.find((c) => c.slug === region.countrySlug);
  const rawCities = REGION_CITIES[region.slug] || [];
  const regionCityObjs = [];

  for (const rc of rawCities) {
    const citySlug = slugify(rc.name);
    const bestFor = [];
    if (rc.scores.familien >= 5) bestFor.push('Familien');
    if (rc.scores.paare >= 5) bestFor.push('Paare');
    if (rc.scores.aktiv >= 5) bestFor.push('Aktiv');
    if (rc.scores.nachtleben >= 4) bestFor.push('Nachtleben');
    if (bestFor.length === 0) bestFor.push('Paare', 'Familien');

    const cityObj = {
      slug: citySlug,
      name: rc.name,
      countrySlug: country.slug,
      regionSlug: region.slug,
      tagline: `${rc.beach} · Transfer ${rc.transfer}`,
      description: `${rc.name} gehört zu den beliebtesten Urlaubsorten in ${region.name} (${country.name}). Hier erwarten dich ${rc.beach}, eine bequeme Anreise (${rc.transfer}) und vielfältige Ausflugsmöglichkeiten – besonders beliebt bei ${bestFor.join(' & ')}.`,
      heroImage: region.heroImage,
      airportTransfer: rc.transfer,
      beachType: rc.beach,
      priceLevel: rc.price,
      suitability: rc.scores,
      bestFor,
      insiderTips: rc.tips,
      seoTitle: `${rc.name} Urlaub (${region.name}): Hotels, Tipps & Ausflüge | www.verduften.de`,
      seoDescription: `Alle Infos für deinen ${rc.name} Urlaub in ${region.name}: Transferzeit, Strandtyp, Eignungs-Check, Top-Hotels & die besten Ausflüge auf www.verduften.de.`,
    };
    cities.push(cityObj);
    regionCityObjs.push(cityObj);
  }

  const regExcursions = buildExcursionsForRegion(country, region, regionCityObjs);
  excursions.push(...regExcursions);
}

data.cities = cities;
data.excursions = excursions;

fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
console.log(
  `Enriched travelData.json: ${data.countries.length} countries (with travelFacts), ${data.regions.length} regions, ${data.cities.length} cities, ${data.excursions.length} excursions, ${data.hotels.length} hotels, ${data.deals.length} deals.`
);
