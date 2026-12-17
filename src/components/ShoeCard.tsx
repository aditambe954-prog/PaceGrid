import { ArrowUpRight, Check, Scale } from 'lucide-react';
import { BRAND_MAP } from '../data/brands';
import { BrandThemeTokens, ShoeSKU } from '../types/footwear';
import { ShoeImage } from './ShoeImage';

interface ShoeCardProps {
  shoe: ShoeSKU;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  onInspect: (shoe: ShoeSKU) => void;
  themeOverride?: BrandThemeTokens;
}

export function ShoeCard({
  shoe,
  isCompared,
  onToggleCompare,
  onInspect,
  themeOverride,
}: ShoeCardProps) {
  const brand = BRAND_MAP[shoe.brandId];
  const isLight = themeOverride ? !themeOverride.isDark : false;

  const cardBg = themeOverride ? themeOverride.surfaceBg : '#111115';
  const stageBg = themeOverride ? themeOverride.surfaceAltBg : '#17171D';
  const textPrimary = themeOverride ? themeOverride.textPrimary : '#F4F4F6';
  const textMuted = themeOverride ? themeOverride.textMuted : '#A1A1AA';
  const borderCol = themeOverride ? themeOverride.borderSubtle : 'rgba(255,255,255,0.1)';
  const accentBg = themeOverride ? themeOverride.accentBg : '#CCFF00';
  const accentText = themeOverride ? themeOverride.accentText : '#050505';

  const discountPct =
    shoe.mrpINR > shoe.priceINR
      ? Math.round(((shoe.mrpINR - shoe.priceINR) / shoe.mrpINR) * 100)
      : 0;

  return (
    <article
      style={{
        backgroundColor: cardBg,
        borderColor: borderCol,
        color: textPrimary,
      }}
      className="group flex flex-col justify-between rounded-xl border transition-transform duration-200 hover:-translate-y-0.5 overflow-hidden"
    >
      {/* Visual Stage (65% visual anchor with real brand photography) */}
      <button
        type="button"
        onClick={() => onInspect(shoe)}
        style={{ backgroundColor: stageBg }}
        className="relative w-full aspect-[4/3] rounded-t-xl flex flex-col justify-between text-left overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
        aria-label={`Inspect ${shoe.name}`}
      >
        <ShoeImage
          shoe={shoe}
          className="absolute inset-0 h-full w-full"
          imgClassName="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/10 to-black/80"
        />

        <div className="relative z-10 flex items-center justify-between p-4 text-xs text-zinc-100">
          <span className="font-semibold tracking-wide uppercase">
            {brand.name} · {shoe.category}
          </span>
          <span className="font-mono tabular-nums">{shoe.weightGrams}g</span>
        </div>

        <div className="relative z-10 flex items-center justify-between p-4 text-xs text-zinc-200">
          <span className="truncate pr-2">{shoe.colorway}</span>
          <span className="font-mono tabular-nums shrink-0">{shoe.heelDropMm}mm drop</span>
        </div>
      </button>

      {/* Metadata & Action Strip */}
      <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
        <div>
          <h3 className="text-base font-semibold leading-snug tracking-tight line-clamp-1">
            <button
              type="button"
              onClick={() => onInspect(shoe)}
              className="text-left hover:underline focus-visible:outline-none"
            >
              {shoe.name}
            </button>
          </h3>
          <p className="mt-1 text-xs line-clamp-2" style={{ color: textMuted }}>
            {shoe.cushioningTech} · {shoe.pronation}
          </p>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-2 border-t" style={{ borderColor: borderCol }}>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-base font-semibold tabular-nums">
              ₹{shoe.priceINR.toLocaleString('en-IN')}
            </span>
            {discountPct > 0 && (
              <span className="font-mono text-xs line-through tabular-nums" style={{ color: textMuted }}>
                ₹{shoe.mrpINR.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          {discountPct > 0 && (
            <span
              className="font-mono text-xs font-medium tabular-nums"
              style={{ color: themeOverride ? themeOverride.accentHighlightText : '#CCFF00' }}
            >
              Save {discountPct}%
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleCompare(shoe.id)}
            aria-pressed={isCompared}
            style={
              isCompared
                ? { backgroundColor: accentBg, color: accentText, borderColor: accentBg }
                : { borderColor: borderCol, color: textPrimary }
            }
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors min-h-[44px] sm:min-h-[40px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
            <span>{isCompared ? 'Added' : 'Compare'}</span>
          </button>

          <a
            href={shoe.retailers.amazon}
            target="_blank"
            rel="noopener noreferrer sponsored"
            aria-label={`Buy ${brand.name} ${shoe.name} on Amazon India`}
            style={{
              backgroundColor: isLight ? '#0F172A' : 'rgba(255,255,255,0.08)',
              color: '#FFFFFF',
            }}
            className="inline-flex items-center justify-center gap-1 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-opacity min-h-[44px] sm:min-h-[40px] hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
          >
            <span>Shop</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
