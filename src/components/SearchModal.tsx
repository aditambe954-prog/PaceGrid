import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { BRANDS, BRAND_MAP } from '../data/brands';
import { SHOES } from '../data/shoes';
import { BrandId, ShoeSKU } from '../types/footwear';
import { getBrandAccurateShoeImage } from './ShoeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBrand: (id: BrandId) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectBrand,
  onInspectShoe,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const matchedBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return BRANDS.slice(0, 5);
    return BRANDS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.tierLabel.toLowerCase().includes(q) ||
        b.signatureTech.some((t) => t.name.toLowerCase().includes(q))
    );
  }, [query]);

  const matchedShoes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOES.slice(0, 6);
    return SHOES.filter((s) =>
      `${s.name} ${s.brandId} ${s.category} ${s.cushioningTech} ${s.indianClimate}`
        .toLowerCase()
        .includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Predictive footwear search"
      className="fixed inset-0 z-50 flex items-end sm:items-start justify-center bg-black/80 p-0 sm:p-4 sm:pt-20 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-t-2xl sm:rounded-2xl border border-white/15 bg-[#111115] overflow-hidden shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="w-5 h-5 text-[#CCFF00] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brands, models, foams (ZoomX, GEL, NITRO)..."
            aria-label="Search brands and shoes"
            className="flex-1 bg-transparent text-base sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none min-h-[40px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[72dvh] sm:max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {matchedBrands.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-400 px-1">Matching Brands</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedBrands.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      onSelectBrand(b.id);
                      onClose();
                    }}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#18181E] px-3 py-2.5 text-left hover:border-[#CCFF00]/60 transition-colors min-h-[56px]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={b.heroImage}
                        alt={`${b.name} footwear thumbnail`}
                        width={56}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-10 w-14 rounded-md object-cover shrink-0 bg-[#111115]"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate">{b.name}</div>
                        <div className="text-[11px] text-zinc-400 truncate">{b.priceRangeLabel}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-400 px-1">
              Matching Models ({matchedShoes.length})
            </div>
            {matchedShoes.length === 0 ? (
              <p className="px-1 py-4 text-xs text-zinc-400">
                No models matched &quot;{query}&quot;. Try searching &quot;Running&quot;, &quot;Asics&quot;, &quot;Campus&quot;, or &quot;Nubuck&quot;.
              </p>
            ) : (
              <div className="space-y-1.5">
                {matchedShoes.map((shoe) => (
                  <button
                    key={shoe.id}
                    type="button"
                    onClick={() => {
                      onInspectShoe(shoe);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#18181E] px-3 py-2.5 text-left hover:border-[#CCFF00]/60 transition-colors min-h-[56px]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={getBrandAccurateShoeImage(shoe)}
                        alt={`${BRAND_MAP[shoe.brandId].name} ${shoe.name}`}
                        width={56}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-10 w-14 rounded-md object-cover shrink-0 bg-[#111115]"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">{shoe.name}</div>
                        <div className="text-xs text-zinc-400 truncate">
                          {BRAND_MAP[shoe.brandId].name} · {shoe.category} · {shoe.cushioningTech}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-bold text-[#CCFF00] tabular-nums ml-2 shrink-0">
                      ₹{shoe.priceINR.toLocaleString('en-IN')}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
