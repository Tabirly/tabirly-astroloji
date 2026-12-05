import React, { useMemo } from 'react';
import {
  type AspectHarmony,
  type BodyId,
  type NatalTargetId,
  ZODIAC_SIGNS,
} from '../astro/config';
import {
  type ChartAspect,
  type NatalChartResult,
  normalize360,
  type PlanetPosition,
  type TransitAspect,
  type TransitResult,
} from '../astro/engine';
import {
  ASPECT_NAMES,
  BODY_NAMES,
  formatDateDisplay,
  formatHouseShort,
  formatZodiacLocalized,
  type Lang,
  SIGN_NAMES,
  UI_COPY,
} from '../i18n/translations';

interface NatalChartWheelProps {
  lang: Lang;
  chart: NatalChartResult;
  transits: TransitResult;
  isSample: boolean;
  showTransits: boolean;
  onToggleTransits: (show: boolean) => void;
  selectedBodyId: BodyId | null;
  onSelectBody: (id: BodyId | null) => void;
  selectedTransitBodyId: BodyId | null;
  onSelectTransitBody: (id: BodyId | null) => void;
  aspectFilter: 'all' | AspectHarmony;
}

const CX = 320;
const CY = 320;
const R_TRANSIT_TRACK = 294;
const R_OUTER = 266;
const R_ZODIAC_INNER = 228;
const R_HOUSE_INNER = 148;
const R_PLANET_TRACK = 190;
const R_ASPECT_RING = 144;

const DEG2RAD = Math.PI / 180;

function lonToSvgAngleDeg(lon: number, refLon: number): number {
  return 180 - normalize360(lon - refLon);
}

function polarToCartesian(radius: number, angleDeg: number): { x: number; y: number } {
  const rad = angleDeg * DEG2RAD;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad),
  };
}

interface PlacedPlanet {
  planet: PlanetPosition;
  exactAngleDeg: number;
  displayAngleDeg: number;
  displayRadius: number;
}

function layoutPlanets(
  planets: PlanetPosition[],
  refLon: number,
  trackRadius: number,
  minSeparationDeg: number
): PlacedPlanet[] {
  const items = planets
    .map((planet) => ({
      planet,
      exactLon: planet.longitude,
      displayLon: planet.longitude,
    }))
    .sort((a, b) => a.exactLon - b.exactLon);

  for (let pass = 0; pass < 14; pass++) {
    for (let i = 0; i < items.length; i++) {
      const nextIdx = (i + 1) % items.length;
      const a = items[i];
      const b = items[nextIdx];
      let diff = normalize360(b.displayLon - a.displayLon);
      if (diff === 0) diff = 0.01;
      if (diff < minSeparationDeg) {
        const push = (minSeparationDeg - diff) / 2;
        a.displayLon = normalize360(a.displayLon - push);
        b.displayLon = normalize360(b.displayLon + push);
      }
    }
  }

  return items.map((item, idx) => ({
    planet: item.planet,
    exactAngleDeg: lonToSvgAngleDeg(item.exactLon, refLon),
    displayAngleDeg: lonToSvgAngleDeg(item.displayLon, refLon),
    displayRadius: idx % 2 === 0 ? trackRadius : trackRadius - 3,
  }));
}

function getAspectColor(harmony: AspectHarmony): string {
  if (harmony === 'harmonic') return 'var(--aspect-harmonic)';
  if (harmony === 'challenging') return 'var(--aspect-challenging)';
  return 'var(--aspect-conjunction)';
}

export function NatalChartWheel({
  lang,
  chart,
  transits,
  isSample,
  showTransits,
  onToggleTransits,
  selectedBodyId,
  onSelectBody,
  selectedTransitBodyId,
  onSelectTransitBody,
  aspectFilter,
}: NatalChartWheelProps) {
  const t = UI_COPY[lang].wheel;
  const effectiveShowTransits = !isSample && showTransits;
  const refLon = chart.ascendant ? chart.ascendant.longitude : 0;

  const placedPlanets = useMemo(
    () => layoutPlanets(chart.planets, refLon, R_PLANET_TRACK, 9.5),
    [chart.planets, refLon]
  );

  const placedTransits = useMemo(
    () => (effectiveShowTransits ? layoutPlanets(transits.planets, refLon, R_TRANSIT_TRACK, 7.5) : []),
    [effectiveShowTransits, transits.planets, refLon]
  );

  const natalAngleMap = useMemo(() => {
    const map = new Map<NatalTargetId, number>();
    for (const p of chart.planets) {
      map.set(p.id, lonToSvgAngleDeg(p.longitude, refLon));
    }
    if (chart.ascendant) {
      map.set('asc', lonToSvgAngleDeg(chart.ascendant.longitude, refLon));
    }
    if (chart.midheaven) {
      map.set('mc', lonToSvgAngleDeg(chart.midheaven.longitude, refLon));
    }
    return map;
  }, [chart.planets, chart.ascendant, chart.midheaven, refLon]);

  const transitAngleMap = useMemo(() => {
    const map = new Map<BodyId, number>();
    for (const p of transits.planets) {
      map.set(p.id, lonToSvgAngleDeg(p.longitude, refLon));
    }
    return map;
  }, [transits.planets, refLon]);

  const visibleNatalAspects = useMemo(() => {
    if (aspectFilter === 'all') return chart.aspects;
    return chart.aspects.filter((a) => a.harmony === aspectFilter);
  }, [chart.aspects, aspectFilter]);

  const visibleTransitAspects = useMemo(() => {
    if (aspectFilter === 'all') return transits.aspects;
    return transits.aspects.filter((a) => a.harmony === aspectFilter);
  }, [transits.aspects, aspectFilter]);

  const selectedNatalPlanet = useMemo(
    () => chart.planets.find((p) => p.id === selectedBodyId) ?? null,
    [chart.planets, selectedBodyId]
  );

  const selectedTransitPlanet = useMemo(
    () => transits.planets.find((p) => p.id === selectedTransitBodyId) ?? null,
    [transits.planets, selectedTransitBodyId]
  );

  const selectedNatalAspects = useMemo(() => {
    if (!selectedBodyId) return [];
    return visibleNatalAspects.filter(
      (a) => a.bodyA === selectedBodyId || a.bodyB === selectedBodyId
    );
  }, [visibleNatalAspects, selectedBodyId]);

  const selectedTransitAspects = useMemo(() => {
    if (!selectedTransitBodyId) return [];
    return visibleTransitAspects.filter((a) => a.transitBody === selectedTransitBodyId);
  }, [visibleTransitAspects, selectedTransitBodyId]);

  const degreeTicks = useMemo(() => {
    const ticks: Array<{ deg: number; isMajor: boolean; isMid: boolean }> = [];
    for (let d = 0; d < 360; d += 2) {
      ticks.push({
        deg: d,
        isMajor: d % 30 === 0,
        isMid: d % 10 === 0 && d % 30 !== 0,
      });
    }
    return ticks;
  }, []);

  const hasSelection = Boolean(selectedBodyId || selectedTransitBodyId);

  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-hairline)] rounded-lg overflow-hidden flex flex-col justify-between h-full">
      {isSample && (
        <div
          role="status"
          className="px-5 sm:px-6 py-2.5 bg-[var(--accent-brass-soft)] border-b border-[var(--accent-brass)]/35 flex flex-wrap items-center justify-between gap-2"
        >
          <span className="text-xs font-semibold tracking-wide text-[var(--accent-brass)]">
            {t.sampleBadge}
          </span>
          <span className="text-xs text-[var(--text-secondary)]">{t.sampleNote}</span>
        </div>
      )}

      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              {effectiveShowTransits ? t.titleTransit : t.titleNatal}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] font-data mt-0.5">
              {formatDateDisplay(chart.input.date, lang)}
              {chart.input.timeUnknown ? ` · ${t.timeUnknownShort}` : ` · ${chart.input.time}`}
              {' · '}
              {chart.input.location.name}
              {effectiveShowTransits &&
                ` · ${t.transitPrefix}: ${formatDateDisplay(transits.date, lang)}`}
            </p>
          </div>

          {!isSample && (
            <div
              className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
              role="group"
              aria-label={t.modeAria}
            >
              <button
                type="button"
                onClick={() => {
                  onToggleTransits(false);
                  onSelectTransitBody(null);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  !effectiveShowTransits
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.modeNatal}
              </button>
              <button
                type="button"
                onClick={() => onToggleTransits(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  effectiveShowTransits
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.modeNatalTransit}
              </button>
            </div>
          )}
        </div>

        {/* İnteraktif SVG Çark */}
        <div className="py-3 flex items-center justify-center">
          <svg
            viewBox="0 0 640 640"
            role="img"
            aria-label={effectiveShowTransits ? t.svgAriaTransit : t.svgAriaNatal}
            className="w-full max-w-[540px] h-auto select-none"
          >
            {effectiveShowTransits && (
              <circle
                cx={CX}
                cy={CY}
                r={R_TRANSIT_TRACK + 17}
                fill="var(--bg-page)"
                stroke="var(--border-hairline)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}

            <circle
              cx={CX}
              cy={CY}
              r={R_OUTER}
              fill="var(--bg-page)"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_ZODIAC_INNER}
              fill="var(--bg-surface)"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
            <circle
              cx={CX}
              cy={CY}
              r={R_HOUSE_INNER}
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />

            <g aria-hidden="true">
              {degreeTicks.map(({ deg, isMajor, isMid }) => {
                const angle = lonToSvgAngleDeg(deg, refLon);
                const len = isMajor ? 0 : isMid ? 6.5 : 3.2;
                if (len === 0) return null;
                const p1 = polarToCartesian(R_ZODIAC_INNER, angle);
                const p2 = polarToCartesian(R_ZODIAC_INNER + len, angle);
                return (
                  <line
                    key={deg}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isMid ? 'var(--border-strong)' : 'var(--border-hairline)'}
                    strokeWidth={isMid ? 1 : 0.75}
                  />
                );
              })}
            </g>

            <g>
              {ZODIAC_SIGNS.map((sign) => {
                const startLon = sign.index * 30;
                const midLon = startLon + 15;
                const startAngle = lonToSvgAngleDeg(startLon, refLon);
                const midAngle = lonToSvgAngleDeg(midLon, refLon);

                const outerPt = polarToCartesian(R_OUTER, startAngle);
                const innerPt = polarToCartesian(R_ZODIAC_INNER, startAngle);
                const labelPt = polarToCartesian((R_OUTER + R_ZODIAC_INNER) / 2, midAngle);

                return (
                  <g key={sign.id}>
                    <line
                      x1={outerPt.x}
                      y1={outerPt.y}
                      x2={innerPt.x}
                      y2={innerPt.y}
                      stroke="var(--border-strong)"
                      strokeWidth="1"
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="var(--accent-brass)"
                      fontSize="16"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      <title>{SIGN_NAMES[lang][sign.id]}</title>
                      {sign.symbol}
                    </text>
                  </g>
                );
              })}
            </g>

            {!chart.input.timeUnknown && chart.houses.length === 12 && (
              <g>
                {chart.houses.map((cusp, idx) => {
                  const nextCusp = chart.houses[(idx + 1) % 12];
                  const angle = lonToSvgAngleDeg(cusp.longitude, refLon);
                  const isAngular =
                    cusp.house === 1 || cusp.house === 4 || cusp.house === 7 || cusp.house === 10;

                  const pOuter = polarToCartesian(R_ZODIAC_INNER, angle);
                  const pInner = polarToCartesian(R_HOUSE_INNER, angle);

                  const span = normalize360(nextCusp.longitude - cusp.longitude);
                  const midLon = normalize360(cusp.longitude + span / 2);
                  const midAngle = lonToSvgAngleDeg(midLon, refLon);
                  const numPt = polarToCartesian(R_HOUSE_INNER + 12, midAngle);

                  return (
                    <g key={cusp.house}>
                      <line
                        x1={pOuter.x}
                        y1={pOuter.y}
                        x2={pInner.x}
                        y2={pInner.y}
                        stroke={isAngular ? 'var(--accent-primary)' : 'var(--border-hairline)'}
                        strokeWidth={isAngular ? 1.5 : 0.9}
                      />
                      <text
                        x={numPt.x}
                        y={numPt.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="var(--text-muted)"
                        fontSize="9.5"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {cusp.house}
                      </text>
                    </g>
                  );
                })}

                {chart.ascendant && (() => {
                  const ascAngle = lonToSvgAngleDeg(chart.ascendant.longitude, refLon);
                  const p1 = polarToCartesian(R_OUTER + 2, ascAngle);
                  const p2 = polarToCartesian(R_ZODIAC_INNER, ascAngle);
                  const lbl = polarToCartesian(
                    effectiveShowTransits ? R_OUTER - 8 : R_OUTER + 14,
                    ascAngle
                  );
                  return (
                    <g>
                      <line
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="var(--accent-primary)"
                        strokeWidth="2"
                      />
                      {!effectiveShowTransits && (
                        <text
                          x={lbl.x}
                          y={lbl.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="var(--accent-primary)"
                          fontSize="10"
                          fontWeight="600"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          ASC
                        </text>
                      )}
                    </g>
                  );
                })()}

                {chart.midheaven && (() => {
                  const mcAngle = lonToSvgAngleDeg(chart.midheaven.longitude, refLon);
                  const p1 = polarToCartesian(R_OUTER + 2, mcAngle);
                  const p2 = polarToCartesian(R_ZODIAC_INNER, mcAngle);
                  const lbl = polarToCartesian(R_OUTER + 14, mcAngle);
                  return (
                    <g>
                      <line
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="var(--accent-primary)"
                        strokeWidth="1.8"
                      />
                      {!effectiveShowTransits && (
                        <text
                          x={lbl.x}
                          y={lbl.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="var(--accent-primary)"
                          fontSize="10"
                          fontWeight="600"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          MC
                        </text>
                      )}
                    </g>
                  );
                })()}
              </g>
            )}

            <g>
              {!effectiveShowTransits
                ? visibleNatalAspects.map((aspect: ChartAspect) => {
                    const a1 = natalAngleMap.get(aspect.bodyA);
                    const a2 = natalAngleMap.get(aspect.bodyB);
                    if (a1 === undefined || a2 === undefined) return null;

                    const p1 = polarToCartesian(R_ASPECT_RING, a1);
                    const p2 = polarToCartesian(R_ASPECT_RING, a2);
                    const isRelated =
                      !selectedBodyId ||
                      aspect.bodyA === selectedBodyId ||
                      aspect.bodyB === selectedBodyId;

                    return (
                      <line
                        key={aspect.id}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke={getAspectColor(aspect.harmony)}
                        strokeWidth={selectedBodyId && isRelated ? 1.6 : 1}
                        strokeDasharray={aspect.type === 'sextile' ? '4 3' : undefined}
                        opacity={isRelated ? (selectedBodyId ? 0.92 : 0.55) : 0.1}
                        style={{ transition: 'opacity 160ms ease' }}
                      >
                        <title>
                          {BODY_NAMES[lang][aspect.bodyA]} {ASPECT_NAMES[lang][aspect.type]}{' '}
                          {BODY_NAMES[lang][aspect.bodyB]} (Orb: {aspect.orb.toFixed(1)}°)
                        </title>
                      </line>
                    );
                  })
                : visibleTransitAspects.map((aspect: TransitAspect) => {
                    const aTransit = transitAngleMap.get(aspect.transitBody);
                    const aNatal = natalAngleMap.get(aspect.natalTarget);
                    if (aTransit === undefined || aNatal === undefined) return null;

                    const p1 = polarToCartesian(R_ASPECT_RING, aTransit);
                    const p2 = polarToCartesian(R_ASPECT_RING, aNatal);

                    const isRelated =
                      (!selectedTransitBodyId && !selectedBodyId) ||
                      aspect.transitBody === selectedTransitBodyId ||
                      aspect.natalTarget === selectedBodyId;

                    return (
                      <line
                        key={aspect.id}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke={getAspectColor(aspect.harmony)}
                        strokeWidth={hasSelection && isRelated ? 1.7 : 1}
                        strokeDasharray={aspect.type === 'sextile' ? '4 3' : undefined}
                        opacity={isRelated ? (hasSelection ? 0.92 : 0.6) : 0.1}
                        style={{ transition: 'opacity 160ms ease' }}
                      >
                        <title>
                          {t.transitWord} {BODY_NAMES[lang][aspect.transitBody]}{' '}
                          {ASPECT_NAMES[lang][aspect.type]} {t.natalWord}{' '}
                          {BODY_NAMES[lang][aspect.natalTarget]} (Orb: {aspect.orb.toFixed(2)}°)
                        </title>
                      </line>
                    );
                  })}
            </g>

            {/* Natal Gezegenler */}
            <g>
              {placedPlanets.map(({ planet, exactAngleDeg, displayAngleDeg, displayRadius }) => {
                const rimPt = polarToCartesian(R_ZODIAC_INNER, exactAngleDeg);
                const tickPt = polarToCartesian(R_ZODIAC_INNER - 6, exactAngleDeg);
                const nodePt = polarToCartesian(displayRadius, displayAngleDeg);
                const isSelected = selectedBodyId === planet.id;
                const bodyLabel = BODY_NAMES[lang][planet.id];
                const posLabel = formatZodiacLocalized(planet, lang);

                const isConnected = effectiveShowTransits
                  ? selectedTransitBodyId !== null &&
                    selectedTransitAspects.some((a) => a.natalTarget === planet.id)
                  : selectedBodyId !== null &&
                    selectedNatalAspects.some(
                      (a) => a.bodyA === planet.id || a.bodyB === planet.id
                    );

                const dimmed = hasSelection && !isSelected && !isConnected;

                return (
                  <g
                    key={planet.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${t.natalWord} ${bodyLabel}: ${posLabel}`}
                    onClick={() => {
                      onSelectTransitBody(null);
                      onSelectBody(isSelected ? null : planet.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectTransitBody(null);
                        onSelectBody(isSelected ? null : planet.id);
                      }
                    }}
                    style={{
                      cursor: 'pointer',
                      opacity: dimmed ? 0.35 : 1,
                      transition: 'opacity 160ms ease',
                    }}
                  >
                    <line
                      x1={rimPt.x}
                      y1={rimPt.y}
                      x2={tickPt.x}
                      y2={tickPt.y}
                      stroke={isSelected ? 'var(--accent-primary)' : 'var(--accent-brass)'}
                      strokeWidth={isSelected ? 1.8 : 1.1}
                    />
                    <line
                      x1={tickPt.x}
                      y1={tickPt.y}
                      x2={nodePt.x}
                      y2={nodePt.y}
                      stroke="var(--border-hairline)"
                      strokeWidth="0.75"
                    />
                    <circle
                      cx={nodePt.x}
                      cy={nodePt.y}
                      r={isSelected ? 14 : 12.5}
                      fill={isSelected ? 'var(--accent-primary)' : 'var(--bg-surface)'}
                      stroke={isSelected ? 'var(--accent-primary)' : 'var(--border-strong)'}
                      strokeWidth={isSelected ? 1.5 : 1}
                    />
                    <text
                      x={nodePt.x}
                      y={nodePt.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSelected ? 'var(--accent-primary-contrast)' : 'var(--text-primary)'}
                      fontSize="13"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      {planet.symbol}
                    </text>
                    {planet.isRetrograde && planet.id !== 'northNode' && (
                      <text
                        x={nodePt.x + 10.5}
                        y={nodePt.y + 8.5}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="var(--aspect-challenging)"
                        fontSize="8"
                        fontWeight="600"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        R
                      </text>
                    )}
                    <title>
                      {t.natalWord} {bodyLabel} — {posLabel}
                      {planet.house ? ` (${formatHouseShort(planet.house, lang)})` : ''}
                      {planet.isRetrograde ? ` · ${t.retroWord}` : ''}
                    </title>
                  </g>
                );
              })}
            </g>

            {/* Transit Gezegenleri */}
            {effectiveShowTransits && (
              <g>
                {placedTransits.map(({ planet, exactAngleDeg, displayAngleDeg, displayRadius }) => {
                  const rimPt = polarToCartesian(R_OUTER, exactAngleDeg);
                  const tickPt = polarToCartesian(R_OUTER + 6, exactAngleDeg);
                  const nodePt = polarToCartesian(displayRadius, displayAngleDeg);
                  const isSelected = selectedTransitBodyId === planet.id;
                  const bodyLabel = BODY_NAMES[lang][planet.id];
                  const posLabel = formatZodiacLocalized(planet, lang);
                  const isConnected =
                    selectedBodyId !== null &&
                    visibleTransitAspects.some(
                      (a) => a.transitBody === planet.id && a.natalTarget === selectedBodyId
                    );
                  const dimmed = hasSelection && !isSelected && !isConnected;

                  return (
                    <g
                      key={`transit-${planet.id}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${t.transitWord} ${bodyLabel}: ${posLabel}`}
                      onClick={() => {
                        onSelectBody(null);
                        onSelectTransitBody(isSelected ? null : planet.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectBody(null);
                          onSelectTransitBody(isSelected ? null : planet.id);
                        }
                      }}
                      style={{
                        cursor: 'pointer',
                        opacity: dimmed ? 0.35 : 1,
                        transition: 'opacity 160ms ease',
                      }}
                    >
                      <line
                        x1={rimPt.x}
                        y1={rimPt.y}
                        x2={tickPt.x}
                        y2={tickPt.y}
                        stroke="var(--accent-primary)"
                        strokeWidth={isSelected ? 1.8 : 1.1}
                      />
                      <line
                        x1={tickPt.x}
                        y1={tickPt.y}
                        x2={nodePt.x}
                        y2={nodePt.y}
                        stroke="var(--border-hairline)"
                        strokeWidth="0.75"
                      />
                      <circle
                        cx={nodePt.x}
                        cy={nodePt.y}
                        r={isSelected ? 13 : 11.5}
                        fill={isSelected ? 'var(--accent-primary)' : 'var(--accent-primary-soft)'}
                        stroke="var(--accent-primary)"
                        strokeWidth={isSelected ? 1.5 : 1}
                      />
                      <text
                        x={nodePt.x}
                        y={nodePt.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={
                          isSelected ? 'var(--accent-primary-contrast)' : 'var(--accent-primary)'
                        }
                        fontSize="12"
                        style={{ fontFamily: 'var(--font-sans)' }}
                      >
                        {planet.symbol}
                      </text>
                      <title>
                        {t.transitWord} {bodyLabel} — {posLabel}
                        {planet.house
                          ? ` (${t.natalWord} ${formatHouseShort(planet.house, lang)})`
                          : ''}
                        {planet.isRetrograde ? ` · ${t.retroWord}` : ''}
                      </title>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>

        {/* Seçili gezegen odak bandı */}
        <div className="pt-3 border-t border-[var(--border-hairline)] min-h-[54px] flex items-center justify-between gap-4">
          {selectedTransitPlanet && effectiveShowTransits ? (
            <div className="text-sm">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-medium text-[var(--accent-primary)]">
                  {t.transitWord} {selectedTransitPlanet.symbol}{' '}
                  {BODY_NAMES[lang][selectedTransitPlanet.id]}
                </span>
                <span className="text-[var(--text-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-data text-[var(--text-primary)]">
                  {formatZodiacLocalized(selectedTransitPlanet, lang)}
                </span>
                {selectedTransitPlanet.house && (
                  <>
                    <span className="text-[var(--text-muted)]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {t.natalWord} {formatHouseShort(selectedTransitPlanet.house, lang)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {selectedTransitAspects.length > 0
                  ? `${t.transitAspectCount(selectedTransitAspects.length)}: ${selectedTransitAspects
                      .slice(0, 4)
                      .map(
                        (a) =>
                          `${ASPECT_NAMES[lang][a.type]} ${BODY_NAMES[lang][a.natalTarget]} (${a.orb.toFixed(1)}°)`
                      )
                      .join(' · ')}`
                  : t.noTransitAspect}
              </p>
            </div>
          ) : selectedNatalPlanet ? (
            <div className="text-sm">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-medium text-[var(--text-primary)]">
                  {t.natalWord} {selectedNatalPlanet.symbol}{' '}
                  {BODY_NAMES[lang][selectedNatalPlanet.id]}
                </span>
                <span className="text-[var(--text-muted)]" aria-hidden="true">
                  ·
                </span>
                <span className="font-data text-[var(--text-primary)]">
                  {formatZodiacLocalized(selectedNatalPlanet, lang)}
                </span>
                {selectedNatalPlanet.house && (
                  <>
                    <span className="text-[var(--text-muted)]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {formatHouseShort(selectedNatalPlanet.house, lang)}
                    </span>
                  </>
                )}
                {selectedNatalPlanet.isRetrograde && (
                  <>
                    <span className="text-[var(--text-muted)]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[var(--aspect-challenging)] text-xs font-medium">
                      {t.retroWord}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {selectedNatalAspects.length > 0
                  ? `${t.natalAspectCount(selectedNatalAspects.length)}: ${selectedNatalAspects
                      .slice(0, 4)
                      .map((a) => {
                        const otherId = a.bodyA === selectedNatalPlanet.id ? a.bodyB : a.bodyA;
                        return `${ASPECT_NAMES[lang][a.type]} ${BODY_NAMES[lang][otherId]}`;
                      })
                      .join(' · ')}`
                  : t.noNatalAspect}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">
              {effectiveShowTransits ? t.hintTransit : t.hintNatal}
            </p>
          )}

          {hasSelection && (
            <button
              type="button"
              onClick={() => {
                onSelectBody(null);
                onSelectTransitBody(null);
              }}
              className="text-xs font-medium text-[var(--accent-primary)] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.clearBtn}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
