import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { AspectHarmony, BodyId, HouseSystemId } from './astro/config';
import {
  type BirthInput,
  calculateNatalChart,
  calculateTransits,
} from './astro/engine';
import { BigThreeSection } from './components/BigThreeSection';
import { BirthForm } from './components/BirthForm';
import { ChartTables } from './components/ChartTables';
import { NatalChartWheel } from './components/NatalChartWheel';
import { TransitSection } from './components/TransitSection';
import { DEFAULT_LOCATION } from './data/cities';
import { type Lang, UI_COPY } from './i18n/translations';

const DEFAULT_BIRTH_INPUT: BirthInput = {
  date: '1992-05-15',
  time: '14:30',
  timeUnknown: false,
  location: DEFAULT_LOCATION,
  houseSystem: 'placidus',
  manualOffsetMinutes: null,
};

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentTimeString(): string {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function shiftDateString(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const ny = dt.getUTCFullYear();
  const nm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(dt.getUTCDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

function getInitialLang(): Lang {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('lang')?.toLowerCase();
  if (raw === 'en') return 'en';
  return 'tr';
}

export interface AppProps {
  /** Sayfa içine (shadow DOM) gömülü çalışırken dışarıdan verilen dil */
  initialLang?: Lang;
  /** true: WordPress sayfasının içinde gömülü çalışıyor (başlık/altbilgi gizli, belge başlığına dokunulmaz) */
  inline?: boolean;
}

export default function App({ initialLang, inline = false }: AppProps = {}) {
  const isEmbed = useMemo(() => {
    if (inline) return true;
    const params = new URLSearchParams(window.location.search);
    return params.get('embed') === '1';
  }, [inline]);

  const [lang, setLang] = useState<Lang>(() => initialLang ?? getInitialLang());
  const [birthInput, setBirthInput] = useState<BirthInput>(DEFAULT_BIRTH_INPUT);
  const [hasCalculated, setHasCalculated] = useState(false);
  const [selectedBodyId, setSelectedBodyId] = useState<BodyId | null>(null);
  const [selectedTransitBodyId, setSelectedTransitBodyId] = useState<BodyId | null>(null);
  const [aspectFilter, setAspectFilter] = useState<'all' | AspectHarmony>('all');
  const [showTransitsOnWheel, setShowTransitsOnWheel] = useState(false);

  const [transitDate, setTransitDate] = useState<string>(getTodayDateString);
  const [transitTime, setTransitTime] = useState<string>(getCurrentTimeString);

  const rootRef = useRef<HTMLDivElement>(null);
  const copy = UI_COPY[lang];

  const chart = useMemo(() => calculateNatalChart(birthInput), [birthInput]);

  const transits = useMemo(
    () =>
      calculateTransits(
        chart,
        transitDate,
        transitTime,
        birthInput.location.timeZone
      ),
    [chart, transitDate, transitTime, birthInput.location.timeZone]
  );

  // Aktif dili HTML belgesiyle senkronize et
  useEffect(() => {
    if (inline) return;
    document.documentElement.lang = lang;
    document.title = copy.docTitle;
  }, [inline, lang, copy.docTitle]);

  // Shadow DOM içinde de çalışan id araması
  function findById(id: string): HTMLElement | null {
    const root = rootRef.current?.getRootNode() as Document | ShadowRoot | undefined;
    return root?.getElementById?.(id) ?? document.getElementById(id);
  }

  // ?embed=1 modunda WordPress üst sayfasına otomatik yükseklik bildirimi
  useEffect(() => {
    if (!isEmbed || inline || !rootRef.current) return;

    let rafId = 0;
    const notifyHeight = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!rootRef.current) return;
        const height = Math.ceil(rootRef.current.getBoundingClientRect().height);
        window.parent.postMessage(
          { type: 'tabirly-astro-height', height },
          '*'
        );
      });
    };

    notifyHeight();
    const observer = new ResizeObserver(notifyHeight);
    observer.observe(rootRef.current);
    window.addEventListener('resize', notifyHeight);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', notifyHeight);
    };
  }, [
    isEmbed,
    lang,
    hasCalculated,
    chart,
    transits,
    selectedBodyId,
    selectedTransitBodyId,
    aspectFilter,
    showTransitsOnWheel,
  ]);

  function handleSubmit(nextInput: BirthInput) {
    setBirthInput(nextInput);
    setHasCalculated(true);
    setSelectedBodyId(null);
    setSelectedTransitBodyId(null);
  }

  function handleHouseSystemChange(houseSystem: HouseSystemId) {
    setBirthInput((prev) => ({ ...prev, houseSystem }));
  }

  function handleReset() {
    setBirthInput(DEFAULT_BIRTH_INPUT);
    setHasCalculated(false);
    setSelectedBodyId(null);
    setSelectedTransitBodyId(null);
    setAspectFilter('all');
    setShowTransitsOnWheel(false);
    setTransitDate(getTodayDateString());
    setTransitTime(getCurrentTimeString());
    const formSection = findById('hesaplayici');
    formSection?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleToggleTransitsFromSection() {
    setShowTransitsOnWheel((prev) => {
      const next = !prev;
      if (next) {
        const wheelSection = findById('hesaplayici');
        wheelSection?.scrollIntoView({ behavior: 'smooth' });
      }
      return next;
    });
  }

  return (
    <div ref={rootRef} className={`${inline ? '' : 'min-h-screen '}bg-[var(--bg-page)] text-[var(--text-primary)]`}>
      {!isEmbed && (
        <header className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            <a
              href="#hesaplayici"
              className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0"
            >
              {copy.brand}
            </a>

            {hasCalculated && (
              <nav
                aria-label="Navigation"
                className="hidden md:flex items-center gap-6 text-sm text-[var(--text-secondary)]"
              >
                <a
                  href="#hesaplayici"
                  className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  {copy.nav.calculator}
                </a>
                <a
                  href="#yorumlar"
                  className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  {copy.nav.readings}
                </a>
                <a
                  href="#gezegenler"
                  className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  {copy.nav.planets}
                </a>
                <a
                  href="#acilar"
                  className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  {copy.nav.aspects}
                </a>
                <a
                  href="#transitler"
                  className="hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  {copy.nav.transits}
                </a>
              </nav>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.nav.reset}
            </button>
          </div>
        </header>
      )}

      <main
        className={`max-w-[1200px] mx-auto px-4 sm:px-6 ${
          isEmbed ? 'py-4 sm:py-5' : 'py-8 sm:py-10'
        } space-y-10`}
      >
        <section
          id="hesaplayici"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          <div className="lg:col-span-5 flex flex-col">
            <BirthForm
              lang={lang}
              onLangChange={setLang}
              hideLangSwitch={inline}
              value={birthInput}
              resolvedTime={chart.resolvedTime}
              onSubmit={handleSubmit}
              onHouseSystemChange={handleHouseSystemChange}
            />
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <NatalChartWheel
              lang={lang}
              chart={chart}
              transits={transits}
              isSample={!hasCalculated}
              showTransits={showTransitsOnWheel}
              onToggleTransits={setShowTransitsOnWheel}
              selectedBodyId={selectedBodyId}
              onSelectBody={setSelectedBodyId}
              selectedTransitBodyId={selectedTransitBodyId}
              onSelectTransitBody={setSelectedTransitBodyId}
              aspectFilter={aspectFilter}
            />
          </div>
        </section>

        {hasCalculated && (
          <>
            <BigThreeSection lang={lang} chart={chart} />

            <ChartTables
              lang={lang}
              chart={chart}
              selectedBodyId={selectedBodyId}
              onSelectBody={setSelectedBodyId}
              aspectFilter={aspectFilter}
              onAspectFilterChange={setAspectFilter}
            />

            <TransitSection
              lang={lang}
              transits={transits}
              transitDate={transitDate}
              transitTime={transitTime}
              onTransitDateChange={setTransitDate}
              onTransitTimeChange={setTransitTime}
              onResetToToday={() => {
                setTransitDate(getTodayDateString());
                setTransitTime(getCurrentTimeString());
              }}
              onShiftDays={(days) => setTransitDate((prev) => shiftDateString(prev, days))}
              selectedTransitBodyId={selectedTransitBodyId}
              onSelectTransitBody={(id) => {
                setSelectedTransitBodyId(id);
                if (id) setShowTransitsOnWheel(true);
              }}
              showTransitsOnWheel={showTransitsOnWheel}
              onToggleTransitsOnWheel={handleToggleTransitsFromSection}
              aspectFilter={aspectFilter}
              onAspectFilterChange={setAspectFilter}
            />
          </>
        )}
      </main>

      {!isEmbed && (
        <footer className="border-t border-[var(--border-hairline)] mt-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <span>{copy.footer.left}</span>
            <span>{copy.footer.right}</span>
          </div>
        </footer>
      )}
    </div>
  );
}
