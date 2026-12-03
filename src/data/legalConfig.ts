/**
 * Zentrale, geprüfte Unternehmens-, Register- und Rechtsdaten der ZAQQ GmbH
 * für das Online-Reiseportal www.verduften.de.
 *
 * Quelle: Offizielles Impressum der ZAQQ GmbH (https://www.zaqq.de/policies/legal-notice)
 */

export const LEGAL_CONFIG = {
  portalName: 'verduften.de',
  portalDomain: 'www.verduften.de',
  portalUrl: 'https://www.verduften.de',
  lastUpdated: 'Dezember 2026',

  company: {
    name: 'ZAQQ GmbH',
    street: 'Ernst-Thälmann-Straße 11',
    postalCode: '06686',
    city: 'Lützen',
    country: 'Deutschland',
    managingDirector: 'Dipl.-Kfm. Matthias Hofmann',
    mstvResponsible: 'Dipl.-Kfm. Matthias Hofmann',
    registryCourt: 'Amtsgericht Stendal',
    registryNumber: 'HRB 28666',
    vatId: 'DE265940919',
    phone: '+49 (0) 341 350 24 858',
    phoneHref: 'tel:+4934135024858',
    phoneHours: 'Montag bis Freitag (außer Feiertage) von 09:00 bis 15:00 Uhr',
    email: 'info@verduften.de',
    emailHref: 'mailto:info@verduften.de',
  },

  broker: {
    name: 'travianet GmbH',
    street: 'Stadtfeldstraße 16',
    postalCode: '94469',
    city: 'Deggendorf',
    country: 'Deutschland',
    agencyId: 'A-30562-0',
    website: 'https://www.travianet.de',
    shopUrl: 'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tt',
    shopPrivacyUrl: 'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=datenschutz',
    shopTermsUrl: 'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=agb',
    shopImprintUrl: 'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=impressum',
  },

  supervisoryAuthority: {
    name: 'Landesbeauftragte für den Datenschutz Sachsen-Anhalt',
    street: 'Otto-von-Guericke-Straße 34a',
    postalCode: '39104',
    city: 'Magdeburg',
    phone: '+49 391 81803-0',
    email: 'poststelle@lfd.sachsen-anhalt.de',
    website: 'https://datenschutz.sachsen-anhalt.de',
  },

  footerDisclaimer:
    'www.verduften.de ist das Online-Reiseportal der ZAQQ GmbH (kein Reiseveranstalter). Reisen werden direkt online über die angebundenen Buchungsstrecken gebucht; Vermittlung und Buchungsabwicklung erfolgen durch die travianet GmbH (Agentur-ID A-30562-0) für die jeweiligen Reiseveranstalter. Alle Angaben ohne Gewähr – verbindlich sind Preis und Verfügbarkeit in der Buchungsstrecke.',
} as const;
