import * as Astronomy from 'astronomy-engine';
import {
  ASPECT_DEFINITIONS,
  type AspectHarmony,
  type AspectTypeId,
  type BodyId,
  type ElementId,
  getPairMaxOrb,
  getTransitMaxOrb,
  type HouseSystemId,
  type ModalityId,
  type NatalTargetId,
  PLANET_LIST,
  TRANSIT_ORB_CONFIG,
  ZODIAC_SIGNS,
  type ZodiacSignId,
  type ZodiacSignMeta,
} from './config';
import { formatLocalTimeHHMM, localWallTimeToUtc, type ResolvedUtcTime } from './timezone';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export interface BirthLocation {
  id: string;
  name: string;
  region?: string;
  country: string;
  lat: number;
  lon: number;
  timeZone: string;
  source: 'builtin' | 'nominatim' | 'manual';
}

export interface BirthInput {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  timeUnknown: boolean;
  location: BirthLocation;
  houseSystem: HouseSystemId;
  manualOffsetMinutes?: number | null;
}

export interface ZodiacPosition {
  longitude: number; // 0..360
  signIndex: number; // 0..11
  signId: ZodiacSignId;
  sign: ZodiacSignMeta;
  degree: number; // 0..29
  minute: number; // 0..59
  formatted: string; // e.g. 14° 28' Boğa
  shortFormatted: string; // e.g. 14°28'
}

export interface PlanetPosition extends ZodiacPosition {
  id: BodyId;
  nameTr: string;
  symbol: string;
  dailySpeed: number;
  isRetrograde: boolean;
  house: number | null; // 1..12, null if timeUnknown
}

export interface HouseCusp extends ZodiacPosition {
  house: number; // 1..12
}

export interface ChartAspect {
  id: string;
  bodyA: BodyId;
  bodyB: BodyId;
  nameATr: string;
  nameBTr: string;
  symbolA: string;
  symbolB: string;
  type: AspectTypeId;
  typeNameTr: string;
  typeSymbol: string;
  harmony: AspectHarmony;
  harmonyLabelTr: string;
  exactAngle: number;
  actualAngle: number;
  orb: number;
  maxOrb: number;
}

export interface MoonDayRange {
  changesSign: boolean;
  startSign: ZodiacSignMeta;
  endSign: ZodiacSignMeta;
  startPosition: ZodiacPosition;
  endPosition: ZodiacPosition;
  transitionTimeLocal: string | null; // HH:MM when Moon crosses sign boundary
}

export interface DistributionStat<T extends string> {
  id: T;
  count: number;
  percentage: number;
}

export interface NatalChartResult {
  input: BirthInput;
  resolvedTime: ResolvedUtcTime;
  effectiveHouseSystem: HouseSystemId;
  placidusFallbackUsed: boolean;
  ascendant: ZodiacPosition | null;
  midheaven: ZodiacPosition | null;
  planets: PlanetPosition[];
  houses: HouseCusp[];
  aspects: ChartAspect[];
  elements: DistributionStat<ElementId>[];
  modalities: DistributionStat<ModalityId>[];
  moonDayRange: MoonDayRange | null;
  localSiderealHours: number;
}

export function normalize360(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

export function longitudeToZodiac(lon: number): ZodiacPosition {
  const norm = normalize360(lon);
  // 59.5 dakika üstünü sonraki dereceye yuvarlarken burç taşmasını koru
  const totalMinutes = Math.round(norm * 60) % (360 * 60);
  const signIndex = Math.floor(totalMinutes / (30 * 60));
  const minutesInSign = totalMinutes % (30 * 60);
  const degree = Math.floor(minutesInSign / 60);
  const minute = minutesInSign % 60;
  const sign = ZODIAC_SIGNS[signIndex];

  const degStr = `${String(degree).padStart(2, '0')}°`;
  const minStr = `${String(minute).padStart(2, '0')}'`;

  return {
    longitude: norm,
    signIndex,
    signId: sign.id,
    sign,
    degree,
    minute,
    formatted: `${degStr} ${minStr} ${sign.nameTr}`,
    shortFormatted: `${degStr}${minStr}`,
  };
}

const ASTRO_BODY_MAP: Record<Exclude<BodyId, 'sun' | 'moon' | 'northNode'>, Astronomy.Body> = {
  mercury: Astronomy.Body.Mercury,
  venus: Astronomy.Body.Venus,
  mars: Astronomy.Body.Mars,
  jupiter: Astronomy.Body.Jupiter,
  saturn: Astronomy.Body.Saturn,
  uranus: Astronomy.Body.Uranus,
  neptune: Astronomy.Body.Neptune,
  pluto: Astronomy.Body.Pluto,
};

/**
 * Ortalama Kuzey Ay Düğümü (Mean Lunar Ascending Node) — tropik gün ekliptiği boylamı.
 * T: astronomy-engine AstroTime.tt üzerinden J2000.0'dan itibaren Jülyen yüzyılı (TT).
 */
function calculateMeanNorthNodeLongitude(astroTime: Astronomy.AstroTime): number {
  const T = astroTime.tt / 36525.0;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  const omega =
    125.0445479 -
    1934.1362891 * T +
    0.0020754 * T2 +
    T3 / 467441.0 -
    T4 / 60616000.0;
  return normalize360(omega);
}

/**
 * Verilen gök cisminin gerçek tropik gün ekliptiği (True Ecliptic of Date - ECT) boylamını döndürür.
 * Tüm gezegen hesaplamaları astronomy-engine üzerinden yapılır.
 */
function getTropicalLongitude(bodyId: BodyId, astroTime: Astronomy.AstroTime): number {
  if (bodyId === 'sun') {
    return normalize360(Astronomy.SunPosition(astroTime).elon);
  }
  if (bodyId === 'moon') {
    return normalize360(Astronomy.EclipticGeoMoon(astroTime).lon);
  }
  if (bodyId === 'northNode') {
    return calculateMeanNorthNodeLongitude(astroTime);
  }

  const body = ASTRO_BODY_MAP[bodyId];
  const geoEqj = Astronomy.GeoVector(body, astroTime, true);
  const rotEqjToEct = Astronomy.Rotation_EQJ_ECT(astroTime);
  const ectVec = Astronomy.RotateVector(rotEqjToEct, geoEqj);
  const sphere = Astronomy.SphereFromVector(ectVec);
  return normalize360(sphere.lon);
}

function signedAngleDiff(a: number, b: number): number {
  let d = (a - b) % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
}

/**
 * Yükselen (ASC) ve Tepe Noktası (MC) hesabı — astronomy-engine SiderealTime (GAST) ve e_tilt (tobl) kullanır.
 */
function calculateAngles(
  astroTime: Astronomy.AstroTime,
  latDeg: number,
  lonDeg: number
): { asc: number; mc: number; ramcDeg: number; epsDeg: number; lstHours: number } {
  const gastHours = Astronomy.SiderealTime(astroTime);
  const lstHours = ((gastHours + lonDeg / 15) % 24 + 24) % 24;
  const ramcDeg = normalize360(lstHours * 15);
  const epsDeg = Astronomy.e_tilt(astroTime).tobl;

  const ramc = ramcDeg * DEG2RAD;
  const eps = epsDeg * DEG2RAD;
  const lat = latDeg * DEG2RAD;

  // MC (Medium Coeli)
  const mcRad = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps));
  const mc = normalize360(mcRad * RAD2DEG);

  // ASC (Ascendant)
  const ascRad = Math.atan2(
    Math.cos(ramc),
    -Math.sin(ramc) * Math.cos(eps) - Math.tan(lat) * Math.sin(eps)
  );
  const asc = normalize360(ascRad * RAD2DEG);

  return { asc, mc, ramcDeg, epsDeg, lstHours };
}

/**
 * Placidus ara ev başlangıcı (11, 12, 2, 3) için iteratif küresel trigonometri çözümü.
 * Kutup bölgelerinde (|tan(lat)*tan(dec)| >= 1) yakınsama mümkün değilse null döner.
 */
function solvePlacidusCusp(
  ramcRad: number,
  epsRad: number,
  latRad: number,
  baseOffsetDeg: number,
  adFactor: number
): number | null {
  const tanLat = Math.tan(latRad);
  const sinEps = Math.sin(epsRad);
  const cosEps = Math.cos(epsRad);

  let ra = ramcRad + baseOffsetDeg * DEG2RAD;

  for (let i = 0; i < 30; i++) {
    const lon = Math.atan2(Math.sin(ra), Math.cos(ra) * cosEps);
    const sinDec = sinEps * Math.sin(lon);
    const dec = Math.asin(Math.max(-1, Math.min(1, sinDec)));
    const x = tanLat * Math.tan(dec);

    if (Math.abs(x) >= 0.999999) {
      return null;
    }

    const ad = Math.asin(x);
    const nextRa = ramcRad + baseOffsetDeg * DEG2RAD + adFactor * ad;
    if (Math.abs(nextRa - ra) < 1e-9) {
      ra = nextRa;
      break;
    }
    ra = nextRa;
  }

  const finalLon = Math.atan2(Math.sin(ra), Math.cos(ra) * cosEps);
  return normalize360(finalLon * RAD2DEG);
}

function calculateHouseCusps(
  system: HouseSystemId,
  asc: number,
  mc: number,
  ramcDeg: number,
  epsDeg: number,
  latDeg: number
): { cusps: number[]; effectiveSystem: HouseSystemId; fallbackUsed: boolean } {
  if (system === 'whole-sign') {
    const firstSignStart = Math.floor(asc / 30) * 30;
    const cusps = Array.from({ length: 12 }, (_, idx) => normalize360(firstSignStart + idx * 30));
    return { cusps, effectiveSystem: 'whole-sign', fallbackUsed: false };
  }

  if (system === 'equal') {
    const cusps = Array.from({ length: 12 }, (_, idx) => normalize360(asc + idx * 30));
    return { cusps, effectiveSystem: 'equal', fallbackUsed: false };
  }

  // Placidus ev sistemi
  const ramcRad = ramcDeg * DEG2RAD;
  const epsRad = epsDeg * DEG2RAD;
  const latRad = latDeg * DEG2RAD;

  const h11 = solvePlacidusCusp(ramcRad, epsRad, latRad, 30, 1 / 3);
  const h12 = solvePlacidusCusp(ramcRad, epsRad, latRad, 60, 2 / 3);
  const h2 = solvePlacidusCusp(ramcRad, epsRad, latRad, 120, 2 / 3);
  const h3 = solvePlacidusCusp(ramcRad, epsRad, latRad, 150, 1 / 3);

  if (h11 === null || h12 === null || h2 === null || h3 === null) {
    // Yüksek kutup enlemlerinde Tüm Burç sistemine güvenli geçiş
    const firstSignStart = Math.floor(asc / 30) * 30;
    const cusps = Array.from({ length: 12 }, (_, idx) => normalize360(firstSignStart + idx * 30));
    return { cusps, effectiveSystem: 'whole-sign', fallbackUsed: true };
  }

  const cusps = [
    asc, // 1. Ev
    h2, // 2. Ev
    h3, // 3. Ev
    normalize360(mc + 180), // 4. Ev (IC)
    normalize360(h11 + 180), // 5. Ev
    normalize360(h12 + 180), // 6. Ev
    normalize360(asc + 180), // 7. Ev (DSC)
    normalize360(h2 + 180), // 8. Ev
    normalize360(h3 + 180), // 9. Ev
    mc, // 10. Ev (MC)
    h11, // 11. Ev
    h12, // 12. Ev
  ];

  return { cusps, effectiveSystem: 'placidus', fallbackUsed: false };
}

function findHouseForLongitude(lon: number, cusps: number[]): number {
  const normLon = normalize360(lon);
  for (let i = 0; i < 12; i++) {
    const start = cusps[i];
    const end = cusps[(i + 1) % 12];
    const span = normalize360(end - start);
    const offset = normalize360(normLon - start);
    if (offset < span) {
      return i + 1;
    }
  }
  return 1;
}

/**
 * "Saati Bilmiyorum" modunda o yerel gün içinde (00:00 - 23:59) Ay'ın burç değiştirip
 * değiştirmediğini kontrol eder; değiştiriyorsa ikili arama ile geçiş saatini bulur.
 */
function calculateMoonDayRange(
  year: number,
  month: number,
  day: number,
  timeZone: string,
  manualOffsetMinutes?: number | null
): MoonDayRange {
  const startUtc = localWallTimeToUtc(year, month, day, 0, 0, timeZone, manualOffsetMinutes).utcDate;
  const endUtc = localWallTimeToUtc(year, month, day, 23, 59, timeZone, manualOffsetMinutes).utcDate;

  const startLon = getTropicalLongitude('moon', Astronomy.MakeTime(startUtc));
  const endLon = getTropicalLongitude('moon', Astronomy.MakeTime(endUtc));

  const startPos = longitudeToZodiac(startLon);
  const endPos = longitudeToZodiac(endLon);

  if (startPos.signIndex === endPos.signIndex) {
    return {
      changesSign: false,
      startSign: startPos.sign,
      endSign: endPos.sign,
      startPosition: startPos,
      endPosition: endPos,
      transitionTimeLocal: null,
    };
  }

  // İkili arama ile Ay'ın burç değiştirdiği yerel saati dakikasına kadar bul
  let lo = startUtc.getTime();
  let hi = endUtc.getTime();
  for (let i = 0; i < 18; i++) {
    const mid = Math.floor((lo + hi) / 2);
    const midLon = getTropicalLongitude('moon', Astronomy.MakeTime(new Date(mid)));
    const midSignIndex = Math.floor(normalize360(midLon) / 30);
    if (midSignIndex === startPos.signIndex) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  const transitionDate = new Date(hi);
  const transitionTimeLocal =
    typeof manualOffsetMinutes === 'number' && Number.isFinite(manualOffsetMinutes)
      ? (() => {
          const shifted = new Date(transitionDate.getTime() + manualOffsetMinutes * 60000);
          return `${String(shifted.getUTCHours()).padStart(2, '0')}:${String(
            shifted.getUTCMinutes()
          ).padStart(2, '0')}`;
        })()
      : formatLocalTimeHHMM(transitionDate, timeZone);

  return {
    changesSign: true,
    startSign: startPos.sign,
    endSign: endPos.sign,
    startPosition: startPos,
    endPosition: endPos,
    transitionTimeLocal,
  };
}

function calculateAspects(planets: PlanetPosition[]): ChartAspect[] {
  const aspects: ChartAspect[] = [];

  for (let i = 0; i < planets.length; i++) {
    for (let j = i + 1; j < planets.length; j++) {
      const pA = planets[i];
      const pB = planets[j];
      const maxOrb = getPairMaxOrb(pA.id, pB.id);
      const rawDiff = Math.abs(signedAngleDiff(pA.longitude, pB.longitude));

      for (const def of ASPECT_DEFINITIONS) {
        const orb = Math.abs(rawDiff - def.angle);
        if (orb <= maxOrb) {
          aspects.push({
            id: `${pA.id}-${def.id}-${pB.id}`,
            bodyA: pA.id,
            bodyB: pB.id,
            nameATr: pA.nameTr,
            nameBTr: pB.nameTr,
            symbolA: pA.symbol,
            symbolB: pB.symbol,
            type: def.id,
            typeNameTr: def.nameTr,
            typeSymbol: def.symbol,
            harmony: def.harmony,
            harmonyLabelTr: def.harmonyLabelTr,
            exactAngle: def.angle,
            actualAngle: rawDiff,
            orb,
            maxOrb,
          });
          break;
        }
      }
    }
  }

  return aspects.sort((a, b) => a.orb - b.orb);
}

function calculateDistributions(
  planets: PlanetPosition[],
  ascendant: ZodiacPosition | null
): {
  elements: DistributionStat<ElementId>[];
  modalities: DistributionStat<ModalityId>[];
} {
  // 10 ana gezegen (+ saat biliniyorsa Yükselen) üzerinden dağılım
  const elementCounts: Record<ElementId, number> = {
    fire: 0,
    earth: 0,
    air: 0,
    water: 0,
  };
  const modalityCounts: Record<ModalityId, number> = {
    cardinal: 0,
    fixed: 0,
    mutable: 0,
  };

  const sampledSigns: ZodiacSignMeta[] = planets
    .filter((p) => p.id !== 'northNode')
    .map((p) => p.sign);

  if (ascendant) {
    sampledSigns.push(ascendant.sign);
  }

  for (const sign of sampledSigns) {
    elementCounts[sign.element] += 1;
    modalityCounts[sign.modality] += 1;
  }

  const total = sampledSigns.length || 1;

  const elements: DistributionStat<ElementId>[] = (
    ['fire', 'earth', 'air', 'water'] as ElementId[]
  ).map((id) => ({
    id,
    count: elementCounts[id],
    percentage: Math.round((elementCounts[id] / total) * 100),
  }));

  const modalities: DistributionStat<ModalityId>[] = (
    ['cardinal', 'fixed', 'mutable'] as ModalityId[]
  ).map((id) => ({
    id,
    count: modalityCounts[id],
    percentage: Math.round((modalityCounts[id] / total) * 100),
  }));

  return { elements, modalities };
}

export function calculateNatalChart(input: BirthInput): NatalChartResult {
  const [yearStr, monthStr, dayStr] = input.date.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const [hourStr, minStr] = input.timeUnknown ? ['12', '00'] : input.time.split(':');
  const hour = Number(hourStr);
  const minute = Number(minStr);

  const resolvedTime = localWallTimeToUtc(
    year,
    month,
    day,
    hour,
    minute,
    input.location.timeZone,
    input.manualOffsetMinutes
  );

  const astroTime = Astronomy.MakeTime(resolvedTime.utcDate);
  // Günlük hız ve retro tespiti için +/- 1 saatlik örnek
  const deltaHours = 1;
  const prevTime = Astronomy.MakeTime(new Date(resolvedTime.utcDate.getTime() - deltaHours * 3600000));
  const nextTime = Astronomy.MakeTime(new Date(resolvedTime.utcDate.getTime() + deltaHours * 3600000));

  let ascendant: ZodiacPosition | null = null;
  let midheaven: ZodiacPosition | null = null;
  let houseCusps: HouseCusp[] = [];
  let effectiveHouseSystem: HouseSystemId = input.houseSystem;
  let placidusFallbackUsed = false;
  let localSiderealHours = 0;
  let rawCusps: number[] = [];

  if (!input.timeUnknown) {
    const angles = calculateAngles(astroTime, input.location.lat, input.location.lon);
    localSiderealHours = angles.lstHours;
    ascendant = longitudeToZodiac(angles.asc);
    midheaven = longitudeToZodiac(angles.mc);

    const houseResult = calculateHouseCusps(
      input.houseSystem,
      angles.asc,
      angles.mc,
      angles.ramcDeg,
      angles.epsDeg,
      input.location.lat
    );
    rawCusps = houseResult.cusps;
    effectiveHouseSystem = houseResult.effectiveSystem;
    placidusFallbackUsed = houseResult.fallbackUsed;

    houseCusps = rawCusps.map((cuspLon, idx) => ({
      house: idx + 1,
      ...longitudeToZodiac(cuspLon),
    }));
  }

  const planets: PlanetPosition[] = PLANET_LIST.map((meta) => {
    const lon = getTropicalLongitude(meta.id, astroTime);
    const prevLon = getTropicalLongitude(meta.id, prevTime);
    const nextLon = getTropicalLongitude(meta.id, nextTime);
    const dailySpeed = (signedAngleDiff(nextLon, prevLon) / (2 * deltaHours)) * 24;
    const isRetrograde =
      meta.id !== 'sun' && meta.id !== 'moon' && dailySpeed < 0;

    const zodiac = longitudeToZodiac(lon);
    const house = !input.timeUnknown ? findHouseForLongitude(lon, rawCusps) : null;

    return {
      ...zodiac,
      id: meta.id,
      nameTr: meta.nameTr,
      symbol: meta.symbol,
      dailySpeed,
      isRetrograde,
      house,
    };
  });

  const aspects = calculateAspects(planets);
  const { elements, modalities } = calculateDistributions(planets, ascendant);
  const moonDayRange = input.timeUnknown
    ? calculateMoonDayRange(year, month, day, input.location.timeZone, input.manualOffsetMinutes)
    : null;

  return {
    input,
    resolvedTime,
    effectiveHouseSystem,
    placidusFallbackUsed,
    ascendant,
    midheaven,
    planets,
    houses: houseCusps,
    aspects,
    elements,
    modalities,
    moonDayRange,
    localSiderealHours,
  };
}

export interface TransitAspect {
  id: string;
  transitBody: BodyId;
  transitNameTr: string;
  transitSymbol: string;
  transitRetrograde: boolean;
  transitHouse: number | null;
  natalTarget: NatalTargetId;
  natalNameTr: string;
  natalSymbol: string;
  type: AspectTypeId;
  typeNameTr: string;
  typeSymbol: string;
  harmony: AspectHarmony;
  harmonyLabelTr: string;
  exactAngle: number;
  orb: number;
  maxOrb: number;
  isApplying: boolean; // Yaklaşıyor (true) / Uzaklaşıyor (false)
}

export interface TransitResult {
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  resolvedTime: ResolvedUtcTime;
  planets: PlanetPosition[];
  aspects: TransitAspect[];
}

/**
 * Seçili transit tarihi ve saati için gökyüzündeki gezegen konumlarını,
 * doğum haritasında geçtikleri evleri ve natal gezegenlere (+ ASC/MC) yaptıkları
 * transit açılarını (yaklaşan / uzaklaşan bilgisiyle) hesaplar.
 */
export function calculateTransits(
  natalChart: NatalChartResult,
  transitDate: string,
  transitTime: string,
  timeZone: string
): TransitResult {
  const [yearStr, monthStr, dayStr] = transitDate.split('-');
  const [hourStr, minStr] = transitTime.split(':');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const hour = Number(hourStr);
  const minute = Number(minStr);

  const resolvedTime = localWallTimeToUtc(year, month, day, hour, minute, timeZone);
  const astroTime = Astronomy.MakeTime(resolvedTime.utcDate);
  const deltaHours = 1;
  const prevTime = Astronomy.MakeTime(
    new Date(resolvedTime.utcDate.getTime() - deltaHours * 3600000)
  );
  const nextTime = Astronomy.MakeTime(
    new Date(resolvedTime.utcDate.getTime() + deltaHours * 3600000)
  );

  const natalCusps = natalChart.houses.map((h) => h.longitude);

  const transitNextLons = new Map<BodyId, number>();

  const planets: PlanetPosition[] = PLANET_LIST.map((meta) => {
    const lon = getTropicalLongitude(meta.id, astroTime);
    const prevLon = getTropicalLongitude(meta.id, prevTime);
    const nextLon = getTropicalLongitude(meta.id, nextTime);
    transitNextLons.set(meta.id, nextLon);

    const dailySpeed = (signedAngleDiff(nextLon, prevLon) / (2 * deltaHours)) * 24;
    const isRetrograde = meta.id !== 'sun' && meta.id !== 'moon' && dailySpeed < 0;
    const zodiac = longitudeToZodiac(lon);
    const house =
      !natalChart.input.timeUnknown && natalCusps.length === 12
        ? findHouseForLongitude(lon, natalCusps)
        : null;

    return {
      ...zodiac,
      id: meta.id,
      nameTr: meta.nameTr,
      symbol: meta.symbol,
      dailySpeed,
      isRetrograde,
      house,
    };
  });

  // Transit açı hedefleri: 11 natal gök cismi + saat biliniyorsa ASC ve MC
  const natalTargets: Array<{
    id: NatalTargetId;
    nameTr: string;
    symbol: string;
    longitude: number;
  }> = natalChart.planets.map((p) => ({
    id: p.id,
    nameTr: p.nameTr,
    symbol: p.symbol,
    longitude: p.longitude,
  }));

  if (natalChart.ascendant) {
    natalTargets.push({
      id: 'asc',
      nameTr: 'Yükselen (ASC)',
      symbol: 'AC',
      longitude: natalChart.ascendant.longitude,
    });
  }
  if (natalChart.midheaven) {
    natalTargets.push({
      id: 'mc',
      nameTr: 'Tepe Noktası (MC)',
      symbol: 'MC',
      longitude: natalChart.midheaven.longitude,
    });
  }

  const aspects: TransitAspect[] = [];

  for (const tPlanet of planets) {
    const nextLon = transitNextLons.get(tPlanet.id) ?? tPlanet.longitude;

    for (const target of natalTargets) {
      const maxOrb = getTransitMaxOrb(tPlanet.id, target.id);
      const diffNow = Math.abs(signedAngleDiff(tPlanet.longitude, target.longitude));
      const diffNext = Math.abs(signedAngleDiff(nextLon, target.longitude));

      for (const def of ASPECT_DEFINITIONS) {
        const orbNow = Math.abs(diffNow - def.angle);
        if (orbNow <= maxOrb) {
          const orbNext = Math.abs(diffNext - def.angle);
          aspects.push({
            id: `t-${tPlanet.id}-${def.id}-n-${target.id}`,
            transitBody: tPlanet.id,
            transitNameTr: tPlanet.nameTr,
            transitSymbol: tPlanet.symbol,
            transitRetrograde: tPlanet.isRetrograde,
            transitHouse: tPlanet.house,
            natalTarget: target.id,
            natalNameTr: target.nameTr,
            natalSymbol: target.symbol,
            type: def.id,
            typeNameTr: def.nameTr,
            typeSymbol: def.symbol,
            harmony: def.harmony,
            harmonyLabelTr: def.harmonyLabelTr,
            exactAngle: def.angle,
            orb: orbNow,
            maxOrb,
            isApplying: orbNext < orbNow,
          });
          break;
        }
      }
    }
  }

  aspects.sort((a, b) => a.orb - b.orb);

  return {
    date: transitDate,
    time: transitTime,
    resolvedTime,
    planets,
    aspects,
  };
}

/**
 * Doğruluk testi referans haritası: 28 Nisan 1987, 13:30, İzmir (Türkiye yaz saati: UTC+03:00).
 */
export const IZMIR_1987_TEST_BIRTH_INPUT: BirthInput = {
  date: '1987-04-28',
  time: '13:30',
  timeUnknown: false,
  location: {
    id: 'test-izmir',
    name: 'İzmir',
    country: 'Türkiye',
    lat: 38.4237,
    lon: 27.1428,
    timeZone: 'Europe/Istanbul',
    source: 'builtin',
  },
  houseSystem: 'placidus',
};

export interface TransitAccuracyTestReport {
  passed: boolean;
  natalUtcIso: string;
  natalOffsetLabel: string;
  ascendant: string;
  midheaven: string;
  transitDate: string;
  transitTime: string;
  transitUtcIso: string;
  totalAspects: number;
  luminaryAspectCount: number;
  otherAspectCount: number;
  maxLuminaryOrbFound: number;
  maxOtherOrbFound: number;
  violations: string[];
  aspects: TransitAspect[];
}

/**
 * 28 Nisan 1987, 13:30 İzmir doğum haritası üzerinde transit hesaplama motorunu
 * ve sapma payı kuralını (Güneş/Ay: 8°, diğerleri: 6°) doğrular.
 */
export function runIzmir1987TransitAccuracyTest(
  transitDate = '2026-04-28',
  transitTime = '13:30'
): TransitAccuracyTestReport {
  const natalChart = calculateNatalChart(IZMIR_1987_TEST_BIRTH_INPUT);
  const transitResult = calculateTransits(
    natalChart,
    transitDate,
    transitTime,
    IZMIR_1987_TEST_BIRTH_INPUT.location.timeZone
  );

  const violations: string[] = [];

  if (natalChart.resolvedTime.offsetLabel !== 'UTC+03:00') {
    violations.push(
      `Beklenen tarihsel saat farkı UTC+03:00 iken ${natalChart.resolvedTime.offsetLabel} bulundu.`
    );
  }
  if (natalChart.resolvedTime.utcDate.toISOString() !== '1987-04-28T10:30:00.000Z') {
    violations.push(
      `Beklenen UTC 1987-04-28T10:30:00.000Z iken ${natalChart.resolvedTime.utcDate.toISOString()} bulundu.`
    );
  }

  let luminaryAspectCount = 0;
  let otherAspectCount = 0;
  let maxLuminaryOrbFound = 0;
  let maxOtherOrbFound = 0;

  // 1) Üretilen tüm transit açılarının 8° (Güneş/Ay) ve 6° (diğerleri) sınırına uyduğunu doğrula
  for (const aspect of transitResult.aspects) {
    const involvesLuminary =
      aspect.transitBody === 'sun' ||
      aspect.transitBody === 'moon' ||
      aspect.natalTarget === 'sun' ||
      aspect.natalTarget === 'moon';
    const expectedLimit = involvesLuminary
      ? TRANSIT_ORB_CONFIG.luminaries
      : TRANSIT_ORB_CONFIG.others;

    if (involvesLuminary) {
      luminaryAspectCount += 1;
      maxLuminaryOrbFound = Math.max(maxLuminaryOrbFound, aspect.orb);
    } else {
      otherAspectCount += 1;
      maxOtherOrbFound = Math.max(maxOtherOrbFound, aspect.orb);
    }

    if (aspect.maxOrb !== expectedLimit) {
      violations.push(
        `${aspect.id}: maxOrb=${aspect.maxOrb}° bulundu, beklenen=${expectedLimit}°.`
      );
    }
    if (aspect.orb > expectedLimit + 1e-9) {
      violations.push(
        `${aspect.id}: sapma ${aspect.orb.toFixed(3)}° sınır olan ${expectedLimit}° değerini aşıyor.`
      );
    }
  }

  // 2) Bağımsız çapraz kontrol: sınır içindeki hiçbir transit açısının kaçırılmadığını doğrula
  const natalTargetLons = new Map<NatalTargetId, number>(
    natalChart.planets.map((p) => [p.id, p.longitude])
  );
  if (natalChart.ascendant) natalTargetLons.set('asc', natalChart.ascendant.longitude);
  if (natalChart.midheaven) natalTargetLons.set('mc', natalChart.midheaven.longitude);

  const aspectIdSet = new Set(transitResult.aspects.map((a) => a.id));
  for (const tPlanet of transitResult.planets) {
    for (const [targetId, targetLon] of natalTargetLons.entries()) {
      const involvesLuminary =
        tPlanet.id === 'sun' ||
        tPlanet.id === 'moon' ||
        targetId === 'sun' ||
        targetId === 'moon';
      const limit = involvesLuminary
        ? TRANSIT_ORB_CONFIG.luminaries
        : TRANSIT_ORB_CONFIG.others;
      const diff = Math.abs(signedAngleDiff(tPlanet.longitude, targetLon));

      for (const def of ASPECT_DEFINITIONS) {
        const orb = Math.abs(diff - def.angle);
        if (orb <= limit) {
          const expectedId = `t-${tPlanet.id}-${def.id}-n-${targetId}`;
          if (!aspectIdSet.has(expectedId)) {
            violations.push(
              `Eksik transit açısı: ${expectedId} (orb=${orb.toFixed(2)}° <= ${limit}°).`
            );
          }
          break;
        }
      }
    }
  }

  return {
    passed: violations.length === 0,
    natalUtcIso: natalChart.resolvedTime.utcDate.toISOString(),
    natalOffsetLabel: natalChart.resolvedTime.offsetLabel,
    ascendant: natalChart.ascendant?.formatted ?? '—',
    midheaven: natalChart.midheaven?.formatted ?? '—',
    transitDate,
    transitTime,
    transitUtcIso: transitResult.resolvedTime.utcDate.toISOString(),
    totalAspects: transitResult.aspects.length,
    luminaryAspectCount,
    otherAspectCount,
    maxLuminaryOrbFound: Number(maxLuminaryOrbFound.toFixed(3)),
    maxOtherOrbFound: Number(maxOtherOrbFound.toFixed(3)),
    violations,
    aspects: transitResult.aspects,
  };
}
