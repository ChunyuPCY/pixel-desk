'use client';

import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { HardwareDevice } from '@/data/hardware/adept';
import { getMessages, type Locale } from '@/i18n';
import { withBase } from '@/lib/paths';
import { PartPreview } from './part-preview';

const HardwareScene = lazy(() => import('./hardware-scene'));

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void; resetKey: number },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  componentDidUpdate(prevProps: { resetKey: number }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export function HardwareViewer({ device, locale }: { device: HardwareDevice; locale: Locale }) {
  const t = getMessages(locale);
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [mounted, setMounted] = useState(false);
  const [explode, setExplode] = useState(72);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [autoRotate, setAutoRotate] = useState(false);
  const [error, setError] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    setWebgl(detectWebGL());
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (webgl !== true || reducedMotion || mounted) return;
    const node = containerRef.current;
    if (!node || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [webgl, reducedMotion, mounted]);

  const canUse3d = webgl === true && !reducedMotion && !error;
  const showScene = canUse3d && mounted;

  const selected = useMemo(
    () => device.parts.find((part) => part.id === selectedPart) ?? null,
    [device.parts, selectedPart],
  );

  const visibleParts = useMemo(
    () =>
      activeGroup === 'all'
        ? device.parts
        : device.parts.filter((part) => part.group === activeGroup),
    [activeGroup, device.parts],
  );

  const groupLabel = (groupId: string) =>
    device.groups.find((group) => group.id === groupId)?.label[locale] ?? groupId;

  const handleSelect = useCallback((id: string | null) => {
    setSelectedPart(id);
  }, []);

  const handleRetry = () => {
    setError(false);
    setResetKey((key) => key + 1);
    setMounted(true);
  };

  const loadNow = () => {
    if (webgl) setMounted(true);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0">
        <div className="pixel-window overflow-hidden">
          <div className="pixel-window-bar justify-between">
            <span className="flex items-center gap-1.5">
              <span className="pixel-window-dot bg-pink" />
              <span className="pixel-window-dot bg-sky" />
              <span className="pixel-window-dot bg-mint" />
              <span className="ml-1">{device.name.toUpperCase()}.GLB</span>
            </span>
            <span className="font-pixel text-[11px] text-ink/70">{t['lab.viewerTitle']}</span>
          </div>

          <div
            ref={containerRef}
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#e9e1cf] sm:aspect-[16/10]"
          >
            {showScene ? (
              <SceneErrorBoundary
                resetKey={resetKey}
                onError={() => {
                  setError(true);
                }}
              >
                <Suspense
                  fallback={
                    <div className="absolute inset-0 flex items-center justify-center bg-paper-deep">
                      <span className="pixel-tag animate-pulse bg-cream">{t['lab.loading']}</span>
                    </div>
                  }
                >
                  <HardwareScene
                    device={device}
                    explode={(explode / 100) * 0.8}
                    selectedPart={selectedPart}
                    activeGroup={activeGroup}
                    autoRotate={autoRotate && !reducedMotion}
                    onSelect={handleSelect}
                  />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src={withBase(device.model.poster)}
                  alt={`${device.name} ${t['lab.posterAlt']}`}
                  className="pixelated h-full w-full object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}

            {/* Poster overlay with manual load button before the viewer enters the viewport */}
            {canUse3d && !mounted ? (
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 bg-gradient-to-t from-ink/75 to-transparent p-4 pt-10 text-center">
                <button type="button" onClick={loadNow} className="pixel-btn pixel-btn-pink">
                  ▶ {t['lab.load3d']}
                </button>
                <span className="font-pixel text-[11px] text-cream/85">{t['lab.load3dHint']}</span>
              </div>
            ) : null}

            {showScene ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2">
                <span className="border-2 border-ink bg-cream/95 px-2 py-1 font-pixel text-[10px] leading-tight shadow-pixel-sm">
                  {t['lab.clickHint']}
                </span>
                <span className="hidden border-2 border-ink bg-butter px-2 py-1 font-latin-pixel text-[10px] leading-tight sm:inline-block">
                  EXPLODE {explode}%
                </span>
              </div>
            ) : null}
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-3 border-t-2 border-ink bg-cream p-4">
            {!canUse3d ? (
              <div className="border-2 border-dashed border-ink bg-butter/50 p-3">
                <p className="font-pixel text-sm">
                  {error ? t['lab.webglError'] : t['lab.fallbackTitle']}
                </p>
                <p className="mt-1 text-sm text-ink-soft">{t['lab.fallbackHint']}</p>
                {error ? (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="pixel-btn pixel-btn-sm mt-3"
                  >
                    {t['lab.retry']} ↻
                  </button>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label htmlFor="explode-range" className="shrink-0 font-pixel text-xs">
                {t['lab.explode']}
              </label>
              <input
                id="explode-range"
                type="range"
                min={0}
                max={100}
                step={1}
                value={explode}
                onChange={(event) => setExplode(Number(event.target.value))}
                disabled={!canUse3d}
                className="h-2 w-full flex-1 cursor-pointer accent-[#e4554d] disabled:cursor-not-allowed disabled:opacity-50"
                aria-valuetext={`${explode}%`}
              />
              <span className="w-12 shrink-0 text-right font-latin-pixel text-sm">{explode}%</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setExplode(100)}
                disabled={!canUse3d}
                className="pixel-btn pixel-btn-sm pixel-btn-pink"
              >
                {t['lab.explodeAll']}
              </button>
              <button
                type="button"
                onClick={() => setExplode(0)}
                disabled={!canUse3d}
                className="pixel-btn pixel-btn-sm"
              >
                {t['lab.assemble']}
              </button>
              <button
                type="button"
                onClick={() => setAutoRotate((value) => !value)}
                disabled={!canUse3d}
                aria-pressed={autoRotate}
                className={`pixel-btn pixel-btn-sm ${autoRotate ? 'pixel-btn-ink' : ''}`}
              >
                ↻ {t['lab.autoRotate']} {autoRotate ? 'ON' : 'OFF'}
              </button>
              {canUse3d && !mounted ? (
                <button
                  type="button"
                  onClick={loadNow}
                  className="pixel-btn pixel-btn-sm pixel-btn-tomato"
                >
                  {t['lab.load3d']}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Parts sidebar */}
      <aside className="flex min-w-0 flex-col gap-4">
        <div className="pixel-panel-sm bg-cream p-4">
          <p className="font-latin-pixel text-[11px] tracking-widest text-ink-muted">PARTS</p>
          <h3 className="mt-1 font-pixel text-lg">{t['lab.parts']}</h3>

          <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={t['lab.groups']}>
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              aria-pressed={activeGroup === 'all'}
              className={`pixel-tag cursor-pointer ${
                activeGroup === 'all' ? 'bg-ink text-cream' : 'bg-cream hover:bg-butter'
              }`}
            >
              {t['lab.groupAll']}
            </button>
            {device.groups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                aria-pressed={activeGroup === group.id}
                className={`pixel-tag cursor-pointer ${
                  activeGroup === group.id ? 'bg-ink text-cream' : 'bg-cream hover:bg-butter'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 border border-ink"
                  style={{ backgroundColor: group.color }}
                />
                {group.label[locale]}
              </button>
            ))}
          </div>

          <ul className="mt-4 flex flex-col gap-1.5">
            {visibleParts.map((part) => {
              const isActive = selectedPart === part.id;
              const group = device.groups.find((item) => item.id === part.group);
              return (
                <li key={part.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedPart(isActive ? null : part.id)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center gap-2 border-2 px-2 py-1.5 text-left font-pixel text-xs leading-snug transition-colors ${
                      isActive
                        ? 'border-ink bg-ink text-cream'
                        : 'border-ink/25 bg-paper-soft text-ink hover:border-ink hover:bg-butter/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 shrink-0 border-2 border-ink"
                      style={{ backgroundColor: group?.color ?? '#e4554d' }}
                    />
                    <span className="min-w-0 flex-1">{part.label[locale]}</span>
                    <span aria-hidden="true" className="font-latin-pixel text-[10px] opacity-60">
                      {isActive ? '●' : '○'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pixel-panel-sm bg-cream p-4">
          {selected ? (
            <PartPreview
              part={selected}
              groupLabel={groupLabel(selected.group)}
              locale={locale}
              onClear={() => setSelectedPart(null)}
            />
          ) : (
            <div className="text-sm text-ink-soft">
              <p className="flex items-center gap-2 font-pixel text-sm text-ink">
                <span aria-hidden="true" className="inline-block h-3 w-3 bg-sky shadow-pixel-sm" />
                {t['lab.selected']}
              </p>
              <p className="mt-2">{t['lab.clickHint']}</p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
