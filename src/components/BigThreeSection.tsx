import React, { useState } from 'react';
import type { NatalChartResult } from '../astro/engine';
import {
  getMoonInterpretation,
  getRisingInterpretation,
  getSunInterpretation,
} from '../data/interpretations';
import {
  ELEMENT_NAMES,
  formatHouseShort,
  type Lang,
  MODALITY_NAMES,
  SIGN_NAMES,
  SIGN_RULERS,
  UI_COPY,
} from '../i18n/translations';

interface BigThreeSectionProps {
  lang: Lang;
  chart: NatalChartResult;
}

export function BigThreeSection({ lang, chart }: BigThreeSectionProps) {
  const t = UI_COPY[lang].bigThree;
  const sun = chart.planets.find((p) => p.id === 'sun');
  const moon = chart.planets.find((p) => p.id === 'moon');
  const asc = chart.ascendant;
  const moonRange = chart.moonDayRange;

  const [selectedMoonOption, setSelectedMoonOption] = useState<'start' | 'end'>('start');

  if (!sun || !moon) return null;

  const sunInterp = getSunInterpretation(sun.signId, lang);
  const risingInterp = asc ? getRisingInterpretation(asc.signId, lang) : null;

  const hasDualMoon = Boolean(chart.input.timeUnknown && moonRange?.changesSign);
  const activeMoonSign =
    hasDualMoon && moonRange
      ? selectedMoonOption === 'start'
        ? moonRange.startSign
        : moonRange.endSign
      : moon.sign;
  const moonInterp = getMoonInterpretation(activeMoonSign.id, lang);

  return (
    <section id="yorumlar" aria-labelledby="big-three-heading" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="big-three-heading"
          className="text-2xl sm:text-3xl font-medium tracking-tight text-[var(--text-primary)]"
        >
          {t.heading}
        </h2>
        <span className="text-xs text-[var(--text-muted)]">{t.subheading}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* 1. Yükselen Burç */}
        <article className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs text-[var(--text-muted)] tracking-wide">{t.risingLabel}</div>

            {asc && risingInterp ? (
              <>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <h3 className="text-3xl font-medium text-[var(--text-primary)]">
                    <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                      {asc.sign.symbol}
                    </span>
                    {SIGN_NAMES[lang][asc.signId]}
                  </h3>
                  <span className="font-data text-xs text-[var(--text-secondary)]">
                    {asc.shortFormatted}
                  </span>
                </div>

                <div className="mt-1.5 text-xs text-[var(--text-muted)]">
                  <span>{ELEMENT_NAMES[lang][asc.sign.element]}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{MODALITY_NAMES[lang][asc.sign.modality]}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {t.rulerPrefix}: {SIGN_RULERS[lang][asc.signId]}
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
                  {risingInterp.headline}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {risingInterp.summary}
                </p>
              </>
            ) : (
              <>
                <h3 className="mt-2 text-2xl font-medium text-[var(--text-secondary)]">
                  {t.timeRequiredTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.timeRequiredBody}
                </p>
              </>
            )}
          </div>

          {risingInterp && (
            <div className="mt-5 pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
              {risingInterp.traits.join(' · ')}
            </div>
          )}
        </article>

        {/* 2. Güneş Burcu */}
        <article className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs text-[var(--text-muted)] tracking-wide">{t.sunLabel}</div>

            <div className="mt-2 flex items-baseline justify-between gap-2">
              <h3 className="text-3xl font-medium text-[var(--text-primary)]">
                <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                  {sun.sign.symbol}
                </span>
                {SIGN_NAMES[lang][sun.signId]}
              </h3>
              <span className="font-data text-xs text-[var(--text-secondary)]">
                {sun.shortFormatted}
              </span>
            </div>

            <div className="mt-1.5 text-xs text-[var(--text-muted)]">
              <span>{ELEMENT_NAMES[lang][sun.sign.element]}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>{MODALITY_NAMES[lang][sun.sign.modality]}</span>
              {sun.house && (
                <>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{formatHouseShort(sun.house, lang)}</span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
              {sunInterp.headline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {sunInterp.summary}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
            {sunInterp.traits.join(' · ')}
          </div>
        </article>

        {/* 3. Ay Burcu */}
        <article className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg p-6 flex flex-col justify-between">
          <div>
            <div className="text-xs text-[var(--text-muted)] tracking-wide">{t.moonLabel}</div>

            {hasDualMoon && moonRange ? (
              <>
                <div className="mt-2">
                  <h3 className="text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                    <span className="text-[var(--accent-brass)] mr-1" aria-hidden="true">
                      {moonRange.startSign.symbol}
                    </span>
                    {SIGN_NAMES[lang][moonRange.startSign.id]}
                    <span className="text-[var(--text-muted)] mx-1.5 font-sans text-base font-normal">
                      {t.orWord}
                    </span>
                    <span className="text-[var(--accent-brass)] mr-1" aria-hidden="true">
                      {moonRange.endSign.symbol}
                    </span>
                    {SIGN_NAMES[lang][moonRange.endSign.id]}
                  </h3>
                </div>

                <p className="mt-2 text-xs text-[var(--accent-primary)] bg-[var(--accent-primary-soft)] px-2.5 py-2 rounded">
                  {t.moonChangeNote(
                    moonRange.transitionTimeLocal ?? '',
                    SIGN_NAMES[lang][moonRange.startSign.id],
                    SIGN_NAMES[lang][moonRange.endSign.id]
                  )}
                </p>

                <div
                  className="mt-3 grid grid-cols-2 gap-1 p-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                  role="tablist"
                  aria-label={t.moonTabsAria}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedMoonOption === 'start'}
                    onClick={() => setSelectedMoonOption('start')}
                    className={`h-8 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      selectedMoonOption === 'start'
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t.moonBefore(
                      SIGN_NAMES[lang][moonRange.startSign.id],
                      moonRange.transitionTimeLocal ?? ''
                    )}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedMoonOption === 'end'}
                    onClick={() => setSelectedMoonOption('end')}
                    className={`h-8 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                      selectedMoonOption === 'end'
                        ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t.moonAfter(
                      SIGN_NAMES[lang][moonRange.endSign.id],
                      moonRange.transitionTimeLocal ?? ''
                    )}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <h3 className="text-3xl font-medium text-[var(--text-primary)]">
                    <span className="text-[var(--accent-brass)] mr-1.5" aria-hidden="true">
                      {moon.sign.symbol}
                    </span>
                    {SIGN_NAMES[lang][moon.signId]}
                  </h3>
                  <span className="font-data text-xs text-[var(--text-secondary)]">
                    {chart.input.timeUnknown ? t.allDay : moon.shortFormatted}
                  </span>
                </div>

                <div className="mt-1.5 text-xs text-[var(--text-muted)]">
                  <span>{ELEMENT_NAMES[lang][moon.sign.element]}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{MODALITY_NAMES[lang][moon.sign.modality]}</span>
                  {moon.house && (
                    <>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{formatHouseShort(moon.house, lang)}</span>
                    </>
                  )}
                </div>
              </>
            )}

            <p className="mt-4 text-sm font-medium text-[var(--text-primary)]">
              {moonInterp.headline}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {moonInterp.summary}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
            {moonInterp.traits.join(' · ')}
          </div>
        </article>
      </div>
    </section>
  );
}
