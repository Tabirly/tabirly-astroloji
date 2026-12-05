import type { BirthLocation } from '../astro/engine';
import { resolveTimezoneFromCoords } from '../astro/timezone';
import { normalizeTurkish } from '../data/cities';

interface NominatimAddress {
  city?: string;
  town?: string;
  village?: string;
  municipality?: string;
  county?: string;
  state?: string;
  province?: string;
  country?: string;
}

interface NominatimItem {
  place_id: number;
  lat: string;
  lon: string;
  name?: string;
  display_name: string;
  address?: NominatimAddress;
}

const MIN_REQUEST_INTERVAL_MS = 1050; // Nominatim kullanım politikası: en fazla 1 istek / saniye
const queryCache = new Map<string, BirthLocation[]>();
let lastRequestTimestamp = 0;

async function waitForRateLimit(): Promise<void> {
  const now = Date.now();
  const elapsed = now - lastRequestTimestamp;
  if (elapsed < MIN_REQUEST_INTERVAL_MS) {
    await new Promise((resolve) => setTimeout(resolve, MIN_REQUEST_INTERVAL_MS - elapsed));
  }
  lastRequestTimestamp = Date.now();
}

/**
 * Yalnızca kullanıcının açık "Ara" veya Enter eylemiyle çağrılır.
 * Yazarken otomatik çağrılmaz; saniyede en fazla 1 istek gönderir ve sonuçları önbelleğe alır.
 * Koordinatlardan gerçek IANA saat dilimi @photostructure/tz-lookup ile çözülür.
 */
export async function searchNominatimLocations(
  rawQuery: string,
  lang: 'tr' | 'en' = 'tr'
): Promise<BirthLocation[]> {
  const trimmed = rawQuery.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const cacheKey = `${lang}:${normalizeTurkish(trimmed)}`;
  const cached = queryCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  await waitForRateLimit();

  const params = new URLSearchParams({
    q: trimmed,
    format: 'jsonv2',
    addressdetails: '1',
    limit: '6',
    'accept-language': lang,
  });

  const url = `https://nominatim.openstreetmap.org/search?${params.toString()}`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`OpenStreetMap arama yanıtı başarısız (${response.status}).`);
  }

  const items: NominatimItem[] = await response.json();
  const resolved: BirthLocation[] = [];

  for (const item of items) {
    const lat = Number(item.lat);
    const lon = Number(item.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

    // Boylama veya ülkeye göre tahmin yok: gerçek koordinattan IANA saat dilimi
    const timeZone = await resolveTimezoneFromCoords(lat, lon);
    const addr = item.address ?? {};
    const primaryName =
      item.name ||
      addr.city ||
      addr.town ||
      addr.village ||
      addr.municipality ||
      item.display_name.split(',')[0].trim();

    const region = addr.province || addr.state || addr.county || undefined;
    const country = addr.country || '';

    resolved.push({
      id: `osm-${item.place_id}`,
      name: primaryName,
      region,
      country,
      lat: Number(lat.toFixed(4)),
      lon: Number(lon.toFixed(4)),
      timeZone,
      source: 'nominatim',
    });
  }

  queryCache.set(cacheKey, resolved);
  return resolved;
}
