'use client';

import { useState } from 'react';
import { withBase } from '@/lib/paths';

export function PhotoCompare({
  realSrc,
  pixelSrc,
  alt,
  labels,
  initial = 'pixel',
  priority = false,
  caption,
}: {
  realSrc: string;
  pixelSrc: string;
  alt: string;
  labels: { real: string; pixel: string };
  initial?: 'real' | 'pixel';
  priority?: boolean;
  caption?: string;
}) {
  const [mode, setMode] = useState<'real' | 'pixel'>(initial);
  const src = mode === 'real' ? realSrc : pixelSrc;

  return (
    <figure className="m-0">
      <div className="pixel-window overflow-hidden">
        <div className="pixel-window-bar justify-between">
          <span className="flex items-center gap-1.5">
            <span className="pixel-window-dot bg-pink" />
            <span className="pixel-window-dot bg-sky" />
            <span className="pixel-window-dot bg-mint" />
            <span className="ml-1">DESK.IMG</span>
          </span>
          <span className="flex gap-1" role="group" aria-label="photo mode">
            <button
              type="button"
              onClick={() => setMode('pixel')}
              aria-pressed={mode === 'pixel'}
              className={`border-2 border-ink px-1.5 py-0.5 font-pixel text-[11px] leading-none ${
                mode === 'pixel' ? 'bg-ink text-cream' : 'bg-cream text-ink hover:bg-paper'
              }`}
            >
              {labels.pixel}
            </button>
            <button
              type="button"
              onClick={() => setMode('real')}
              aria-pressed={mode === 'real'}
              className={`border-2 border-ink px-1.5 py-0.5 font-pixel text-[11px] leading-none ${
                mode === 'real' ? 'bg-ink text-cream' : 'bg-cream text-ink hover:bg-paper'
              }`}
            >
              {labels.real}
            </button>
          </span>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden bg-paper-deep">
          <img
            key={mode}
            src={withBase(src)}
            alt={alt}
            width={1536}
            height={864}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className={`h-full w-full object-cover ${mode === 'pixel' ? 'pixelated' : ''}`}
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-2 font-pixel text-xs text-ink-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
