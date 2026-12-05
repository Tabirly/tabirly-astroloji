export interface ResolvedUtcTime {
  utcDate: Date;
  offsetMinutes: number;
  offsetLabel: string;
  timeZone: string;
  isManualOverride: boolean;
}

/**
 * Koordinatlardan gerçek IANA saat dilimini bulur.
 * İlk sayfa yüklemesini hızlandırmak için @photostructure/tz-lookup yalnızca gerektiğinde yüklenir.
 */
let tzLookupCache: ((lat: number, lon: number) => string) | null = null;

export async function resolveTimezoneFromCoords(lat: number, lon: number): Promise<string> {
  if (!tzLookupCache) {
    const mod = await import('@photostructure/tz-lookup');
    tzLookupCache = mod.default;
  }
  const tz = tzLookupCache(lat, lon);
  return tz || 'UTC';
}

export function formatUtcOffset(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(Math.round(offsetMinutes));
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  return `UTC${sign}${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

/**
 * Verilen UTC anında, hedef IANA saat diliminin UTC'den farkını (dakika) döndürür.
 * Tamamen tarayıcının yerleşik IANA (Intl.DateTimeFormat) tarihsel verisini kullanır.
 */
function getIanaOffsetMinutesAtUtc(utcDate: Date, timeZone: string): number {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(utcDate);
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = Number(part.value);
    }
  }

  // Bazı ortamlarda gece yarısı hour=24 dönebilir; güvenli normalize
  const hour = map.hour === 24 ? 0 : map.hour;
  const localAsUtcMs = Date.UTC(
    map.year,
    map.month - 1,
    map.day,
    hour,
    map.minute,
    map.second
  );

  // Saniye farklarını sıfırlayarak tam dakika farkını al
  const utcFloorMs = Math.floor(utcDate.getTime() / 1000) * 1000;
  return Math.round((localAsUtcMs - utcFloorMs) / 60000);
}

/**
 * Verilen yerel duvar saatini (year, month 1-12, day, hour, minute)
 * tamamen IANA tarihsel verisiyle (Intl.DateTimeFormat) UTC Date nesnesine çevirir.
 * İsteğe bağlı manuel UTC farkı verilmişse onu uygular.
 */
export function localWallTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
  manualOffsetMinutes?: number | null
): ResolvedUtcTime {
  const nominalUtcMs = Date.UTC(year, month - 1, day, hour, minute, 0, 0);

  if (typeof manualOffsetMinutes === 'number' && Number.isFinite(manualOffsetMinutes)) {
    const utcDate = new Date(nominalUtcMs - manualOffsetMinutes * 60000);
    return {
      utcDate,
      offsetMinutes: manualOffsetMinutes,
      offsetLabel: formatUtcOffset(manualOffsetMinutes),
      timeZone,
      isManualOverride: true,
    };
  }

  // İki adımlı yakınsama: yaz/kış saati geçiş saatlerinde bile doğru tarihsel farkı bulur
  let offset = getIanaOffsetMinutesAtUtc(new Date(nominalUtcMs), timeZone);
  let candidateUtcMs = nominalUtcMs - offset * 60000;
  const refinedOffset = getIanaOffsetMinutesAtUtc(new Date(candidateUtcMs), timeZone);

  if (refinedOffset !== offset) {
    offset = refinedOffset;
    candidateUtcMs = nominalUtcMs - offset * 60000;
    // Geri alma (fall-back) belirsizliğinde tekrar doğrula
    const verifyOffset = getIanaOffsetMinutesAtUtc(new Date(candidateUtcMs), timeZone);
    if (verifyOffset !== offset) {
      offset = verifyOffset;
      candidateUtcMs = nominalUtcMs - offset * 60000;
    }
  }

  return {
    utcDate: new Date(candidateUtcMs),
    offsetMinutes: offset,
    offsetLabel: formatUtcOffset(offset),
    timeZone,
    isManualOverride: false,
  };
}

/**
 * Bir UTC anını hedef IANA saat diliminde HH:MM olarak biçimlendirir.
 */
export function formatLocalTimeHHMM(utcDate: Date, timeZone: string): string {
  const formatter = new Intl.DateTimeFormat('tr-TR', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  return formatter.format(utcDate);
}
