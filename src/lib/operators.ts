/**
 * Reiseveranstalter-Kürzel aus der specials.de-API (Traffics-Datenpool).
 *
 * Nur Kürzel, deren Veranstalter eindeutig ist, bekommen einen Namen.
 * Alle anderen zeigen wir ehrlich als Kürzel an, statt zu raten.
 * Ein vorangestelltes X kennzeichnet in der Regel den dynamisch paketierten Tarif desselben Veranstalters.
 */
const OPERATOR_NAMES: Record<string, string> = {
  TUI: 'TUI',
  TUID: 'TUI (dynamisch)',
  XTUI: 'TUI (dynamisch)',
  ALL: 'alltours',
  XALL: 'alltours (dynamisch)',
  SLR: 'schauinsland-reisen',
  SLRD: 'schauinsland-reisen (dynamisch)',
  DER: 'DERTOUR',
  XDER: 'DERTOUR (dynamisch)',
  ITS: 'ITS',
  ITSX: 'ITS (dynamisch)',
  JAHN: 'Jahn Reisen',
  LMX: 'LMX Touristik',
  LMXI: 'LMX International',
  FER: 'FERIEN Touristik',
  BCH: 'Bucher Reisen',
  VTO: 'vtours',
  OLI: 'Olimar',
  NEC: 'Neckermann Reisen',
  FOR: '5vorFlug',
  BYE: 'BYE BYE',
  FALK: 'FALK Tours',
  ATK: 'ATTIKA Reisen',
  FIT: 'FIT Reisen',
  XANE: 'ANEX Tour (dynamisch)',
};

export function operatorName(code: string): string {
  const c = String(code || '').trim().toUpperCase();
  return OPERATOR_NAMES[c] ?? `Veranstalter ${c}`;
}

/** true, wenn wir den Namen kennen (sonst nur Kürzel) */
export function isKnownOperator(code: string): boolean {
  return String(code || '').trim().toUpperCase() in OPERATOR_NAMES;
}

export function normalizeOperatorCode(code: unknown): string {
  const c = String(code ?? '').trim().toUpperCase();
  return /^[A-Z0-9]{2,8}$/.test(c) ? c : '';
}
