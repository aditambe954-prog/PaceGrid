import { useState, useEffect } from 'react';
import { ArrowUpRight, Check, Scale, X } from 'lucide-react';
import { BRAND_MAP } from '../data/brands';
import { ShoeSKU } from '../types/footwear';
import { ShoeImage } from './ShoeImage';

interface ShoeDetailModalProps {
  shoe: ShoeSKU | null;
  isCompared: boolean;
  onClose: () => void;
  onToggleCompare: (id: string) => void;
  onSelectBrand: (brandId: ShoeSKU['brandId']) => void;
}

export function ShoeDetailModal({
  shoe,
  isCompared,
  onClose,
  onToggleCompare,
  onSelectBrand,
}: ShoeDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<number>(8);
  const [angle, setAngle] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');

  useEffect(() => {
    if (!shoe) return;
    setSelectedSize(shoe.sizesUK.includes(8) ? 8 : shoe.sizesUK[0]);
    setAngle(0);
    setViewMode('photo');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shoe, onClose]);

  if (!shoe) return null;

  const brand = BRAND_MAP[shoe.brandId];
  const discount =
    shoe.mrpINR > shoe.priceINR
      ? Math.round(((shoe.mrpINR - shoe.priceINR) / shoe.mrpINR) * 100)
      : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${shoe.name} details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#111115] overflow-hidden max-h-[92dvh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Stage */}
        <div className="lg:col-span-6 bg-[#17171D] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <a
              href={`/brands/${shoe.brandId === 'redtape' ? 'red-tape' : shoe.brandId}`}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onSelectBrand(shoe.brandId);
                  onClose();
                }
              }}
              className="font-semibold uppercase text-[#CCFF00] hover:underline"
            >
              {brand.name} India Lineup
            </a>
            <span>{shoe.colorway}</span>
          </div>

          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#111115] flex items-center justify-center">
            <ShoeImage
              shoe={shoe}
              angle={angle}
              mode={viewMode}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-center"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-[#111115] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                    viewMode === 'photo' ? 'bg-[#CCFF00] text-[#050505]' : 'text-zinc-300'
                  }`}
                >
                  Studio Photo
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                    viewMode === 'blueprint' ? 'bg-[#CCFF00] text-[#050505]' : 'text-zinc-300'
                  }`}
                >
                  Spec Profile
                </button>
              </div>
              <span className="font-mono text-xs text-zinc-400 tabular-nums">{angle}°</span>
            </div>
            <input
              type="range"
              min={-15}
              max={15}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              aria-label="Inspect shoe rotation angle"
              className="w-full accent-[#CCFF00]"
            />
          </div>
        </div>

        {/* Right Purchase & Spec Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-zinc-400">
                  {shoe.category} · {shoe.pronation} · {shoe.indianClimate}
                </div>
                <h2 className="font-display text-3xl font-bold text-white leading-tight mt-1">
                  {shoe.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product modal"
                className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white shrink-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-mono text-2xl font-bold text-[#CCFF00] tabular-nums">
                ₹{shoe.priceINR.toLocaleString('en-IN')}
              </span>
              {discount > 0 && (
                <>
                  <span className="font-mono text-sm text-zinc-500 line-through tabular-nums">
                    ₹{shoe.mrpINR.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {discount}% off MRP
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed">{shoe.tagline}</p>

            {/* Telemetry Specs Grid */}
            <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/10 bg-[#18181E] p-3.5 text-center">
              <div>
                <div className="text-[11px] text-zinc-400">Weight</div>
                <div className="font-mono text-sm font-bold text-white tabular-nums">
                  {shoe.weightGrams}g
                </div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-400">Heel Drop</div>
                <div className="font-mono text-sm font-bold text-white tabular-nums">
                  {shoe.heelDropMm} mm
                </div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-400">Durability</div>
                <div className="font-mono text-sm font-bold text-white tabular-nums">
                  {shoe.durabilityScore}/10
                </div>
              </div>
            </div>

            {/* UK Sizes */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-400">
                Available India UK Sizes (Selected: UK {selectedSize})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {shoe.sizesUK.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums min-h-[36px] ${
                      selectedSize === sz
                        ? 'border-[#CCFF00] bg-[#CCFF00] text-[#050505]'
                        : 'border-white/15 bg-[#18181E] text-zinc-300 hover:border-white/35'
                    }`}
                  >
                    UK {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              <div className="space-y-1">
                <div className="font-semibold text-emerald-400">Strengths</div>
                {shoe.pros.map((p) => (
                  <div key={p} className="text-zinc-300">
                    + {p}
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="font-semibold text-amber-300">Trade-offs</div>
                {shoe.cons.map((c) => (
                  <div key={c} className="text-zinc-400">
                    – {c}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Actions & Outbound Indian Retailers */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => onToggleCompare(shoe.id)}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-lg border py-2.5 text-xs font-bold min-h-[42px] transition-colors ${
                isCompared
                  ? 'border-[#CCFF00] bg-[#CCFF00] text-[#050505]'
                  : 'border-white/20 bg-white/5 text-white hover:border-[#CCFF00]'
              }`}
            >
              {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              <span>{isCompared ? 'Added to Side-by-Side Comparison' : 'Add to 3-Way Compare'}</span>
            </button>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <a
                href={shoe.retailers.amazon}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#CCFF00] py-2.5 px-3 text-xs font-bold text-[#050505] hover:bg-[#d8ff33] min-h-[40px]"
              >
                <span>Amazon IN</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={shoe.retailers.flipkart}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#18181E] py-2.5 px-3 text-xs font-semibold text-white hover:border-[#CCFF00] min-h-[40px]"
              >
                <span>Flipkart</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={shoe.retailers.myntra}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#18181E] py-2.5 px-3 text-xs font-semibold text-white hover:border-[#CCFF00] min-h-[40px]"
              >
                <span>Myntra</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={shoe.retailers.official}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#18181E] py-2.5 px-3 text-xs font-semibold text-white hover:border-[#CCFF00] min-h-[40px]"
              >
                <span>{brand.name} D2C</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
