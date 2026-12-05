import type {
  AspectTypeId,
  BodyId,
  ElementId,
  HouseSystemId,
  ModalityId,
  NatalTargetId,
  ZodiacSignId,
} from '../astro/config';
import type { ZodiacPosition } from '../astro/engine';

export type Lang = 'tr' | 'en';

export const SIGN_NAMES: Record<Lang, Record<ZodiacSignId, string>> = {
  tr: {
    aries: 'Koç',
    taurus: 'Boğa',
    gemini: 'İkizler',
    cancer: 'Yengeç',
    leo: 'Aslan',
    virgo: 'Başak',
    libra: 'Terazi',
    scorpio: 'Akrep',
    sagittarius: 'Yay',
    capricorn: 'Oğlak',
    aquarius: 'Kova',
    pisces: 'Balık',
  },
  en: {
    aries: 'Aries',
    taurus: 'Taurus',
    gemini: 'Gemini',
    cancer: 'Cancer',
    leo: 'Leo',
    virgo: 'Virgo',
    libra: 'Libra',
    scorpio: 'Scorpio',
    sagittarius: 'Sagittarius',
    capricorn: 'Capricorn',
    aquarius: 'Aquarius',
    pisces: 'Pisces',
  },
};

export const SIGN_RULERS: Record<Lang, Record<ZodiacSignId, string>> = {
  tr: {
    aries: 'Mars',
    taurus: 'Venüs',
    gemini: 'Merkür',
    cancer: 'Ay',
    leo: 'Güneş',
    virgo: 'Merkür',
    libra: 'Venüs',
    scorpio: 'Mars / Plüton',
    sagittarius: 'Jüpiter',
    capricorn: 'Satürn',
    aquarius: 'Satürn / Uranüs',
    pisces: 'Jüpiter / Neptün',
  },
  en: {
    aries: 'Mars',
    taurus: 'Venus',
    gemini: 'Mercury',
    cancer: 'Moon',
    leo: 'Sun',
    virgo: 'Mercury',
    libra: 'Venus',
    scorpio: 'Mars / Pluto',
    sagittarius: 'Jupiter',
    capricorn: 'Saturn',
    aquarius: 'Saturn / Uranus',
    pisces: 'Jupiter / Neptune',
  },
};

export const BODY_NAMES: Record<Lang, Record<NatalTargetId, string>> = {
  tr: {
    sun: 'Güneş',
    moon: 'Ay',
    mercury: 'Merkür',
    venus: 'Venüs',
    mars: 'Mars',
    jupiter: 'Jüpiter',
    saturn: 'Satürn',
    uranus: 'Uranüs',
    neptune: 'Neptün',
    pluto: 'Plüton',
    northNode: 'Kuzey Ay Düğümü',
    asc: 'Yükselen (ASC)',
    mc: 'Tepe Noktası (MC)',
  },
  en: {
    sun: 'Sun',
    moon: 'Moon',
    mercury: 'Mercury',
    venus: 'Venus',
    mars: 'Mars',
    jupiter: 'Jupiter',
    saturn: 'Saturn',
    uranus: 'Uranus',
    neptune: 'Neptune',
    pluto: 'Pluto',
    northNode: 'North Node',
    asc: 'Ascendant (ASC)',
    mc: 'Midheaven (MC)',
  },
};

export const ASPECT_NAMES: Record<Lang, Record<AspectTypeId, string>> = {
  tr: {
    conjunction: 'Kavuşum',
    sextile: 'Sekstil',
    square: 'Kare',
    trine: 'Üçgen',
    opposition: 'Karşıt',
  },
  en: {
    conjunction: 'Conjunction',
    sextile: 'Sextile',
    square: 'Square',
    trine: 'Trine',
    opposition: 'Opposition',
  },
};

export const ASPECT_HARMONY_LABELS: Record<Lang, Record<AspectTypeId, string>> = {
  tr: {
    conjunction: 'Birleşim',
    sextile: 'Uyumlu',
    square: 'Gerilimli',
    trine: 'Akıcı',
    opposition: 'Denge Arayışı',
  },
  en: {
    conjunction: 'Fusion',
    sextile: 'Supportive',
    square: 'Tense',
    trine: 'Flowing',
    opposition: 'Polarity',
  },
};

export const ELEMENT_NAMES: Record<Lang, Record<ElementId, string>> = {
  tr: { fire: 'Ateş', earth: 'Toprak', air: 'Hava', water: 'Su' },
  en: { fire: 'Fire', earth: 'Earth', air: 'Air', water: 'Water' },
};

export const MODALITY_NAMES: Record<Lang, Record<ModalityId, string>> = {
  tr: { cardinal: 'Öncü', fixed: 'Sabit', mutable: 'Değişken' },
  en: { cardinal: 'Cardinal', fixed: 'Fixed', mutable: 'Mutable' },
};

export const HOUSE_SYSTEM_NAMES: Record<Lang, Record<HouseSystemId, string>> = {
  tr: { placidus: 'Placidus', 'whole-sign': 'Tüm Burç', equal: 'Eşit Ev' },
  en: { placidus: 'Placidus', 'whole-sign': 'Whole Sign', equal: 'Equal' },
};

export function formatZodiacLocalized(pos: ZodiacPosition, lang: Lang): string {
  const degStr = `${String(pos.degree).padStart(2, '0')}°`;
  const minStr = `${String(pos.minute).padStart(2, '0')}'`;
  return `${degStr} ${minStr} ${SIGN_NAMES[lang][pos.signId]}`;
}

export function formatHouseLabel(house: number, lang: Lang): string {
  if (lang === 'tr') return `${house}. Ev`;
  const suffix =
    house === 1 ? 'st' : house === 2 ? 'nd' : house === 3 ? 'rd' : 'th';
  return `${house}${suffix} House`;
}

export function formatHouseShort(house: number, lang: Lang): string {
  if (lang === 'tr') return `${house}. Ev`;
  return `House ${house}`;
}

export function formatDateDisplay(yyyyMmDd: string, lang: Lang): string {
  const parts = yyyyMmDd.split('-');
  if (parts.length !== 3) return yyyyMmDd;
  const [y, m, d] = parts;
  return lang === 'tr' ? `${d}.${m}.${y}` : `${y}-${m}-${d}`;
}

export function formatPercent(value: number, lang: Lang): string {
  return lang === 'tr' ? `%${value}` : `${value}%`;
}

export interface UiCopy {
  brand: string;
  docTitle: string;
  nav: {
    calculator: string;
    readings: string;
    planets: string;
    aspects: string;
    transits: string;
    reset: string;
  };
  form: {
    title: string;
    subtitle: string;
    birthDate: string;
    birthTime: string;
    timeUnknown: string;
    timeUnknownHint: string;
    birthPlace: string;
    cityPlaceholder: string;
    searchBtn: string;
    searchingBtn: string;
    searchAria: string;
    manualLabel: string;
    quickListHeading: string;
    osmLoading: string;
    osmResultsHeading: string;
    osmHintBefore: string;
    osmHintAfter: string;
    osmMinChars: string;
    osmNoResults: string;
    osmError: string;
    houseSystem: string;
    houseSystemAria: string;
    advancedToggle: string;
    latitude: string;
    longitude: string;
    applyCoords: string;
    resolvingTz: string;
    autoTzHint: string;
    manualUtcLabel: string;
    manualUtcPlaceholder: string;
    customCoordCountry: string;
    submitBtn: string;
    errDate: string;
    errYear: string;
    errTime: string;
    errLat: string;
    errLon: string;
    errTz: string;
    errManualUtc: string;
    dirN: string;
    dirS: string;
    dirE: string;
    dirW: string;
  };
  wheel: {
    sampleBadge: string;
    sampleNote: string;
    titleNatal: string;
    titleTransit: string;
    timeUnknownShort: string;
    transitPrefix: string;
    modeAria: string;
    modeNatal: string;
    modeNatalTransit: string;
    svgAriaNatal: string;
    svgAriaTransit: string;
    natalWord: string;
    transitWord: string;
    retroWord: string;
    transitAspectCount: (n: number) => string;
    noTransitAspect: string;
    natalAspectCount: (n: number) => string;
    noNatalAspect: string;
    hintTransit: string;
    hintNatal: string;
    clearBtn: string;
  };
  bigThree: {
    heading: string;
    subheading: string;
    risingLabel: string;
    sunLabel: string;
    moonLabel: string;
    rulerPrefix: string;
    timeRequiredTitle: string;
    timeRequiredBody: string;
    orWord: string;
    allDay: string;
    moonChangeNote: (time: string, startSign: string, endSign: string) => string;
    moonBefore: (sign: string, time: string) => string;
    moonAfter: (sign: string, time: string) => string;
    moonTabsAria: string;
  };
  tables: {
    planetsTitle: string;
    planetsHint: string;
    colBody: string;
    colSignDegree: string;
    colHouse: string;
    colMotion: string;
    retro: string;
    direct: string;
    axis: string;
    elementsTitle: string;
    modalitiesTitle: string;
    housesTitle: string;
    housesTimeRequired: string;
    placidusFallback: string;
    colCusp: string;
    colRuler: string;
    aspectsTitle: string;
    natalOrbNote: (lum: number, plan: number, node: number) => string;
    filterAll: string;
    filterConjunction: string;
    filterHarmonic: string;
    filterChallenging: string;
    aspectFilterAria: string;
    noAspects: string;
    colPlanets: string;
    colAspect: string;
    colNature: string;
    colOrb: string;
  };
  transits: {
    heading: string;
    subtitle: string;
    shownOnWheel: string;
    showOnWheel: string;
    dateLabel: string;
    timeLabel: string;
    prevDay: string;
    today: string;
    nextDay: string;
    nextWeek: string;
    nextMonth: string;
    activeAspectsTitle: (count: number) => string;
    orbNote: (lum: number, others: number) => string;
    speedFilterAria: string;
    allPlanets: string;
    slowPlanets: string;
    filteredNotice: string;
    showAll: string;
    noTransitAspects: string;
    colTransit: string;
    colNatalTarget: string;
    colStatus: string;
    applying: string;
    separating: string;
    skyTitle: string;
    colPlanet: string;
    colPosition: string;
    colNatalHouse: string;
  };
  footer: {
    left: string;
    right: string;
  };
}

export const UI_COPY: Record<Lang, UiCopy> = {
  tr: {
    brand: 'Tabirly Astroloji',
    docTitle: 'Tabirly Astroloji — Doğum Haritası ve Yükselen Hesaplama',
    nav: {
      calculator: 'Hesaplayıcı',
      readings: 'Yorumlar',
      planets: 'Gezegenler',
      aspects: 'Açılar',
      transits: 'Transitler',
      reset: 'Sıfırla',
    },
    form: {
      title: 'Doğum Bilgileri',
      subtitle: 'Tarih, saat ve doğum yerinizi girerek haritanızı oluşturun.',
      birthDate: 'Doğum Tarihi',
      birthTime: 'Doğum Saati',
      timeUnknown: 'Saati bilmiyorum',
      timeUnknownHint:
        'Saat bilinmediğinde Yükselen burç ve evler hesaplanmaz. Ay o gün içinde burç değiştiriyorsa her iki olasılık birlikte gösterilir.',
      birthPlace: 'Doğum Yeri',
      cityPlaceholder: 'İl, ilçe veya şehir yazın...',
      searchBtn: 'Ara',
      searchingBtn: 'Aranıyor...',
      searchAria: 'Haritada ara',
      manualLabel: 'Manuel',
      quickListHeading: 'Hızlı Seçim (Dahili Liste)',
      osmLoading: 'OpenStreetMap üzerinden konum ve saat dilimi aranıyor...',
      osmResultsHeading: 'OpenStreetMap Sonuçları',
      osmHintBefore: 'Aradığınız ilçe veya kasaba listede yoksa',
      osmHintAfter: 'düğmesine basın veya Enter tuşlayın.',
      osmMinChars: 'Arama yapmak için en az 2 harf yazın.',
      osmNoResults:
        'Bu isimle eşleşen konum bulunamadı. İl veya ülke adını ekleyerek tekrar deneyebilirsiniz.',
      osmError:
        'Harita servisine şu an ulaşılamıyor. Dahili listeden seçim yapabilir veya koordinat girebilirsiniz.',
      houseSystem: 'Ev Sistemi',
      houseSystemAria: 'Ev sistemi seçimi',
      advancedToggle: 'Koordinat veya saat farkı ayarı (isteğe bağlı)',
      latitude: 'Enlem (Lat)',
      longitude: 'Boylam (Lon)',
      applyCoords: 'Koordinatı Uygula',
      resolvingTz: 'Saat dilimi bulunuyor...',
      autoTzHint: 'IANA saat dilimi otomatik bulunur',
      manualUtcLabel: 'Manuel UTC Farkı (Saat) — boş bırakılırsa IANA verisi kullanılır',
      manualUtcPlaceholder: 'Otomatik (ör. 3 veya 2)',
      customCoordCountry: 'Özel Koordinat',
      submitBtn: 'Haritayı Hesapla',
      errDate: 'Lütfen geçerli bir doğum tarihi seçin.',
      errYear: 'Doğum yılı 1800 ile 2100 arasında olmalıdır.',
      errTime: 'Lütfen geçerli bir doğum saati girin.',
      errLat: 'Enlem değeri -90 ile 90 arasında olmalıdır.',
      errLon: 'Boylam değeri -180 ile 180 arasında olmalıdır.',
      errTz: 'Saat dilimi belirlenemedi. Koordinatları kontrol edin.',
      errManualUtc: 'Manuel UTC farkı -12 ile +14 saat arasında olmalıdır.',
      dirN: 'K',
      dirS: 'G',
      dirE: 'D',
      dirW: 'B',
    },
    wheel: {
      sampleBadge: 'Örnek harita',
      sampleNote: 'Kendi haritanız, evler ve transitler için bilgilerinizi girip hesaplayın.',
      titleNatal: 'Doğum Haritası Çarkı',
      titleTransit: 'Natal + Transit Çarkı',
      timeUnknownShort: 'Saat bilinmiyor',
      transitPrefix: 'Transit',
      modeAria: 'Harita görünüm modu',
      modeNatal: 'Natal',
      modeNatalTransit: 'Natal + Transit',
      svgAriaNatal: 'İnteraktif Doğum Haritası Çarkı',
      svgAriaTransit: 'Natal ve Transit İnteraktif Doğum Haritası Çarkı',
      natalWord: 'Natal',
      transitWord: 'Transit',
      retroWord: 'Retro (Rx)',
      transitAspectCount: (n) => `${n} transit açısı`,
      noTransitAspect: 'Seçili filtrede bu transit gezegenin aktif açısı bulunmuyor.',
      natalAspectCount: (n) => `${n} natal açı`,
      noNatalAspect: 'Seçili filtrede bu yerleşime ait majör açı bulunmuyor.',
      hintTransit:
        'Dış halkadaki lacivert simgeler güncel transit gezegenleri gösterir; açılarını görmek için bir gezegene tıklayın.',
      hintNatal:
        'Çark üzerindeki herhangi bir gezegene tıklayarak açılarını ve konum ayrıntılarını vurgulayabilirsiniz.',
      clearBtn: 'Temizle',
    },
    bigThree: {
      heading: 'Yükselen, Güneş ve Ay Özeti',
      subheading: 'Haritanızın üç ana ekseni',
      risingLabel: 'Yükselen Burç (ASC)',
      sunLabel: 'Güneş Burcu',
      moonLabel: 'Ay Burcu',
      rulerPrefix: 'Yönetici',
      timeRequiredTitle: 'Doğum saati gerekli',
      timeRequiredBody:
        'Yükselen burç her iki saatte bir değiştiği için kesin doğum saati olmadan hesaplanamaz. Doğum saatinizi öğrendiğinizde üstteki formdan girerek yükselen burcunuzu ve 12 ev yerleşiminizi görebilirsiniz.',
      orWord: 'veya',
      allDay: 'Gün boyu',
      moonChangeNote: (time, startSign, endSign) =>
        `Ay bu gün saat ${time} civarında ${startSign} burcundan ${endSign} burcuna geçiyor. Doğum saatiniz bu saatten önceyse ${startSign}, sonraysa ${endSign} olur.`,
      moonBefore: (sign, time) => `${sign} (${time} öncesi)`,
      moonAfter: (sign, time) => `${sign} (${time} sonrası)`,
      moonTabsAria: 'Olası Ay burcu yorumları',
    },
    tables: {
      planetsTitle: 'Gezegen Konumları',
      planetsHint: 'Çarkta vurgulamak için bir satıra tıklayın',
      colBody: 'Gök Cismi',
      colSignDegree: 'Burç ve Derece',
      colHouse: 'Ev',
      colMotion: 'Hareket',
      retro: 'Retro (Rx)',
      direct: 'İleri',
      axis: 'Eksen',
      elementsTitle: 'Element Dengesi',
      modalitiesTitle: 'Nitelik Dağılımı',
      housesTitle: 'Ev Başlangıçları',
      housesTimeRequired:
        'Ev çizgileri doğum saati ve konumuna bağlıdır. Doğum saatinizi girdiğinizde 12 ev başlangıcı burada listelenir.',
      placidusFallback: 'Yüksek enlem nedeniyle Placidus yerine Tüm Burç sistemi uygulandı.',
      colCusp: 'Başlangıç Derecesi',
      colRuler: 'Yönetici',
      aspectsTitle: 'Majör Açılar',
      natalOrbNote: (lum, plan, node) =>
        `Sapma payı: Güneş/Ay ${lum}° · Gezegenler ${plan}° · Kuzey Ay Düğümü ${node}°`,
      filterAll: 'Tümü',
      filterConjunction: 'Kavuşum',
      filterHarmonic: 'Uyumlu',
      filterChallenging: 'Gerilimli',
      aspectFilterAria: 'Açı filtresi',
      noAspects: 'Seçili filtrede listelenecek majör açı bulunamadı.',
      colPlanets: 'Gezegenler',
      colAspect: 'Açı',
      colNature: 'Nitelik',
      colOrb: 'Sapma (Orb)',
    },
    transits: {
      heading: 'Transit Açıları',
      subtitle:
        'Gökyüzündeki güncel gezegenlerin doğum haritanıza yaptığı açıları ve geçtiği evleri inceleyin.',
      shownOnWheel: 'Çarkta Gösteriliyor',
      showOnWheel: 'Çark Üzerinde Göster',
      dateLabel: 'Transit Tarihi',
      timeLabel: 'Saat',
      prevDay: '−1 Gün',
      today: 'Bugün',
      nextDay: '+1 Gün',
      nextWeek: '+1 Hafta',
      nextMonth: '+1 Ay',
      activeAspectsTitle: (count) => `Aktif Transit–Natal Açıları (${count})`,
      orbNote: (lum, others) => `Sapma payı: Güneş ve Ay ${lum}° · Diğerleri ${others}°`,
      speedFilterAria: 'Gezegen hızı filtresi',
      allPlanets: 'Tümü',
      slowPlanets: 'Yavaş Gezegenler',
      filteredNotice: 'Seçili transit gezegene göre süzülüyor',
      showAll: 'Tümünü göster',
      noTransitAspects: 'Seçili tarih ve filtrede sapma aralığına giren transit açısı bulunmuyor.',
      colTransit: 'Transit',
      colNatalTarget: 'Natal Nokta',
      colStatus: 'Durum',
      applying: 'Yaklaşıyor',
      separating: 'Uzaklaşıyor',
      skyTitle: 'Gökyüzü Konumları',
      colPlanet: 'Gezegen',
      colPosition: 'Konum',
      colNatalHouse: 'Natal Ev',
    },
    footer: {
      left: 'Tabirly Astroloji · Doğum Haritası, Yükselen ve Transit Hesaplama',
      right: 'Konum aramaları © OpenStreetMap katkıcıları',
    },
  },
  en: {
    brand: 'Tabirly Astrology',
    docTitle: 'Tabirly Astrology — Natal Chart, Rising Sign & Transit Calculator',
    nav: {
      calculator: 'Calculator',
      readings: 'Readings',
      planets: 'Planets',
      aspects: 'Aspects',
      transits: 'Transits',
      reset: 'Reset',
    },
    form: {
      title: 'Birth Details',
      subtitle: 'Enter your birth date, time, and place to generate your chart.',
      birthDate: 'Birth Date',
      birthTime: 'Birth Time',
      timeUnknown: 'Time unknown',
      timeUnknownHint:
        'Rising sign and houses are omitted when birth time is unknown. If the Moon changes signs that day, both possibilities are shown.',
      birthPlace: 'Birth Place',
      cityPlaceholder: 'Type a city or town...',
      searchBtn: 'Search',
      searchingBtn: 'Searching...',
      searchAria: 'Search location',
      manualLabel: 'Manual',
      quickListHeading: 'Quick Pick (Built-in List)',
      osmLoading: 'Searching OpenStreetMap for coordinates and timezone...',
      osmResultsHeading: 'OpenStreetMap Results',
      osmHintBefore: 'Not in the quick list? Press',
      osmHintAfter: 'or hit Enter to search worldwide.',
      osmMinChars: 'Type at least 2 characters to search.',
      osmNoResults:
        'No matching location found. Try adding the region or country name.',
      osmError:
        'Map search is currently unavailable. Pick a city from the built-in list or enter coordinates below.',
      houseSystem: 'House System',
      houseSystemAria: 'House system selection',
      advancedToggle: 'Coordinates or UTC offset (optional)',
      latitude: 'Latitude',
      longitude: 'Longitude',
      applyCoords: 'Apply Coordinates',
      resolvingTz: 'Resolving timezone...',
      autoTzHint: 'IANA timezone resolved automatically',
      manualUtcLabel: 'Manual UTC Offset (Hours) — leave empty for IANA data',
      manualUtcPlaceholder: 'Auto (e.g. 3 or -5)',
      customCoordCountry: 'Custom Coordinates',
      submitBtn: 'Calculate Chart',
      errDate: 'Please select a valid birth date.',
      errYear: 'Birth year must be between 1800 and 2100.',
      errTime: 'Please enter a valid birth time.',
      errLat: 'Latitude must be between -90 and 90.',
      errLon: 'Longitude must be between -180 and 180.',
      errTz: 'Could not resolve timezone. Please check your coordinates.',
      errManualUtc: 'Manual UTC offset must be between -12 and +14 hours.',
      dirN: 'N',
      dirS: 'S',
      dirE: 'E',
      dirW: 'W',
    },
    wheel: {
      sampleBadge: 'Sample chart',
      sampleNote: 'Enter your birth details and calculate to view your own chart, houses, and transits.',
      titleNatal: 'Natal Chart Wheel',
      titleTransit: 'Natal + Transit Wheel',
      timeUnknownShort: 'Time unknown',
      transitPrefix: 'Transit',
      modeAria: 'Chart display mode',
      modeNatal: 'Natal',
      modeNatalTransit: 'Natal + Transit',
      svgAriaNatal: 'Interactive Natal Chart Wheel',
      svgAriaTransit: 'Interactive Natal and Transit Bi-Wheel',
      natalWord: 'Natal',
      transitWord: 'Transit',
      retroWord: 'Retrograde (Rx)',
      transitAspectCount: (n) => `${n} transit aspects`,
      noTransitAspect: 'No active transit aspects for this planet under the current filter.',
      natalAspectCount: (n) => `${n} natal aspects`,
      noNatalAspect: 'No major natal aspects for this placement under the current filter.',
      hintTransit:
        'Outer indigo glyphs show current transit planets; click any planet to inspect its active aspects.',
      hintNatal:
        'Click any planet on the wheel to highlight its aspects and exact placement details.',
      clearBtn: 'Clear',
    },
    bigThree: {
      heading: 'Rising, Sun & Moon Summary',
      subheading: 'The three core pillars of your chart',
      risingLabel: 'Rising Sign (ASC)',
      sunLabel: 'Sun Sign',
      moonLabel: 'Moon Sign',
      rulerPrefix: 'Ruler',
      timeRequiredTitle: 'Birth time required',
      timeRequiredBody:
        'Because the Rising sign shifts roughly every two hours, an exact birth time is needed to calculate it. Once you know your time of birth, enter it above to unlock your Rising sign and 12 houses.',
      orWord: 'or',
      allDay: 'All day',
      moonChangeNote: (time, startSign, endSign) =>
        `The Moon changes signs around ${time} on this date, moving from ${startSign} into ${endSign}. If you were born before ${time}, your Moon is ${startSign}; after ${time}, it is ${endSign}.`,
      moonBefore: (sign, time) => `${sign} (before ${time})`,
      moonAfter: (sign, time) => `${sign} (after ${time})`,
      moonTabsAria: 'Possible Moon sign readings',
    },
    tables: {
      planetsTitle: 'Planetary Positions',
      planetsHint: 'Click any row to highlight it on the wheel',
      colBody: 'Body',
      colSignDegree: 'Sign & Degree',
      colHouse: 'House',
      colMotion: 'Motion',
      retro: 'Retrograde (Rx)',
      direct: 'Direct',
      axis: 'Angle',
      elementsTitle: 'Element Balance',
      modalitiesTitle: 'Modality Balance',
      housesTitle: 'House Cusps',
      housesTimeRequired:
        'House cusps depend on your exact birth time and location. Enter a birth time above to view all 12 houses.',
      placidusFallback: 'Switched from Placidus to Whole Sign due to extreme polar latitude.',
      colCusp: 'Cusp Degree',
      colRuler: 'Ruler',
      aspectsTitle: 'Major Aspects',
      natalOrbNote: (lum, plan, node) =>
        `Orbs: Sun/Moon ${lum}° · Planets ${plan}° · North Node ${node}°`,
      filterAll: 'All',
      filterConjunction: 'Conjunction',
      filterHarmonic: 'Harmonious',
      filterChallenging: 'Challenging',
      aspectFilterAria: 'Aspect filter',
      noAspects: 'No major aspects match the selected filter.',
      colPlanets: 'Bodies',
      colAspect: 'Aspect',
      colNature: 'Quality',
      colOrb: 'Orb',
    },
    transits: {
      heading: 'Transit Aspects',
      subtitle:
        'Explore how planets in the sky interact with your natal chart and which houses they are activating.',
      shownOnWheel: 'Shown on Wheel',
      showOnWheel: 'Show on Wheel',
      dateLabel: 'Transit Date',
      timeLabel: 'Time',
      prevDay: '−1 Day',
      today: 'Today',
      nextDay: '+1 Day',
      nextWeek: '+1 Week',
      nextMonth: '+1 Month',
      activeAspectsTitle: (count) => `Active Transit-to-Natal Aspects (${count})`,
      orbNote: (lum, others) => `Orbs: Sun & Moon ${lum}° · Others ${others}°`,
      speedFilterAria: 'Planet speed filter',
      allPlanets: 'All',
      slowPlanets: 'Outer Planets',
      filteredNotice: 'Filtered by selected transit planet',
      showAll: 'Show all',
      noTransitAspects: 'No transit aspects fall within orb for the selected date and filter.',
      colTransit: 'Transit',
      colNatalTarget: 'Natal Point',
      colStatus: 'Phase',
      applying: 'Applying',
      separating: 'Separating',
      skyTitle: 'Sky Positions',
      colPlanet: 'Planet',
      colPosition: 'Position',
      colNatalHouse: 'Natal House',
    },
    footer: {
      left: 'Tabirly Astrology · Natal Chart, Rising Sign & Transit Calculator',
      right: 'Location search © OpenStreetMap contributors',
    },
  },
};
