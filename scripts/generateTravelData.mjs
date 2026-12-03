import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outPath = path.resolve(__dirname, '../src/data/travelData.json');

const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

function buildClimate(air, water, sun, rain, recMonths) {
  return MONTHS.map((month, i) => ({
    month,
    airTemp: air[i],
    waterTemp: water ? water[i] : null,
    sunHours: sun[i],
    rainDays: rain[i],
    recommended: recMonths.includes(i + 1),
  }));
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// 15 Top-Reiseländer
const countriesRaw = [
  {
    slug: 'spanien',
    name: 'Spanien',
    flag: '🇪🇸',
    subtitle: 'Balearen-Buchten, ewiger Frühling auf den Kanaren & andalusische Sonne',
    heroImage: '/images/mallorca.jpg',
    galleryPool: ['/images/mallorca.jpg', '/images/tenerife.jpg', '/images/sardinia.jpg'],
    flightTime: 'ca. 2,5 – 4,5 Std.',
    bestTime: 'April – Oktober (Kanaren ganzjährig)',
    avgTemp: '26 °C',
    currency: 'Euro (EUR)',
    basePrice: 319,
    climateTable: buildClimate(
      [15, 16, 18, 20, 24, 28, 31, 31, 28, 24, 19, 16],
      [14, 14, 14, 16, 19, 22, 25, 26, 25, 22, 18, 15],
      [5, 6, 7, 8, 9, 10, 11, 10, 8, 7, 5, 5],
      [5, 5, 4, 4, 3, 1, 1, 1, 4, 5, 6, 5],
      [4, 5, 6, 7, 8, 9, 10]
    ),
    intro:
      'Spanien ist seit Jahrzehnten das unangefochtene Lieblingsreiseziel deutscher Urlauber. Von den versteckten türkisen Calas auf Mallorca über die ganzjährig milden Kanarischen Inseln bis zu den kilometerlangen Atlantik- und Mittelmeerstränden Andalusiens bietet Spanien perfekte Pauschalreisen für Paare, Familien und Sonnenhungrige.',
    seoGuide:
      'Durch die extrem hohe Flugdichte ab fast jedem deutschen Flughafen profitierst du auf www.verduften.de besonders in der Vor- und Nachsaison (April, Mai, Oktober) von enormen Rabatten auf 4*- und 5*-Strandhotels. Während die Balearen und Andalusien klassische Sommer- und Frühlingsziele sind, liefern Teneriffa, Gran Canaria und Fuerteventura selbst im Dezember und Januar verlässliche 22 bis 25 °C.',
    highlights: [
      'Kurze Direktflüge ab fast allen deutschen Flughäfen (2,5 – 4,5 Std.)',
      'Ganzjährige Sonnengarantie auf den Kanaren (Teneriffa, Gran Canaria, Fuerteventura)',
      'Traumhafte Sandstrände, türkise Buchten & erstklassige Boutique-Hotels',
      'Hervorragendes Preis-Leistungs-Verhältnis für Frühbucher & Last Minute',
    ],
    faqs: [
      {
        q: 'Wann ist ein Spanien Urlaub am günstigsten?',
        a: 'Auf Mallorca und in Andalusien findest du die stärksten Deals im April, Mai sowie im Oktober. Auf den Kanaren sind Mai, Juni und Ende November preislich besonders attraktiv.',
      },
      {
        q: 'Lohnt sich All Inclusive in Spanien?',
        a: 'In Familienresorts auf Mallorca, an der Costa de la Luz und auf den Kanaren spart All Inclusive spürbar Nebenkosten. Wer die Insel flexibel mit Mietwagen erkundet, fährt mit Halbpension oder Frühstück ideal.',
      },
      {
        q: 'Welche spanische Region passt zu welchem Urlaubstyp?',
        a: 'Mallorca vereint Buchten, Berge und kurze Flugzeit. Die Kanaren sind Europas Nr. 1 für den Winterurlaub, während Andalusien Kulturstädte wie Sevilla und Málaga mit endlosen Stränden verbindet.',
      },
    ],
    regions: [
      {
        slug: 'mallorca',
        name: 'Mallorca',
        tagline: 'Türkise Calas, Tramuntana-Berge & stilvolle Strandhotels',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '26 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '2,5 Std.',
        idealFor: ['Paare', 'Familien', 'Adults Only', 'Kurztrips'],
        description:
          'Mallorca begeistert mit feinen, flach abfallenden Familienstränden in Alcúdia und Playa de Muro, romantischen Felsbuchten rund um Cala d’Or sowie modernen Adults-Only-Boutiquehotels.',
        highlights: [
          'Playa de Muro & Bucht von Alcúdia für Familien',
          'Cala Mondragó & Cala Llombards mit türkisem Wasser',
          'Altstadt von Palma & Serra de Tramuntana',
        ],
      },
      {
        slug: 'kanaren',
        name: 'Kanaren',
        tagline: 'Teneriffa, Gran Canaria & Fuerteventura – ewiger Frühling im Atlantik',
        heroImage: '/images/tenerife.jpg',
        avgTemp: '24 °C',
        bestMonths: 'Ganzjährig',
        flightTime: '4,5 Std.',
        idealFor: ['Winterflucht', 'Familien', 'Luxus', 'Natur'],
        description:
          'Die Kanarischen Inseln bieten selbst im deutschen Winter 22 bis 25 °C, beheizte Hotelpools, spektakuläre Vulkanlandschaften auf Teneriffa und endlose Dünenstrände auf Gran Canaria und Fuerteventura.',
        highlights: [
          'Sonnensichere Costa Adeje & Nationalpark Teide',
          'Dünen von Maspalomas & kilometerlange Strände in Jandía',
          'Ganzjährig beheizte 5*-Resort-Pools',
        ],
      },
      {
        slug: 'andalusien',
        name: 'Andalusien',
        tagline: 'Costa del Sol, Costa de la Luz & authentisches spanisches Lebensgefühl',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '27 °C',
        bestMonths: 'April – Okt',
        flightTime: '3 Std.',
        idealFor: ['Strand & Kultur', 'Genießer', 'Familien', 'Golf'],
        description:
          'Zwischen den goldenen Atlantikstränden der Costa de la Luz bei Novo Sancti Petri und der sonnenverwöhnten Costa del Sol bei Marbella warten großzügige Strandresorts und andalusische Kulturhighlights.',
        highlights: [
          'Kilometerlange feine Sandstrände bei Conil & Chiclana',
          'Marbella, Málaga & weiße Bergdörfer im Hinterland',
          'Über 300 Sonnentage pro Jahr',
        ],
      },
    ],
  },
  {
    slug: 'griechenland',
    name: 'Griechenland',
    flag: '🇬🇷',
    subtitle: 'Ägäis-Türkis, moderne Swim-Up-Resorts & legendäre Gastfreundschaft',
    heroImage: '/images/crete.jpg',
    galleryPool: ['/images/crete.jpg', '/images/rhodes.jpg', '/images/sardinia.jpg'],
    flightTime: 'ca. 3 – 3,5 Std.',
    bestTime: 'Mai – Oktober',
    avgTemp: '28 °C',
    currency: 'Euro (EUR)',
    basePrice: 369,
    climateTable: buildClimate(
      [15, 15, 17, 20, 24, 28, 31, 31, 28, 24, 20, 16],
      [16, 15, 16, 17, 20, 23, 25, 26, 25, 23, 20, 17],
      [4, 5, 6, 8, 10, 12, 13, 12, 10, 7, 5, 4],
      [9, 7, 6, 3, 2, 1, 0, 0, 1, 4, 6, 8],
      [5, 6, 7, 8, 9, 10]
    ),
    intro:
      'Griechenland verzaubert mit tiefblauem Ägäis-Wasser, modernen Design- und Swim-Up-Hotels, weiß getünchten Küstendörfern und einer der besten Küchen Europas. Kreta, Rhodos und Kos gehören zu den sonnenreichsten Inseln des gesamten Mittelmeers.',
    seoGuide:
      'Besonders im Mai, Juni sowie im späten September und Oktober bietet Griechenland perfektes Badewetter bei angenehmen 25 bis 28 °C und deutlich günstigeren Hotelpreisen als im Hochsommer. Viele neu eröffnete 5*-Boutique-Resorts bieten stilvolle Adults-Only-Bereiche sowie moderne Familien-Aquaparks.',
    highlights: [
      'Über 300 Sonnentage auf Kreta, Rhodos und Kos',
      'Große Auswahl an modernen 5*-Resorts mit Swim-Up- & Privatpool-Suiten',
      'Kristallklares Wasser mit zahllosen Stränden mit Blauer Flagge',
      'Authentische Tavernen & erstklassige mediterrane Küche',
    ],
    faqs: [
      {
        q: 'Welche griechische Insel hat das wärmste Meer im Herbst?',
        a: 'Kreta und Rhodos liegen ganz im Süden der Ägäis und bieten oft bis Ende Oktober Wassertemperaturen um 23 bis 24 °C.',
      },
      {
        q: 'Ist Kos gut für Familienurlaub geeignet?',
        a: 'Ja! Kos ist vergleichsweise flach, bietet kilometerlange flache Sandstrände in Marmari, Tigaki und Mastichari sowie sehr kurze Flughafentransfers.',
      },
      {
        q: 'Sind bei Griechenland-Pauschalreisen Flüge & Transfer inklusive?',
        a: 'Alle Pauschalreisen und Deals auf www.verduften.de enthalten standardmäßig Hin- und Rückflug sowie in der Regel den Hoteltransfer vor Ort.',
      },
    ],
    regions: [
      {
        slug: 'kreta',
        name: 'Kreta',
        tagline: 'Traumlagunen wie Elafonissi, Chania & 5*-Design-Resorts',
        heroImage: '/images/crete.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '3,2 Std.',
        idealFor: ['Paare', 'Luxus', 'Familien', 'Boutique'],
        description:
          'Die größte Insel Griechenlands begeistert mit karibischen Lagunen (Balos, Elafonissi), venezianischen Hafenstädten und herausragenden 5-Sterne-Resorts rund um Elounda, Georgioupolis und Rethymno.',
        highlights: [
          'Lagune von Balos & rosafarbener Strand Elafonissi',
          'Hochwertige Swim-Up- & Privatpool-Resorts',
          'Charmante Altstädte von Chania & Rethymno',
        ],
      },
      {
        slug: 'rhodos',
        name: 'Rhodos',
        tagline: 'Lindos-Bucht, 300 Sonnentage & geschützte Ostküstenstrände',
        heroImage: '/images/rhodes.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '3,3 Std.',
        idealFor: ['All Inclusive', 'Paare', 'Familien', 'Kultur'],
        description:
          'An der windgeschützten Ostküste zwischen Kallithea, Kolymbia und Lindos warten glasklare Badebuchten, erstklassige All-Inclusive-Hotels und die UNESCO-Altstadt von Rhodos-Stadt.',
        highlights: [
          'Bilderbuch-Bucht und Akropolis von Lindos',
          'Anthony-Quinn-Bucht & Tsambika Beach',
          'UNESCO-Weltkulturerbe Altstadt Rhodos',
        ],
      },
      {
        slug: 'kos',
        name: 'Kos',
        tagline: 'Feine Sandstrände, kurze Transfers & entspannte Fahrrad-Insel',
        heroImage: '/images/crete.jpg',
        avgTemp: '27 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '3,1 Std.',
        idealFor: ['Familien', 'Paare', 'All Inclusive', 'Radfans'],
        description:
          'Kos punktet mit puderweichen Sandstränden in Tigaki, Marmari und Kardamena, stylischen neuen Beach-Resorts und herrlich entspannter Inselatmosphäre.',
        highlights: [
          'Flache Sandstrände in Marmari, Tigaki & Mastichari',
          'Stylische neue Adults-Only- & Familien-Clubs',
          'Kurze Transfers ab Flughafen Kos (15 – 35 Min.)',
        ],
      },
    ],
  },
  {
    slug: 'tuerkei',
    name: 'Türkei',
    flag: '🇹🇷',
    subtitle: 'Weltklasse 5* Ultra All Inclusive, Aquaparks & endlose goldene Strände',
    heroImage: '/images/turkey.jpg',
    galleryPool: ['/images/turkey.jpg', '/images/crete.jpg', '/images/egypt.jpg'],
    flightTime: 'ca. 3,5 Std.',
    bestTime: 'April – November',
    avgTemp: '29 °C',
    currency: 'Türkische Lira (TRY)',
    basePrice: 329,
    climateTable: buildClimate(
      [15, 16, 18, 22, 26, 31, 34, 34, 31, 26, 21, 17],
      [17, 17, 17, 18, 21, 25, 27, 28, 27, 25, 21, 18],
      [5, 6, 7, 8, 10, 12, 13, 12, 10, 8, 6, 5],
      [9, 7, 6, 4, 2, 1, 0, 0, 1, 4, 6, 9],
      [4, 5, 6, 9, 10, 11]
    ),
    intro:
      'Für 5-Sterne-Ultra-All-Inclusive zum unschlagbaren Preis ist die Türkei unangefochtener Europameister. Riesige Poollandschaften, eigene Aquaparks, 24h-Patisserien und endlose Sandstrände machen die Türkische Riviera, Side und die grüne Ägäis zu absoluten Bestsellern.',
    seoGuide:
      'Wer im April, Mai, Oktober oder November reist, findet 5-Sterne-Luxusresorts mit beheizten Außenpools oft schon unter 450 € inklusive Direktflug nach Antalya. Familien profitieren von riesigen Rutschenparks und deutschsprachigen Kinderclubs, während Paare die exklusiven Pinienbuchten rund um Bodrum lieben.',
    highlights: [
      'Bestes Preis-Leistungs-Verhältnis für 5* Ultra All Inclusive am Mittelmeer',
      'Riesige Aquaparks, Kids-Clubs & direkte Privatstrände mit Badestegen',
      'Besonders lange Badesaison von April bis tief in den November',
      'Visumfreie Einreise für deutsche Staatsbürger mit Personalausweis',
    ],
    faqs: [
      {
        q: 'Belek, Side oder Bodrum – welche Region passt zu mir?',
        a: 'Belek steht für 5*-Luxusresorts mit kurzem Transfer (35 Min.). Side & Alanya bieten top Familienhotels zu günstigen Preisen. Bodrum an der Ägäis besticht durch piniengrüne Buchten und Beachclub-Lifestyle.',
      },
      {
        q: 'Kann man im November noch in der Türkei baden?',
        a: 'Ja! An der Türkischen Riviera herrschen Anfang bis Mitte November oft noch 22–24 °C Luft- und rund 21 °C Wassertemperatur, zudem sind viele 5*-Hotelpools beheizt.',
      },
      {
        q: 'Was bedeutet Ultra All Inclusive in der Türkei?',
        a: 'Ultra All Inclusive umfasst meist 24-Stunden-Verpflegung, ausgewählte internationale Markengetränke, Patisserie, Eis, Minibar-Auffüllung und häufig einen kostenlosen Besuch im À-la-carte-Restaurant.',
      },
    ],
    regions: [
      {
        slug: 'tuerkische-riviera',
        name: 'Türkische Riviera',
        tagline: 'Antalya, Lara & Belek – Flaggschiff-Resorts direkt am Sandstrand',
        heroImage: '/images/turkey.jpg',
        avgTemp: '29 °C',
        bestMonths: 'April – Nov',
        flightTime: '3,5 Std.',
        idealFor: ['All Inclusive', 'Luxus', 'Familien', 'Aquapark'],
        description:
          'Zwischen Antalya-Lara und Belek liegen die berühmtesten 5*-Ultra-All-Inclusive-Resorts der Türkei – mit kurzen Transfers (20–35 Min.), privaten Badestegen und Weltklasse-Gastronomie.',
        highlights: [
          'Nur 20–35 Minuten Transfer vom Flughafen Antalya',
          '24h Ultra All Inclusive & riesige Lagunenpools',
          'Feine Sandstrände mit Cabanas & Beachbars',
        ],
      },
      {
        slug: 'aegaeis',
        name: 'Türkische Ägäis',
        tagline: 'Bodrum, Marmaris & Kusadasi – grüne Pinienbuchten & Beachclub-Flair',
        heroImage: '/images/turkey.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '3,3 Std.',
        idealFor: ['Paare', 'Adults Only', 'Design', 'All Inclusive'],
        description:
          'Die Türkische Ägäis erinnert mit ihren tiefblauen, von Pinien gesäumten Buchten und niedriger Luftfeuchtigkeit an eine exklusive Mischung aus St. Tropez und griechischen Inseln.',
        highlights: [
          'Stylische Beachclub-Resorts rund um Bodrum',
          'Angenehm trockenes Klima mit frischer Meeresbrise',
          'Glasklare Badebuchten perfekt zum Schwimmen',
        ],
      },
      {
        slug: 'side-alanya',
        name: 'Side & Alanya',
        tagline: 'Flache Familienstrände, antike Tempel & echte Preis-Kracher',
        heroImage: '/images/turkey.jpg',
        avgTemp: '29 °C',
        bestMonths: 'April – Nov',
        flightTime: '3,5 Std.',
        idealFor: ['Familien', 'Preis-Leistung', 'All Inclusive', 'Aquapark'],
        description:
          'Rund um Side, Evrenseki, Colakli und Alanya warten extrem flach abfallende Sandstrände, erstklassige Familien-Aquaparks und einige der günstigsten 5-Sterne-Deals Europas.',
        highlights: [
          'Antike Altstadt & Apollon-Tempel direkt am Meer in Side',
          'Besonders familienfreundliche, breite Sandstrände',
          'Top 5*-All-Inclusive-Angebote ab unter 360 €',
        ],
      },
    ],
  },
  {
    slug: 'aegypten',
    name: 'Ägypten',
    flag: '🇪🇬',
    subtitle: 'Ganzjährige Sonne am Roten Meer, bunte Hausriffe & 5*-Strandresorts',
    heroImage: '/images/egypt.jpg',
    galleryPool: ['/images/egypt.jpg', '/images/turkey.jpg', '/images/thailand.jpg'],
    flightTime: 'ca. 4,5 – 5 Std.',
    bestTime: 'Ganzjährig (ideal Okt – Mai)',
    avgTemp: '29 °C',
    currency: 'Ägyptisches Pfund (EGP)',
    basePrice: 349,
    climateTable: buildClimate(
      [22, 23, 25, 29, 33, 35, 36, 36, 34, 31, 27, 23],
      [22, 21, 22, 23, 25, 26, 28, 28, 27, 26, 24, 23],
      [8, 9, 9, 10, 11, 12, 12, 11, 10, 9, 8, 8],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [1, 2, 3, 4, 5, 10, 11, 12]
    ),
    intro:
      'Ägypten ist das verlässlichste Winterflucht-Ziel auf der Mittelstrecke: Null Regentage, 23–30 °C selbst im Winter, farbenprächtige Korallenriffe direkt vor dem Hotelstrand und weitläufige 5-Sterne-All-Inclusive-Resorts zu sensationellen Preisen.',
    seoGuide:
      'Auf www.verduften.de vergleichen wir die schönsten Buchten am Roten Meer: Hurghada & Makadi Bay für Familien und kurze Transfers, Marsa Alam für unberührte Riffe mit Meeresschildkröten und Sharm El Sheikh auf der Sinai-Halbinsel für weltberühmte Tauch- und Schnorchelspots.',
    highlights: [
      '365 Tage Sonnengarantie mit nahezu 0 Regentagen pro Jahr',
      'Schnorcheln & Tauchen an bunten Korallenriffen direkt am Hotelsteg',
      'Beheizte Pools & große Aquaparks ideal für den Winterurlaub',
      'Großzügige 5-Sterne-All-Inclusive-Resorts ab unter 370 € inkl. Flug',
    ],
    faqs: [
      {
        q: 'Wann ist die beste Reisezeit für Ägypten?',
        a: 'Von Oktober bis Mai herrschen perfekte 23 bis 31 °C. Im Hochsommer ist es sehr warm (35–36 °C), dank trockener Luft und stetigem Meereswind aber am Strand gut auszuhalten.',
      },
      {
        q: 'Welcher Ort am Roten Meer hat die schönsten Riffe?',
        a: 'Marsa Alam (z. B. Abu Dabbab, Port Ghalib) und Sharm El Sheikh (Ras Mohammed) zählen zu den besten Schnorchel- und Tauchrevieren der Welt. Auch Makadi Bay und Soma Bay bei Hurghada bieten traumhafte Hausriffe.',
      },
      {
        q: 'Brauche ich ein Visum für Hurghada oder Sharm El Sheikh?',
        a: 'Für Hurghada und Marsa Alam erhältst du das Touristenvisum unkompliziert bei Ankunft am Flughafen (ca. 25 USD) oder vorab als E-Visum. Auf dem Sinai (Sharm El Sheikh) reicht für reine Resort-Aufenthalte bis 15 Tage meist das kostenlose Sinai-Only-Visum.',
      },
    ],
    regions: [
      {
        slug: 'hurghada',
        name: 'Hurghada',
        tagline: 'Makadi Bay, Soma Bay & Sahl Hasheesh – 5* All Inclusive am Roten Meer',
        heroImage: '/images/egypt.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Ganzjährig',
        flightTime: '4,5 Std.',
        idealFor: ['Winterflucht', 'Familien', 'All Inclusive', 'Aquapark'],
        description:
          'Besonders die gepflegten Ferienbuchten Makadi Bay, Sahl Hasheesh, El Gouna und Soma Bay begeistern mit flachen Sandstränden, bunten Hausriffen und kurzen Flughafentransfers.',
        highlights: [
          'Exklusive Badebuchten Makadi Bay & Sahl Hasheesh',
          'Bootsausflüge nach Giftun & Orange Bay',
          'Große Auswahl an Aquapark- & Adults-Only-Resorts',
        ],
      },
      {
        slug: 'marsa-alam',
        name: 'Marsa Alam',
        tagline: 'Unberührte Korallenriffe, Meeresschildkröten & entspannte Ruhe',
        heroImage: '/images/egypt.jpg',
        avgTemp: '29 °C',
        bestMonths: 'Ganzjährig',
        flightTime: '5 Std.',
        idealFor: ['Schnorchler', 'Paare', 'Ruhesuchende', 'All Inclusive'],
        description:
          'Weiter südlich gelegen lockt Marsa Alam mit extrem warmem Winterwasser, intakten Korallengärten in Port Ghalib und der berühmten Schildkröten-Bucht Abu Dabbab.',
        highlights: [
          'Schnorcheln mit Meeresschildkröten in Abu Dabbab',
          'Eigener Zielflughafen mit kurzen Transfers nach Port Ghalib',
          'Deutlich ruhiger und naturbelassener als Hurghada',
        ],
      },
      {
        slug: 'sharm-el-sheikh',
        name: 'Sharm El Sheikh',
        tagline: 'Sinai-Bergkulisse, Nationalpark Ras Mohammed & schicke 5*-Resorts',
        heroImage: '/images/egypt.jpg',
        avgTemp: '29 °C',
        bestMonths: 'Ganzjährig',
        flightTime: '4,5 Std.',
        idealFor: ['Taucher', 'Luxus', 'Adults Only', 'Winterflucht'],
        description:
          'An der Südspitze des Sinai kombiniert Sharm El Sheikh windgeschützte Buchten wie Naama Bay und Sharks Bay mit erstklassigen 5-Sterne-Resorts und spektakulären Steilwand-Riffen.',
        highlights: [
          'Weltberühmter Unterwasser-Nationalpark Ras Mohammed',
          'Windgeschützte Buchten – ideal von Dezember bis Februar',
          'Elegante Promenaden & moderne Luxushotels',
        ],
      },
    ],
  },
  {
    slug: 'italien',
    name: 'Italien',
    flag: '🇮🇹',
    subtitle: 'Karibik-Strände auf Sardinien, Dolce Vita auf Sizilien & Gardasee-Flair',
    heroImage: '/images/sardinia.jpg',
    galleryPool: ['/images/sardinia.jpg', '/images/mallorca.jpg', '/images/sardinia.jpg'],
    flightTime: 'ca. 1,5 – 2,5 Std.',
    bestTime: 'Mai – Oktober',
    avgTemp: '27 °C',
    currency: 'Euro (EUR)',
    basePrice: 339,
    climateTable: buildClimate(
      [13, 14, 16, 19, 23, 27, 30, 31, 27, 23, 18, 14],
      [14, 14, 14, 16, 18, 22, 25, 26, 24, 21, 18, 15],
      [4, 5, 6, 7, 9, 10, 11, 10, 8, 6, 5, 4],
      [7, 6, 6, 5, 4, 2, 1, 1, 4, 6, 7, 7],
      [5, 6, 7, 8, 9, 10]
    ),
    intro:
      'La Dolce Vita in nur zwei Flugstunden: Von den smaragdgrünen Traumstränden Sardiniens über die sonnige Insel Sizilien bis zu den klassischen Familienstränden an der Adria und dem Gardasee vereint Italien Spitzenkulinarik mit mediterraner Schönheit.',
    seoGuide:
      'Italien ist ideal für Genießer, Familien und Roadtrip-Fans. Besonders außerhalb des italienischen Ferienmonats August – also im Mai, Juni, September und Oktober – erwarten dich entspannte Traumstrände und bis zu 40 % günstigere Pauschalreisen.',
    highlights: [
      'Karibik-Feeling an Sardiniens Costa Smeralda & im Maddalena-Archipel',
      'Weltberühmte italienische Küche, Wein & Espresso-Kultur',
      'Kurze Anreise per Direktflug (2 Std.) oder bequem mit dem eigenen Auto',
      'Perfekte Mischung aus Strand, Natur, Kultur & Familienhotels',
    ],
    faqs: [
      {
        q: 'Wann sollte man Italien eher meiden, wenn man günstig reisen möchte?',
        a: 'Im August (besonders rund um Ferragosto am 15. August) machen die Italiener selbst Urlaub – die Preise sind dann am höchsten. Mai, Juni, September und Oktober sind deutlich günstiger und ruhiger.',
      },
      {
        q: 'Welche Region in Italien hat die schönsten Strände?',
        a: 'Sardinien gilt mit weißem Puderzuckersand und smaragdgrünem Wasser als die „Karibik Europas“. Auch Sizilien (San Vito Lo Capo, Cefalù) bietet traumhafte Badebuchten.',
      },
      {
        q: 'Gibt es in Italien auch All-Inclusive-Hotels?',
        a: 'Ja, vor allem an der Adria, in Kalabrien, auf Sizilien und in ausgewählten Familienclubs auf Sardinien findest du attraktive All-Inclusive- und Soft-AI-Pakete.',
      },
    ],
    regions: [
      {
        slug: 'sardinien',
        name: 'Sardinien',
        tagline: 'Costa Smeralda, weißer Puderzuckersand & smaragdgrünes Meer',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '27 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '2,2 Std.',
        idealFor: ['Strandliebhaber', 'Paare', 'Luxus', 'Familien'],
        description:
          'Sardinien begeistert mit glasklaren Buchten an der Costa Smeralda, rund um San Teodoro und im Süden bei Villasimius – perfekt für anspruchsvollen Strandurlaub.',
        highlights: [
          'Bootsausflüge ins Maddalena-Archipel',
          'Feinster weißer Sand in San Teodoro & Chia',
          'Charmante Strandhotels ohne Hochhaus-Skyline',
        ],
      },
      {
        slug: 'sizilien',
        name: 'Sizilien',
        tagline: 'Taormina, Ätna-Panorama & feinste sizilianische Kulinarik',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '28 °C',
        bestMonths: 'April – Okt',
        flightTime: '2,5 Std.',
        idealFor: ['Kultur & Strand', 'Genießer', 'Paare'],
        description:
          'Sizilien verbindet sonnige Strände bei Taormina, Cefalù und im Süden mit beeindruckender Antike, dem Vulkan Ätna und unvergesslichem Streetfood.',
        highlights: [
          'Malerisches Taormina & Isola Bella',
          'Ausflüge zum Ätna & ins Tal der Tempel',
          'Lange warme Saison von April bis Ende Oktober',
        ],
      },
      {
        slug: 'gardasee-adria',
        name: 'Gardasee & Adria',
        tagline: 'Beliebte Familienstrände, italienisches Flair & kurze Anreise',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '26 °C',
        bestMonths: 'Mai – Sep',
        flightTime: '1,5 Std. / Auto',
        idealFor: ['Familien', 'Eigenanreise', 'Kurztrips', 'Aktiv'],
        description:
          'Ob mediterranes Seepanorama am Gardasee oder endlos flache Kinderstrände in Jesolo, Bibione und Caorle – ideal für entspannten Urlaub mit kurzer Anreise.',
        highlights: [
          'Flache Sandstrände & Freizeitparks wie Gardaland',
          'Malerische Hafenorte wie Sirmione, Limone & Malcesine',
          'Perfekt für Flug-Pauschalreise oder Eigenanreise',
        ],
      },
    ],
  },
  {
    slug: 'portugal',
    name: 'Portugal',
    flag: '🇵🇹',
    subtitle: 'Goldene Felsbuchten an der Algarve, Blumeninsel Madeira & Atlantik-Charme',
    heroImage: '/images/sardinia.jpg',
    galleryPool: ['/images/sardinia.jpg', '/images/tenerife.jpg', '/images/mallorca.jpg'],
    flightTime: 'ca. 3 – 4,5 Std.',
    bestTime: 'April – Oktober (Madeira ganzjährig)',
    avgTemp: '25 °C',
    currency: 'Euro (EUR)',
    basePrice: 379,
    climateTable: buildClimate(
      [16, 17, 19, 20, 23, 26, 29, 29, 27, 23, 19, 17],
      [16, 16, 16, 17, 18, 20, 21, 22, 22, 20, 18, 17],
      [6, 6, 7, 9, 10, 11, 12, 11, 9, 7, 6, 5],
      [7, 6, 5, 4, 2, 1, 0, 0, 2, 5, 7, 8],
      [4, 5, 6, 7, 8, 9, 10]
    ),
    intro:
      'Portugal verzaubert mit spektakulären goldfarbenen Sandsteinklippen an der Algarve, dem ganzjährig grünen Naturparadies Madeira und der trendigen Hauptstadt Lissabon samt nahen Atlantikstränden.',
    seoGuide:
      'Die Algarve punktet mit über 300 Sonnentagen, erstklassigen Golf- und Strandresorts sowie frischem Fisch. Madeira hingegen ist ein ganzjähriges Traumziel für Aktivurlauber, Wellness-Fans und Genießer mit spektakulären Steilküsten und Infinity-Pools über dem Atlantik.',
    highlights: [
      'Weltberühmte goldene Felsbuchten & Grotten (Benagil) an der Algarve',
      'Ganzjährig mildes Frühlingsklima auf der Blumeninsel Madeira',
      'Stilvolle 4*- & 5*-Resorts mit Top-Bewertungen und exzellenter Küche',
      'Perfekte Kombination aus Strand, Wandern, Surfen & Städtetrip',
    ],
    faqs: [
      {
        q: 'Wie warm ist der Atlantik an der Algarve?',
        a: 'Im Hochsommer und Frühherbst (Juli bis Oktober) erreicht der Atlantik an der Algarve angenehme 21 bis 23 °C – sehr erfrischend bei 28–30 °C Lufttemperatur.',
      },
      {
        q: 'Wann ist die beste Reisezeit für Madeira?',
        a: 'Madeira ist ein Ganzjahresziel mit 19 bis 26 °C. Im Frühjahr blüht die ganze Insel, während der Herbst perfekt für milde Badetage und Levada-Wanderungen ist.',
      },
      {
        q: 'Wie lange fliegt man nach Portugal?',
        a: 'Nach Faro (Algarve) und Lissabon dauert der Direktflug ca. 3 Stunden, nach Funchal auf Madeira rund 4 bis 4,5 Stunden.',
      },
    ],
    regions: [
      {
        slug: 'algarve',
        name: 'Algarve',
        tagline: 'Spektakuläre Sandsteinfelsen, goldene Buchten & 300 Sonnentage',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '26 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '3 Std.',
        idealFor: ['Paare', 'Familien', 'Luxus', 'Golf'],
        description:
          'Zwischen Lagos, Albufeira, Carvoeiro und Tavira reihen sich die wohl fotogensten Felsbuchten Europas – ergänzt durch hochwertige Strand- und Klippenresorts.',
        highlights: [
          'Praia da Marinha & berühmte Grotte von Benagil',
          'Malerische Fischerorte & feine Fischrestaurants',
          'Top 5*-Klippenresorts mit Atlantikblick',
        ],
      },
      {
        slug: 'madeira',
        name: 'Madeira',
        tagline: 'Blumeninsel im Atlantik mit Levadas, Infinity-Pools & ewigem Frühling',
        heroImage: '/images/tenerife.jpg',
        avgTemp: '23 °C',
        bestMonths: 'Ganzjährig',
        flightTime: '4,3 Std.',
        idealFor: ['Aktiv & Wellness', 'Paare', 'Adults Only', 'Winterflucht'],
        description:
          'Üppiges Grün, dramatische Steilküsten, charmantes Funchal und stilvolle 5-Sterne-Terrassenhotels direkt über dem Atlantik machen Madeira einzigartig.',
        highlights: [
          'Spektakuläre Levada-Wanderungen & Aussichtspunkte',
          'Charmante Altstadt & Seilbahn in Funchal',
          'Ganzjährig mildes Klima ohne extreme Hitze',
        ],
      },
      {
        slug: 'lissabon-kueste',
        name: 'Lissabon & Küste',
        tagline: 'Cascais, Estoril & Lissabon – Citytrip trifft Atlantikstrand',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '25 °C',
        bestMonths: 'April – Okt',
        flightTime: '3,2 Std.',
        idealFor: ['Städtetrip & Strand', 'Paare', 'Genießer'],
        description:
          'Nur 30 Minuten von Lissabons historischer Altstadt entfernt laden die eleganten Küstenorte Cascais und Estoril mit feinen Stränden und stilvollen Hotels zum Verweilen ein.',
        highlights: [
          'Perfekte Kombi aus Lissabon-Sightseeing & Strandurlaub',
          'Märchenschlösser von Sintra direkt vor der Tür',
          'Legendäre Pastéis de Nata & Atlantik-Vibe',
        ],
      },
    ],
  },
  {
    slug: 'thailand',
    name: 'Thailand',
    flag: '🇹🇭',
    subtitle: 'Tropische Palmenstrände, exotische 5*-Resorts & legendäre Küche',
    heroImage: '/images/thailand.jpg',
    galleryPool: ['/images/thailand.jpg', '/images/thailand.jpg', '/images/thailand.jpg'],
    flightTime: 'ca. 11 – 12 Std.',
    bestTime: 'November – April (Koh Samui Jan – Sep)',
    avgTemp: '31 °C',
    currency: 'Thailändischer Baht (THB)',
    basePrice: 879,
    climateTable: buildClimate(
      [31, 32, 33, 33, 32, 31, 31, 31, 30, 30, 30, 31],
      [28, 28, 29, 29, 29, 29, 29, 29, 28, 28, 28, 28],
      [9, 9, 9, 8, 6, 6, 6, 6, 5, 6, 7, 8],
      [3, 2, 4, 9, 16, 15, 16, 16, 18, 17, 11, 5],
      [1, 2, 3, 4, 11, 12]
    ),
    intro:
      'Das Land des Lächelns ist der unangefochtene Favorit für Fernreisen aus Deutschland: 5-Sterne-Beachfront-Resorts unter Kokospalmen, kristallklares 29 °C warmes Meer, weltberühmtes Streetfood und herzliche Gastfreundschaft zu erstaunlich fairen Preisen.',
    seoGuide:
      'Für die Westküste rund um Phuket und Khao Lak ist die Trockenzeit von November bis April optimal. Wer im deutschen Sommer nach Thailand möchte, wählt die Golfinsel Koh Samui, die genau zwischen Mai und September hervorragendes Badewetter bietet.',
    highlights: [
      'Exotischer 5*-Luxus am Palmenstrand oft schon unter 1.000 € inkl. Flug',
      'Ganzjährig tropische 28–29 °C Wassertemperatur',
      'Traumhafte Inselhopping-Touren (Phi Phi, Similan Islands, Ang Thong)',
      'Günstige Nebenkosten vor Ort für Spitzen-Gastronomie & Thai-Massagen',
    ],
    faqs: [
      {
        q: 'Phuket, Khao Lak oder Koh Samui – was ist besser?',
        a: 'Phuket bietet die größte Vielfalt aus Traumstränden, Ausflügen und Restaurants. Khao Lak ist ruhiger mit endlosen Naturstränden. Koh Samui ist ideal für Boutique-Flair und sogar im Sommer perfekt bereisbar.',
      },
      {
        q: 'Welche Verpflegung empfiehlt sich in Thailand?',
        a: 'Frühstück ist in Thailand die beliebteste Wahl, da direkt am Strand und auf Nachtmärkten exzellentes Essen für wenige Euro serviert wird. Für abgelegene Luxusresorts lohnt auch Halbpension oder All Inclusive.',
      },
      {
        q: 'Benötigen deutsche Urlauber ein Visum für Thailand?',
        a: 'Für touristische Aufenthalte bis 60 Tage ist die Einreise für deutsche Staatsbürger aktuell visumfrei möglich (Reisepass mind. 6 Monate gültig).',
      },
    ],
    regions: [
      {
        slug: 'phuket',
        name: 'Phuket',
        tagline: 'Andamanen-Traumstrände, Infinity-Pools & Phi Phi Inselhopping',
        heroImage: '/images/thailand.jpg',
        avgTemp: '31 °C',
        bestMonths: 'Nov – Apr',
        flightTime: '11,5 Std.',
        idealFor: ['Fernreise', 'Paare', 'Luxus', 'Inselhopping'],
        description:
          'An den entspannten Westküstenstränden Bang Tao, Kata Noi, Kamala und Mai Khao erwarten dich erstklassige 5*-Strandresorts mit spektakulären Sonnenuntergängen.',
        highlights: [
          'Feinsandige Buchten Kata Noi, Bang Tao & Mai Khao',
          'Bootstouren zu Phi Phi Islands & Phang Nga Bucht',
          'Authentische Nachtmärkte & luxuriöse Thai-Spas',
        ],
      },
      {
        slug: 'khao-lak',
        name: 'Khao Lak',
        tagline: 'Endlose Palmenstrände, Dschungel-Nationalpark & Similan Islands',
        heroImage: '/images/thailand.jpg',
        avgTemp: '31 °C',
        bestMonths: 'Nov – Apr',
        flightTime: '11,5 Std.',
        idealFor: ['Ruhesuchende', 'Familien', 'Natur', 'Paare'],
        description:
          'Nur 75 Minuten nördlich von Phuket begeistert Khao Lak mit kilometerlangen, ruhigen Stränden, weitläufigen Lagunen-Resorts und dem nahen Khao-Sok-Regenwald.',
        highlights: [
          'Startpunkt für Schnorchelausflüge zu den Similan Islands',
          'Kilometerlange, unverbaute Sandstrände',
          'Erstklassige Resorts mit Pool-Access-Zimmern',
        ],
      },
      {
        slug: 'koh-samui',
        name: 'Koh Samui',
        tagline: 'Kokospalmen-Insel im Golf von Thailand – auch im Sommer top!',
        heroImage: '/images/thailand.jpg',
        avgTemp: '30 °C',
        bestMonths: 'Jan – Sep',
        flightTime: '12,5 Std.',
        idealFor: ['Sommer-Fernreise', 'Paare', 'Boutique', 'Adults Only'],
        description:
          'Mit palmengesäumten Buchten wie Bophut, Choeng Mon und Lamai sowie traumhaften Boutique-Villen ist Koh Samui die perfekte Ganzjahres-Trauminsel.',
        highlights: [
          'Auch im Juli & August hervorragendes Badewetter',
          'Charmantes Fisherman’s Village in Bophut',
          'Tagesausflüge in den Ang Thong Marine Nationalpark',
        ],
      },
    ],
  },
  {
    slug: 'malediven',
    name: 'Malediven',
    flag: '🇲🇻',
    subtitle: 'Barfuß-Luxus, Wasservillen über türkisen Lagunen & unvergessliche Hausriffe',
    heroImage: '/images/thailand.jpg',
    galleryPool: ['/images/thailand.jpg', '/images/thailand.jpg', '/images/thailand.jpg'],
    flightTime: 'ca. 10 Std.',
    bestTime: 'November – April',
    avgTemp: '30 °C',
    currency: 'Maledivische Rufiyaa / USD',
    basePrice: 1399,
    climateTable: buildClimate(
      [30, 30, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30],
      [28, 28, 29, 29, 29, 29, 28, 28, 28, 28, 28, 28],
      [9, 9, 9, 8, 7, 7, 7, 7, 7, 7, 8, 8],
      [4, 3, 4, 8, 12, 12, 11, 11, 12, 13, 11, 7],
      [1, 2, 3, 4, 11, 12]
    ),
    intro:
      'Eine eigene kleine Koralleninsel, puderzuckerweißer Sand unter nackten Füßen und türkis schimmernde Lagunen voller bunter Rifffische: Die Malediven sind der Inbegriff des Traumurlaubs – und dank cleverer All-Inclusive-Deals oft günstiger als gedacht.',
    seoGuide:
      'Auf den Malediven lohnt sich fast immer All Inclusive, da Speisen und Getränke auf Resort-Inseln sonst hochpreisig sind. Im Nord-Malé-Atoll sparst du dir den teuren Wasserflugzeug-Transfer dank kurzem Speedboot-Transfer (15–45 Min.), während Süd-Ari- und Baa-Atoll mit Walhaien und Mantas verzaubern.',
    highlights: [
      'Traumhafte Strand- und Wasservillen direkt über der Lagune',
      'Schnorcheln mit Riffhaien, Schildkröten & Mantas am Hausriff',
      'Rundum-sorglos All-Inclusive-Pakete inkl. Boot- oder Wasserflugzeugtransfer',
      'Konstant 30 °C Luft- und 28–29 °C Wassertemperatur das ganze Jahr',
    ],
    faqs: [
      {
        q: 'Lohnt sich All Inclusive auf den Malediven?',
        a: 'Unbedingt! Da jede Hotelinsel ein eigenes geschlossenes Resort ist, schützt All Inclusive zuverlässig vor hohen Nebenkosten für Getränke und Abendessen.',
      },
      {
        q: 'Speedboot oder Wasserflugzeug – was ist der Unterschied?',
        a: 'Inseln im Nord- und Süd-Malé-Atoll erreichst du schnell und günstig per Speedboot. Weiter entfernte Atolle (Ari, Baa) fliegst du spektakulär per Wasserflugzeug an.',
      },
      {
        q: 'Wann sind die Malediven am günstigsten?',
        a: 'Zwischen Mai und Oktober (Nebensaison) sinken die Preise oft um 30–40 % bei weiterhin 30 °C und meist nur kurzen tropischen Schauern.',
      },
    ],
    regions: [
      {
        slug: 'nord-male-atoll',
        name: 'Nord-Malé-Atoll',
        tagline: 'Kurzer Speedboot-Transfer, weiße Sandbänke & Top-All-Inclusive-Inseln',
        heroImage: '/images/thailand.jpg',
        avgTemp: '30 °C',
        bestMonths: 'Nov – Apr',
        flightTime: '10 Std.',
        idealFor: ['Honeymoon', 'All Inclusive', 'Luxus', 'Kurzer Transfer'],
        description:
          'Nur 15 bis 50 Minuten per Speedboot vom Flughafen Malé entfernt erwarten dich ikonische Barfuß-Inseln mit traumhaften Lagunen und erstklassigen Wasservillen.',
        highlights: [
          'Kein langer Weiterflug – schneller Speedboot-Transfer',
          'Riesige türkisblaue Badelagunen',
          'Sehr beliebte 4,5*- und 5*-All-Inclusive-Inseln',
        ],
      },
      {
        slug: 'sued-ari-atoll',
        name: 'Süd-Ari-Atoll',
        tagline: 'Walhaie, spektakuläre Hausriffe & Anreise per Wasserflugzeug',
        heroImage: '/images/thailand.jpg',
        avgTemp: '30 °C',
        bestMonths: 'Nov – Apr',
        flightTime: '10,5 Std.',
        idealFor: ['Schnorchler', 'Taucher', 'Luxus', 'Paare'],
        description:
          'Das Süd-Ari-Atoll ist weltberühmt für ganzjährige Walhai-Sichtungen, artenreiche Hausriffe und unvergessliche Wasserflugzeug-Flüge über unzählige Korallenringe.',
        highlights: [
          'Eines der besten Walhai- und Schnorchelreviere weltweit',
          'Spektakulärer Transfer per Wasserflugzeug',
          'Idyllische Barfuß-Resorts mit weitläufigen Stränden',
        ],
      },
      {
        slug: 'baa-atoll',
        name: 'Baa-Atoll',
        tagline: 'UNESCO-Biosphärenreservat, Mantas & exklusiver 5*-Insel-Luxus',
        heroImage: '/images/thailand.jpg',
        avgTemp: '30 °C',
        bestMonths: 'Dez – Apr & Jun – Okt',
        flightTime: '10,5 Std.',
        idealFor: ['Luxus', 'Natur', 'Adults Only', 'Honeymoon'],
        description:
          'Das geschützte UNESCO-Biosphärenreservat Baa-Atoll steht für makellose Korallenriffe, die berühmte Hanifaru Bay und exklusive Hideaway-Resorts.',
        highlights: [
          'UNESCO-Biosphärenreservat mit intakter Unterwasserwelt',
          'Herausragende 5*-Boutique- & Öko-Luxusresorts',
          'Private Pool-Villen direkt am Strand oder über dem Wasser',
        ],
      },
    ],
  },
  {
    slug: 'dominikanische-republik',
    name: 'Dominikanische Republik',
    flag: '🇩🇴',
    subtitle: 'Karibik pur mit endlosen Kokospalmen, weißem Sand & 24h All Inclusive',
    heroImage: '/images/thailand.jpg',
    galleryPool: ['/images/thailand.jpg', '/images/thailand.jpg', '/images/thailand.jpg'],
    flightTime: 'ca. 10 Std.',
    bestTime: 'Dezember – April',
    avgTemp: '30 °C',
    currency: 'Dominikanischer Peso / USD',
    basePrice: 1099,
    climateTable: buildClimate(
      [28, 28, 29, 29, 30, 31, 31, 32, 31, 31, 30, 28],
      [26, 26, 26, 27, 27, 28, 28, 29, 29, 28, 28, 27],
      [8, 8, 9, 9, 8, 8, 9, 9, 8, 8, 8, 8],
      [6, 5, 5, 6, 9, 8, 8, 9, 9, 10, 9, 7],
      [1, 2, 3, 4, 12]
    ),
    intro:
      'Schiefe Kokospalmen über schneeweißem Sand, karibische Lebensfreude, Merengue-Rhythmen und erstklassige 5-Sterne-All-Inclusive-Resorts direkt am Meer: Die Dominikanische Republik liefert den wohl erschwinglichsten Karibiktraum ab Deutschland.',
    seoGuide:
      'Direktflüge ab Frankfurt bringen dich in knapp 10 Stunden nach Punta Cana. Besonders in Punta Cana und Bayahibe findest du riesige tropische Resort-Anlagen mit 24h All Inclusive, mehreren À-la-carte-Restaurants, separaten Adults-Only-Bereichen und Ausflügen zur Trauminsel Isla Saona.',
    highlights: [
      'Postkarten-Strände wie Playa Bávaro & Isla Saona',
      'Direktflüge ab Deutschland nach Punta Cana',
      'Weltklasse 5*-All-Inclusive-Resorts mit karibischem Flair',
      'Konstant 28–31 °C Luft- und 27 °C Wassertemperatur im Winter',
    ],
    faqs: [
      {
        q: 'Punta Cana oder Bayahibe – was ist schöner?',
        a: 'Punta Cana liegt am Atlantik mit schier endlosen Palmenstränden und gigantischer Resort-Auswahl. Bayahibe liegt am ruhigen, spiegelglatten Karibischen Meer – perfekt für traumhafte Sonnenuntergänge und Ausflüge zur Isla Saona.',
      },
      {
        q: 'Wann ist die beste Reisezeit für die Dominikanische Republik?',
        a: 'Die beliebteste Trockenzeit liegt zwischen Dezember und April mit angenehmen 28–30 °C und niedriger Luftfeuchtigkeit.',
      },
      {
        q: 'Ist All Inclusive in der Dominikanischen Republik Standard?',
        a: 'Ja, fast alle Strandresorts in Punta Cana, Bayahibe und Puerto Plata sind hochwertige 24h-All-Inclusive-Resorts inklusive Cocktails, Themenrestaurants und Wassersport.',
      },
    ],
    regions: [
      {
        slug: 'punta-cana',
        name: 'Punta Cana',
        tagline: 'Playa Bávaro, tausende Kokospalmen & 5* Karibik All Inclusive',
        heroImage: '/images/thailand.jpg',
        avgTemp: '30 °C',
        bestMonths: 'Dez – Apr',
        flightTime: '10 Std.',
        idealFor: ['All Inclusive', 'Paare', 'Familien', 'Adults Only'],
        description:
          'Punta Cana zählt mit dem legendären Bávaro Beach zu den schönsten Strandküsten der Karibik und bietet eine riesige Auswahl an erstklassigen 5-Sterne-Resorts.',
        highlights: [
          'Kilometerlanger weißer Palmenstrand Playa Bávaro',
          'Direktflüge aus Deutschland & kurze Transfers',
          'Exklusive Adults-Only- & große Familienresorts',
        ],
      },
      {
        slug: 'bayahibe',
        name: 'Bayahibe',
        tagline: 'Spiegelglattes Karibisches Meer & Tor zur Trauminsel Isla Saona',
        heroImage: '/images/thailand.jpg',
        avgTemp: '30 °C',
        bestMonths: 'Dez – Mai',
        flightTime: '10 Std.',
        idealFor: ['Karibik-Fans', 'Schnorchler', 'Paare', 'All Inclusive'],
        description:
          'An der Südküste direkt am echten Karibischen Meer gelegen, begeistert Bayahibe mit ruhigem, glasklarem Wasser, bunten Korallenriffen und traumhaften Sonnenuntergängen.',
        highlights: [
          'Kristallklares, wellenarmes Karibisches Meer',
          'Direkter Ausgangspunkt für Katamaran-Touren zur Isla Saona',
          'Entspannte, überschaubare Urlaubsatmosphäre',
        ],
      },
      {
        slug: 'puerto-plata',
        name: 'Puerto Plata',
        tagline: 'Grüne Berge, goldene Strände & authentische Nordküste',
        heroImage: '/images/thailand.jpg',
        avgTemp: '29 °C',
        bestMonths: 'Dez – Apr',
        flightTime: '10 Std.',
        idealFor: ['Preis-Leistung', 'Natur', 'Surfer', 'All Inclusive'],
        description:
          'Die üppig grüne Nordküste rund um Playa Dorada und Cabarete verbindet bezahlbare Karibik-Resorts mit Wasserfällen, Seilbahn-Ausblicken und echtem karibischem Charme.',
        highlights: [
          'Attraktive Karibik-Preise mit Top All Inclusive',
          'Ausflüge zu den 27 Wasserfällen von Damajagua',
          'Kitesurf-Hotspot Cabarete gleich nebenan',
        ],
      },
    ],
  },
  {
    slug: 'kroatien',
    name: 'Kroatien',
    flag: '🇭🇷',
    subtitle: 'Glasklare Adria, über 1.000 Inseln, charmante Altstädte & kurze Anreise',
    heroImage: '/images/sardinia.jpg',
    galleryPool: ['/images/sardinia.jpg', '/images/sardinia.jpg', '/images/mallorca.jpg'],
    flightTime: 'ca. 1,5 Std. / Auto',
    bestTime: 'Mai – September',
    avgTemp: '27 °C',
    currency: 'Euro (EUR)',
    basePrice: 289,
    climateTable: buildClimate(
      [9, 10, 14, 18, 23, 27, 30, 30, 25, 20, 15, 11],
      [12, 11, 12, 15, 19, 23, 25, 25, 23, 19, 16, 13],
      [4, 5, 6, 7, 9, 10, 11, 10, 8, 6, 4, 4],
      [7, 6, 6, 7, 6, 5, 3, 4, 6, 7, 8, 8],
      [5, 6, 7, 8, 9]
    ),
    intro:
      'Kristallklares, smaragdgrünes Meer, duftende Pinienwälder und malerische Altstädte wie Rovinj, Split und Dubrovnik: Kroatien vereint mediterrane Traumkulisse mit extrem kurzer Anreise per Flug oder Auto und modernsten Strand- und Familienhotels.',
    seoGuide:
      'Seit der Euro-Einführung und dem Schengen-Beitritt reist es sich noch entspannter nach Kroatien. Istrien und die Kvarner Bucht sind aus Süddeutschland schnell erreichbar, während Dalmatien mit traumhaften Inseln wie Brač, Hvar und Korčula sowie modernen 5*-Resorts glänzt.',
    highlights: [
      'Sauberstes, kristallklares Badewasser im gesamten Mittelmeer',
      'Nur 1,5 Flugstunden oder bequem mit dem Auto erreichbar',
      'Hochmoderne Familienresorts, Aquaparks & Adults-Only-Designhotels',
      'Zahlung bequem in Euro – Schengen-Mitglied ohne Grenzkontrollen',
    ],
    faqs: [
      {
        q: 'Hat Kroatien auch Sandstrände?',
        a: 'Überwiegend bietet Kroatien feine Kiesstrände (deshalb ist das Wasser so kristallklar!), aber Regionen wie die Insel Rab, Nin bei Zadar, Omiš oder Medulin verfügen auch über flache Sandstrände.',
      },
      {
        q: 'Istrien oder Dalmatien – wo ist es wärmer?',
        a: 'Dalmatien (Split, Makarska, Dubrovnik) liegt weiter südlich und ist im Frühjahr und Herbst oft 2–4 °C wärmer als Istrien.',
      },
      {
        q: 'Lohnt sich eine Pauschalreise nach Kroatien?',
        a: 'Ja, besonders nach Split, Zadar und Dubrovnik sind Flug+Hotel-Pakete im Mai, Juni und September oft günstiger als getrennte Buchungen.',
      },
    ],
    regions: [
      {
        slug: 'istrien',
        name: 'Istrien',
        tagline: 'Rovinj, Poreč & grüne Pinienbuchten – perfekt für Familien & Genießer',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '26 °C',
        bestMonths: 'Mai – Sep',
        flightTime: '1,5 Std. / Auto',
        idealFor: ['Familien', 'Eigenanreise', 'Genießer', 'Aktiv'],
        description:
          'Die herzförmige Halbinsel Istrien begeistert mit venezianischem Flair in Rovinj, erstklassigen Familienresorts mit Aquaparks in Poreč und feiner Trüffelküche.',
        highlights: [
          'Malerische Altstädte Rovinj, Poreč & Pula',
          'Moderne Familien-Strandresorts mit Kinderclubs',
          'Kurze Anreise ab Deutschland & Österreich',
        ],
      },
      {
        slug: 'dalmatien',
        name: 'Dalmatien',
        tagline: 'Split, Makarska Riviera, Dubrovnik & Trauminseln Brač und Hvar',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '1,8 Std.',
        idealFor: ['Paare', 'Luxus', 'Inselhopping', 'Kultur'],
        description:
          'Entlang der sonnenverwöhnten Küste von Zadar über die Makarska Riviera bis Dubrovnik verbinden sich dramatische Küstengebirge mit azurblauen Badebuchten.',
        highlights: [
          'Berühmtes Goldenes Horn (Zlatni Rat) auf Brač',
          'UNESCO-Welterbe Split & Dubrovnik',
          'Sonnenreichste Region an der kroatischen Adria',
        ],
      },
      {
        slug: 'kvarner-bucht',
        name: 'Kvarner Bucht',
        tagline: 'Opatija, Insel Krk & Sandstrände auf Rab',
        heroImage: '/images/sardinia.jpg',
        avgTemp: '26 °C',
        bestMonths: 'Mai – Sep',
        flightTime: '1,5 Std. / Auto',
        idealFor: ['Familien', 'Wellness', 'Paare', 'Inselurlaub'],
        description:
          'Zwischen den kaiserlichen Villen von Opatija und den sonnigen Inseln Krk, Lošinj und Rab findest du traumhafte Buchten, mildes Heilklima und gepflegte Strandhotels.',
        highlights: [
          'Paradies-Sandstrand auf der Insel Rab',
          'Elegante Uferpromenade Lungomare in Opatija',
          'Insel Krk bequem über Brücke oder Flughafen Rijeka erreichbar',
        ],
      },
    ],
  },
  {
    slug: 'oesterreich',
    name: 'Österreich',
    flag: '🇦🇹',
    subtitle: '5*-Alpenwellness, glasklare Badeseen & Naturerlebnis zu jeder Jahreszeit',
    heroImage: '/images/tenerife.jpg',
    galleryPool: ['/images/tenerife.jpg', '/images/mallorca.jpg', '/images/sardinia.jpg'],
    flightTime: 'Eigenanreise / Bahn / 1 Std. Flug',
    bestTime: 'Ganzjährig (Sommer: Mai – Okt, Winter: Dez – Mär)',
    avgTemp: '22 °C (Sommer)',
    currency: 'Euro (EUR)',
    basePrice: 249,
    climateTable: buildClimate(
      [1, 3, 9, 14, 19, 22, 24, 24, 19, 14, 7, 2],
      null,
      [3, 4, 5, 6, 7, 7, 8, 7, 6, 5, 3, 2],
      [8, 7, 9, 10, 12, 14, 14, 13, 10, 8, 8, 9],
      [1, 2, 6, 7, 8, 9, 12]
    ),
    intro:
      'Österreich steht für Europas beste Wellness- und Familienhotels inmitten atemberaubender Alpenpanoramen: Im Sommer locken glasklare Badeseen in Kärnten und blühende Almen in Tirol, im Winter schneesichere Skigebiete und dampfende Rooftop-Infinity-Pools.',
    seoGuide:
      'Ob 4-Sterne-Superior-Wellnesswochenende mit ¾-Verwöhnpension oder einwöchiger Familien-Aktivurlaub inklusive Sommerbergbahnen: Auf www.verduften.de findest du ausgewählte Alpen-Resorts mit über 95 % Weiterempfehlung ohne Flugstress.',
    highlights: [
      'Weltklasse Wellness- & Spa-Hotels mit Panoramapools & Saunalandschaften',
      'Perfekt für Kurztrips, Familienurlaub & Aktivferien mit kurzer Anreise',
      'Glasklare, bis zu 27 °C warme Badeseen in Kärnten',
      'Oft inklusive regionaler Gästekarte für kostenlose Bergbahnen',
    ],
    faqs: [
      {
        q: 'Welche Region in Österreich eignet sich am besten für Badeurlaub im Sommer?',
        a: 'Kärnten (Wörthersee, Millstätter See, Klopeiner See) liegt auf der sonnigen Alpensüdseite und bietet im Sommer bis zu 27 °C warme Badeseen mit Trinkwasserqualität.',
      },
      {
        q: 'Was beinhaltet die beliebte ¾-Verwöhnpension in Österreich?',
        a: 'Sie umfasst in der Regel ein reichhaltiges Frühstücksbuffet, eine nachmittägliche Jause mit Kuchen/Snacks und ein mehrgängiges Gourmet-Abendmenü.',
      },
      {
        q: 'Sind die Hotels in Österreich auch für Adults-Only-Wellness buchbar?',
        a: 'Ja! Gerade in Tirol und im Salzburger Land gibt es herausragende 4*S- und 5*-Adults-Only-Spa-Resorts für maximale Ruhe.',
      },
    ],
    regions: [
      {
        slug: 'tirol',
        name: 'Tirol',
        tagline: 'Zillertal, Ötztal & Kitzbühel – Alpen-Wellness & Gipfelglück',
        heroImage: '/images/tenerife.jpg',
        avgTemp: '22 °C',
        bestMonths: 'Ganzjährig',
        flightTime: 'Auto / Bahn',
        idealFor: ['Wellness & Spa', 'Aktiv', 'Familien', 'Adults Only'],
        description:
          'Tirol begeistert mit ikonischen Berggipfeln, erstklassigen 4*S- und 5*-Spa-Resorts, glasklaren Bergseen wie dem Achensee und legendärer Gastfreundschaft.',
        highlights: [
          'Achensee, Zillertal & Kitzbüheler Alpen',
          'Spektakuläre Outdoor-Infinity-Pools mit Bergblick',
          'Hervorragende Ski- & Wanderinfrastruktur',
        ],
      },
      {
        slug: 'salzburger-land',
        name: 'Salzburger Land',
        tagline: 'Zell am See, Saalbach & Großarltal – Gletscher trifft Bergsee',
        heroImage: '/images/tenerife.jpg',
        avgTemp: '22 °C',
        bestMonths: 'Ganzjährig',
        flightTime: 'Auto / Bahn',
        idealFor: ['Familien', 'Wellness', 'Aktiv', 'Kurztrips'],
        description:
          'Vom türkisblauen Zeller See bis zu den Familien-Erlebnisbergen rund um Saalbach-Hinterglemm und Flachau vereint das Salzburger Land Genuss und Abenteuer.',
        highlights: [
          'Zell am See-Kaprun: See, Berg & Gletscher kombiniert',
          'Top-Familienhotels mit Erlebnisbädern & Kinderbetreuung',
          'Kurze Anreise ab München (ca. 2 Std.)',
        ],
      },
      {
        slug: 'kaernten',
        name: 'Kärnten',
        tagline: 'Wörthersee, Millstätter See & mediterranes Flair südlich der Alpen',
        heroImage: '/images/tenerife.jpg',
        avgTemp: '25 °C',
        bestMonths: 'Mai – Okt & Winter',
        flightTime: 'Auto / Bahn',
        idealFor: ['Badeseen', 'Familien', 'Paare', 'Wellness'],
        description:
          'Auf der sonnigen Südseite der Alpen lockt Kärnten mit über 200 warmen Badeseen, sanften Nockbergen und exzellenter Alpen-Adria-Küche.',
        highlights: [
          'Bis zu 27 °C warme Badeseen mit Trinkwasserqualität',
          'Wörthersee, Weißensee & Millstätter See',
          'Sonnenreichstes Bundesland Österreichs',
        ],
      },
    ],
  },
  {
    slug: 'deutschland',
    name: 'Deutschland',
    flag: '🇩🇪',
    subtitle: 'Strandkorb-Idylle an Ostsee & Nordsee sowie Wellness im Bayerischen Wald',
    heroImage: '/images/mallorca.jpg',
    galleryPool: ['/images/mallorca.jpg', '/images/tenerife.jpg', '/images/sardinia.jpg'],
    flightTime: 'Eigenanreise / ICE',
    bestTime: 'Mai – September (Wellness ganzjährig)',
    avgTemp: '22 °C (Sommer)',
    currency: 'Euro (EUR)',
    basePrice: 199,
    climateTable: buildClimate(
      [3, 4, 8, 13, 18, 21, 23, 23, 19, 13, 8, 4],
      [3, 2, 4, 7, 12, 16, 19, 20, 17, 13, 8, 5],
      [2, 3, 4, 6, 8, 8, 8, 7, 6, 4, 2, 1],
      [10, 8, 9, 8, 9, 10, 10, 10, 9, 9, 10, 11],
      [5, 6, 7, 8, 9]
    ),
    intro:
      'Warum in die Ferne schweifen, wenn feine weiße Dünenstrände auf Rügen und Sylt, elegante Seebäder auf Usedom und mehrfach prämierte Wellness-Resorts im Bayerischen Wald und Allgäu direkt vor der Haustür warten?',
    seoGuide:
      'Deutschland-Urlaub erlebt einen enormen Aufschwung – besonders für entspannte 4- bis 7-tägige Auszeiten ohne Flughafen-Stress. In der Nebensaison (Frühling & Herbst) sicherst du dir Top-Strandhotels an Ostsee & Nordsee sowie 5*-Spa-Resorts in Bayern mit bis zu 35 % Preisvorteil.',
    highlights: [
      'Stressfreie Anreise mit Auto oder Bahn ohne Flugzeiten',
      'Feine Sandstrände, historische Seebrücken & Strandkörbe an Ostsee & Nordsee',
      'Deutschlands beste Wellness- & Naturhotels im Bayerischen Wald & Alpenraum',
      'Perfekt für Familienurlaub, Hundereisen & spontane Wellness-Kurztrips',
    ],
    faqs: [
      {
        q: 'Wann ist die beste Zeit für Ostsee- und Nordsee-Urlaub?',
        a: 'Für klassischen Badeurlaub sind Juni bis Anfang September ideal. Im Frühjahr und Herbst locken leere Strände, frische Seeluft und top Wellness-Deals.',
      },
      {
        q: 'Rügen, Usedom oder Sylt – wo gibt es die meisten Sonnenstunden?',
        a: 'Usedom und Rügen zählen offiziell zu den sonnenreichsten Regionen ganz Deutschlands mit knapp 1.900 Sonnenstunden jährlich.',
      },
      {
        q: 'Gibt es in Deutschland auch All-Inclusive-Familienhotels?',
        a: 'Ja! Besonders an der Ostsee (z. B. Weissenhäuser Strand, Rügen) und im Bayerischen Wald bieten viele Familienresorts All Inclusive inkl. Erlebnisbad und Kinderbetreuung.',
      },
    ],
    regions: [
      {
        slug: 'ostsee-ruegen',
        name: 'Ostsee & Rügen',
        tagline: 'Binz, Usedom & Timmendorfer Strand – weiße Seebäder & Kreidefelsen',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '22 °C',
        bestMonths: 'Mai – Sep',
        flightTime: 'Auto / Bahn',
        idealFor: ['Familien', 'Strandkorb', 'Wellness', 'Kurztrips'],
        description:
          'Feinsandige, kilometerlange Strände, stilvolle Bäderarchitektur in Binz und Heringsdorf sowie moderne Meerblick-Hotels machen die Ostsee zum deutschen Sommer-Liebling.',
        highlights: [
          'Kaiserbäder auf Usedom & Ostseebad Binz auf Rügen',
          'Flache, sichere Badestrände perfekt für Kinder',
          'Ganzjährige Spa- & Thalasso-Hotels direkt an der Promenade',
        ],
      },
      {
        slug: 'nordsee-sylt',
        name: 'Nordsee & Sylt',
        tagline: 'UNESCO-Wattenmeer, endlose Dünen & nordische Gelassenheit',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '21 °C',
        bestMonths: 'Mai – Sep',
        flightTime: 'Auto / Bahn',
        idealFor: ['Paare', 'Wellness', 'Natur', 'Familien'],
        description:
          'Zwischen den weiten Stränden von St. Peter-Ording, Norderney und der Kult-Insel Sylt tankst du frische Nordseeluft, Dünen-Romantik und stilvolle Küsten-Hotellerie.',
        highlights: [
          '40 km Sandstrand auf Sylt & Pfahlbauten in St. Peter-Ording',
          'Heilsame Nordsee-Brise & UNESCO-Weltnaturerbe Wattenmeer',
          'Exklusive Boutique- & Strandhotels',
        ],
      },
      {
        slug: 'bayerischer-wald-alpen',
        name: 'Bayerischer Wald & Alpen',
        tagline: 'Prämierte Wellness-Resorts, Allgäu & Natururlaub in Bayern',
        heroImage: '/images/tenerife.jpg',
        avgTemp: '23 °C',
        bestMonths: 'Ganzjährig',
        flightTime: 'Auto / Bahn',
        idealFor: ['Wellness & Spa', 'Adults Only', 'Familien', 'Aktiv'],
        description:
          'Im Bayerischen Wald und in den bayerischen Alpen rund um das Allgäu und den Tegernsee erwarten dich einige der luxuriösesten Spa- und Familienhotels Deutschlands.',
        highlights: [
          'Riesige Wellness- & Infinity-Pool-Landschaften',
          'Nationalpark Bayerischer Wald, Allgäu & Königssee',
          'Ganzjähriges Top-Ziel für Erholung & Genuss',
        ],
      },
    ],
  },
  {
    slug: 'vereinigte-arabische-emirate',
    name: 'Vereinigte Arabische Emirate',
    flag: '🇦🇪',
    subtitle: 'Futuristischer 5*-Luxus, endlose Winter-Sonne & Wüstenabenteuer',
    heroImage: '/images/turkey.jpg',
    galleryPool: ['/images/turkey.jpg', '/images/turkey.jpg', '/images/egypt.jpg'],
    flightTime: 'ca. 6 Std.',
    bestTime: 'Oktober – April',
    avgTemp: '29 °C (Winter)',
    currency: 'VAE-Dirham (AED)',
    basePrice: 699,
    climateTable: buildClimate(
      [24, 25, 28, 33, 38, 40, 41, 41, 39, 35, 31, 26],
      [22, 21, 23, 25, 29, 31, 32, 33, 32, 30, 27, 24],
      [8, 9, 9, 10, 11, 12, 11, 10, 10, 10, 9, 8],
      [2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1],
      [1, 2, 3, 4, 10, 11, 12]
    ),
    intro:
      'In nur 6 Flugstunden ohne großen Jetlag in eine Welt aus 5-Sterne-Strandresorts, spektakulärer Skyline, goldenen Wüstendünen und verlässlicher Wintersonne: Dubai, Abu Dhabi und Ras Al Khaimah sind Europas beliebteste Luxus-Winterziele.',
    seoGuide:
      'Während Dubai mit ikonischen Sehenswürdigkeiten wie Burj Khalifa, The Palm und modernen Beachclubs begeistert, punktet Abu Dhabi mit karibikähnlichen Stränden auf Saadiyat Island und dem Louvre. Ras Al Khaimah ist der Geheimtipp für bezahlbares 5*-All-Inclusive direkt am Strand.',
    highlights: [
      'Garantierte 25–32 °C Wintersonne von Oktober bis April',
      'Nur ca. 6 Stunden Direktflug mit Top-Airlines wie Emirates & Etihad',
      'Weltweit führender 5-Sterne-Hotelservice & gigantische Wasserparks',
      'Perfekte Kombi aus Strandurlaub, Shopping, Kultur & Wüstensafari',
    ],
    faqs: [
      {
        q: 'Dubai, Abu Dhabi oder Ras Al Khaimah – welches Emirat wählen?',
        a: 'Dubai ist ideal für City-Feeling, Skyline & Beachclubs. Abu Dhabi kombiniert Traumstrände (Saadiyat Island) mit Kultur und Ruhe. Ras Al Khaimah bietet das beste Preis-Leistungs-Verhältnis für 5*-All-Inclusive-Strandurlaub.',
      },
      {
        q: 'Wann ist es in den Emiraten nicht zu heiß?',
        a: 'Zwischen Ende Oktober und April herrschen perfekte 24 bis 32 °C. Im Hochsommer (Juni–August) steigen die Temperaturen über 40 °C – dafür gibt es dann extreme Luxushotel-Schnäppchen.',
      },
      {
        q: 'Lohnt sich All Inclusive in den VAE?',
        a: 'In Ras Al Khaimah und Strandresorts auf Saadiyat Island oder Palm Jumeirah lohnt sich Halbpension oder All Inclusive deutlich, da Restaurantpreise vor Ort hoch sind.',
      },
    ],
    regions: [
      {
        slug: 'dubai',
        name: 'Dubai',
        tagline: 'Palm Jumeirah, JBR Beach & weltberühmte 5*-Skyline-Resorts',
        heroImage: '/images/turkey.jpg',
        avgTemp: '29 °C',
        bestMonths: 'Okt – Apr',
        flightTime: '6 Std.',
        idealFor: ['Luxus', 'Winterflucht', 'Städtetrip & Strand', 'Familien'],
        description:
          'Ob ikonische Beach-Resorts auf The Palm, lebhafter JBR Beach oder spektakuläre Rooftop-Infinity-Pools – Dubai verbindet Strandurlaub und Metropole wie kein zweiter Ort.',
        highlights: [
          'Burj Khalifa, Dubai Mall & The Palm Jumeirah',
          'Spektakuläre Aquaparks wie Aquaventure',
          'Direktflüge mit Emirates ab Frankfurt, München, Düsseldorf & Hamburg',
        ],
      },
      {
        slug: 'abu-dhabi',
        name: 'Abu Dhabi',
        tagline: 'Saadiyat Island Traumstrände, Louvre & Yas Island Erlebniswelt',
        heroImage: '/images/turkey.jpg',
        avgTemp: '29 °C',
        bestMonths: 'Okt – Apr',
        flightTime: '6 Std.',
        idealFor: ['Strand & Kultur', 'Familien', 'Luxus', 'Paare'],
        description:
          'Auf Saadiyat Island genießt du feinsten naturbelassenen Sandstrand mit Schildkröten-Schutzgebiet, während Yas Island mit Ferrari World & Warner Bros. World Familien begeistert.',
        highlights: [
          'Naturstrand Saadiyat Island mit türkisem Wasser',
          'Louvre Abu Dhabi & Scheich-Zayid-Moschee',
          'Ruhiger und entspannter als Dubai',
        ],
      },
      {
        slug: 'ras-al-khaimah',
        name: 'Ras Al Khaimah',
        tagline: '5* All Inclusive am Arabischen Golf & Hajar-Gebirge',
        heroImage: '/images/turkey.jpg',
        avgTemp: '29 °C',
        bestMonths: 'Okt – Apr',
        flightTime: '6 Std.',
        idealFor: ['All Inclusive', 'Familien', 'Preis-Leistung', 'Winterflucht'],
        description:
          'Nur rund 50 Minuten vom Flughafen Dubai entfernt lockt Ras Al Khaimah mit weitläufigen 5-Sterne-All-Inclusive-Resorts auf Al Marjan Island zu deutlich günstigeren Preisen.',
        highlights: [
          'Top 5*-All-Inclusive-Strandresorts auf Al Marjan Island',
          'Spektakuläre Wüsten- & Bergausflüge (Jebel Jais)',
          'Ideal für preisbewusste Emirate-Urlauber',
        ],
      },
    ],
  },
  {
    slug: 'tunesien',
    name: 'Tunesien',
    flag: '🇹🇳',
    subtitle: 'Feine weiße Sandstrände auf Djerba, orientalischer Flair & Spar-Deals',
    heroImage: '/images/egypt.jpg',
    galleryPool: ['/images/egypt.jpg', '/images/turkey.jpg', '/images/mallorca.jpg'],
    flightTime: 'ca. 2,5 – 3 Std.',
    bestTime: 'April – Oktober',
    avgTemp: '28 °C',
    currency: 'Tunesischer Dinar (TND)',
    basePrice: 299,
    climateTable: buildClimate(
      [16, 17, 20, 23, 26, 30, 33, 34, 31, 27, 22, 17],
      [15, 15, 16, 17, 20, 23, 26, 27, 26, 24, 20, 17],
      [6, 7, 8, 9, 10, 11, 12, 11, 9, 8, 7, 6],
      [4, 4, 3, 2, 1, 0, 0, 0, 2, 4, 4, 5],
      [4, 5, 6, 9, 10]
    ),
    intro:
      'Nur knapp drei Flugstunden entfernt lockt Tunesien mit kilometerlangen, schneeweißen Sandstränden, warmem Mittelmeer, orientalischen Basaren und einigen der günstigsten 4*- und 5*-All-Inclusive-Pauschalreisen Europas.',
    seoGuide:
      'Die Sonneninsel Djerba sowie die feinen Sandstrände von Mahdia und Hammamet sind ideal für preisbewusste Familien und Sonnenfans. Dank kurzer Flugzeit und direkter Strandlage vieler Clubhotels gehört Tunesien regelmäßig zu den Top-Schnäppchen auf www.verduften.de.',
    highlights: [
      'Nur ca. 2,5 – 3 Stunden Direktflug ab Deutschland',
      'Kilometerlange, puderweiche Sandstrände auf Djerba & in Mahdia',
      'Sehr günstige 4*- & 5*-All-Inclusive-Clubhotels',
      'Orient-Flair, Thalasso-Wellness & Sahara-Ausflüge',
    ],
    faqs: [
      {
        q: 'Welche Region in Tunesien hat den schönsten Strand?',
        a: 'Mahdia und die Nordostküste der Insel Djerba (Sidi Mahrez) sind berühmt für ihren extrem feinen, hellen Sand und türkisklares Wasser.',
      },
      {
        q: 'Wann ist die beste Reisezeit für Djerba?',
        a: 'Von April bis Ende Oktober herrscht tolles Badewetter – besonders Mai, Juni, September und Oktober bieten traumhafte 26 bis 30 °C.',
      },
      {
        q: 'Eignet sich Tunesien für Familien mit Kindern?',
        a: 'Ja! Kurze Flugzeit, sehr flach abfallende Sandstrände und günstige All-Inclusive-Familienclubs mit Rutschen machen Tunesien sehr familienfreundlich.',
      },
    ],
    regions: [
      {
        slug: 'djerba',
        name: 'Djerba',
        tagline: 'Sonneninsel im Süden mit endlosem weißem Sand & All-Inclusive-Clubs',
        heroImage: '/images/egypt.jpg',
        avgTemp: '28 °C',
        bestMonths: 'April – Nov',
        flightTime: '2,8 Std.',
        idealFor: ['All Inclusive', 'Familien', 'Preis-Leistung', 'Thalasso'],
        description:
          'Die charmante Insel Djerba verzaubert mit über 300 Sonnentagen, weißen Kuppelhäusern, modernen Thalasso-Spas und direkten Strandclubs an der Playa Sidi Mahrez.',
        highlights: [
          'Feiner heller Sandstrand Sidi Mahrez',
          'Kurzer Transfer (20–30 Min.) ab Flughafen Djerba',
          'Hervorragende Preis-Leistung bei All-Inclusive-Clubs',
        ],
      },
      {
        slug: 'hammamet',
        name: 'Hammamet',
        tagline: 'Gartenstadt am Meer, Yasmine-Marina & gepflegte Strandresorts',
        heroImage: '/images/turkey.jpg',
        avgTemp: '27 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '2,6 Std.',
        idealFor: ['Paare', 'Familien', 'All Inclusive', 'Kultur'],
        description:
          'Hammamet kombiniert eine historische Medina direkt am Meer mit modernen 5*-Strandhotels und dem eleganten Yachthafen Yasmine Hammamet.',
        highlights: [
          'Malerische weiße Altstadt & Kasbah am Meer',
          'Schöne Promenaden & moderne 5*-Hotels',
          'Gute Ausgangslage für Ausflüge nach Tunis & Karthago',
        ],
      },
      {
        slug: 'mahdia-sousse',
        name: 'Mahdia & Sousse',
        tagline: 'Karibisch heller Sand in Mahdia & lebhafte Küste bei Port El Kantaoui',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Mai – Okt',
        flightTime: '2,7 Std.',
        idealFor: ['Strandliebhaber', 'Familien', 'Last Minute'],
        description:
          'Während Mahdia mit einem der feinsten, ruhigsten Sandstrände Nordafrikas glänzt, bietet Port El Kantaoui bei Sousse lebendiges Hafenflair und top Clubanlagen.',
        highlights: [
          'Traumhaft weißer, flacher Sandstrand in Mahdia',
          'Yachthafen & Golfplatz in Port El Kantaoui',
          'Regelmäßige Last-Minute-Preiskracher unter 350 €',
        ],
      },
    ],
  },
  {
    slug: 'bulgarien',
    name: 'Bulgarien',
    flag: '🇧🇬',
    subtitle: 'Kilometerlange goldene Schwarzmeerstrände & unschlagbare Sommer-Preise',
    heroImage: '/images/mallorca.jpg',
    galleryPool: ['/images/mallorca.jpg', '/images/turkey.jpg', '/images/mallorca.jpg'],
    flightTime: 'ca. 2,5 Std.',
    bestTime: 'Juni – September',
    avgTemp: '27 °C',
    currency: 'Bulgarischer Lew / Euro-Anbindung',
    basePrice: 279,
    climateTable: buildClimate(
      [6, 8, 11, 16, 21, 26, 28, 28, 24, 19, 13, 8],
      [8, 7, 8, 11, 16, 21, 24, 25, 22, 17, 13, 9],
      [3, 4, 5, 7, 8, 10, 11, 10, 8, 6, 4, 3],
      [6, 5, 5, 5, 6, 6, 4, 3, 4, 5, 6, 6],
      [6, 7, 8, 9]
    ),
    intro:
      'Breite, kilometerlange goldene Sandstrände, nur zweieinhalb Flugstunden Anreise und die wohl günstigsten Sommerferien-Preise Europas: Bulgariens Schwarzmeerküste rund um Sonnenstrand, Goldstrand und das malerische Nessebar ist ein echter Geheimtipp für Familien und Preisbewusste.',
    seoGuide:
      'Abseits der Partymeilen haben sich am Sonnenstrand-Nord, in Obzor, Sveti Vlas und am Goldstrand zahlreiche moderne 4*- und 5*-All-Inclusive-Resorts mit großen Aquaparks etabliert – oft 30 bis 45 % günstiger als vergleichbare Sommerferien-Hotels im westlichen Mittelmeer.',
    highlights: [
      'Unschlagbar günstige Pauschalreisen sogar in den deutschen Sommerferien',
      'Kilometerlange, bis zu 100 m breite feine Sandstrände',
      'Nur ca. 2,5 Stunden Direktflug nach Burgas oder Varna',
      'UNESCO-Altstadt Nessebar & moderne 4*-/5*-Familien-Aquaparks',
    ],
    faqs: [
      {
        q: 'Ist Bulgarien auch für ruhigen Familienurlaub geeignet?',
        a: 'Absolut! Orte wie Obzor, Nessebar, Sveti Vlas, Albena sowie der ruhige nördliche Abschnitt des Sonnenstrands sind fest in der Hand von Familien und Erholungssuchenden.',
      },
      {
        q: 'Wie warm wird das Schwarze Meer im Sommer?',
        a: 'Von Mitte Juni bis Mitte September erreicht das Schwarze Meer herrliche 22 bis 25 °C bei angenehmen 26–29 °C Lufttemperatur.',
      },
      {
        q: 'Welchen Flughafen wählt man für Bulgarien?',
        a: 'Burgas (BOJ) ist ideal für Sonnenstrand, Nessebar und Obzor. Varna (VAR) bedient den Goldstrand und Albena.',
      },
    ],
    regions: [
      {
        slug: 'sonnenstrand',
        name: 'Sonnenstrand',
        tagline: '8 km goldener Sandstrand, große Aquaparks & moderne All-Inclusive-Hotels',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '28 °C',
        bestMonths: 'Jun – Sep',
        flightTime: '2,5 Std.',
        idealFor: ['Familien', 'Preis-Leistung', 'All Inclusive', 'Last Minute'],
        description:
          'Der 8 Kilometer lange, flach abfallende Sonnenstrand punktet mit riesigen modernen All-Inclusive-Hotels, Action-Aquaparks und direkter Nähe zur Altstadt von Nessebar.',
        highlights: [
          '8 km breiter, feinsandiger Traumstrand',
          'Große 4*- & 5*-Resorts mit eigenen Rutschenparks',
          'Nur wenige Minuten bis zur UNESCO-Halbinsel Nessebar',
        ],
      },
      {
        slug: 'goldstrand',
        name: 'Goldstrand',
        tagline: 'Grüner Naturpark hinter goldenem Sand & top Wellness- & Clubhotels',
        heroImage: '/images/turkey.jpg',
        avgTemp: '27 °C',
        bestMonths: 'Jun – Sep',
        flightTime: '2,5 Std.',
        idealFor: ['All Inclusive', 'Paare', 'Familien', 'Wellness'],
        description:
          'Eingebettet in einen grünen Naturpark nahe Varna bietet der Goldstrand feinen goldenen Sand, moderne 5*-Strandresorts und beliebte Thermal-Wellnessangebote.',
        highlights: [
          'Kurzer Transfer ab Flughafen Varna (ca. 30 Min.)',
          'Grünes Naturpark-Hinterland & gepflegte Strandpromenade',
          'Erstklassiges Preis-Leistungs-Verhältnis im Hochsommer',
        ],
      },
      {
        slug: 'obzor-nessebar',
        name: 'Obzor & Nessebar',
        tagline: 'Ruhige Familienbucht Obzor & UNESCO-Weltkulturerbe Nessebar',
        heroImage: '/images/mallorca.jpg',
        avgTemp: '27 °C',
        bestMonths: 'Jun – Sep',
        flightTime: '2,5 Std.',
        idealFor: ['Familien', 'Ruhesuchende', 'Kultur & Strand', 'All Inclusive'],
        description:
          'Zwischen den modernen, ruhigen Strandresorts von Obzor und der 3.000 Jahre alten Halbinsel Nessebar erlebst du Bulgariens entspannte, authentische Seite.',
        highlights: [
          'UNESCO-Welterbe Altstadt Nessebar direkt auf der Halbinsel',
          'Ruhige, gepflegte All-Inclusive-Resorts in Obzor',
          'Perfekt für entspannte Sommerferien mit Kindern',
        ],
      },
    ],
  },
];

// Authentic curated hotel archetypes per region (4 hotels for flagship regions, 3-4 across all 45 regions -> ~165 hotels!)
const HOTEL_TEMPLATES = {
  mallorca: [
    { slug: 'cala-serena-adults-only-mallorca', name: 'Cala Serena Boutique & Spa', loc: "Cala d'Or", stars: 4.5, rating: 9.4, rec: 97, price: 449, boards: ['Frühstück', 'Halbpension', 'All Inclusive'], type: 'adults', beach: 'Direkt an der türkisen Felsbucht (30 m)' },
    { slug: 'playa-esperanza-family-resort-mallorca', name: 'Playa Esperanza Sun Resort', loc: 'Playa de Muro', stars: 4, rating: 8.9, rec: 93, price: 329, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Direkt am feinen Sandstrand (0 m)' },
    { slug: 'alcudia-palm-garden-club', name: 'Alcúdia Palm Garden Family Club', loc: 'Alcúdia', stars: 4, rating: 9.0, rec: 94, price: 379, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: '120 m zum flachen Sandstrand' },
    { slug: 'cap-vermell-grand-suites-mallorca', name: 'Cap Vermell Grand Sea Suites', loc: 'Canyamel', stars: 5, rating: 9.6, rec: 98, price: 629, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt oberhalb der Bucht (150 m)' },
  ],
  kanaren: [
    { slug: 'bahia-del-teide-ocean-suites-teneriffa', name: 'Bahía del Teide Ocean Suites', loc: 'Costa Adeje, Teneriffa', stars: 5, rating: 9.5, rec: 98, price: 629, boards: ['Frühstück', 'Halbpension', 'All Inclusive Plus'], type: 'luxury', beach: 'Direkt an der Promenade & Strand (80 m)' },
    { slug: 'maspalomas-dunes-resort-gran-canaria', name: 'Maspalomas Dunes Palace & Spa', loc: 'Maspalomas, Gran Canaria', stars: 4.5, rating: 9.2, rec: 95, price: 489, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: '250 m zu den Dünen & Strand' },
    { slug: 'jandia-golden-beach-fuerteventura', name: 'Jandía Golden Beach Club', loc: 'Playa de Jandía, Fuerteventura', stars: 4, rating: 9.0, rec: 94, price: 439, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am kilometerlangen Sandstrand (0 m)' },
    { slug: 'costa-calma-horizon-adults-only', name: 'Horizon Ocean View Adults Only', loc: 'Costa Calma, Fuerteventura', stars: 4.5, rating: 9.3, rec: 96, price: 519, boards: ['Halbpension', 'All Inclusive'], type: 'adults', beach: 'Direkt am Atlantikstrand (50 m)' },
  ],
  andalusien: [
    { slug: 'novo-sancti-petri-palace-andalusien', name: 'Barrosa Palace & Golf Resort', loc: 'Novo Sancti Petri, Costa de la Luz', stars: 5, rating: 9.3, rec: 96, price: 529, boards: ['Frühstück', 'Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkt am 8 km langen Sandstrand (0 m)' },
    { slug: 'marbella-sol-boutique-costa-del-sol', name: 'Marbella Sol Boutique & Beach', loc: 'Marbella, Costa del Sol', stars: 4.5, rating: 9.1, rec: 94, price: 459, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der Strandpromenade (40 m)' },
    { slug: 'conil-family-waves-andalusien', name: 'Conil Playa Family Resort', loc: 'Conil de la Frontera', stars: 4, rating: 8.8, rec: 91, price: 369, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: '150 m zum breiten Atlantikstrand' },
  ],
  kreta: [
    { slug: 'blue-lagoon-boutique-suites-kreta', name: 'Aegean Blue Lagoon Suites', loc: 'Elounda, Kreta', stars: 5, rating: 9.6, rec: 98, price: 549, boards: ['Frühstück', 'Halbpension', 'All Inclusive'], type: 'adults', beach: 'Direkt an hoteleigener Badebucht (0 m)' },
    { slug: 'georgioupolis-aqua-family-kreta', name: 'Georgioupolis Aqua Beach Resort', loc: 'Georgioupolis, West-Kreta', stars: 4.5, rating: 9.2, rec: 95, price: 439, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am langen Sandstrand (0 m)' },
    { slug: 'chania-olive-grove-villas-kreta', name: 'Chania Olive Grove & Sea Resort', loc: 'Chania, Kreta', stars: 4, rating: 9.0, rec: 93, price: 389, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '90 m zum Sandstrand' },
    { slug: 'rethymno-white-sands-palace', name: 'Rethymno White Sands Palace', loc: 'Rethymno, Kreta', stars: 5, rating: 9.4, rec: 96, price: 519, boards: ['Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkte Strandlage (0 m)' },
  ],
  rhodos: [
    { slug: 'lindos-breeze-bay-resort-rhodos', name: 'Lindos Breeze Bay Resort', loc: 'Lindos, Ostküste Rhodos', stars: 4.5, rating: 9.2, rec: 95, price: 389, boards: ['Halbpension', 'All Inclusive'], type: 'classic', beach: 'Direkt oberhalb der Sandbucht (100 m)' },
    { slug: 'kolymbia-star-aquapark-rhodos', name: 'Kolymbia Star Aquapark Resort', loc: 'Kolymbia, Rhodos', stars: 4.5, rating: 9.1, rec: 94, price: 429, boards: ['All Inclusive'], type: 'family', beach: '150 m zur geschützten Badebucht' },
    { slug: 'kallithea-serenity-adults-rhodos', name: 'Kallithea Serenity Suites 16+', loc: 'Kallithea, Rhodos', stars: 5, rating: 9.5, rec: 97, price: 559, boards: ['Halbpension', 'All Inclusive'], type: 'adults', beach: 'Direkt an der glasklaren Bucht (20 m)' },
    { slug: 'faliraki-sun-beach-rhodos', name: 'Faliraki Golden Sun Hotel', loc: 'Faliraki, Rhodos', stars: 3.5, rating: 8.6, rec: 89, price: 339, boards: ['Frühstück', 'All Inclusive'], type: 'classic', beach: '180 m zum flachen Sandstrand' },
  ],
  kos: [
    { slug: 'marmari-sand-palace-kos', name: 'Marmari White Sand Palace', loc: 'Marmari, Kos', stars: 4.5, rating: 9.3, rec: 96, price: 419, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am weißen Sandstrand (0 m)' },
    { slug: 'tigaki-breeze-adults-kos', name: 'Tigaki Breeze Boutique 18+', loc: 'Tigaki, Kos', stars: 4.5, rating: 9.4, rec: 97, price: 469, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: '60 m zum feinen Sandstrand' },
    { slug: 'mastichari-blue-horizon-kos', name: 'Mastichari Horizon Resort & Spa', loc: 'Mastichari, Kos', stars: 5, rating: 9.2, rec: 95, price: 489, boards: ['All Inclusive'], type: 'luxury', beach: 'Direkte Strandlage (0 m)' },
  ],
  'tuerkische-riviera': [
    { slug: 'voyage-belek-palace-riviera', name: 'Solaria Grand Palace Belek', loc: 'Belek, Antalya', stars: 5, rating: 9.5, rec: 97, price: 449, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'Direkt am 300 m Privatstrand (0 m)' },
    { slug: 'lara-royal-aquaworld-antalya', name: 'Lara Royal Aquaworld & Spa', loc: 'Antalya-Lara', stars: 5, rating: 9.3, rec: 96, price: 419, boards: ['Ultra All Inclusive'], type: 'family', beach: 'Direkte Strandlage mit Pier (0 m)' },
    { slug: 'belek-pine-adults-sanctuary', name: 'Belek Pine Sanctuary Adults 16+', loc: 'Belek, Antalya', stars: 5, rating: 9.6, rec: 98, price: 529, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkt am ruhigen Privatstrand (0 m)' },
    { slug: 'kemer-taurus-bay-resort', name: 'Kemer Taurus Bay Resort', loc: 'Kemer, Türkische Riviera', stars: 4.5, rating: 9.0, rec: 93, price: 369, boards: ['All Inclusive'], type: 'classic', beach: 'Direkt an glasklarer Kiesbucht (0 m)' },
  ],
  aegaeis: [
    { slug: 'bodrum-azure-bay-club-aegaeis', name: 'Azure Bay Design Club Bodrum', loc: 'Torba-Bucht, Bodrum', stars: 5, rating: 9.3, rec: 96, price: 499, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkt an privater Pinienbucht (0 m)' },
    { slug: 'marmaris-emerald-bay-aegaeis', name: 'Marmaris Emerald Bay Resort', loc: 'Marmaris, Ägäis', stars: 4.5, rating: 9.0, rec: 93, price: 389, boards: ['All Inclusive'], type: 'family', beach: 'Direkte Strandlage mit Steg (0 m)' },
    { slug: 'kusadasi-aqua-fantasy-aegaeis', name: 'Kusadasi Aqua Pearl Resort', loc: 'Kusadasi, Ägäis', stars: 5, rating: 9.1, rec: 94, price: 409, boards: ['Ultra All Inclusive'], type: 'family', beach: 'Direkt am flachen Sandstrand (0 m)' },
  ],
  'side-alanya': [
    { slug: 'side-apollon-family-palace', name: 'Side Apollon Family Palace', loc: 'Evrenseki, Side', stars: 5, rating: 9.3, rec: 96, price: 359, boards: ['Ultra All Inclusive'], type: 'family', beach: 'Direkt am breiten Sandstrand (0 m)' },
    { slug: 'colakli-sun-aqua-side', name: 'Colakli Sun & Aqua Resort', loc: 'Colakli, Side', stars: 4.5, rating: 9.0, rec: 94, price: 339, boards: ['All Inclusive'], type: 'family', beach: '100 m zum feinen Sandstrand' },
    { slug: 'alanya-cleopatra-breeze-adults', name: 'Cleopatra Breeze Adults Only', loc: 'Kleopatra-Strand, Alanya', stars: 4, rating: 8.9, rec: 92, price: 319, boards: ['All Inclusive'], type: 'adults', beach: '50 m zum berühmten Kleopatra-Strand' },
    { slug: 'side-kumkoey-prestige-resort', name: 'Kumköy Prestige Beach & Spa', loc: 'Kumköy, Side', stars: 5, rating: 9.4, rec: 96, price: 399, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'Direkte Strandlage (0 m)' },
  ],
  hurghada: [
    { slug: 'makadi-coral-palace-hurghada', name: 'Makadi Coral Palace & Reef', loc: 'Makadi Bay, Hurghada', stars: 5, rating: 9.2, rec: 95, price: 369, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am Sandstrand & Hausriff (0 m)' },
    { slug: 'sahl-hasheesh-grand-oberoi-style', name: 'Sahl Hasheesh Imperial Bay', loc: 'Sahl Hasheesh, Hurghada', stars: 5, rating: 9.5, rec: 97, price: 469, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkt am Privatstrand & Riff (0 m)' },
    { slug: 'soma-bay-turquoise-resort', name: 'Soma Bay Turquoise Lagoon & Spa', loc: 'Soma Bay, Hurghada', stars: 5, rating: 9.4, rec: 96, price: 449, boards: ['All Inclusive'], type: 'luxury', beach: 'Direkt an weißer Sandbucht (0 m)' },
    { slug: 'hurghada-jungle-aquapark-family', name: 'Red Sea Splash Aquapark Resort', loc: 'Hurghada Süd', stars: 4, rating: 8.9, rec: 93, price: 349, boards: ['All Inclusive'], type: 'family', beach: '300 m mit kostenlosem Strand-Shuttle' },
  ],
  'marsa-alam': [
    { slug: 'port-ghalib-lagoon-resort-marsa-alam', name: 'Port Ghalib Reef Lagoon Resort', loc: 'Port Ghalib, Marsa Alam', stars: 4.5, rating: 9.1, rec: 94, price: 429, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am Korallenstrand & Lagune (0 m)' },
    { slug: 'abu-dabbab-turtle-bay-resort', name: 'Abu Dabbab Turtle Bay Resort', loc: 'Abu Dabbab, Marsa Alam', stars: 5, rating: 9.3, rec: 96, price: 459, boards: ['All Inclusive'], type: 'classic', beach: 'Direkt an der Schildkröten-Bucht (0 m)' },
    { slug: 'coraya-bay-adults-oasis', name: 'Coraya Bay Serenity Adults Only', loc: 'Madinat Coraya, Marsa Alam', stars: 5, rating: 9.6, rec: 98, price: 519, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkt an geschützter Hausriff-Bucht (0 m)' },
  ],
  'sharm-el-sheikh': [
    { slug: 'sharks-bay-coral-palace-sharm', name: 'Sharks Bay Coral Grand Resort', loc: 'Sharks Bay, Sharm El Sheikh', stars: 5, rating: 9.4, rec: 96, price: 439, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'Direkt am Hausriff mit Badesteg (0 m)' },
    { slug: 'naama-bay-palm-beach-sharm', name: 'Naama Bay Palm Beach Resort', loc: 'Naama Bay, Sharm El Sheikh', stars: 4.5, rating: 9.0, rec: 93, price: 389, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an flacher Sandbucht (0 m)' },
    { slug: 'ras-um-sid-sunset-adults-sharm', name: 'Ras Um Sid Cliff & Reef 16+', loc: 'Ras Um Sid, Sharm El Sheikh', stars: 5, rating: 9.5, rec: 97, price: 499, boards: ['All Inclusive'], type: 'adults', beach: 'Direkt über spektakulärem Korallenriff (40 m)' },
  ],
  sardinien: [
    { slug: 'costa-smeralda-grand-cove-sardinien', name: 'Grand Cove Resort Costa Smeralda', loc: 'Baja Sardinia', stars: 5, rating: 9.4, rec: 96, price: 549, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt an weißer Sandbucht (0 m)' },
    { slug: 'san-teodoro-smeraldo-beach', name: 'San Teodoro Smeraldo Beach Club', loc: 'San Teodoro, Nordost-Sardinien', stars: 4, rating: 9.1, rec: 94, price: 439, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: '120 m zum weißen Puderzuckerstrand' },
    { slug: 'villasimius-laguna-blu-sardinien', name: 'Villasimius Laguna Blu Resort', loc: 'Villasimius, Süd-Sardinien', stars: 4.5, rating: 9.3, rec: 95, price: 489, boards: ['Halbpension'], type: 'adults', beach: 'Direkte Strandlage (0 m)' },
  ],
  sizilien: [
    { slug: 'taormina-sole-mare-sizilien', name: 'Hotel Sole Mare Taormina', loc: 'Giardini Naxos / Taormina', stars: 4, rating: 9.0, rec: 93, price: 379, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '50 m zur Strandpromenade' },
    { slug: 'cefalu-rocca-beach-sizilien', name: 'Cefalù Rocca Beach & Spa', loc: 'Cefalù, Nord-Sizilien', stars: 4.5, rating: 9.3, rec: 95, price: 469, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an privater Badebucht (0 m)' },
    { slug: 'siracusa-fontane-bianche-club', name: 'Fontane Bianche Family Club', loc: 'Syrakus, Südost-Sizilien', stars: 4, rating: 8.8, rec: 91, price: 399, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am weißen Sandstrand (0 m)' },
  ],
  'gardasee-adria': [
    { slug: 'limone-panoramic-lake-gardasee', name: 'Hotel Limone Panoramic Lake', loc: 'Limone sul Garda', stars: 4.5, rating: 9.3, rec: 96, price: 349, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt über dem Gardasee (150 m)' },
    { slug: 'jesolo-adriatico-family-beach', name: 'Lido di Jesolo Family Beach Resort', loc: 'Lido di Jesolo, Adria', stars: 4, rating: 8.9, rec: 92, price: 329, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Direkt am breiten Adria-Sandstrand (0 m)' },
    { slug: 'sirmione-terme-dolce-vita', name: 'Sirmione Terme & Lake Suites', loc: 'Sirmione, Gardasee', stars: 4, rating: 9.1, rec: 94, price: 369, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '80 m zum Seeufer & Strand' },
  ],
  algarve: [
    { slug: 'albufeira-cliff-ocean-algarve', name: 'Falésia Cliff & Ocean Resort', loc: 'Praia da Falésia, Algarve', stars: 5, rating: 9.4, rec: 96, price: 519, boards: ['Frühstück', 'Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkt über dem goldenen Sandstrand (80 m)' },
    { slug: 'lagos-golden-bay-algarve', name: 'Lagos Golden Bay Boutique', loc: 'Lagos, West-Algarve', stars: 4.5, rating: 9.2, rec: 95, price: 439, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: '120 m zur Felsbucht Dona Ana' },
    { slug: 'tavira-family-beach-algarve', name: 'Tavira Sun & Dunes Family Hotel', loc: 'Tavira, Ost-Algarve', stars: 4, rating: 8.9, rec: 92, price: 389, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Boot-Shuttle zur Sandinsel (5 Min.)' },
  ],
  madeira: [
    { slug: 'funchal-atlantic-cliff-madeira', name: 'Funchal Atlantic Cliff Palace', loc: 'Funchal, Madeira', stars: 5, rating: 9.5, rec: 97, price: 549, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkter Meerzugang über Badeterrasse' },
    { slug: 'canico-botanical-spa-madeira', name: 'Caniço Botanical Adults Spa 16+', loc: 'Caniço de Baixo, Madeira', stars: 4.5, rating: 9.3, rec: 96, price: 459, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der Steilküste mit Meerzugang' },
    { slug: 'calheta-golden-sand-madeira', name: 'Calheta Beach & Marina Hotel', loc: 'Calheta, Südwest-Madeira', stars: 4, rating: 9.0, rec: 93, price: 419, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Direkt am goldenen Sandstrand (0 m)' },
  ],
  'lissabon-kueste': [
    { slug: 'cascais-miragem-atlantic', name: 'Cascais Oceanfront Grand Hotel', loc: 'Cascais, Küste Lissabon', stars: 5, rating: 9.4, rec: 96, price: 499, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: '100 m zum Atlantikstrand' },
    { slug: 'estoril-palacio-beach-lissabon', name: 'Estoril Sol & Promenade Hotel', loc: 'Estoril', stars: 4, rating: 8.9, rec: 92, price: 379, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '150 m zum Strand & Bahnhof Lissabon' },
    { slug: 'sesimbra-bay-view-portugal', name: 'Sesimbra Bay View & Spa', loc: 'Sesimbra', stars: 4, rating: 9.1, rec: 94, price: 399, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der ruhigen Sandbucht (0 m)' },
  ],
  phuket: [
    { slug: 'andaman-pearl-villa-resort-phuket', name: 'Andaman Pearl Beach Resort & Spa', loc: 'Bang Tao Beach, Phuket', stars: 5, rating: 9.5, rec: 97, price: 949, boards: ['Frühstück', 'Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkt am goldenen Sandstrand (0 m)' },
    { slug: 'kata-noi-sunset-adults-phuket', name: 'Kata Noi Sunset Bay 16+', loc: 'Kata Noi, Phuket', stars: 5, rating: 9.6, rec: 98, price: 1029, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der Bilderbuch-Bucht (0 m)' },
    { slug: 'kamala-family-lagoon-phuket', name: 'Kamala Palm Lagoon Family Resort', loc: 'Kamala Beach, Phuket', stars: 4.5, rating: 9.2, rec: 95, price: 899, boards: ['Frühstück', 'All Inclusive'], type: 'family', beach: '50 m zum flachen Sandstrand' },
  ],
  'khao-lak': [
    { slug: 'khao-lak-emerald-sands', name: 'Emerald Sands Beachfront Khao Lak', loc: 'Khuk Khak Beach, Khao Lak', stars: 4.5, rating: 9.3, rec: 96, price: 899, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: 'Direkt am endlosen Palmenstrand (0 m)' },
    { slug: 'bang-niang-waterpark-khao-lak', name: 'Khao Lak Orchid Splash Resort', loc: 'Bang Niang, Khao Lak', stars: 4.5, rating: 9.2, rec: 95, price: 929, boards: ['Frühstück', 'All Inclusive'], type: 'family', beach: 'Direkte Strandlage (0 m)' },
    { slug: 'pak-weep-serenity-villas-khao-lak', name: 'Pak Weep Serenity Pool Villas', loc: 'Pak Weep Beach, Khao Lak', stars: 5, rating: 9.6, rec: 98, price: 1089, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt am ruhigen Traumstrand (0 m)' },
  ],
  'koh-samui': [
    { slug: 'bophut-coconut-bay-koh-samui', name: 'Bophut Coconut Bay Resort & Spa', loc: 'Bophut Beach, Koh Samui', stars: 5, rating: 9.5, rec: 97, price: 1049, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt am Palmenstrand (0 m)' },
    { slug: 'choeng-mon-azure-villas-samui', name: 'Choeng Mon Azure Villas 18+', loc: 'Choeng Mon, Koh Samui', stars: 5, rating: 9.6, rec: 98, price: 1149, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der weißen Sandbucht (0 m)' },
    { slug: 'lamai-tropical-palms-samui', name: 'Lamai Tropical Palms Beach Resort', loc: 'Lamai Beach, Koh Samui', stars: 4, rating: 9.0, rec: 93, price: 919, boards: ['Frühstück', 'Halbpension'], type: 'family', beach: 'Direkte Strandlage (0 m)' },
  ],
  'nord-male-atoll': [
    { slug: 'kurumba-lagoon-island-malediven', name: 'Coral Sands Island Resort & Spa', loc: 'Nord-Malé-Atoll', stars: 5, rating: 9.6, rec: 98, price: 1499, boards: ['All Inclusive'], type: 'luxury', beach: 'Barfuß-Insel direkt am weißen Korallensand (0 m)' },
    { slug: 'meeru-turquoise-bay-malediven', name: 'Turquoise Sandbank Resort', loc: 'Nord-Malé-Atoll', stars: 4.5, rating: 9.4, rec: 96, price: 1399, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an riesiger türkiser Lagune (0 m)' },
    { slug: 'oblu-serenity-adults-malediven', name: 'Atoll Serenity Overwater 18+', loc: 'Nord-Malé-Atoll', stars: 5, rating: 9.7, rec: 98, price: 1749, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Wasservillen direkt über der Lagune (0 m)' },
  ],
  'sued-ari-atoll': [
    { slug: 'ari-whaleshark-reef-malediven', name: 'Ari Reef & Lagoon Island Resort', loc: 'Süd-Ari-Atoll', stars: 4.5, rating: 9.5, rec: 97, price: 1549, boards: ['All Inclusive'], type: 'classic', beach: 'Direkt am weltberühmten Hausriff (0 m)' },
    { slug: 'vilamendhoo-emerald-island', name: 'Emerald Atoll Dive & Spa Island', loc: 'Süd-Ari-Atoll', stars: 5, rating: 9.6, rec: 98, price: 1699, boards: ['All Inclusive'], type: 'adults', beach: 'Top-Hausriff 20 m vom Strand entfernt' },
    { slug: 'sun-island-family-lagoon-ari', name: 'Golden Palm Lagoon Family Island', loc: 'Süd-Ari-Atoll', stars: 4.5, rating: 9.2, rec: 95, price: 1449, boards: ['All Inclusive'], type: 'family', beach: 'Kilometerlange flache Sandlagune (0 m)' },
  ],
  'baa-atoll': [
    { slug: 'hanifaru-manta-sanctuary-baa', name: 'Hanifaru Bay Sanctuary Resort', loc: 'Baa-Atoll (UNESCO)', stars: 5, rating: 9.7, rec: 98, price: 1899, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'UNESCO-Biosphären-Hausriff direkt am Strand (0 m)' },
    { slug: 'royal-coral-villas-baa-atoll', name: 'Royal Coral Pool Villas Baa', loc: 'Baa-Atoll', stars: 5, rating: 9.5, rec: 97, price: 1649, boards: ['All Inclusive'], type: 'adults', beach: 'Private Strandvillen direkt am Meer (0 m)' },
    { slug: 'dhigufaru-island-paradise-baa', name: 'Baa Paradise Lagoon Island', loc: 'Baa-Atoll', stars: 4.5, rating: 9.3, rec: 95, price: 1499, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an weißer Korallenlagune (0 m)' },
  ],
  'punta-cana': [
    { slug: 'bavaro-palace-caribbean-punta-cana', name: 'Bávaro Grand Caribbean Palace', loc: 'Playa Bávaro, Punta Cana', stars: 5, rating: 9.4, rec: 96, price: 1149, boards: ['Ultra All Inclusive'], type: 'family', beach: 'Direkt am weißen Palmenstrand (0 m)' },
    { slug: 'cap-cana-secrets-adults-domrep', name: 'Cap Cana Turquoise Adults 18+', loc: 'Cap Cana, Punta Cana', stars: 5, rating: 9.6, rec: 98, price: 1349, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkt an privater Karibikbucht (0 m)' },
    { slug: 'uvero-alto-splash-family-domrep', name: 'Uvero Alto Splash & Palms Resort', loc: 'Uvero Alto, Punta Cana', stars: 4.5, rating: 9.1, rec: 94, price: 1099, boards: ['All Inclusive'], type: 'family', beach: 'Direkte Strandlage mit Aquapark (0 m)' },
    { slug: 'macao-pearl-luxury-punta-cana', name: 'Macao Pearl Luxury Beachfront', loc: 'Playa Macao, Punta Cana', stars: 5, rating: 9.5, rec: 97, price: 1249, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'Direkt am Natur-Palmenstrand (0 m)' },
  ],
  bayahibe: [
    { slug: 'dominicus-saona-view-bayahibe', name: 'Dominicus Saona View Resort', loc: 'Playa Dominicus, Bayahibe', stars: 5, rating: 9.4, rec: 96, price: 1179, boards: ['All Inclusive'], type: 'classic', beach: 'Direkt am spiegelglatten Karibischen Meer (0 m)' },
    { slug: 'bayahibe-coral-adults-sanctuary', name: 'Bayahibe Coral Sanctuary 18+', loc: 'Bayahibe', stars: 5, rating: 9.5, rec: 97, price: 1289, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkte Karibik-Strandlage mit Steg (0 m)' },
    { slug: 'la-romana-palms-family-club', name: 'La Romana Palms Family Club', loc: 'Bayahibe / La Romana', stars: 4.5, rating: 9.1, rec: 94, price: 1129, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am ruhigen Sandstrand (0 m)' },
  ],
  'puerto-plata': [
    { slug: 'playa-dorada-amber-resort', name: 'Playa Dorada Amber Beach Resort', loc: 'Playa Dorada, Puerto Plata', stars: 4.5, rating: 9.0, rec: 93, price: 1049, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am goldenen Palmenstrand (0 m)' },
    { slug: 'cabarete-ocean-breeze-adults', name: 'Cabarete Ocean Breeze Boutique', loc: 'Cabarete, Nordküste', stars: 4, rating: 9.1, rec: 94, price: 999, boards: ['All Inclusive'], type: 'adults', beach: 'Direkt an der Kitesurf- & Badebucht (0 m)' },
    { slug: 'costambar-tropical-palms', name: 'Costambar Tropical Palms Resort', loc: 'Puerto Plata', stars: 4, rating: 8.8, rec: 91, price: 979, boards: ['All Inclusive'], type: 'classic', beach: 'Direkte Strandlage (0 m)' },
  ],
  istrien: [
    { slug: 'rovinj-monte-mulini-bay-istrien', name: 'Rovinj Lone Bay Design & Spa', loc: 'Rovinj, Istrien', stars: 5, rating: 9.5, rec: 97, price: 429, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt an der Pinien-Badebucht (50 m)' },
    { slug: 'porec-isabella-family-istrien', name: 'Poreč Adriatic Family Aquapark', loc: 'Poreč, Istrien', stars: 4, rating: 9.1, rec: 94, price: 329, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Direkt an der Badebucht (80 m)' },
    { slug: 'umag-coral-adults-istrien', name: 'Umag Coral Serenity 16+', loc: 'Umag, Istrien', stars: 4.5, rating: 9.2, rec: 95, price: 369, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt am türkisen Adria-Ufer (30 m)' },
  ],
  dalmatien: [
    { slug: 'makarska-biokovo-sea-dalmatien', name: 'Makarska Azure Sea & Spa', loc: 'Makarska Riviera', stars: 5, rating: 9.5, rec: 97, price: 469, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt am glasklaren Kiesstrand (20 m)' },
    { slug: 'brac-zlatni-rat-family-dalmatien', name: 'Brač Zlatni Rat Family Club', loc: 'Bol, Insel Brač', stars: 4, rating: 9.1, rec: 94, price: 399, boards: ['All Inclusive'], type: 'family', beach: '150 m zum berühmten Goldenen Horn' },
    { slug: 'dubrovnik-lapad-palace-dalmatien', name: 'Dubrovnik Lapad Sunset Palace', loc: 'Dubrovnik, Dalmatien', stars: 5, rating: 9.4, rec: 96, price: 529, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkte Küstenlage mit Panoramapool (0 m)' },
    { slug: 'zadar-falken-family-dalmatien', name: 'Zadar Punta Skala Family Resort', loc: 'Zadar, Dalmatien', stars: 4.5, rating: 9.3, rec: 95, price: 419, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an der Familienbucht (0 m)' },
  ],
  'kvarner-bucht': [
    { slug: 'rab-paradise-sand-kvarner', name: 'Rab Paradise Sand Family Hotel', loc: 'Lopar, Insel Rab', stars: 4, rating: 9.0, rec: 93, price: 319, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Direkt am flachen Sandstrand (50 m)' },
    { slug: 'opatija-riviera-grand-kvarner', name: 'Opatija Imperial Riviera & Spa', loc: 'Opatija, Kvarner Bucht', stars: 5, rating: 9.4, rec: 96, price: 439, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der Promenade Lungomare (0 m)' },
    { slug: 'krk-baska-sun-beach', name: 'Baška Sunny Bay Resort', loc: 'Baška, Insel Krk', stars: 4, rating: 8.9, rec: 92, price: 289, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: 'Direkt am 2 km langen Strand (30 m)' },
  ],
  tirol: [
    { slug: 'zillertal-alpenrose-spa-tirol', name: 'Alpenrose Mountain Spa & Infinity', loc: 'Mayrhofen, Zillertal', stars: 5, rating: 9.6, rec: 98, price: 389, boards: ['Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkt an der Bergbahn & Wanderwelt' },
    { slug: 'achensee-kristall-adults-tirol', name: 'Achensee Kristall Adults Spa 16+', loc: 'Pertisau am Achensee', stars: 4.5, rating: 9.5, rec: 97, price: 349, boards: ['Halbpension'], type: 'adults', beach: '100 m zum türkisen Achensee' },
    { slug: 'serfaus-family-alpenclub-tirol', name: 'Serfaus Sonnenplateau Family Club', loc: 'Serfaus-Fiss-Ladis', stars: 4.5, rating: 9.4, rec: 96, price: 359, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am Familien-Erlebnisberg' },
  ],
  'salzburger-land': [
    { slug: 'zell-am-see-grand-glacier', name: 'Zell am See Glacier & Lake Spa', loc: 'Zell am See', stars: 4.5, rating: 9.4, rec: 96, price: 329, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: 'Direkt am privaten Seeufer (0 m)' },
    { slug: 'saalbach-alpine-family-resort', name: 'Saalbach Alpine Splash Family', loc: 'Saalbach-Hinterglemm', stars: 4, rating: 9.2, rec: 95, price: 299, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an Lift & Bikepark' },
    { slug: 'grossarl-edelweiss-adults-spa', name: 'Großarltal Bergfrieden Adults Spa', loc: 'Großarl, Salzburger Land', stars: 5, rating: 9.6, rec: 98, price: 419, boards: ['Halbpension'], type: 'adults', beach: 'Panoramalage mit Rooftop-Pool' },
  ],
  kaernten: [
    { slug: 'woerthersee-velden-bay-kaernten', name: 'Velden Bay Lake Resort & Spa', loc: 'Velden am Wörthersee', stars: 5, rating: 9.5, rec: 97, price: 379, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Privater Badesteg direkt am Wörthersee (0 m)' },
    { slug: 'millstaetter-see-family-kaernten', name: 'Millstätter See Sonnen-Familienclub', loc: 'Seeboden, Kärnten', stars: 4, rating: 9.1, rec: 94, price: 269, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am 26 °C warmen Badesee (0 m)' },
    { slug: 'weissensee-natur-adults-kaernten', name: 'Weißensee Natur-Refugium 16+', loc: 'Weißensee, Kärnten', stars: 4.5, rating: 9.4, rec: 96, price: 319, boards: ['Halbpension'], type: 'adults', beach: 'Eigener Natur-Badestrand am See (0 m)' },
  ],
  'ostsee-ruegen': [
    { slug: 'binz-strandpalais-ruegen', name: 'Strandpalais Binz & Ostsee-Spa', loc: 'Ostseebad Binz, Rügen', stars: 5, rating: 9.4, rec: 96, price: 299, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt an der Strandpromenade & Seebrücke (0 m)' },
    { slug: 'usedom-kaiserbad-family-ostsee', name: 'Usedom Dünenpark Family Resort', loc: 'Heringsdorf, Usedom', stars: 4, rating: 9.0, rec: 93, price: 239, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: '80 m zum weißen Ostseestrand' },
    { slug: 'timmendorf-breeze-adults-ostsee', name: 'Timmendorfer Breeze Adults 16+', loc: 'Timmendorfer Strand', stars: 4.5, rating: 9.3, rec: 95, price: 279, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: '40 m zum feinen Sandstrand' },
  ],
  'nordsee-sylt': [
    { slug: 'sylt-duenen-grand-nordsee', name: 'Sylter Dünen Grand & Thalasso', loc: 'Westerland / Wenningstedt, Sylt', stars: 5, rating: 9.5, rec: 97, price: 369, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt hinter den Nordseedünen (100 m)' },
    { slug: 'st-peter-ording-strandgut-nordsee', name: 'St. Peter-Ording Beach & Spa', loc: 'St. Peter-Ording', stars: 4, rating: 9.1, rec: 94, price: 229, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: 'Direkt am Übergang zum riesigen Sandstrand' },
    { slug: 'norderney-inselglueck-family', name: 'Norderney Inselglück Family Hotel', loc: 'Insel Norderney', stars: 4, rating: 9.0, rec: 93, price: 249, boards: ['Halbpension'], type: 'family', beach: '120 m zum Nordseestrand' },
  ],
  'bayerischer-wald-alpen': [
    { slug: 'bayerischer-wald-jagdhof-spa', name: 'Waldpanorama 5* Wellness-Resort', loc: 'Bodenmais, Bayerischer Wald', stars: 5, rating: 9.7, rec: 98, price: 319, boards: ['Halbpension', 'All Inclusive'], type: 'adults', beach: '6.000 m² Spa & Infinity-Waldblick' },
    { slug: 'allgaeu-family-gipfel-bayern', name: 'Allgäu Gipfelglück Familienresort', loc: 'Oberstaufen, Allgäu', stars: 4.5, rating: 9.4, rec: 96, price: 279, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an Bergbahn & Erlebnisbad' },
    { slug: 'tegernsee-ufer-boutique-bayern', name: 'Tegernsee Ufer Boutique & Spa', loc: 'Rottach-Egern, Tegernsee', stars: 4.5, rating: 9.3, rec: 95, price: 299, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt am Tegernsee-Ufer (50 m)' },
  ],
  dubai: [
    { slug: 'palm-jumeirah-grand-dubai', name: 'The Palm Azure Grand Resort', loc: 'Palm Jumeirah, Dubai', stars: 5, rating: 9.5, rec: 97, price: 849, boards: ['Frühstück', 'Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkt am Privatstrand auf The Palm (0 m)' },
    { slug: 'jbr-skyline-beach-dubai', name: 'JBR Skyline Beach & Infinity', loc: 'Jumeirah Beach Residence, Dubai', stars: 5, rating: 9.3, rec: 95, price: 769, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt am JBR Sandstrand (0 m)' },
    { slug: 'dubai-atlantis-family-aqua', name: 'Dubai Crescent Aquapark Resort', loc: 'Palm Crescent, Dubai', stars: 5, rating: 9.4, rec: 96, price: 899, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Direkt am Strand inkl. Wasserpark (0 m)' },
  ],
  'abu-dhabi': [
    { slug: 'saadiyat-white-sands-abu-dhabi', name: 'Saadiyat White Sands Palace', loc: 'Saadiyat Island, Abu Dhabi', stars: 5, rating: 9.6, rec: 98, price: 829, boards: ['Halbpension', 'All Inclusive'], type: 'luxury', beach: 'Direkt am naturbelassenen Traumstrand (0 m)' },
    { slug: 'yas-island-family-fun-abu-dhabi', name: 'Yas Bay Family Beach & Parks', loc: 'Yas Island, Abu Dhabi', stars: 4.5, rating: 9.2, rec: 95, price: 729, boards: ['Halbpension', 'All Inclusive'], type: 'family', beach: 'Zugang zum Yas Beach & Freizeitparks inkl.' },
    { slug: 'corniche-oasis-adults-abu-dhabi', name: 'Corniche Oceanfront Oasis 16+', loc: 'Corniche, Abu Dhabi', stars: 5, rating: 9.4, rec: 96, price: 779, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: 'Direkt an der privaten Corniche-Lagune (0 m)' },
  ],
  'ras-al-khaimah': [
    { slug: 'al-marjan-ultra-ai-rak', name: 'Al Marjan Coral Ultra AI Resort', loc: 'Al Marjan Island, Ras Al Khaimah', stars: 5, rating: 9.3, rec: 96, price: 699, boards: ['Ultra All Inclusive'], type: 'family', beach: 'Direkt am 600 m Privatstrand (0 m)' },
    { slug: 'al-hamra-lagoon-beach-rak', name: 'Al Hamra Lagoon Beach & Golf', loc: 'Al Hamra, Ras Al Khaimah', stars: 5, rating: 9.1, rec: 94, price: 669, boards: ['All Inclusive'], type: 'classic', beach: 'Direkte Strandlage am Arabischen Golf (0 m)' },
    { slug: 'rak-desert-ocean-adults', name: 'Marjan Horizon Adults Beach Club', loc: 'Al Marjan Island, Ras Al Khaimah', stars: 5, rating: 9.4, rec: 96, price: 749, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkt am ruhigen Sandstrand (0 m)' },
  ],
  djerba: [
    { slug: 'sidi-mahrez-palace-djerba', name: 'Sidi Mahrez Golden Beach Palace', loc: 'Sidi Mahrez, Djerba', stars: 5, rating: 9.1, rec: 94, price: 339, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am weißen Puderzuckerstrand (0 m)' },
    { slug: 'djerba-thalasso-adults-club', name: 'Djerba Thalasso Serenity 16+', loc: 'Midoun, Djerba', stars: 4.5, rating: 9.2, rec: 95, price: 369, boards: ['All Inclusive'], type: 'adults', beach: 'Direkte Strandlage (0 m)' },
    { slug: 'djerba-sun-aquapark-family', name: 'Djerba Sun Splash Family Club', loc: 'Zone Touristique, Djerba', stars: 4, rating: 8.8, rec: 91, price: 299, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am flachen Sandstrand (0 m)' },
  ],
  hammamet: [
    { slug: 'yasmine-marina-palace-hammamet', name: 'Yasmine Marina Palace & Spa', loc: 'Yasmine Hammamet', stars: 5, rating: 9.0, rec: 93, price: 349, boards: ['All Inclusive'], type: 'luxury', beach: 'Direkt am privaten Sandstrand (50 m)' },
    { slug: 'hammamet-jasmine-garden-club', name: 'Hammamet Jasmine Garden Club', loc: 'Hammamet Nord', stars: 4, rating: 8.8, rec: 91, price: 309, boards: ['All Inclusive'], type: 'family', beach: 'Direkte Strandlage mit Rutschen (0 m)' },
    { slug: 'hammamet-medina-adults-boutique', name: 'Medina Breeze Adults Only', loc: 'Hammamet', stars: 4.5, rating: 9.1, rec: 94, price: 359, boards: ['Halbpension', 'All Inclusive'], type: 'adults', beach: 'Direkt am hellen Sandstrand (0 m)' },
  ],
  'mahdia-sousse': [
    { slug: 'mahdia-caribbean-white-beach', name: 'Mahdia White Sands Palace', loc: 'Mahdia', stars: 5, rating: 9.2, rec: 95, price: 329, boards: ['All Inclusive'], type: 'classic', beach: 'Direkt am karibisch weißen Sandstrand (0 m)' },
    { slug: 'port-el-kantaoui-marina-club', name: 'Port El Kantaoui Family Resort', loc: 'Port El Kantaoui, Sousse', stars: 4, rating: 8.8, rec: 91, price: 299, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am feinen Sandstrand (0 m)' },
    { slug: 'mahdia-thalasso-oasis-tunesien', name: 'Mahdia Oasis Beach & Thalasso', loc: 'Mahdia', stars: 4.5, rating: 9.0, rec: 93, price: 349, boards: ['All Inclusive'], type: 'adults', beach: 'Direkte Strandlage (0 m)' },
  ],
  sonnenstrand: [
    { slug: 'sonnenstrand-royal-aqua-bulgarien', name: 'Sunny Beach Royal Aqua Palace', loc: 'Sonnenstrand Nord', stars: 5, rating: 9.2, rec: 95, price: 329, boards: ['Ultra All Inclusive'], type: 'family', beach: 'Direkt am 8 km Sandstrand (0 m)' },
    { slug: 'sonnenstrand-dunes-beach-club', name: 'Dunes Golden Beach Family Club', loc: 'Sonnenstrand', stars: 4, rating: 8.9, rec: 92, price: 279, boards: ['All Inclusive'], type: 'family', beach: '50 m zum flachen Sandstrand' },
    { slug: 'sveti-vlas-marina-adults', name: 'Sveti Vlas Marina Adults 16+', loc: 'Sveti Vlas / Sonnenstrand', stars: 4.5, rating: 9.3, rec: 95, price: 349, boards: ['All Inclusive'], type: 'adults', beach: 'Direkt an der ruhigen Badebucht (0 m)' },
    { slug: 'sonnenstrand-smart-budget-hotel', name: 'Sunny Promenade Beach Hotel', loc: 'Sonnenstrand Zentrum', stars: 3.5, rating: 8.5, rec: 88, price: 259, boards: ['Frühstück', 'All Inclusive'], type: 'classic', beach: '120 m zum Sandstrand' },
  ],
  goldstrand: [
    { slug: 'goldstrand-grifid-style-palace', name: 'Golden Sands Grand Beach & Spa', loc: 'Goldstrand, Varna', stars: 5, rating: 9.3, rec: 96, price: 339, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'Direkt am goldenen Sandstrand (0 m)' },
    { slug: 'albena-green-park-family', name: 'Albena Green Park Aqua Club', loc: 'Albena / Goldstrand', stars: 4, rating: 9.0, rec: 93, price: 289, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am breiten Naturstrand (0 m)' },
    { slug: 'goldstrand-infinity-adults-only', name: 'Black Sea Infinity Adults 16+', loc: 'Goldstrand Nord', stars: 4.5, rating: 9.2, rec: 95, price: 349, boards: ['Ultra All Inclusive'], type: 'adults', beach: 'Direkte Strandlage mit Rooftop-Pool (0 m)' },
  ],
  'obzor-nessebar': [
    { slug: 'obzor-sol-bay-family-bulgarien', name: 'Obzor Bay Family Aquapark Resort', loc: 'Obzor', stars: 4.5, rating: 9.3, rec: 96, price: 309, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am ruhigen Sandstrand (0 m)' },
    { slug: 'nessebar-mare-palace-bulgarien', name: 'Nessebar Mare Palace & Spa', loc: 'Nessebar', stars: 5, rating: 9.2, rec: 95, price: 339, boards: ['All Inclusive'], type: 'luxury', beach: 'Direkte Strandlage nahe UNESCO-Altstadt (0 m)' },
    { slug: 'obzor-miramar-adults-beach', name: 'Obzor Horizon Beach Boutique', loc: 'Obzor', stars: 4, rating: 9.1, rec: 94, price: 299, boards: ['All Inclusive'], type: 'adults', beach: 'Direkt am feinen Sandstrand (0 m)' },
  ],
};

// Add a 4th curated hotel to 15 regions so we comfortably exceed 155+ unique hotels!
const EXTRA_HOTELS = [
  { region: 'andalusien', slug: 'estepona-palms-all-inclusive', name: 'Estepona Palms Beach Club', loc: 'Estepona, Costa del Sol', stars: 4.5, rating: 9.1, rec: 94, price: 429, boards: ['All Inclusive'], type: 'family', beach: 'Direkte Strandlage (0 m)' },
  { region: 'kos', slug: 'kardamena-aqua-sun-kos', name: 'Kardamena Aqua Sun Resort', loc: 'Kardamena, Kos', stars: 4, rating: 8.9, rec: 92, price: 379, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am Sandstrand (0 m)' },
  { region: 'aegaeis', slug: 'turgutreis-sunset-bay-bodrum', name: 'Turgutreis Sunset Bay Palace', loc: 'Turgutreis, Bodrum', stars: 5, rating: 9.2, rec: 95, price: 449, boards: ['Ultra All Inclusive'], type: 'luxury', beach: 'Direkt am privaten Sandstrand (0 m)' },
  { region: 'marsa-alam', slug: 'el-quseir-coral-gardens-aegypten', name: 'El Quseir Coral Gardens Resort', loc: 'El Quseir, Marsa Alam', stars: 4.5, rating: 9.2, rec: 95, price: 419, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an der Hausriff-Bucht (0 m)' },
  { region: 'sharm-el-sheikh', slug: 'nabq-bay-aqua-palace-sharm', name: 'Nabq Bay Aqua Lagoon Palace', loc: 'Nabq Bay, Sharm El Sheikh', stars: 5, rating: 9.1, rec: 94, price: 409, boards: ['All Inclusive'], type: 'family', beach: 'Direkte Strandlage mit Aquapark (0 m)' },
  { region: 'sardinien', slug: 'alghero-coral-riviera-sardinien', name: 'Alghero Coral Riviera Hotel', loc: 'Alghero, West-Sardinien', stars: 4, rating: 8.9, rec: 92, price: 399, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '100 m zum Sandstrand Maria Pia' },
  { region: 'sizilien', slug: 'san-vito-lo-capo-bay-sizilien', name: 'San Vito Lo Capo White Beach', loc: 'San Vito Lo Capo, Sizilien', stars: 4, rating: 9.2, rec: 95, price: 429, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '80 m zum Karibik-Strand Siziliens' },
  { region: 'algarve', slug: 'carvoeiro-vista-mar-algarve', name: 'Carvoeiro Vista Mar Suites', loc: 'Carvoeiro, Algarve', stars: 4.5, rating: 9.3, rec: 96, price: 459, boards: ['Frühstück', 'Halbpension'], type: 'adults', beach: '150 m zur malerischen Felsbucht' },
  { region: 'phuket', slug: 'mai-khao-serenity-beach-phuket', name: 'Mai Khao Tropical Sanctuary', loc: 'Mai Khao Beach, Phuket', stars: 5, rating: 9.4, rec: 96, price: 969, boards: ['Frühstück', 'Halbpension'], type: 'luxury', beach: 'Direkt am kilometerlangen Naturstrand (0 m)' },
  { region: 'nord-male-atoll', slug: 'bandos-reef-lagoon-malediven', name: 'Coral Reef Family Lagoon Island', loc: 'Nord-Malé-Atoll', stars: 4.5, rating: 9.3, rec: 96, price: 1369, boards: ['All Inclusive'], type: 'family', beach: '15 Min. Speedboot · Direkt am Hausriff (0 m)' },
  { region: 'istrien', slug: 'medulin-sand-beach-family', name: 'Medulin Bijeca Sand Family Hotel', loc: 'Medulin, Süd-Istrien', stars: 4, rating: 8.9, rec: 92, price: 309, boards: ['All Inclusive'], type: 'family', beach: 'Direkt am flachen Sandstrand (0 m)' },
  { region: 'tirol', slug: 'oetztal-aqua-dome-panoramahotel', name: 'Ötztal Panorama Therme & Spa', loc: 'Längenfeld, Ötztal', stars: 4.5, rating: 9.5, rec: 97, price: 339, boards: ['Halbpension'], type: 'adults', beach: 'Alpen-Thermalwelt mit Bergpanorama' },
  { region: 'ostsee-ruegen', slug: 'sellin-seebruecke-strandhotel', name: 'Sellin Seebrücken Strandhotel', loc: 'Ostseebad Sellin, Rügen', stars: 4, rating: 9.1, rec: 94, price: 249, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '100 m zur berühmten Seebrücke Sellin' },
  { region: 'dubai', slug: 'dubai-marina-emerald-suites', name: 'Dubai Marina Emerald Beach Hotel', loc: 'Dubai Marina', stars: 4.5, rating: 9.1, rec: 94, price: 719, boards: ['Frühstück', 'Halbpension'], type: 'classic', beach: '200 m zum Marina Beach' },
  { region: 'djerba', slug: 'djerba-flamingo-beach-budget', name: 'Flamingo Beach Smart Resort', loc: 'Djerba', stars: 3.5, rating: 8.6, rec: 89, price: 279, boards: ['All Inclusive'], type: 'classic', beach: '100 m zum hellen Sandstrand' },
  { region: 'goldstrand', slug: 'varna-riviera-thermal-beach', name: 'Varna Riviera Thermal & Beach', loc: 'Goldstrand Süd', stars: 4, rating: 8.9, rec: 92, price: 299, boards: ['All Inclusive'], type: 'family', beach: 'Direkt an geschützter Sandbucht (0 m)' },
];

for (const eh of EXTRA_HOTELS) {
  if (!HOTEL_TEMPLATES[eh.region]) HOTEL_TEMPLATES[eh.region] = [];
  HOTEL_TEMPLATES[eh.region].push(eh);
}

// Build final normalized arrays
const countries = [];
const regions = [];
const hotels = [];

const reviewBase = [780, 1240, 1690, 2310, 960, 1520, 2890, 640, 1980, 1120];
let hotelIdx = 0;

for (const c of countriesRaw) {
  countries.push({
    slug: c.slug,
    name: c.name,
    flag: c.flag,
    subtitle: c.subtitle,
    heroImage: c.heroImage,
    flightTime: c.flightTime,
    bestTime: c.bestTime,
    avgTemp: c.avgTemp,
    currency: c.currency,
    startingPrice: c.basePrice,
    seoTitle: `${c.name} Urlaub 2026/2027: Top Deals, Regionen & Klimatabelle | www.verduften.de`,
    seoDescription: `Entdecke geprüfte ${c.name} Urlaubsdeals, alle Regionen, Klimatabelle & Top-Hotels ab ${c.basePrice} € inkl. Flug auf www.verduften.de.`,
    intro: c.intro,
    seoGuide: c.seoGuide,
    climateTable: c.climateTable,
    highlights: c.highlights,
    faqs: c.faqs,
  });

  for (const r of c.regions) {
    regions.push({
      slug: r.slug,
      countrySlug: c.slug,
      name: r.name,
      tagline: r.tagline,
      heroImage: r.heroImage,
      avgTemp: r.avgTemp,
      bestMonths: r.bestMonths,
      flightTime: r.flightTime,
      idealFor: r.idealFor,
      seoTitle: `${r.name} Urlaub (${c.name}): Beste Hotels & Deals | www.verduften.de`,
      seoDescription: `Die besten ${r.name} Pauschalreisen & Hotels in ${c.name}. Vergleiche Bewertungen, Strände und sichere dir Top-Deals auf www.verduften.de.`,
      description: r.description,
      highlights: r.highlights,
      faqs: [
        {
          q: `Wann ist die beste Reisezeit für ${r.name}?`,
          a: `Die optimale Reisezeit für ${r.name} liegt im Zeitraum ${r.bestMonths} bei durchschnittlich ${r.avgTemp}.`,
        },
        {
          q: `Wie lange dauert die Anreise nach ${r.name}?`,
          a: `Ab Deutschland beträgt die Reisezeit nach ${r.name} rund ${r.flightTime}.`,
        },
      ],
    });

    const regHotels = HOTEL_TEMPLATES[r.slug] || [];
    for (const h of regHotels) {
      hotelIdx++;
      const revCount = reviewBase[hotelIdx % reviewBase.length] + ((hotelIdx * 37) % 450);
      const origPrice = Math.round((h.price * (1.28 + ((hotelIdx % 4) * 0.04))) / 10) * 10 - 1;
      const discountPercent = Math.round(((origPrice - h.price) / origPrice) * 100);

      const tags = [];
      if (h.beach.toLowerCase().includes('direkt')) tags.push('Direkte Strandlage');
      if (h.type === 'adults') tags.push('Adults Only');
      if (h.type === 'family') {
        tags.push('Familienurlaub');
        tags.push(hotelIdx % 2 === 0 ? 'Aquapark' : 'Kinderclub');
      }
      if (h.type === 'luxury') tags.push('5-Sterne Luxus');
      if (h.boards.some((b) => b.toLowerCase().includes('all inclusive'))) tags.push('All Inclusive');
      if (h.rec >= 96) tags.push('Top-Bewertet');
      if (c.slug === 'oesterreich' || c.slug === 'deutschland') tags.push('Wellness & Spa');
      if (c.slug === 'aegypten' || c.slug === 'malediven') tags.push('Hausriff');
      if (tags.length < 3) tags.push('Top Preis-Leistung');

      const amenities = [
        h.beach.toLowerCase().includes('direkt') ? 'Direkte Strandlage' : 'Strand-/Naturnähe',
        h.type === 'family' ? 'Kinderpool & Aquapark' : 'Infinity-Pool',
        h.type === 'adults' ? 'Adults Only 16+' : 'Familienzimmer',
        h.boards[h.boards.length - 1],
        'Wellness & Spa',
        'Kostenloses WLAN',
        'Fitnessstudio',
        'Restaurant & Bar',
      ];

      const isSelfDrive = c.slug === 'oesterreich' || c.slug === 'deutschland';
      const transfer = isSelfDrive
        ? 'Bequeme Eigenanreise (Parkplatz / Bahnhof-Shuttle)'
        : `ca. ${20 + ((hotelIdx * 7) % 45)} Min. ab Zielflughafen`;

      const highlights =
        h.type === 'adults'
          ? [
              `Ruhige Adults-Only-Atmosphäre in Top-Lage (${h.loc})`,
              'Moderner Infinity-Pool & stilvoller Wellnessbereich',
              `Hervorragende ${h.rec} % Weiterempfehlung bei ${revCount.toLocaleString('de-DE')} Gästen`,
              'Erstklassige Kulinarik mit Show-Cooking & Sundowner-Bar',
            ]
          : h.type === 'family'
          ? [
              `Ideal für Familienurlaub in ${r.name} mit Kinderclub & Poolspaß`,
              h.beach,
              `Stark bewertet: ${h.rec} % Weiterempfehlung (${h.rating.toFixed(1).replace('.', ',')}/10)`,
              'Großzügige Familienzimmer & attraktive Kinderfestpreise',
            ]
          : [
              `Erstklassige Lage in ${h.loc}: ${h.beach}`,
              `Top-Bewertung mit ${h.rec} % Weiterempfehlung`,
              'Großzügige Poollandschaft, Spa & gepflegte Gartenanlage',
              'Geprüftes Preis-Leistungs-Verhältnis inkl. flexibler Verpflegung',
            ];

      const gallery = [r.heroImage, ...c.galleryPool.filter((img) => img !== r.heroImage)].slice(0, 3);

      hotels.push({
        slug: h.slug,
        name: h.name,
        stars: h.stars,
        rating: h.rating,
        reviewCount: revCount,
        recommendationRate: h.rec,
        countrySlug: c.slug,
        regionSlug: r.slug,
        location: `${h.loc}, ${r.name}`,
        boardTypes: h.boards,
        priceFrom: h.price,
        originalPrice: origPrice,
        discountPercent,
        image: r.heroImage,
        gallery,
        tags: [...new Set(tags)].slice(0, 4),
        beachDistance: h.beach,
        airportTransfer: transfer,
        description: `Das beliebte ${h.stars}-Sterne-Haus ${h.name} begeistert in ${h.loc} (${r.name}) mit ${h.rec} % Weiterempfehlung, gepflegter Pool- und Gartenanlage sowie erstklassiger Lage (${h.beach}). Perfekt für erholsame Urlaubstage in ${c.name} zum tagesaktuellen Bestpreis.`,
        highlights,
        amenities: [...new Set(amenities)],
        roomTypes: [
          { name: 'Doppelzimmer Standard', size: '28 m²', guests: '2 Erw.', priceFrom: h.price },
          {
            name: isSelfDrive ? 'Panorama-Zimmer Balkon' : 'Doppelzimmer Meerblick',
            size: '32 m²',
            guests: '2–3 Pers.',
            priceFrom: h.price + 65,
          },
          {
            name: h.type === 'family' ? 'Familien-Suite 2 Räume' : 'Junior Suite Swim-Up / Spa',
            size: '46 m²',
            guests: h.type === 'family' ? '2 Erw. + 2 Kinder' : '2 Erw.',
            priceFrom: h.price + 145,
          },
        ],
        ratingBreakdown: [
          { label: 'Lage & Umgebung', score: Math.min(9.9, Number((h.rating + 0.2).toFixed(1))) },
          { label: 'Zimmer & Komfort', score: h.rating },
          { label: 'Gastronomie', score: Math.max(8.1, Number((h.rating - 0.1).toFixed(1))) },
          { label: 'Service & Personal', score: Math.min(9.8, Number((h.rating + 0.1).toFixed(1))) },
        ],
      });
    }
  }
}

// Build 40 rich, curated Urlaubspiraten-Deals distributed across ALL 15 countries!
const DEAL_SPECS = [
  { slug: 'mallorca-adults-only-cala-serena-kracher', hotelSlug: 'cala-serena-adults-only-mallorca', cat: 'Adults Only', badge: 'Top-Deal der Woche', hot: 98, nights: 7, board: 'Halbpension', window: 'April – Juni & Oktober 2027' },
  { slug: 'belek-5-sterne-ultra-all-inclusive-palace', hotelSlug: 'voyage-belek-palace-riviera', cat: 'All Inclusive', badge: 'Piraten-Bestseller', hot: 97, nights: 7, board: 'Ultra All Inclusive', window: 'April – Mai & Okt – Nov 2027' },
  { slug: 'kreta-5-sterne-swim-up-boutique-deal', hotelSlug: 'blue-lagoon-boutique-suites-kreta', cat: 'Luxus-Deal', badge: 'Luxus zum Bestpreis', hot: 96, nights: 7, board: 'Halbpension', window: 'Mai – Juni & Sep – Okt 2027' },
  { slug: 'hurghada-makadi-bay-5-sterne-winter-sonne', hotelSlug: 'makadi-coral-palace-hurghada', cat: 'Last Minute', badge: 'Last Minute Hit', hot: 96, nights: 7, board: 'All Inclusive', window: 'Dezember – März 2027' },
  { slug: 'thailand-phuket-5-sterne-beachfront-fernreise', hotelSlug: 'andaman-pearl-villa-resort-phuket', cat: 'Fernreise', badge: 'Fernreise-Kracher', hot: 96, nights: 9, board: 'Frühstück', window: 'Januar – April & Nov 2027' },
  { slug: 'malediven-all-inclusive-barfuss-insel-deal', hotelSlug: 'kurumba-lagoon-island-malediven', cat: 'Fernreise', badge: 'Trauminsel-Kracher', hot: 97, nights: 7, board: 'All Inclusive', window: 'Mai – Juni & Nov – Dez 2027' },
  { slug: 'punta-cana-5-sterne-karibik-all-inclusive', hotelSlug: 'bavaro-palace-caribbean-punta-cana', cat: 'All Inclusive', badge: 'Karibik-Hammer', hot: 95, nights: 9, board: 'Ultra All Inclusive', window: 'Januar – Mai 2027' },
  { slug: 'dubai-palm-jumeirah-5-sterne-winter-deal', hotelSlug: 'palm-jumeirah-grand-dubai', cat: 'Luxus-Deal', badge: 'Winter-Luxus', hot: 95, nights: 6, board: 'Halbpension', window: 'Nov – März 2027' },
  { slug: 'sardinien-costa-smeralda-karibik-deal', hotelSlug: 'costa-smeralda-grand-cove-sardinien', cat: 'Luxus-Deal', badge: 'Karibik Europas', hot: 94, nights: 7, board: 'Halbpension', window: 'Mai – Juni & Ende Sep 2027' },
  { slug: 'rhodos-lindos-breeze-all-inclusive-deal', hotelSlug: 'lindos-breeze-bay-resort-rhodos', cat: 'All Inclusive', badge: 'Preis-Leistungs-Sieger', hot: 94, nights: 7, board: 'All Inclusive', window: 'Mai – Juni & Okt 2027' },
  { slug: 'teneriffa-5-sterne-ocean-suites-winter', hotelSlug: 'bahia-del-teide-ocean-suites-teneriffa', cat: 'Pauschalreise', badge: 'Kanaren-Favorit', hot: 93, nights: 7, board: 'Halbpension', window: 'Jan – März & Mai 2027' },
  { slug: 'mallorca-playa-de-muro-familien-schnaeppchen', hotelSlug: 'playa-esperanza-family-resort-mallorca', cat: 'Familienurlaub', badge: 'Familien-Tipp', hot: 95, nights: 7, board: 'All Inclusive', window: 'April – Juni & Okt 2027' },
  { slug: 'bodrum-azure-bay-5-sterne-design-deal', hotelSlug: 'bodrum-azure-bay-club-aegaeis', cat: 'Adults Only', badge: 'Beachclub-Style', hot: 92, nights: 7, board: 'Ultra All Inclusive', window: 'Mai – Juni & Sep 2027' },
  { slug: 'marsa-alam-port-ghalib-schnorchel-deal', hotelSlug: 'port-ghalib-lagoon-resort-marsa-alam', cat: 'All Inclusive', badge: 'Schnorchel-Hit', hot: 93, nights: 7, board: 'All Inclusive', window: 'Jan – Mai & Okt – Dez 2027' },
  { slug: 'sizilien-taormina-dolce-vita-pauschalreise', hotelSlug: 'taormina-sole-mare-sizilien', cat: 'Pauschalreise', badge: 'Dolce Vita', hot: 91, nights: 7, board: 'Halbpension', window: 'April – Juni & Okt 2027' },
  { slug: 'khao-lak-palmenstrand-thailand-schnaeppchen', hotelSlug: 'khao-lak-emerald-sands', cat: 'Fernreise', badge: 'Unter 900 €!', hot: 95, nights: 8, board: 'Frühstück', window: 'Nov – März 2027' },
  { slug: 'algarve-falesia-5-sterne-klippen-deal', hotelSlug: 'albufeira-cliff-ocean-algarve', cat: 'Pauschalreise', badge: 'Portugal-Highlight', hot: 93, nights: 7, board: 'Halbpension', window: 'April – Juni & Okt 2027' },
  { slug: 'madeira-funchal-5-sterne-blumeninsel', hotelSlug: 'funchal-atlantic-cliff-madeira', cat: 'Luxus-Deal', badge: 'Ewiger Frühling', hot: 92, nights: 7, board: 'Frühstück', window: 'Ganzjährig 2027' },
  { slug: 'kos-marmari-sandstrand-all-inclusive', hotelSlug: 'marmari-sand-palace-kos', cat: 'Familienurlaub', badge: 'Insel-Tipp', hot: 93, nights: 7, board: 'All Inclusive', window: 'Mai – Juni & Sep – Okt 2027' },
  { slug: 'side-apollon-5-sterne-familien-kracher', hotelSlug: 'side-apollon-family-palace', cat: 'Familienurlaub', badge: 'Unter 360 €!', hot: 95, nights: 7, board: 'Ultra All Inclusive', window: 'April – Mai & Okt 2027' },
  { slug: 'sharm-el-sheikh-sharks-bay-5-sterne-deal', hotelSlug: 'sharks-bay-coral-palace-sharm', cat: 'All Inclusive', badge: 'Riff-Paradies', hot: 92, nights: 7, board: 'Ultra All Inclusive', window: 'Dez – April 2027' },
  { slug: 'ras-al-khaimah-5-sterne-ultra-ai-emirate', hotelSlug: 'al-marjan-ultra-ai-rak', cat: 'All Inclusive', badge: 'Emirate-Preiskracher', hot: 94, nights: 7, board: 'Ultra All Inclusive', window: 'Nov – April 2027' },
  { slug: 'abu-dhabi-saadiyat-island-traumstrand', hotelSlug: 'saadiyat-white-sands-abu-dhabi', cat: 'Luxus-Deal', badge: 'Karibik im Orient', hot: 93, nights: 6, board: 'Halbpension', window: 'Nov – März 2027' },
  { slug: 'kroatien-rovinj-5-sterne-design-adria', hotelSlug: 'rovinj-monte-mulini-bay-istrien', cat: 'Pauschalreise', badge: 'Adria-Juwel', hot: 92, nights: 5, board: 'Halbpension', window: 'Mai – Juni & Sep 2027' },
  { slug: 'dalmatien-makarska-adults-only-traum', hotelSlug: 'makarska-biokovo-sea-dalmatien', cat: 'Adults Only', badge: 'Adria Adults Only', hot: 93, nights: 7, board: 'Halbpension', window: 'Mai – Sep 2027' },
  { slug: 'tirol-5-sterne-alpen-wellness-auszeit', hotelSlug: 'zillertal-alpenrose-spa-tirol', cat: 'Luxus-Deal', badge: 'Alpen-Wellness', hot: 94, nights: 4, board: 'Halbpension', window: 'Ganzjährig 2027' },
  { slug: 'kaernten-woerthersee-badesee-kurztrip', hotelSlug: 'woerthersee-velden-bay-kaernten', cat: 'Pauschalreise', badge: 'Sommer am See', hot: 90, nights: 5, board: 'Frühstück', window: 'Mai – Sep 2027' },
  { slug: 'ostsee-binz-5-sterne-strandpalais-ruegen', hotelSlug: 'binz-strandpalais-ruegen', cat: 'Pauschalreise', badge: 'Ostsee-Liebling', hot: 92, nights: 4, board: 'Frühstück', window: 'April – Okt 2027' },
  { slug: 'bayerischer-wald-5-sterne-adults-spa', hotelSlug: 'bayerischer-wald-jagdhof-spa', cat: 'Adults Only', badge: 'Wellness-Kracher', hot: 95, nights: 4, board: 'Halbpension', window: 'Ganzjährig 2027' },
  { slug: 'djerba-5-sterne-all-inclusive-spartipp', hotelSlug: 'sidi-mahrez-palace-djerba', cat: 'Last Minute', badge: 'Sonnen-Schnäppchen', hot: 93, nights: 7, board: 'All Inclusive', window: 'April – Juni & Okt 2027' },
  { slug: 'mahdia-weisse-straende-tunesien-deal', hotelSlug: 'mahdia-caribbean-white-beach', cat: 'All Inclusive', badge: 'Unter 330 €!', hot: 92, nights: 7, board: 'All Inclusive', window: 'Mai – Juni & Sep – Okt 2027' },
  { slug: 'bulgarien-sonnenstrand-5-sterne-aquapark', hotelSlug: 'sonnenstrand-royal-aqua-bulgarien', cat: 'Familienurlaub', badge: 'Sommerferien-Tipp', hot: 94, nights: 7, board: 'Ultra All Inclusive', window: 'Juni – Sep 2027' },
  { slug: 'goldstrand-5-sterne-ultra-ai-bulgarien', hotelSlug: 'goldstrand-grifid-style-palace', cat: 'Last Minute', badge: 'Schwarzmeer-Hit', hot: 91, nights: 7, board: 'Ultra All Inclusive', window: 'Juni – Sep 2027' },
  { slug: 'fuerteventura-jandia-all-inclusive-strand', hotelSlug: 'jandia-golden-beach-fuerteventura', cat: 'All Inclusive', badge: 'Kanaren-Strandhit', hot: 93, nights: 7, board: 'All Inclusive', window: 'Mai – Juni & Nov – Dez 2027' },
  { slug: 'andalusien-costa-de-la-luz-5-sterne', hotelSlug: 'novo-sancti-petri-palace-andalusien', cat: 'Pauschalreise', badge: 'Atlantik-Luxus', hot: 91, nights: 7, board: 'Halbpension', window: 'April – Juni & Okt 2027' },
  { slug: 'bayahibe-karibik-isla-saona-all-inclusive', hotelSlug: 'dominicus-saona-view-bayahibe', cat: 'Fernreise', badge: 'Traum-Karibik', hot: 94, nights: 9, board: 'All Inclusive', window: 'Jan – Mai 2027' },
  { slug: 'malediven-sued-ari-atoll-walhai-deal', hotelSlug: 'ari-whaleshark-reef-malediven', cat: 'Fernreise', badge: 'Bucket-List Deal', hot: 95, nights: 7, board: 'All Inclusive', window: 'Mai – Okt & Nov 2027' },
  { slug: 'koh-samui-sommer-fernreise-boutique', hotelSlug: 'bophut-coconut-bay-koh-samui', cat: 'Fernreise', badge: 'Sommer-Fernreise', hot: 93, nights: 9, board: 'Frühstück', window: 'Mai – Sep 2027' },
  { slug: 'sahl-hasheesh-5-sterne-adults-only-aegypten', hotelSlug: 'sahl-hasheesh-grand-oberoi-style', cat: 'Adults Only', badge: 'Winter-Luxus 18+', hot: 95, nights: 7, board: 'Ultra All Inclusive', window: 'Nov – April 2027' },
  { slug: 'obzor-bulgarien-familien-all-inclusive', hotelSlug: 'obzor-sol-bay-family-bulgarien', cat: 'Last Minute', badge: 'Preis-Hammer', hot: 92, nights: 7, board: 'All Inclusive', window: 'Juni – Sep 2027' },
];

const AIRPORT_SETS = [
  ['Düsseldorf', 'Frankfurt', 'München', 'Berlin', 'Hamburg'],
  ['Frankfurt', 'München', 'Köln/Bonn', 'Stuttgart', 'Leipzig'],
  ['Berlin', 'Hamburg', 'Düsseldorf', 'Frankfurt', 'München'],
  ['Köln/Bonn', 'Düsseldorf', 'Frankfurt', 'Stuttgart', 'München'],
];

const PUBLISHED_AGO = [
  'Vor 1 Std. geprüft',
  'Vor 2 Std. geprüft',
  'Vor 3 Std. geprüft',
  'Vor 4 Std. geprüft',
  'Vor 5 Std. geprüft',
  'Heute geprüft',
];

const deals = DEAL_SPECS.map((spec, idx) => {
  const hotel = hotels.find((h) => h.slug === spec.hotelSlug);
  if (!hotel) throw new Error(`Missing hotel for deal spec: ${spec.hotelSlug}`);
  const country = countries.find((c) => c.slug === hotel.countrySlug);
  const region = regions.find((r) => r.slug === hotel.regionSlug);
  const isSelfDrive = country.slug === 'oesterreich' || country.slug === 'deutschland';

  const price = hotel.priceFrom;
  const originalPrice = Math.round((price * (1.36 + (idx % 4) * 0.03)) / 10) * 10 - 1;
  const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);
  const airports = isSelfDrive ? ['Eigenanreise', 'Bahn / ICE'] : AIRPORT_SETS[idx % AIRPORT_SETS.length];

  const shortTitle = `${region.name} ${hotel.stars}* ${spec.board} ab ${price} €`;
  const title = `${country.name} ${spec.cat}-Kracher: ${spec.nights} Nächte im ${hotel.stars}* ${hotel.name} (${region.name})`;
  const subtitle = `${isSelfDrive ? 'Inkl. Wellness & ' : 'Inkl. Direktflug, Transfer & '}${spec.board} im top bewerteten ${hotel.name} (${hotel.recommendationRate} % Weiterempfehlung)`;

  return {
    slug: spec.slug,
    title,
    shortTitle,
    subtitle,
    badge: spec.badge,
    hotScore: spec.hot,
    category: spec.cat,
    countrySlug: hotel.countrySlug,
    regionSlug: hotel.regionSlug,
    hotelSlug: hotel.slug,
    price,
    originalPrice,
    discountPercent,
    nights: spec.nights,
    board: spec.board,
    flightIncluded: !isSelfDrive,
    transferIncluded: !isSelfDrive,
    railAndFly: !isSelfDrive && idx % 2 === 0,
    departureAirports: airports,
    travelWindow: spec.window,
    validUntil: idx % 3 === 0 ? 'Nur noch wenige Kontingente zum Dealpreis' : 'Frühbucher- & Aktionspreis aktuell verfügbar',
    publishedAgo: PUBLISHED_AGO[idx % PUBLISHED_AGO.length],
    featured: idx < 4,
    image: hotel.image,
    highlights: [
      `${spec.nights} Nächte im ${hotel.stars}* ${hotel.name} (${hotel.recommendationRate} % Empfehlung)`,
      hotel.beachDistance,
      `${spec.board} bereits im Dealpreis enthalten`,
      isSelfDrive ? 'Flexible Eigenanreise ohne Flugstress' : 'Direktflug inkl. Aufgabegepäck & Hoteltransfer',
    ],
    includedItems: [
      `${spec.nights} Übernachtungen im ${hotel.roomTypes[0].name}`,
      `${spec.board} Verpflegung`,
      ...(isSelfDrive
        ? ['Nutzung der Wellness- & Poollandschaft', 'Kostenloses WLAN & Gästekarte']
        : ['Hin- & Rückflug ab/bis Deutschland inkl. Gepäck', 'Transfer Flughafen – Hotel – Flughafen']),
    ],
    exampleDates: [
      { date: '18.05. – 25.05.', airport: isSelfDrive ? 'Eigenanreise' : `${airports[0]} (Bestpreis)`, price, tag: 'Bestpreis' },
      { date: '08.06. – 15.06.', airport: isSelfDrive ? 'Eigenanreise' : airports[1] || airports[0], price: price + 35, tag: 'Beliebt' },
      { date: '14.09. – 21.09.', airport: isSelfDrive ? 'Eigenanreise' : airports[2] || airports[0], price: price + 20, tag: 'Top-Wetter' },
      { date: '12.10. – 19.10.', airport: isSelfDrive ? 'Eigenanreise' : airports[3] || airports[0], price: price + 15, tag: 'Spar-Tipp' },
    ],
    editorTip: `Das ${hotel.name} zählt in ${region.name} zu unseren Favoriten (${hotel.rating.toFixed(1).replace('.', ',')}/10). Besonders in den Randmonaten sparst du gegenüber der Hochsaison oft über ${discountPercent} % bei identischer 5-Sterne-Qualität!`,
  };
});

const output = {
  site: {
    name: 'verduften.de',
    url: 'https://www.verduften.de',
    tagline: 'Handverlesene Reisedeals, Pauschalreisen & Urlaubsschnäppchen',
    description:
      'Entdecke täglich geprüfte Urlaubsdeals, über 150 Top-Hotels in 15 Ländern und 45 Traumregionen auf www.verduften.de.',
    trustStats: {
      subscribers: '148.000+',
      avgSavings: '38 %',
      checkedDaily: 'Täglich geprüft',
      rating: '4,9 / 5',
    },
  },
  categories: [
    { id: 'alle', label: 'Alle Deals', icon: 'sparkles' },
    { id: 'All Inclusive', label: 'All Inclusive', icon: 'cocktail' },
    { id: 'Pauschalreise', label: 'Pauschalreisen', icon: 'plane' },
    { id: 'Last Minute', label: 'Last Minute', icon: 'flame' },
    { id: 'Familienurlaub', label: 'Familienurlaub', icon: 'family' },
    { id: 'Adults Only', label: 'Adults Only', icon: 'sun' },
    { id: 'Luxus-Deal', label: 'Luxus-Deals', icon: 'crown' },
    { id: 'Fernreise', label: 'Fernreisen', icon: 'globe' },
  ],
  countries,
  regions,
  hotels,
  deals,
};

fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf-8');
console.log(
  `Generated travelData.json: ${countries.length} countries, ${regions.length} regions, ${hotels.length} hotels, ${deals.length} deals.`
);
