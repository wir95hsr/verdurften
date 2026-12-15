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

  // Buchungspartner seit Dezember 2026: specials.de (Marke der Ypsilon.Net AG), Partner-ID 993296
  broker: {
    name: 'Ypsilon.Net AG (specials.de)',
    street: 'Vilbeler Landstraße 203',
    postalCode: '60388',
    city: 'Frankfurt am Main',
    country: 'Deutschland',
    agencyId: '993296',
    website: 'https://www.specials.de',
    shopUrl: 'https://b2b.specials.de/index/jump/119/2780/993296/',
    shopPrivacyUrl: 'https://www.specials.de/datenschutz.html',
    shopTermsUrl: 'https://www.specials.de/agb.html',
    shopImprintUrl: 'https://www.specials.de/impressum.html',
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
    'www.verduften.de ist das Online-Reiseportal der ZAQQ GmbH (kein Reiseveranstalter). Reisen werden direkt online über die angebundenen Buchungsstrecken gebucht; Vermittlung und Buchungsabwicklung erfolgen durch specials.de (Ypsilon.Net AG, Partner-ID 993296) für die jeweiligen Reiseveranstalter. Alle Angaben ohne Gewähr – verbindlich sind Preis und Verfügbarkeit in der Buchungsstrecke.',
} as const;
