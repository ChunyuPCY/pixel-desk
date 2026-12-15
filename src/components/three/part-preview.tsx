import type { HardwarePart } from '@/data/hardware/adept';
import { getMessages, type Locale } from '@/i18n';

export function PartPreview({
  part,
  groupLabel,
  locale,
  onClear,
}: {
  part: HardwarePart;
  groupLabel: string;
  locale: Locale;
  onClear: () => void;
}) {
  const t = getMessages(locale);
  return (
    <div>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-latin-pixel text-[10px] tracking-widest text-ink-muted">
            {t['lab.selected']}
          </p>
          <h4 className="mt-1 font-pixel text-base leading-snug">{part.label[locale]}</h4>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="shrink-0 border-2 border-ink bg-paper px-1.5 py-0.5 font-pixel text-[11px] leading-none hover:bg-pink"
          aria-label={t['lab.clear']}
        >
          ✕
        </button>
      </div>
      <span className="pixel-tag mt-2 bg-sky">{groupLabel}</span>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{part.description[locale]}</p>
    </div>
  );
}
