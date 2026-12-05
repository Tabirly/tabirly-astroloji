import React, { useMemo } from 'react';
import {
  ASPECT_ORB_CONFIG,
  type AspectHarmony,
  type BodyId,
} from '../astro/config';
import type { NatalChartResult } from '../astro/engine';
import {
  ASPECT_HARMONY_LABELS,
  ASPECT_NAMES,
  BODY_NAMES,
  ELEMENT_NAMES,
  formatHouseLabel,
  formatHouseShort,
  formatPercent,
  formatZodiacLocalized,
  HOUSE_SYSTEM_NAMES,
  type Lang,
  MODALITY_NAMES,
  SIGN_RULERS,
  UI_COPY,
} from '../i18n/translations';

interface ChartTablesProps {
  lang: Lang;
  chart: NatalChartResult;
  selectedBodyId: BodyId | null;
  onSelectBody: (id: BodyId | null) => void;
  aspectFilter: 'all' | AspectHarmony;
  onAspectFilterChange: (filter: 'all' | AspectHarmony) => void;
}

function formatOrb(orbDeg: number): string {
  const totalMin = Math.round(orbDeg * 60);
  const d = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${d}° ${String(m).padStart(2, '0')}'`;
}

export function ChartTables({
  lang,
  chart,
  selectedBodyId,
  onSelectBody,
  aspectFilter,
  onAspectFilterChange,
}: ChartTablesProps) {
  const t = UI_COPY[lang].tables;

  const filteredAspects = useMemo(() => {
    let list = chart.aspects;
    if (aspectFilter !== 'all') {
      list = list.filter((a) => a.harmony === aspectFilter);
    }
    if (selectedBodyId) {
      list = list.filter(
        (a) => a.bodyA === selectedBodyId || a.bodyB === selectedBodyId
      );
    }
    return list;
  }, [chart.aspects, aspectFilter, selectedBodyId]);

  const elementColors: Record<string, string> = {
    fire: 'var(--element-fire)',
    earth: 'var(--element-earth)',
    air: 'var(--element-air)',
    water: 'var(--element-water)',
  };

  return (
    <div className="space-y-8">
      {/* Gezegenler + Element & Nitelik Dengesi */}
      <section id="gezegenler" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              {t.planetsTitle}
            </h2>
            <span className="text-xs text-[var(--text-muted)]">{t.planetsHint}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
                  <th className="py-2.5 px-4 font-medium">{t.colBody}</th>
                  <th className="py-2.5 px-4 font-medium">{t.colSignDegree}</th>
                  <th className="py-2.5 px-4 font-medium">{t.colHouse}</th>
                  <th className="py-2.5 px-4 font-medium">{t.colMotion}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {chart.planets.map((planet) => {
                  const isSelected = selectedBodyId === planet.id;
                  return (
                    <tr
                      key={planet.id}
                      onClick={() => onSelectBody(isSelected ? null : planet.id)}
                      className={`transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--accent-primary-soft)]'
                          : 'hover:bg-[var(--bg-subtle)]/70'
                      }`}
                    >
                      <td className="py-2.5 px-4 font-medium text-[var(--text-primary)] whitespace-nowrap">
                        <span
                          className="inline-block w-5 text-[var(--accent-brass)]"
                          aria-hidden="true"
                        >
                          {planet.symbol}
                        </span>
                        {BODY_NAMES[lang][planet.id]}
                      </td>
                      <td className="py-2.5 px-4 font-data text-[var(--text-primary)] whitespace-nowrap">
                        <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                          {planet.sign.symbol}
                        </span>
                        {formatZodiacLocalized(planet, lang)}
                      </td>
                      <td className="py-2.5 px-4 font-data text-[var(--text-secondary)] whitespace-nowrap">
                        {planet.house ? formatHouseShort(planet.house, lang) : '—'}
                      </td>
                      <td className="py-2.5 px-4 text-xs whitespace-nowrap">
                        {planet.isRetrograde ? (
                          <span className="text-[var(--aspect-challenging)] font-medium">
                            {t.retro}
                          </span>
                        ) : (
                          <span className="text-[var(--text-muted)]">{t.direct}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
                {chart.ascendant && (
                  <tr className="bg-[var(--bg-page)]/60">
                    <td className="py-2.5 px-4 font-medium text-[var(--accent-primary)] whitespace-nowrap">
                      <span className="inline-block w-5 font-data text-xs" aria-hidden="true">
                        AC
                      </span>
                      {BODY_NAMES[lang].asc}
                    </td>
                    <td className="py-2.5 px-4 font-data text-[var(--text-primary)] whitespace-nowrap">
                      <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                        {chart.ascendant.sign.symbol}
                      </span>
                      {formatZodiacLocalized(chart.ascendant, lang)}
                    </td>
                    <td className="py-2.5 px-4 font-data text-[var(--text-secondary)] whitespace-nowrap">
                      {formatHouseShort(1, lang)}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {t.axis}
                    </td>
                  </tr>
                )}
                {chart.midheaven && (
                  <tr className="bg-[var(--bg-page)]/60">
                    <td className="py-2.5 px-4 font-medium text-[var(--accent-primary)] whitespace-nowrap">
                      <span className="inline-block w-5 font-data text-xs" aria-hidden="true">
                        MC
                      </span>
                      {BODY_NAMES[lang].mc}
                    </td>
                    <td className="py-2.5 px-4 font-data text-[var(--text-primary)] whitespace-nowrap">
                      <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                        {chart.midheaven.sign.symbol}
                      </span>
                      {formatZodiacLocalized(chart.midheaven, lang)}
                    </td>
                    <td className="py-2.5 px-4 font-data text-[var(--text-secondary)] whitespace-nowrap">
                      {formatHouseShort(10, lang)}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {t.axis}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Element & Nitelik Dengesi */}
        <div className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-5 sm:p-6 space-y-6">
          <div>
            <h3 className="text-xl font-medium text-[var(--text-primary)]">
              {t.elementsTitle}
            </h3>
            <div className="mt-4 space-y-3">
              {chart.elements.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[var(--text-primary)]">
                      {ELEMENT_NAMES[lang][item.id]}
                    </span>
                    <span className="font-data text-[var(--text-secondary)]">
                      {item.count} · {formatPercent(item.percentage, lang)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: elementColors[item.id],
                        transition: 'width 180ms ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-[var(--border-hairline)]">
            <h3 className="text-xl font-medium text-[var(--text-primary)]">
              {t.modalitiesTitle}
            </h3>
            <div className="mt-4 space-y-3">
              {chart.modalities.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-[var(--text-primary)]">
                      {MODALITY_NAMES[lang][item.id]}
                    </span>
                    <span className="font-data text-[var(--text-secondary)]">
                      {item.count} · {formatPercent(item.percentage, lang)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)]"
                      style={{
                        width: `${item.percentage}%`,
                        transition: 'width 180ms ease',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ev Başlangıçları ve Majör Açılar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div
          id="evler"
          className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex items-baseline justify-between gap-2">
            <h2 className="text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              {t.housesTitle}
            </h2>
            {!chart.input.timeUnknown && (
              <span className="text-xs text-[var(--text-muted)]">
                {HOUSE_SYSTEM_NAMES[lang][chart.effectiveHouseSystem]}
              </span>
            )}
          </div>

          {chart.input.timeUnknown ? (
            <div className="p-6 text-sm text-[var(--text-secondary)]">{t.housesTimeRequired}</div>
          ) : (
            <>
              {chart.placidusFallbackUsed && (
                <div className="px-5 py-2.5 text-xs text-[var(--accent-primary)] bg-[var(--accent-primary-soft)] border-b border-[var(--border-hairline)]">
                  {t.placidusFallback}
                </div>
              )}
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs text-[var(--text-secondary)]">
                      <th className="py-2.5 px-4 font-medium">{t.colHouse}</th>
                      <th className="py-2.5 px-4 font-medium">{t.colCusp}</th>
                      <th className="py-2.5 px-4 font-medium">{t.colRuler}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {chart.houses.map((h) => (
                      <tr key={h.house} className="hover:bg-[var(--bg-subtle)]/50">
                        <td className="py-2 px-4 font-data text-[var(--text-primary)] whitespace-nowrap">
                          {formatHouseLabel(h.house, lang)}
                          {h.house === 1 ? ' (ASC)' : ''}
                          {h.house === 4 ? ' (IC)' : ''}
                          {h.house === 7 ? ' (DSC)' : ''}
                          {h.house === 10 ? ' (MC)' : ''}
                        </td>
                        <td className="py-2 px-4 font-data text-[var(--text-primary)] whitespace-nowrap">
                          <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                            {h.sign.symbol}
                          </span>
                          {formatZodiacLocalized(h, lang)}
                        </td>
                        <td className="py-2 px-4 text-xs text-[var(--text-secondary)] whitespace-nowrap">
                          {SIGN_RULERS[lang][h.signId]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        <div
          id="acilar"
          className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-medium tracking-tight text-[var(--text-primary)]">
                {t.aspectsTitle}
              </h2>
              <p className="text-xs text-[var(--text-muted)] font-data mt-0.5">
                {t.natalOrbNote(
                  ASPECT_ORB_CONFIG.luminaries,
                  ASPECT_ORB_CONFIG.planets,
                  ASPECT_ORB_CONFIG.northNode
                )}
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
              role="group"
              aria-label={t.aspectFilterAria}
            >
              {(
                [
                  { id: 'all', label: t.filterAll },
                  { id: 'conjunction', label: t.filterConjunction },
                  { id: 'harmonic', label: t.filterHarmonic },
                  { id: 'challenging', label: t.filterChallenging },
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

          {filteredAspects.length === 0 ? (
            <div className="p-6 text-sm text-[var(--text-secondary)]">{t.noAspects}</div>
          ) : (
            <div className="overflow-x-auto max-h-[430px] overflow-y-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="sticky top-0 bg-[var(--bg-subtle)] z-10">
                  <tr className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-secondary)]">
                    <th className="py-2.5 px-4 font-medium">{t.colPlanets}</th>
                    <th className="py-2.5 px-4 font-medium">{t.colAspect}</th>
                    <th className="py-2.5 px-4 font-medium">{t.colNature}</th>
                    <th className="py-2.5 px-4 font-medium text-right">{t.colOrb}</th>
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

                    return (
                      <tr
                        key={aspect.id}
                        onClick={() =>
                          onSelectBody(selectedBodyId === aspect.bodyA ? null : aspect.bodyA)
                        }
                        className="hover:bg-[var(--bg-subtle)]/60 cursor-pointer transition-colors"
                      >
                        <td className="py-2.5 px-4 text-[var(--text-primary)] whitespace-nowrap">
                          <span className="font-medium">
                            {aspect.symbolA} {BODY_NAMES[lang][aspect.bodyA]}
                          </span>
                          <span className="mx-1.5 text-[var(--text-muted)]" aria-hidden="true">
                            —
                          </span>
                          <span className="font-medium">
                            {aspect.symbolB} {BODY_NAMES[lang][aspect.bodyB]}
                          </span>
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
                        <td className="py-2.5 px-4 text-xs text-[var(--text-secondary)] whitespace-nowrap">
                          {ASPECT_HARMONY_LABELS[lang][aspect.type]}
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
      </section>
    </div>
  );
}
