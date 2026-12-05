import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, MapPin, Search } from 'lucide-react';
import type { HouseSystemId } from '../astro/config';
import type { BirthInput, BirthLocation } from '../astro/engine';
import { resolveTimezoneFromCoords, type ResolvedUtcTime } from '../astro/timezone';
import { filterBuiltinCities, formatLocationDisplay } from '../data/cities';
import { HOUSE_SYSTEM_NAMES, type Lang, UI_COPY } from '../i18n/translations';
import { searchNominatimLocations } from '../services/nominatim';

interface BirthFormProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  hideLangSwitch?: boolean;
  value: BirthInput;
  resolvedTime: ResolvedUtcTime;
  onSubmit: (next: BirthInput) => void;
  onHouseSystemChange: (system: HouseSystemId) => void;
}

export function BirthForm({
  lang,
  onLangChange,
  hideLangSwitch = false,
  value,
  resolvedTime,
  onSubmit,
  onHouseSystemChange,
}: BirthFormProps) {
  const t = UI_COPY[lang].form;

  const [date, setDate] = useState(value.date);
  const [time, setTime] = useState(value.time);
  const [timeUnknown, setTimeUnknown] = useState(value.timeUnknown);
  const [location, setLocation] = useState<BirthLocation>(value.location);
  const [cityQuery, setCityQuery] = useState(formatLocationDisplay(value.location));
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // OpenStreetMap Nominatim yalnızca açık "Ara" veya Enter ile tetiklenir
  const [osmResults, setOsmResults] = useState<BirthLocation[] | null>(null);
  const [osmLoading, setOsmLoading] = useState(false);
  const [osmError, setOsmError] = useState<string | null>(null);
  const [osmSearchedQuery, setOsmSearchedQuery] = useState<string | null>(null);

  // Opsiyonel gelişmiş koordinat / UTC farkı ayarı
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [customLat, setCustomLat] = useState(String(value.location.lat));
  const [customLon, setCustomLon] = useState(String(value.location.lon));
  const [manualOffsetText, setManualOffsetText] = useState(
    value.manualOffsetMinutes != null ? String(value.manualOffsetMinutes / 60) : ''
  );
  const [coordResolving, setCoordResolving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDate(value.date);
    setTime(value.time);
    setTimeUnknown(value.timeUnknown);
    setLocation(value.location);
    setCityQuery(formatLocationDisplay(value.location));
    setCustomLat(String(value.location.lat));
    setCustomLon(String(value.location.lon));
    setManualOffsetText(
      value.manualOffsetMinutes != null ? String(value.manualOffsetMinutes / 60) : ''
    );
  }, [value]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !e.composedPath().includes(dropdownRef.current)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const builtinMatches = useMemo(() => {
    const isExactSelected = cityQuery.trim() === formatLocationDisplay(location);
    return filterBuiltinCities(isExactSelected ? '' : cityQuery, 8);
  }, [cityQuery, location]);

  async function handleManualOsmSearch() {
    const q = cityQuery.trim();
    if (q.length < 2) {
      setOsmError(t.osmMinChars);
      setDropdownOpen(true);
      return;
    }

    setDropdownOpen(true);
    setOsmLoading(true);
    setOsmError(null);
    setOsmSearchedQuery(q);

    try {
      const results = await searchNominatimLocations(q, lang);
      setOsmResults(results);
      if (results.length === 0) {
        setOsmError(t.osmNoResults);
      }
    } catch {
      setOsmResults([]);
      setOsmError(t.osmError);
    } finally {
      setOsmLoading(false);
    }
  }

  function selectLocation(loc: BirthLocation) {
    setLocation(loc);
    setCityQuery(formatLocationDisplay(loc));
    setCustomLat(String(loc.lat));
    setCustomLon(String(loc.lon));
    setDropdownOpen(false);
    setOsmError(null);
  }

  async function handleApplyCustomCoords() {
    const lat = Number(customLat.replace(',', '.'));
    const lon = Number(customLon.replace(',', '.'));
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      setFormError(t.errLat);
      return;
    }
    if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
      setFormError(t.errLon);
      return;
    }

    setFormError(null);
    setCoordResolving(true);
    try {
      const tz = await resolveTimezoneFromCoords(lat, lon);
      const customLoc: BirthLocation = {
        id: `manual-${lat.toFixed(4)}-${lon.toFixed(4)}`,
        name: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`,
        country: t.customCoordCountry,
        lat: Number(lat.toFixed(4)),
        lon: Number(lon.toFixed(4)),
        timeZone: tz,
        source: 'manual',
      };
      selectLocation(customLoc);
    } catch {
      setFormError(t.errTz);
    } finally {
      setCoordResolving(false);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setFormError(t.errDate);
      return;
    }

    const year = Number(date.slice(0, 4));
    if (year < 1800 || year > 2100) {
      setFormError(t.errYear);
      return;
    }

    if (!timeUnknown && !/^\d{2}:\d{2}$/.test(time)) {
      setFormError(t.errTime);
      return;
    }

    let manualOffsetMinutes: number | null = null;
    if (manualOffsetText.trim() !== '') {
      const parsedHours = Number(manualOffsetText.replace(',', '.'));
      if (!Number.isFinite(parsedHours) || parsedHours < -12 || parsedHours > 14) {
        setFormError(t.errManualUtc);
        return;
      }
      manualOffsetMinutes = Math.round(parsedHours * 60);
    }

    onSubmit({
      date,
      time: timeUnknown ? '12:00' : time,
      timeUnknown,
      location,
      houseSystem: value.houseSystem,
      manualOffsetMinutes,
    });
  }

  const latDir = location.lat >= 0 ? t.dirN : t.dirS;
  const lonDir = location.lon >= 0 ? t.dirE : t.dirW;

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-5 sm:p-6"
    >
      <div className="pb-4 mb-5 border-b border-[var(--border-hairline)] flex items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-[var(--text-primary)]">
            {t.title}
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{t.subtitle}</p>
        </div>

        {/* Çift dil seçici (normal ve ?embed=1 modlarının ikisinde de erişilebilir) */}
        {!hideLangSwitch && (
        <div
          className="inline-flex items-center gap-0.5 p-0.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)] shrink-0"
          role="group"
          aria-label="Dil / Language"
        >
          {(['tr', 'en'] as Lang[]).map((code) => {
            const active = lang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                aria-pressed={active}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {code.toUpperCase()}
              </button>
            );
          })}
        </div>
        )}
      </div>

      <div className="space-y-4">
        {/* Tarih ve Saat */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="birth-date"
              className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
            >
              {t.birthDate}
            </label>
            <input
              id="birth-date"
              type="date"
              min="1800-01-01"
              max="2100-12-31"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-11 px-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-data text-sm focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="birth-time"
                className="block text-sm font-medium text-[var(--text-primary)]"
              >
                {t.birthTime}
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] cursor-pointer select-none whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={timeUnknown}
                  onChange={(e) => setTimeUnknown(e.target.checked)}
                  className="w-3.5 h-3.5 accent-[var(--accent-primary)] rounded"
                />
                {t.timeUnknown}
              </label>
            </div>
            <input
              id="birth-time"
              type="time"
              disabled={timeUnknown}
              required={!timeUnknown}
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full h-11 px-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-data text-sm focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20 disabled:bg-[var(--bg-subtle)] disabled:text-[var(--text-muted)] disabled:cursor-not-allowed"
            />
          </div>
        </div>

        {timeUnknown && (
          <p className="text-xs text-[var(--text-secondary)] bg-[var(--bg-subtle)] px-3 py-2.5 rounded-md">
            {t.timeUnknownHint}
          </p>
        )}

        {/* Doğum Yeri Arama */}
        <div ref={dropdownRef} className="relative">
          <label
            htmlFor="birth-city"
            className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
          >
            {t.birthPlace}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1 min-w-0">
              <MapPin
                className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="birth-city"
                type="text"
                autoComplete="off"
                placeholder={t.cityPlaceholder}
                value={cityQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setCityQuery(e.target.value);
                  setDropdownOpen(true);
                  setOsmResults(null);
                  setOsmError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleManualOsmSearch();
                  } else if (e.key === 'Escape') {
                    setDropdownOpen(false);
                  }
                }}
                className="w-full h-11 pl-9 pr-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20"
              />
            </div>

            <button
              type="button"
              onClick={() => void handleManualOsmSearch()}
              disabled={osmLoading}
              aria-label={t.searchAria}
              className="h-11 px-4 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] text-sm font-medium inline-flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>{osmLoading ? t.searchingBtn : t.searchBtn}</span>
            </button>
          </div>

          {/* Seçili konum özeti */}
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)] font-data">
            <span>
              {Math.abs(location.lat).toFixed(2)}°{latDir}, {Math.abs(location.lon).toFixed(2)}°
              {lonDir}
            </span>
            <span aria-hidden="true">·</span>
            <span>{location.timeZone}</span>
            <span aria-hidden="true">·</span>
            <span>
              {resolvedTime.offsetLabel}
              {resolvedTime.isManualOverride ? ` (${t.manualLabel})` : ''}
            </span>
          </div>

          {/* Açılır şehir listesi */}
          {dropdownOpen && (
            <div className="absolute left-0 right-0 mt-1.5 z-30 bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-md shadow-md max-h-72 overflow-y-auto">
              {builtinMatches.length > 0 && (
                <div>
                  <div className="px-3 py-1.5 text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)]">
                    {t.quickListHeading}
                  </div>
                  <ul>
                    {builtinMatches.map((city) => (
                      <li key={city.id}>
                        <button
                          type="button"
                          onClick={() => selectLocation(city)}
                          className="w-full text-left px-3 py-2.5 text-sm hover:bg-[var(--bg-subtle)] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                        >
                          <span className="text-[var(--text-primary)] truncate">
                            {formatLocationDisplay(city)}
                          </span>
                          <span className="text-xs font-data text-[var(--text-muted)] shrink-0">
                            {city.timeZone.split('/').pop()?.replace(/_/g, ' ')}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {osmLoading && (
                <div className="px-3 py-3 text-xs text-[var(--text-secondary)] border-t border-[var(--border-hairline)]">
                  {t.osmLoading}
                </div>
              )}

              {!osmLoading && osmResults && osmResults.length > 0 && (
                <div className="border-t border-[var(--border-hairline)]">
                  <div className="px-3 py-1.5 text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)] flex items-center justify-between gap-2">
                    <span>
                      {t.osmResultsHeading} ({osmSearchedQuery})
                    </span>
                    <span>© OpenStreetMap</span>
                  </div>
                  <ul>
                    {osmResults.map((city) => (
                      <li key={city.id}>
                        <button
                          type="button"
                          onClick={() => selectLocation(city)}
                          className="w-full text-left px-3 py-2.5 text-sm hover:bg-[var(--bg-subtle)] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                        >
                          <span className="text-[var(--text-primary)] truncate">
                            {formatLocationDisplay(city)}
                          </span>
                          <span className="text-xs font-data text-[var(--text-muted)] shrink-0">
                            {city.timeZone}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!osmLoading && osmError && (
                <div className="px-3 py-2.5 text-xs text-[var(--aspect-challenging)] border-t border-[var(--border-hairline)]">
                  {osmError}
                </div>
              )}

              {!osmLoading && !osmResults && !osmError && (
                <div className="px-3 py-2 text-xs text-[var(--text-muted)] border-t border-[var(--border-hairline)]">
                  {t.osmHintBefore} <strong>{t.searchBtn}</strong> {t.osmHintAfter}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Ev Sistemi */}
        <div>
          <span className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            {t.houseSystem}
          </span>
          <div
            className="grid grid-cols-3 gap-1 p-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
            role="group"
            aria-label={t.houseSystemAria}
          >
            {(['placidus', 'whole-sign', 'equal'] as HouseSystemId[]).map((sys) => {
              const active = value.houseSystem === sys;
              return (
                <button
                  key={sys}
                  type="button"
                  disabled={timeUnknown}
                  onClick={() => onHouseSystemChange(sys)}
                  className={`h-9 px-2 text-xs sm:text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    active
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs border border-[var(--border-hairline)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {HOUSE_SYSTEM_NAMES[lang][sys]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gelişmiş: Koordinat ve Manuel UTC Farkı */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowAdvanced((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                showAdvanced ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
            <span>{t.advancedToggle}</span>
          </button>

          {showAdvanced && (
            <div className="mt-3 p-3.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)] space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="custom-lat"
                    className="block text-xs text-[var(--text-secondary)] mb-1"
                  >
                    {t.latitude}
                  </label>
                  <input
                    id="custom-lat"
                    type="text"
                    inputMode="decimal"
                    value={customLat}
                    onChange={(e) => setCustomLat(e.target.value)}
                    className="w-full h-9 px-2.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] font-data text-xs"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-lon"
                    className="block text-xs text-[var(--text-secondary)] mb-1"
                  >
                    {t.longitude}
                  </label>
                  <input
                    id="custom-lon"
                    type="text"
                    inputMode="decimal"
                    value={customLon}
                    onChange={(e) => setCustomLon(e.target.value)}
                    className="w-full h-9 px-2.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] font-data text-xs"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={coordResolving}
                  onClick={() => void handleApplyCustomCoords()}
                  className="px-3 py-1.5 text-xs font-medium rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  {coordResolving ? t.resolvingTz : t.applyCoords}
                </button>
                <span className="text-[11px] text-[var(--text-muted)]">{t.autoTzHint}</span>
              </div>

              <div className="pt-2 border-t border-[var(--border-hairline)]">
                <label
                  htmlFor="manual-utc"
                  className="block text-xs text-[var(--text-secondary)] mb-1"
                >
                  {t.manualUtcLabel}
                </label>
                <input
                  id="manual-utc"
                  type="text"
                  inputMode="decimal"
                  placeholder={t.manualUtcPlaceholder}
                  value={manualOffsetText}
                  onChange={(e) => setManualOffsetText(e.target.value)}
                  className="w-full h-9 px-2.5 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] font-data text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {formError && (
          <p role="alert" className="text-xs text-[var(--aspect-challenging)] font-medium">
            {formError}
          </p>
        )}

        <button
          type="submit"
          className="w-full h-11 px-5 rounded-md bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-primary-contrast)] text-sm font-medium transition-colors duration-150 cursor-pointer"
        >
          {t.submitBtn}
        </button>
      </div>
    </form>
  );
}
