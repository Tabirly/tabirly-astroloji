import type { BirthLocation } from '../astro/engine';

interface CompactCity {
  n: string; // name
  r?: string; // region / parent province
  c: string; // country
  la: number; // lat
  lo: number; // lon
  tz: string; // IANA timezone
}

const COMPACT_CITIES: CompactCity[] = [
  // Türkiye — 81 İl
  { n: 'Adana', c: 'Türkiye', la: 37.0, lo: 35.3213, tz: 'Europe/Istanbul' },
  { n: 'Adıyaman', c: 'Türkiye', la: 37.7648, lo: 38.2786, tz: 'Europe/Istanbul' },
  { n: 'Afyonkarahisar', c: 'Türkiye', la: 38.7507, lo: 30.5567, tz: 'Europe/Istanbul' },
  { n: 'Ağrı', c: 'Türkiye', la: 39.7191, lo: 43.0503, tz: 'Europe/Istanbul' },
  { n: 'Aksaray', c: 'Türkiye', la: 38.3687, lo: 34.037, tz: 'Europe/Istanbul' },
  { n: 'Amasya', c: 'Türkiye', la: 40.6499, lo: 35.8353, tz: 'Europe/Istanbul' },
  { n: 'Ankara', c: 'Türkiye', la: 39.9334, lo: 32.8597, tz: 'Europe/Istanbul' },
  { n: 'Antalya', c: 'Türkiye', la: 36.8969, lo: 30.7133, tz: 'Europe/Istanbul' },
  { n: 'Ardahan', c: 'Türkiye', la: 41.1105, lo: 42.7022, tz: 'Europe/Istanbul' },
  { n: 'Artvin', c: 'Türkiye', la: 41.1828, lo: 41.8183, tz: 'Europe/Istanbul' },
  { n: 'Aydın', c: 'Türkiye', la: 37.856, lo: 27.8416, tz: 'Europe/Istanbul' },
  { n: 'Balıkesir', c: 'Türkiye', la: 39.6484, lo: 27.8826, tz: 'Europe/Istanbul' },
  { n: 'Bartın', c: 'Türkiye', la: 41.6344, lo: 32.3375, tz: 'Europe/Istanbul' },
  { n: 'Batman', c: 'Türkiye', la: 37.8812, lo: 41.1351, tz: 'Europe/Istanbul' },
  { n: 'Bayburt', c: 'Türkiye', la: 40.2552, lo: 40.2249, tz: 'Europe/Istanbul' },
  { n: 'Bilecik', c: 'Türkiye', la: 40.1451, lo: 29.9799, tz: 'Europe/Istanbul' },
  { n: 'Bingöl', c: 'Türkiye', la: 38.8855, lo: 40.4966, tz: 'Europe/Istanbul' },
  { n: 'Bitlis', c: 'Türkiye', la: 38.4006, lo: 42.1095, tz: 'Europe/Istanbul' },
  { n: 'Bolu', c: 'Türkiye', la: 40.7392, lo: 31.6089, tz: 'Europe/Istanbul' },
  { n: 'Burdur', c: 'Türkiye', la: 37.7203, lo: 30.2908, tz: 'Europe/Istanbul' },
  { n: 'Bursa', c: 'Türkiye', la: 40.1885, lo: 29.061, tz: 'Europe/Istanbul' },
  { n: 'Çanakkale', c: 'Türkiye', la: 40.1553, lo: 26.4142, tz: 'Europe/Istanbul' },
  { n: 'Çankırı', c: 'Türkiye', la: 40.6013, lo: 33.6134, tz: 'Europe/Istanbul' },
  { n: 'Çorum', c: 'Türkiye', la: 40.5506, lo: 34.9556, tz: 'Europe/Istanbul' },
  { n: 'Denizli', c: 'Türkiye', la: 37.7765, lo: 29.0864, tz: 'Europe/Istanbul' },
  { n: 'Diyarbakır', c: 'Türkiye', la: 37.9144, lo: 40.2306, tz: 'Europe/Istanbul' },
  { n: 'Düzce', c: 'Türkiye', la: 40.8438, lo: 31.1565, tz: 'Europe/Istanbul' },
  { n: 'Edirne', c: 'Türkiye', la: 41.6771, lo: 26.5557, tz: 'Europe/Istanbul' },
  { n: 'Elazığ', c: 'Türkiye', la: 38.681, lo: 39.2264, tz: 'Europe/Istanbul' },
  { n: 'Erzincan', c: 'Türkiye', la: 39.75, lo: 39.5, tz: 'Europe/Istanbul' },
  { n: 'Erzurum', c: 'Türkiye', la: 39.9043, lo: 41.2679, tz: 'Europe/Istanbul' },
  { n: 'Eskişehir', c: 'Türkiye', la: 39.7767, lo: 30.5206, tz: 'Europe/Istanbul' },
  { n: 'Gaziantep', c: 'Türkiye', la: 37.0662, lo: 37.3833, tz: 'Europe/Istanbul' },
  { n: 'Giresun', c: 'Türkiye', la: 40.9128, lo: 38.3895, tz: 'Europe/Istanbul' },
  { n: 'Gümüşhane', c: 'Türkiye', la: 40.4603, lo: 39.4814, tz: 'Europe/Istanbul' },
  { n: 'Hakkari', c: 'Türkiye', la: 37.5744, lo: 43.7408, tz: 'Europe/Istanbul' },
  { n: 'Hatay', c: 'Türkiye', la: 36.2023, lo: 36.1613, tz: 'Europe/Istanbul' },
  { n: 'Iğdır', c: 'Türkiye', la: 39.9237, lo: 44.045, tz: 'Europe/Istanbul' },
  { n: 'Isparta', c: 'Türkiye', la: 37.7648, lo: 30.5566, tz: 'Europe/Istanbul' },
  { n: 'İstanbul', c: 'Türkiye', la: 41.0082, lo: 28.9784, tz: 'Europe/Istanbul' },
  { n: 'İzmir', c: 'Türkiye', la: 38.4237, lo: 27.1428, tz: 'Europe/Istanbul' },
  { n: 'Kahramanmaraş', c: 'Türkiye', la: 37.5858, lo: 36.9371, tz: 'Europe/Istanbul' },
  { n: 'Karabük', c: 'Türkiye', la: 41.2061, lo: 32.6204, tz: 'Europe/Istanbul' },
  { n: 'Karaman', c: 'Türkiye', la: 37.1759, lo: 33.2287, tz: 'Europe/Istanbul' },
  { n: 'Kars', c: 'Türkiye', la: 40.6013, lo: 43.0975, tz: 'Europe/Istanbul' },
  { n: 'Kastamonu', c: 'Türkiye', la: 41.3887, lo: 33.7827, tz: 'Europe/Istanbul' },
  { n: 'Kayseri', c: 'Türkiye', la: 38.7312, lo: 35.4787, tz: 'Europe/Istanbul' },
  { n: 'Kırıkkale', c: 'Türkiye', la: 39.8468, lo: 33.5153, tz: 'Europe/Istanbul' },
  { n: 'Kırklareli', c: 'Türkiye', la: 41.7333, lo: 27.2167, tz: 'Europe/Istanbul' },
  { n: 'Kırşehir', c: 'Türkiye', la: 39.1425, lo: 34.1709, tz: 'Europe/Istanbul' },
  { n: 'Kilis', c: 'Türkiye', la: 36.7184, lo: 37.1212, tz: 'Europe/Istanbul' },
  { n: 'Kocaeli', c: 'Türkiye', la: 40.7654, lo: 29.9408, tz: 'Europe/Istanbul' },
  { n: 'Konya', c: 'Türkiye', la: 37.8746, lo: 32.4932, tz: 'Europe/Istanbul' },
  { n: 'Kütahya', c: 'Türkiye', la: 39.4167, lo: 29.9833, tz: 'Europe/Istanbul' },
  { n: 'Malatya', c: 'Türkiye', la: 38.3552, lo: 38.3095, tz: 'Europe/Istanbul' },
  { n: 'Manisa', c: 'Türkiye', la: 38.6191, lo: 27.4289, tz: 'Europe/Istanbul' },
  { n: 'Mardin', c: 'Türkiye', la: 37.3212, lo: 40.7245, tz: 'Europe/Istanbul' },
  { n: 'Mersin', c: 'Türkiye', la: 36.8121, lo: 34.6415, tz: 'Europe/Istanbul' },
  { n: 'Muğla', c: 'Türkiye', la: 37.2153, lo: 28.3636, tz: 'Europe/Istanbul' },
  { n: 'Muş', c: 'Türkiye', la: 38.7432, lo: 41.5064, tz: 'Europe/Istanbul' },
  { n: 'Nevşehir', c: 'Türkiye', la: 38.6244, lo: 34.7239, tz: 'Europe/Istanbul' },
  { n: 'Niğde', c: 'Türkiye', la: 37.9667, lo: 34.6833, tz: 'Europe/Istanbul' },
  { n: 'Ordu', c: 'Türkiye', la: 40.9839, lo: 37.8764, tz: 'Europe/Istanbul' },
  { n: 'Osmaniye', c: 'Türkiye', la: 37.0742, lo: 36.2478, tz: 'Europe/Istanbul' },
  { n: 'Rize', c: 'Türkiye', la: 41.0201, lo: 40.5234, tz: 'Europe/Istanbul' },
  { n: 'Sakarya', c: 'Türkiye', la: 40.7569, lo: 30.3783, tz: 'Europe/Istanbul' },
  { n: 'Samsun', c: 'Türkiye', la: 41.2867, lo: 36.33, tz: 'Europe/Istanbul' },
  { n: 'Siirt', c: 'Türkiye', la: 37.9333, lo: 41.95, tz: 'Europe/Istanbul' },
  { n: 'Sinop', c: 'Türkiye', la: 42.0231, lo: 35.1531, tz: 'Europe/Istanbul' },
  { n: 'Sivas', c: 'Türkiye', la: 39.7477, lo: 37.0179, tz: 'Europe/Istanbul' },
  { n: 'Şanlıurfa', c: 'Türkiye', la: 37.1591, lo: 38.7969, tz: 'Europe/Istanbul' },
  { n: 'Şırnak', c: 'Türkiye', la: 37.5164, lo: 42.4611, tz: 'Europe/Istanbul' },
  { n: 'Tekirdağ', c: 'Türkiye', la: 40.9833, lo: 27.5167, tz: 'Europe/Istanbul' },
  { n: 'Tokat', c: 'Türkiye', la: 40.3167, lo: 36.55, tz: 'Europe/Istanbul' },
  { n: 'Trabzon', c: 'Türkiye', la: 41.0027, lo: 39.7168, tz: 'Europe/Istanbul' },
  { n: 'Tunceli', c: 'Türkiye', la: 39.1079, lo: 39.5401, tz: 'Europe/Istanbul' },
  { n: 'Uşak', c: 'Türkiye', la: 38.6823, lo: 29.4082, tz: 'Europe/Istanbul' },
  { n: 'Van', c: 'Türkiye', la: 38.4891, lo: 43.4089, tz: 'Europe/Istanbul' },
  { n: 'Yalova', c: 'Türkiye', la: 40.65, lo: 29.2667, tz: 'Europe/Istanbul' },
  { n: 'Yozgat', c: 'Türkiye', la: 39.8181, lo: 34.8147, tz: 'Europe/Istanbul' },
  { n: 'Zonguldak', c: 'Türkiye', la: 41.4564, lo: 31.7987, tz: 'Europe/Istanbul' },

  // Türkiye — Sık Aranan Büyük İlçeler
  { n: 'Alanya', r: 'Antalya', c: 'Türkiye', la: 36.5444, lo: 31.9954, tz: 'Europe/Istanbul' },
  { n: 'Manavgat', r: 'Antalya', c: 'Türkiye', la: 36.7867, lo: 31.4431, tz: 'Europe/Istanbul' },
  { n: 'Bodrum', r: 'Muğla', c: 'Türkiye', la: 37.0344, lo: 27.4305, tz: 'Europe/Istanbul' },
  { n: 'Fethiye', r: 'Muğla', c: 'Türkiye', la: 36.622, lo: 29.1156, tz: 'Europe/Istanbul' },
  { n: 'Marmaris', r: 'Muğla', c: 'Türkiye', la: 36.855, lo: 28.2742, tz: 'Europe/Istanbul' },
  { n: 'Milas', r: 'Muğla', c: 'Türkiye', la: 37.3167, lo: 27.7833, tz: 'Europe/Istanbul' },
  { n: 'Kuşadası', r: 'Aydın', c: 'Türkiye', la: 37.8579, lo: 27.261, tz: 'Europe/Istanbul' },
  { n: 'Nazilli', r: 'Aydın', c: 'Türkiye', la: 37.9125, lo: 28.3206, tz: 'Europe/Istanbul' },
  { n: 'Didim', r: 'Aydın', c: 'Türkiye', la: 37.3756, lo: 27.2678, tz: 'Europe/Istanbul' },
  { n: 'Karşıyaka', r: 'İzmir', c: 'Türkiye', la: 38.4599, lo: 27.1101, tz: 'Europe/Istanbul' },
  { n: 'Bornova', r: 'İzmir', c: 'Türkiye', la: 38.4697, lo: 27.2137, tz: 'Europe/Istanbul' },
  { n: 'Çeşme', r: 'İzmir', c: 'Türkiye', la: 38.3228, lo: 26.3064, tz: 'Europe/Istanbul' },
  { n: 'Ödemiş', r: 'İzmir', c: 'Türkiye', la: 38.2286, lo: 27.9711, tz: 'Europe/Istanbul' },
  { n: 'Bergama', r: 'İzmir', c: 'Türkiye', la: 39.1207, lo: 27.1805, tz: 'Europe/Istanbul' },
  { n: 'Kadıköy', r: 'İstanbul', c: 'Türkiye', la: 40.9903, lo: 29.0275, tz: 'Europe/Istanbul' },
  { n: 'Beşiktaş', r: 'İstanbul', c: 'Türkiye', la: 41.0422, lo: 29.0083, tz: 'Europe/Istanbul' },
  { n: 'Bakırköy', r: 'İstanbul', c: 'Türkiye', la: 40.9808, lo: 28.8772, tz: 'Europe/Istanbul' },
  { n: 'Üsküdar', r: 'İstanbul', c: 'Türkiye', la: 41.0234, lo: 29.0152, tz: 'Europe/Istanbul' },
  { n: 'Çankaya', r: 'Ankara', c: 'Türkiye', la: 39.918, lo: 32.862, tz: 'Europe/Istanbul' },
  { n: 'Polatlı', r: 'Ankara', c: 'Türkiye', la: 39.5842, lo: 32.1472, tz: 'Europe/Istanbul' },
  { n: 'Gebze', r: 'Kocaeli', c: 'Türkiye', la: 40.8028, lo: 29.4307, tz: 'Europe/Istanbul' },
  { n: 'İzmit', r: 'Kocaeli', c: 'Türkiye', la: 40.7667, lo: 29.9167, tz: 'Europe/Istanbul' },
  { n: 'Adapazarı', r: 'Sakarya', c: 'Türkiye', la: 40.7806, lo: 30.4033, tz: 'Europe/Istanbul' },
  { n: 'İnegöl', r: 'Bursa', c: 'Türkiye', la: 40.0781, lo: 29.5133, tz: 'Europe/Istanbul' },
  { n: 'Bandırma', r: 'Balıkesir', c: 'Türkiye', la: 40.3522, lo: 27.9767, tz: 'Europe/Istanbul' },
  { n: 'Edremit', r: 'Balıkesir', c: 'Türkiye', la: 39.5961, lo: 27.0244, tz: 'Europe/Istanbul' },
  { n: 'Çorlu', r: 'Tekirdağ', c: 'Türkiye', la: 41.1592, lo: 27.8, tz: 'Europe/Istanbul' },
  { n: 'Lüleburgaz', r: 'Kırklareli', c: 'Türkiye', la: 41.4056, lo: 27.3592, tz: 'Europe/Istanbul' },
  { n: 'İskenderun', r: 'Hatay', c: 'Türkiye', la: 36.5872, lo: 36.1735, tz: 'Europe/Istanbul' },
  { n: 'Antakya', r: 'Hatay', c: 'Türkiye', la: 36.2023, lo: 36.1613, tz: 'Europe/Istanbul' },
  { n: 'Tarsus', r: 'Mersin', c: 'Türkiye', la: 36.9165, lo: 34.8952, tz: 'Europe/Istanbul' },
  { n: 'Akhisar', r: 'Manisa', c: 'Türkiye', la: 38.9185, lo: 27.84, tz: 'Europe/Istanbul' },
  { n: 'Turgutlu', r: 'Manisa', c: 'Türkiye', la: 38.5002, lo: 27.7084, tz: 'Europe/Istanbul' },
  { n: 'Salihli', r: 'Manisa', c: 'Türkiye', la: 38.4831, lo: 28.1392, tz: 'Europe/Istanbul' },
  { n: 'Ereğli', r: 'Konya', c: 'Türkiye', la: 37.5133, lo: 34.0467, tz: 'Europe/Istanbul' },
  { n: 'Karadeniz Ereğli', r: 'Zonguldak', c: 'Türkiye', la: 41.2833, lo: 31.4167, tz: 'Europe/Istanbul' },
  { n: 'Bafra', r: 'Samsun', c: 'Türkiye', la: 41.5678, lo: 35.9069, tz: 'Europe/Istanbul' },
  { n: 'Ünye', r: 'Ordu', c: 'Türkiye', la: 41.1267, lo: 37.2839, tz: 'Europe/Istanbul' },
  { n: 'Siverek', r: 'Şanlıurfa', c: 'Türkiye', la: 37.755, lo: 39.3167, tz: 'Europe/Istanbul' },

  // Kıbrıs, Azerbaycan ve Başlıca Dünya Şehirleri
  { n: 'Lefkoşa', c: 'KKTC / Kıbrıs', la: 35.1856, lo: 33.3823, tz: 'Asia/Nicosia' },
  { n: 'Girne', c: 'KKTC / Kıbrıs', la: 35.3364, lo: 33.3182, tz: 'Asia/Nicosia' },
  { n: 'Gazimağusa', c: 'KKTC / Kıbrıs', la: 35.125, lo: 33.9417, tz: 'Asia/Nicosia' },
  { n: 'Bakü', c: 'Azerbaycan', la: 40.4093, lo: 49.8671, tz: 'Asia/Baku' },
  { n: 'Berlin', c: 'Almanya', la: 52.52, lo: 13.405, tz: 'Europe/Berlin' },
  { n: 'Münih', c: 'Almanya', la: 48.1351, lo: 11.582, tz: 'Europe/Berlin' },
  { n: 'Köln', c: 'Almanya', la: 50.9375, lo: 6.9603, tz: 'Europe/Berlin' },
  { n: 'Frankfurt', c: 'Almanya', la: 50.1109, lo: 8.6821, tz: 'Europe/Berlin' },
  { n: 'Hamburg', c: 'Almanya', la: 53.5511, lo: 9.9937, tz: 'Europe/Berlin' },
  { n: 'Stuttgart', c: 'Almanya', la: 48.7758, lo: 9.1829, tz: 'Europe/Berlin' },
  { n: 'Düsseldorf', c: 'Almanya', la: 51.2277, lo: 6.7735, tz: 'Europe/Berlin' },
  { n: 'Viyana', c: 'Avusturya', la: 48.2082, lo: 16.3738, tz: 'Europe/Vienna' },
  { n: 'Zürih', c: 'İsviçre', la: 47.3769, lo: 8.5417, tz: 'Europe/Zurich' },
  { n: 'Cenevre', c: 'İsviçre', la: 46.2044, lo: 6.1432, tz: 'Europe/Zurich' },
  { n: 'Amsterdam', c: 'Hollanda', la: 52.3676, lo: 4.9041, tz: 'Europe/Amsterdam' },
  { n: 'Rotterdam', c: 'Hollanda', la: 51.9244, lo: 4.4777, tz: 'Europe/Amsterdam' },
  { n: 'Brüksel', c: 'Belçika', la: 50.8503, lo: 4.3517, tz: 'Europe/Brussels' },
  { n: 'Paris', c: 'Fransa', la: 48.8566, lo: 2.3522, tz: 'Europe/Paris' },
  { n: 'Lyon', c: 'Fransa', la: 45.764, lo: 4.8357, tz: 'Europe/Paris' },
  { n: 'Londra', c: 'Birleşik Krallık', la: 51.5074, lo: -0.1278, tz: 'Europe/London' },
  { n: 'Manchester', c: 'Birleşik Krallık', la: 53.4808, lo: -2.2426, tz: 'Europe/London' },
  { n: 'Stockholm', c: 'İsveç', la: 59.3293, lo: 18.0686, tz: 'Europe/Stockholm' },
  { n: 'Oslo', c: 'Norveç', la: 59.9139, lo: 10.7522, tz: 'Europe/Oslo' },
  { n: 'Kopenhag', c: 'Danimarka', la: 55.6761, lo: 12.5683, tz: 'Europe/Copenhagen' },
  { n: 'Roma', c: 'İtalya', la: 41.9028, lo: 12.4964, tz: 'Europe/Rome' },
  { n: 'Milano', c: 'İtalya', la: 45.4642, lo: 9.19, tz: 'Europe/Rome' },
  { n: 'Madrid', c: 'İspanya', la: 40.4168, lo: -3.7038, tz: 'Europe/Madrid' },
  { n: 'Barselona', c: 'İspanya', la: 41.3874, lo: 2.1686, tz: 'Europe/Madrid' },
  { n: 'Atina', c: 'Yunanistan', la: 37.9838, lo: 23.7275, tz: 'Europe/Athens' },
  { n: 'Selanik', c: 'Yunanistan', la: 40.6401, lo: 22.9444, tz: 'Europe/Athens' },
  { n: 'Sofya', c: 'Bulgaristan', la: 42.6977, lo: 23.3219, tz: 'Europe/Sofia' },
  { n: 'Moskova', c: 'Rusya', la: 55.7558, lo: 37.6173, tz: 'Europe/Moscow' },
  { n: 'Tiflis', c: 'Gürcistan', la: 41.7151, lo: 44.8271, tz: 'Asia/Tbilisi' },
  { n: 'New York', c: 'ABD', la: 40.7128, lo: -74.006, tz: 'America/New_York' },
  { n: 'Los Angeles', c: 'ABD', la: 34.0522, lo: -118.2437, tz: 'America/Los_Angeles' },
  { n: 'Chicago', c: 'ABD', la: 41.8781, lo: -87.6298, tz: 'America/Chicago' },
  { n: 'Toronto', c: 'Kanada', la: 43.6532, lo: -79.3832, tz: 'America/Toronto' },
  { n: 'Sidney', c: 'Avustralya', la: -33.8688, lo: 151.2093, tz: 'Australia/Sydney' },
  { n: 'Melbourne', c: 'Avustralya', la: -37.8136, lo: 144.9631, tz: 'Australia/Melbourne' },
  { n: 'Dubai', c: 'BAE', la: 25.2048, lo: 55.2708, tz: 'Asia/Dubai' },
  { n: 'Tokyo', c: 'Japonya', la: 35.6762, lo: 139.6503, tz: 'Asia/Tokyo' },
];

export const BUILTIN_CITIES: BirthLocation[] = COMPACT_CITIES.map((item, index) => ({
  id: `builtin-${index}`,
  name: item.n,
  region: item.r,
  country: item.c,
  lat: item.la,
  lon: item.lo,
  timeZone: item.tz,
  source: 'builtin',
}));

export const DEFAULT_LOCATION: BirthLocation =
  BUILTIN_CITIES.find((c) => c.name === 'İstanbul') ?? BUILTIN_CITIES[0];

export function normalizeTurkish(text: string): string {
  return text
    .replace(/İ/g, 'i')
    .replace(/I/g, 'i')
    .replace(/ı/g, 'i')
    .replace(/Ş/g, 's')
    .replace(/ş/g, 's')
    .replace(/Ğ/g, 'g')
    .replace(/ğ/g, 'g')
    .replace(/Ü/g, 'u')
    .replace(/ü/g, 'u')
    .replace(/Ö/g, 'o')
    .replace(/ö/g, 'o')
    .replace(/Ç/g, 'c')
    .replace(/ç/g, 'c')
    .toLowerCase()
    .trim();
}

export function filterBuiltinCities(query: string, limit = 8): BirthLocation[] {
  const q = normalizeTurkish(query);
  if (!q) {
    // Varsayılan popüler şehirler
    const featured = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Berlin'];
    return featured
      .map((name) => BUILTIN_CITIES.find((c) => c.name === name))
      .filter((c): c is BirthLocation => Boolean(c));
  }

  const startsWith: BirthLocation[] = [];
  const contains: BirthLocation[] = [];

  for (const city of BUILTIN_CITIES) {
    const normName = normalizeTurkish(city.name);
    const normFull = normalizeTurkish(
      [city.name, city.region, city.country].filter(Boolean).join(' ')
    );

    if (normName.startsWith(q)) {
      startsWith.push(city);
    } else if (normFull.includes(q)) {
      contains.push(city);
    }
  }

  return [...startsWith, ...contains].slice(0, limit);
}

export function formatLocationDisplay(loc: BirthLocation): string {
  const parts = [loc.name];
  if (loc.region && normalizeTurkish(loc.region) !== normalizeTurkish(loc.name)) {
    parts.push(loc.region);
  }
  if (loc.country) {
    parts.push(loc.country);
  }
  return parts.join(', ');
}
