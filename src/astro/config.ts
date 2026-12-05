export type ZodiacSignId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type ElementId = 'fire' | 'earth' | 'air' | 'water';
export type ModalityId = 'cardinal' | 'fixed' | 'mutable';

export type BodyId =
  | 'sun'
  | 'moon'
  | 'mercury'
  | 'venus'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'pluto'
  | 'northNode';

export type AspectTypeId = 'conjunction' | 'sextile' | 'square' | 'trine' | 'opposition';
export type AspectHarmony = 'conjunction' | 'harmonic' | 'challenging';
export type HouseSystemId = 'placidus' | 'whole-sign' | 'equal';

/**
 * Merkezi açı sapma payı (orb) ayarları (derece cinsinden).
 * Tüm açı hesaplamaları bu tek nesneden yönetilir.
 */
export const ASPECT_ORB_CONFIG = {
  luminaries: 8, // Güneş ve Ay
  planets: 6, // Merkür, Venüs, Mars, Jüpiter, Satürn, Uranüs, Neptün, Plüton
  northNode: 3, // Kuzey Ay Düğümü
} as const;

export function getPairMaxOrb(bodyA: BodyId, bodyB: BodyId): number {
  if (bodyA === 'northNode' || bodyB === 'northNode') {
    return ASPECT_ORB_CONFIG.northNode;
  }
  if (bodyA === 'sun' || bodyA === 'moon' || bodyB === 'sun' || bodyB === 'moon') {
    return ASPECT_ORB_CONFIG.luminaries;
  }
  return ASPECT_ORB_CONFIG.planets;
}

export type NatalTargetId = BodyId | 'asc' | 'mc';

/**
 * Merkezi transit açı sapma payı (orb) ayarları (derece cinsinden).
 * Güneş ve Ay içeren transit açıları için 8°, diğerleri için 6° uygulanır.
 */
export const TRANSIT_ORB_CONFIG = {
  luminaries: 8, // Güneş ve Ay
  others: 6, // Diğer gezegenler ve eksenler
} as const;

export const SLOW_TRANSIT_BODIES: ReadonlySet<BodyId> = new Set([
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'pluto',
  'northNode',
]);

export function getTransitMaxOrb(
  transitBody: BodyId,
  natalTarget: NatalTargetId
): number {
  if (
    transitBody === 'sun' ||
    transitBody === 'moon' ||
    natalTarget === 'sun' ||
    natalTarget === 'moon'
  ) {
    return TRANSIT_ORB_CONFIG.luminaries;
  }
  return TRANSIT_ORB_CONFIG.others;
}

export interface AspectDefinition {
  id: AspectTypeId;
  nameTr: string;
  angle: number;
  symbol: string;
  harmony: AspectHarmony;
  harmonyLabelTr: string;
}

export const ASPECT_DEFINITIONS: AspectDefinition[] = [
  {
    id: 'conjunction',
    nameTr: 'Kavuşum',
    angle: 0,
    symbol: '☌',
    harmony: 'conjunction',
    harmonyLabelTr: 'Birleşim',
  },
  {
    id: 'sextile',
    nameTr: 'Sekstil',
    angle: 60,
    symbol: '⚹',
    harmony: 'harmonic',
    harmonyLabelTr: 'Uyumlu',
  },
  {
    id: 'square',
    nameTr: 'Kare',
    angle: 90,
    symbol: '□',
    harmony: 'challenging',
    harmonyLabelTr: 'Gerilimli',
  },
  {
    id: 'trine',
    nameTr: 'Üçgen',
    angle: 120,
    symbol: '△',
    harmony: 'harmonic',
    harmonyLabelTr: 'Akıcı',
  },
  {
    id: 'opposition',
    nameTr: 'Karşıt',
    angle: 180,
    symbol: '☍',
    harmony: 'challenging',
    harmonyLabelTr: 'Denge Arayışı',
  },
];

export interface ZodiacSignMeta {
  index: number;
  id: ZodiacSignId;
  nameTr: string;
  shortTr: string;
  symbol: string;
  element: ElementId;
  elementTr: string;
  modality: ModalityId;
  modalityTr: string;
  rulerTr: string;
}

export const ZODIAC_SIGNS: ZodiacSignMeta[] = [
  {
    index: 0,
    id: 'aries',
    nameTr: 'Koç',
    shortTr: 'Koç',
    symbol: '♈',
    element: 'fire',
    elementTr: 'Ateş',
    modality: 'cardinal',
    modalityTr: 'Öncü',
    rulerTr: 'Mars',
  },
  {
    index: 1,
    id: 'taurus',
    nameTr: 'Boğa',
    shortTr: 'Boğ',
    symbol: '♉',
    element: 'earth',
    elementTr: 'Toprak',
    modality: 'fixed',
    modalityTr: 'Sabit',
    rulerTr: 'Venüs',
  },
  {
    index: 2,
    id: 'gemini',
    nameTr: 'İkizler',
    shortTr: 'İkz',
    symbol: '♊',
    element: 'air',
    elementTr: 'Hava',
    modality: 'mutable',
    modalityTr: 'Değişken',
    rulerTr: 'Merkür',
  },
  {
    index: 3,
    id: 'cancer',
    nameTr: 'Yengeç',
    shortTr: 'Yng',
    symbol: '♋',
    element: 'water',
    elementTr: 'Su',
    modality: 'cardinal',
    modalityTr: 'Öncü',
    rulerTr: 'Ay',
  },
  {
    index: 4,
    id: 'leo',
    nameTr: 'Aslan',
    shortTr: 'Asl',
    symbol: '♌',
    element: 'fire',
    elementTr: 'Ateş',
    modality: 'fixed',
    modalityTr: 'Sabit',
    rulerTr: 'Güneş',
  },
  {
    index: 5,
    id: 'virgo',
    nameTr: 'Başak',
    shortTr: 'Bşk',
    symbol: '♍',
    element: 'earth',
    elementTr: 'Toprak',
    modality: 'mutable',
    modalityTr: 'Değişken',
    rulerTr: 'Merkür',
  },
  {
    index: 6,
    id: 'libra',
    nameTr: 'Terazi',
    shortTr: 'Ter',
    symbol: '♎',
    element: 'air',
    elementTr: 'Hava',
    modality: 'cardinal',
    modalityTr: 'Öncü',
    rulerTr: 'Venüs',
  },
  {
    index: 7,
    id: 'scorpio',
    nameTr: 'Akrep',
    shortTr: 'Akr',
    symbol: '♏',
    element: 'water',
    elementTr: 'Su',
    modality: 'fixed',
    modalityTr: 'Sabit',
    rulerTr: 'Mars / Plüton',
  },
  {
    index: 8,
    id: 'sagittarius',
    nameTr: 'Yay',
    shortTr: 'Yay',
    symbol: '♐',
    element: 'fire',
    elementTr: 'Ateş',
    modality: 'mutable',
    modalityTr: 'Değişken',
    rulerTr: 'Jüpiter',
  },
  {
    index: 9,
    id: 'capricorn',
    nameTr: 'Oğlak',
    shortTr: 'Oğl',
    symbol: '♑',
    element: 'earth',
    elementTr: 'Toprak',
    modality: 'cardinal',
    modalityTr: 'Öncü',
    rulerTr: 'Satürn',
  },
  {
    index: 10,
    id: 'aquarius',
    nameTr: 'Kova',
    shortTr: 'Kov',
    symbol: '♒',
    element: 'air',
    elementTr: 'Hava',
    modality: 'fixed',
    modalityTr: 'Sabit',
    rulerTr: 'Satürn / Uranüs',
  },
  {
    index: 11,
    id: 'pisces',
    nameTr: 'Balık',
    shortTr: 'Blk',
    symbol: '♓',
    element: 'water',
    elementTr: 'Su',
    modality: 'mutable',
    modalityTr: 'Değişken',
    rulerTr: 'Jüpiter / Neptün',
  },
];

export interface PlanetMeta {
  id: BodyId;
  nameTr: string;
  symbol: string;
  category: 'luminary' | 'personal' | 'social' | 'outer' | 'node';
}

export const PLANET_LIST: PlanetMeta[] = [
  { id: 'sun', nameTr: 'Güneş', symbol: '☉', category: 'luminary' },
  { id: 'moon', nameTr: 'Ay', symbol: '☽', category: 'luminary' },
  { id: 'mercury', nameTr: 'Merkür', symbol: '☿', category: 'personal' },
  { id: 'venus', nameTr: 'Venüs', symbol: '♀', category: 'personal' },
  { id: 'mars', nameTr: 'Mars', symbol: '♂', category: 'personal' },
  { id: 'jupiter', nameTr: 'Jüpiter', symbol: '♃', category: 'social' },
  { id: 'saturn', nameTr: 'Satürn', symbol: '♄', category: 'social' },
  { id: 'uranus', nameTr: 'Uranüs', symbol: '♅', category: 'outer' },
  { id: 'neptune', nameTr: 'Neptün', symbol: '♆', category: 'outer' },
  { id: 'pluto', nameTr: 'Plüton', symbol: '♇', category: 'outer' },
  { id: 'northNode', nameTr: 'Kuzey Ay Düğümü', symbol: '☊', category: 'node' },
];

export const HOUSE_SYSTEM_LABELS: Record<HouseSystemId, string> = {
  placidus: 'Placidus',
  'whole-sign': 'Tüm Burç',
  equal: 'Eşit Ev',
};

export const ELEMENT_LABELS: Record<ElementId, string> = {
  fire: 'Ateş',
  earth: 'Toprak',
  air: 'Hava',
  water: 'Su',
};

export const MODALITY_LABELS: Record<ModalityId, string> = {
  cardinal: 'Öncü',
  fixed: 'Sabit',
  mutable: 'Değişken',
};
