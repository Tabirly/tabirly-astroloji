import React, { useMemo, useState } from 'react';
import {
  type AspectHarmony,
  type BodyId,
  SLOW_TRANSIT_BODIES,
  TRANSIT_ORB_CONFIG,
} from '../astro/config';
import type { TransitResult } from '../astro/engine';
import {
  ASPECT_NAMES,
  BODY_NAMES,
  formatDateDisplay,
  formatHouseShort,
  formatZodiacLocalized,
  type Lang,
  UI_COPY,
} from '../i18n/translations';

interface TransitSectionProps {
  lang: Lang;
  transits: TransitResult;
  transitDate: string;
  transitTime: string;
  onTransitDateChange: (date: string) => void;
  onTransitTimeChange: (time: string) => void;
  onResetToToday: () => void;
  onShiftDays: (days: number) => void;
  selectedTransitBodyId: BodyId | null;
  onSelectTransitBody: (id: BodyId | null) => void;
  showTransitsOnWheel: boolean;
  onToggleTransitsOnWheel: () => void;
  aspectFilter: 'all' | AspectHarmony;
  onAspectFilterChange: (filter: 'all' | AspectHarmony) => void;
}

function formatOrb(orbDeg: number): string {
  const totalMin = Math.round(orbDeg * 60);
  const d = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${d}° ${String(m).padStart(2, '0')}'`;
}

export function TransitSection({
  lang,
  transits,
  transitDate,
  transitTime,
  onTransitDateChange,
  onTransitTimeChange,
  onResetToToday,
  onShiftDays,
  selectedTransitBodyId,
  onSelectTransitBody,
  showTransitsOnWheel,
  onToggleTransitsOnWheel,
  aspectFilter,
  onAspectFilterChange,
}: TransitSectionProps) {
  const t = UI_COPY[lang].transits;
  const tbl = UI_COPY[lang].tables;
  const [slowOnly, setSlowOnly] = useState(false);

  const filteredAspects = useMemo(() => {
    return transits.aspects.filter((a) => {
      if (slowOnly && !SLOW_TRANSIT_BODIES.has(a.transitBody)) {
        return false;
      }
      if (aspectFilter !== 'all' && a.harmony !== aspectFilter) {
        return false;
      }
      if (selectedTransitBodyId && a.transitBody !== selectedTransitBodyId) {
        return false;
      }
      return true;
    });
  }, [transits.aspects, slowOnly, aspectFilter, selectedTransitBodyId]);

  return (
    <section id="transitler" aria-labelledby="transit-heading" className="space-y-5">
      <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
          <div>
            <h2
              id="transit-heading"
              className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-primary)]"
            >
              {t.heading}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onToggleTransitsOnWheel}
            className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showTransitsOnWheel
                ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-contrast)] border-[var(--accent-primary)]'
                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {showTransitsOnWheel ? t.shownOnWheel : t.showOnWheel}
          </button>
        </div>

        <div className="pt-5 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label
                htmlFor="transit-date"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
              >
                {t.dateLabel}
              </label>
              <input
                id="transit-date"
                type="date"
                min="1800-01-01"
                max="2100-12-31"
                value={transitDate}
                onChange={(e) => {
                  if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) {
                    onTransitDateChange(e.target.value);
                  }
                }}
                className="h-10 px-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-data text-sm focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20"
              />
            </div>

            <div>
              <label
                htmlFor="transit-time"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
              >
                {t.timeLabel}
              </label>
              <input
                id="transit-time"
                type="time"
                value={transitTime}
                onChange={(e) => {
                  if (/^\d{2}:\d{2}$/.test(e.target.value)) {
                    onTransitTimeChange(e.target.value);
                  }
                }}
                className="h-10 px-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-data text-sm focus:border-[var(--accent-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onShiftDays(-1)}
                className="h-10 px-3 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.prevDay}
              </button>
              <button
                type="button"
                onClick={onResetToToday}
                className="h-10 px-3 text-xs font-medium rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.today}
              </button>
              <button
                type="button"
                onClick={() => onShiftDays(1)}
                className="h-10 px-3 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.nextDay}
              </button>
              <button
                type="button"
                onClick={() => onShiftDays(7)}
                className="h-10 px-3 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.nextWeek}
              </button>
              <button
                type="button"
                onClick={() => onShiftDays(30)}
                className="h-10 px-3 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.nextMonth}
              </button>
            </div>
          </div>

          <div className="text-xs text-[var(--text-muted)] font-data">
            {transits.resolvedTime.timeZone} · {transits.resolvedTime.offsetLabel}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-medium text-[var(--text-primary)]">
                {t.activeAspectsTitle(filteredAspects.length)}
              </h3>
              <p className="text-xs text-[var(--text-muted)] font-data mt-0.5">
                {t.orbNote(TRANSIT_ORB_CONFIG.luminaries, TRANSIT_ORB_CONFIG.others)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                role="group"
                aria-label={t.speedFilterAria}
              >
                <button
                  type="button"
                  onClick={() => setSlowOnly(false)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    !slowOnly
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.allPlanets}
                </button>
                <button
                  type="button"
                  onClick={() => setSlowOnly(true)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    slowOnly
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.slowPlanets}
                </button>
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                role="group"
                aria-label={tbl.aspectFilterAria}
              >
                {(
                  [
                    { id: 'all', label: tbl.filterAll },
                    { id: 'conjunction', label: tbl.filterConjunction },
                    { id: 'harmonic', label: tbl.filterHarmonic },
                    { id: 'challenging', label: tbl.filterChallenging },
                  ] as const
                ).map((tab) => {
                  const active = aspectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onAspectFilterChange(tab.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {selectedTransitBodyId && (
            <div className="px-5 py-2 bg-[var(--accent-primary-soft)] border-b border-[var(--border-hairline)] flex items-center justify-between text-xs">
              <span className="text-[var(--accent-primary)] font-medium">{t.filteredNotice}</span>
              <button
                type="button"
                onClick={() => onSelectTransitBody(null)}
                className="text-[var(--accent-primary)] hover:underline font-medium cursor-pointer"
              >
                {t.showAll}
              </button>
            </div>
          )}

          {filteredAspects.length === 0 ? (
            <div className="p-6 text-sm text-[var(--text-secondary)]">{t.noTransitAspects}</div>
          ) : (
            <div className="overflow-x-auto max-h-[460px] overflow-y-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="sticky top-0 bg-[var(--bg-subtle)] z-10">
                  <tr className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-secondary)]">
                    <th className="py-2.5 px-4 font-medium">{t.colTransit}</th>
                    <th className="py-2.5 px-4 font-medium">{tbl.colAspect}</th>
                    <th className="py-2.5 px-4 font-medium">{t.colNatalTarget}</th>
                    <th className="py-2.5 px-4 font-medium">{tbl.colHouse}</th>
                    <th className="py-2.5 px-4 font-medium">{t.colStatus}</th>
                    <th className="py-2.5 px-4 font-medium text-right">{tbl.colOrb}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)]">
                  {filteredAspects.map((aspect) => {
                    const colorVar =
                      aspect.harmony === 'harmonic'
                        ? 'var(--aspect-harmonic)'
                        : aspect.harmony === 'challenging'
                        ? 'var(--aspect-challenging)'
                        : 'var(--aspect-conjunction)';
                    const isSelected = selectedTransitBodyId === aspect.transitBody;

                    return (
                      <tr
                        key={aspect.id}
                        onClick={() =>
                          onSelectTransitBody(isSelected ? null : aspect.transitBody)
                        }
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[var(--accent-primary-soft)]'
                            : 'hover:bg-[var(--bg-subtle)]/60'
                        }`}
                      >
                        <td className="py-2.5 px-4 font-medium text-[var(--text-primary)] whitespace-nowrap">
                          <span className="text-[var(--accent-primary)] mr-1.5" aria-hidden="true">
                            {aspect.transitSymbol}
                          </span>
                          {BODY_NAMES[lang][aspect.transitBody]}
                          {aspect.transitRetrograde && aspect.transitBody !== 'northNode' && (
                            <span className="ml-1 text-[11px] font-data text-[var(--aspect-challenging)]">
                              Rx
                            </span>
                          )}
                        </td>
                        <td
                          className="py-2.5 px-4 font-medium whitespace-nowrap"
                          style={{ color: colorVar }}
                        >
                          <span className="mr-1.5" aria-hidden="true">
                            {aspect.typeSymbol}
                          </span>
                          {ASPECT_NAMES[lang][aspect.type]}
                        </td>
                        <td className="py-2.5 px-4 text-[var(--text-primary)] whitespace-nowrap">
                          <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                            {aspect.natalSymbol}
                          </span>
                          {BODY_NAMES[lang][aspect.natalTarget]}
                        </td>
                        <td className="py-2.5 px-4 font-data text-xs text-[var(--text-secondary)] whitespace-nowrap">
                          {aspect.transitHouse ? formatHouseShort(aspect.transitHouse, lang) : '—'}
                        </td>
                        <td className="py-2.5 px-4 text-xs whitespace-nowrap">
                          <span
                            className={
                              aspect.isApplying
                                ? 'text-[var(--text-primary)] font-medium'
                                : 'text-[var(--text-muted)]'
                            }
                          >
                            {aspect.isApplying ? t.applying : t.separating}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 font-data text-xs text-[var(--text-secondary)] text-right whitespace-nowrap">
                          {formatOrb(aspect.orb)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-hairline)]">
            <h3 className="text-xl font-medium text-[var(--text-primary)]">{t.skyTitle}</h3>
            <p className="text-xs text-[var(--text-muted)] font-data mt-0.5">
              {formatDateDisplay(transitDate, lang)} · {transitTime}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
                  <th className="py-2 px-3.5 font-medium">{t.colPlanet}</th>
                  <th className="py-2 px-3.5 font-medium">{t.colPosition}</th>
                  <th className="py-2 px-3.5 font-medium text-right">{t.colNatalHouse}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {transits.planets.map((p) => {
                  const isSelected = selectedTransitBodyId === p.id;
                  return (
                    <tr
                      key={p.id}
                      onClick={() => onSelectTransitBody(isSelected ? null : p.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-[var(--accent-primary-soft)]'
                          : 'hover:bg-[var(--bg-subtle)]/60'
                      }`}
                    >
                      <td className="py-2 px-3.5 font-medium text-[var(--text-primary)] whitespace-nowrap">
                        <span
                          className="inline-block w-4 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        >
                          {p.symbol}
                        </span>{' '}
                        {BODY_NAMES[lang][p.id]}
                        {p.isRetrograde && p.id !== 'northNode' && (
                          <span className="ml-1 text-[10px] font-data text-[var(--aspect-challenging)]">
                            Rx
                          </span>
                        )}
                      </td>
                      <td className="py-2 px-3.5 font-data text-xs text-[var(--text-primary)] whitespace-nowrap">
                        <span className="text-[var(--accent-brass)] mr-1" aria-hidden="true">
                          {p.sign.symbol}
                        </span>
                        {formatZodiacLocalized(p, lang)}
                      </td>
                      <td className="py-2 px-3.5 font-data text-xs text-[var(--text-secondary)] text-right whitespace-nowrap">
                        {p.house ? formatHouseShort(p.house, lang) : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
