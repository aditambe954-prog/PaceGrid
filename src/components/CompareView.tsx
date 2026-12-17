import { MouseEvent, useState, useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Search, Trash2, X } from 'lucide-react';
import { BRAND_MAP } from '../data/brands';
import { SHOES, SHOE_MAP } from '../data/shoes';
import { ShoeCategory, ShoeSKU } from '../types/footwear';
import { Breadcrumbs } from './Breadcrumbs';
import { ShoeImage } from './ShoeImage';

interface CompareViewProps {
  compareIds: string[];
  onSetCompareIds: (ids: string[]) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onNavigateGaitFinder: () => void;
}

const PRESETS: { label: string; subtitle: string; ids: string[] }[] = [
  {
    label: 'Daily Road Runners',
    subtitle: '₹10k–₹14k',
    ids: ['nike-pegasus-41', 'adidas-adizero-sl2', 'asics-novablast-4'],
  },
  {
    label: 'Budget Champions',
    subtitle: 'Under ₹2,000',
    ids: ['campus-hurricane', 'sparx-sm-677', 'redtape-velocity-knit'],
  },
  {
    label: 'Carbon Supershoes',
    subtitle: 'Marathon Day',
    ids: ['nike-alphafly-3', 'adidas-adios-pro-3', 'asics-metaspeed-sky-paris'],
  },
  {
    label: 'Gym & CrossFit',
    subtitle: 'Stability Base',
    ids: ['nike-metcon-9', 'reebok-nano-x4', 'puma-fuse-3'],
  },
];

export function CompareView({
  compareIds,
  onSetCompareIds,
  onInspectShoe,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateGaitFinder,
}: CompareViewProps) {
  const [pickerSlot, setPickerSlot] = useState<number | null>(null);
  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerCategory, setPickerCategory] = useState<ShoeCategory | 'All'>('All');

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  const selectedShoes = useMemo(
    () => compareIds.map((id) => SHOE_MAP[id]).filter(Boolean).slice(0, 3),
    [compareIds]
  );

  const pickerResults = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return SHOES.filter((s) => {
      if (pickerCategory !== 'All' && s.category !== pickerCategory) return false;
      if (!q) return true;
      return `${s.name} ${s.brandId} ${s.cushioningTech} ${s.category}`.toLowerCase().includes(q);
    }).slice(0, 24);
  }, [pickerQuery, pickerCategory]);

  const handleAssignSlot = (shoeId: string) => {
    if (pickerSlot === null) return;
    const next = [...compareIds];
    if (next.includes(shoeId)) {
      setPickerSlot(null);
      return;
    }
    if (pickerSlot < next.length) {
      next[pickerSlot] = shoeId;
    } else if (next.length < 3) {
      next.push(shoeId);
    }
    onSetCompareIds(next);
    setPickerSlot(null);
    setPickerQuery('');
  };

  const handleRemoveSlot = (id: string) => {
    onSetCompareIds(compareIds.filter((x) => x !== id));
  };

  const lightestWeight =
    selectedShoes.length > 0 ? Math.min(...selectedShoes.map((s) => s.weightGrams)) : null;
  const lowestPrice =
    selectedShoes.length > 0 ? Math.min(...selectedShoes.map((s) => s.priceINR)) : null;

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/', onNavigate: onNavigateHome },
          { label: 'Side-by-Side Comparison' },
        ]}
      />

      {/* Header & Presets */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-400">
            Side-by-Side Telemetry · Up to 3 Shoes Simultaneously
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Compare Sports Shoes Side-by-Side in India
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onSetCompareIds(preset.ids)}
              className="rounded-lg border border-white/15 bg-[#111115] px-3.5 py-2 text-left hover:border-[#CCFF00]/60 transition-colors min-h-[40px]"
            >
              <span className="block text-xs font-semibold text-white whitespace-nowrap">
                {preset.label}
              </span>
              <span className="block text-[11px] text-zinc-400">{preset.subtitle}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3-Slot Comparison Grid (Horizontal snap-swipe on mobile, 3-col grid on desktop) */}
      <section aria-labelledby="compare-slots-heading" className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 id="compare-slots-heading" className="sr-only">
            Active 3-Model Footwear Comparison Matrix
          </h2>
          <p className="text-[11px] text-zinc-400 md:hidden">
            Swipe sideways to compare slots side-by-side →
          </p>
        </div>
        <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-5 pb-2 md:pb-0 md:grid-cols-3">
          {[0, 1, 2].map((slotIdx) => {
            const shoe = selectedShoes[slotIdx];
            if (!shoe) {
              return (
                <div
                  key={`empty-${slotIdx}`}
                  className="min-w-[82vw] sm:min-w-[340px] md:min-w-0 snap-center shrink-0 rounded-2xl border border-dashed border-white/20 bg-[#111115]/60 p-8 flex flex-col items-center justify-center text-center min-h-[280px] gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-white">Slot 0{slotIdx + 1} Empty</div>
                    <p className="text-xs text-zinc-400">
                      Pick any model from our 80-SKU Indian catalog
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPickerSlot(slotIdx)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#CCFF00] px-4 py-2.5 text-xs font-bold text-[#050505] min-h-[44px]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Shoe</span>
                  </button>
                </div>
              );
            }

            const brand = BRAND_MAP[shoe.brandId];
            const isBestPrice = shoe.priceINR === lowestPrice && selectedShoes.length > 1;
            const isLightest = shoe.weightGrams === lightestWeight && selectedShoes.length > 1;

            return (
              <article
                key={shoe.id}
                className="min-w-[82vw] sm:min-w-[340px] md:min-w-0 snap-center shrink-0 rounded-2xl border border-white/15 bg-[#111115] overflow-hidden flex flex-col justify-between"
              >
                {/* Top Visual & Remove / Swap */}
                <div className="bg-[#17171D] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                    <span className="font-semibold uppercase">
                      {brand.name} · {shoe.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPickerSlot(slotIdx)}
                        className="rounded border border-white/15 px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:bg-white/10 min-h-[30px]"
                      >
                        Swap
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(shoe.id)}
                        aria-label={`Remove ${shoe.name} from comparison`}
                        className="rounded border border-white/15 p-1.5 text-zinc-400 hover:text-red-400 hover:border-red-400/40 min-h-[30px]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectShoe(shoe)}
                    className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#0B0B0E] block"
                  >
                    <ShoeImage
                      shoe={shoe}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-[1.03]"
                    />
                  </button>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-white leading-tight">
                      {shoe.name}
                    </h3>
                    <div className="mt-1 flex items-baseline gap-2.5">
                      <span className="font-mono text-lg font-bold text-[#CCFF00] tabular-nums">
                        ₹{shoe.priceINR.toLocaleString('en-IN')}
                      </span>
                      {isBestPrice && (
                        <span className="text-[11px] font-semibold text-emerald-400">
                          Lowest Price in Trio
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Telemetry Rows */}
                <div className="p-5 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 pb-3 border-b border-white/10">
                    <div>
                      <div className="text-zinc-400">Weight</div>
                      <div className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                        {shoe.weightGrams}g{' '}
                        {isLightest && <span className="text-[#CCFF00] text-[11px]">· Lightest</span>}
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-400">Heel Drop</div>
                      <div className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                        {shoe.heelDropMm} mm
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-400">Pronation</div>
                      <div className="font-medium text-white mt-0.5">{shoe.pronation}</div>
                    </div>
                    <div>
                      <div className="text-zinc-400">Indian Climate</div>
                      <div className="font-medium text-white mt-0.5">{shoe.indianClimate}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-zinc-400 mb-1">Cushioning Foam &amp; Plate</div>
                    <div className="font-medium text-zinc-100">{shoe.cushioningTech}</div>
                  </div>

                  {/* Lab Score Bars */}
                  <div className="space-y-2.5 pt-1">
                    {[
                      { label: 'Durability', val: shoe.durabilityScore },
                      { label: 'Breathability', val: shoe.breathabilityScore },
                      { label: 'Surface Traction', val: shoe.tractionScore },
                    ].map((stat) => (
                      <div key={stat.label} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-zinc-400">{stat.label}</span>
                          <span className="font-mono text-white tabular-nums">{stat.val}/10</span>
                        </div>
                        <div className="h-1.5 w-full rounded-sm bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-[#CCFF00]"
                            style={{ width: `${stat.val * 10}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pros & Cons */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div>
                      <div className="text-emerald-400 font-semibold mb-1">Strengths</div>
                      <ul className="space-y-1 text-zinc-300">
                        {shoe.pros.map((p) => (
                          <li key={p}>+ {p}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-amber-300 font-semibold mb-1">Watch-outs</div>
                      <ul className="space-y-1 text-zinc-400">
                        {shoe.cons.map((c) => (
                          <li key={c}>– {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Retailer Links */}
                  <div className="pt-2 border-t border-white/10 space-y-2">
                    <div className="text-zinc-400">Check Live India Price</div>
                    <div className="grid grid-cols-3 gap-2">
                      <a
                        href={shoe.retailers.amazon}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#18181E] py-2 text-[11px] font-semibold text-white hover:border-[#CCFF00] min-h-[36px]"
                      >
                        <span>Amazon</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <a
                        href={shoe.retailers.flipkart}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#18181E] py-2 text-[11px] font-semibold text-white hover:border-[#CCFF00] min-h-[36px]"
                      >
                        <span>Flipkart</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <a
                        href={shoe.retailers.myntra}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-[#18181E] py-2 text-[11px] font-semibold text-white hover:border-[#CCFF00] min-h-[36px]"
                      >
                        <span>Myntra</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* AI Snippet Guide Box & Internal Links */}
      <section className="rounded-2xl border border-white/10 bg-[#111115] p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          How Should You Compare Sports Shoes Before Buying in India?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
          Match weight, heel drop (mm), outsole wet-road traction, and cushioning chemistry rather than relying on MRP discounts alone. Runners clocking over 20 km per week should prioritize outsole durability and pronation support, while gym lifters need low 4–7mm heel drops with firm stability.
        </p>
        <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-bold">
          <a
            href="/catalog"
            onClick={(e) => handleLink(e, onNavigateCatalog)}
            className="inline-flex items-center gap-1 text-[#CCFF00] hover:underline"
          >
            <span>Explore Full 80-SKU Footwear Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/gait-finder"
            onClick={(e) => handleLink(e, onNavigateGaitFinder)}
            className="inline-flex items-center gap-1 text-[#CCFF00] hover:underline"
          >
            <span>Match Shoes by Foot Arch in Gait Finder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Inline Picker Modal */}
      {pickerSlot !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Select a shoe to compare"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#111115] p-6 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-white">
                Select Model for Slot 0{pickerSlot + 1}
              </h2>
              <button
                type="button"
                onClick={() => setPickerSlot(null)}
                aria-label="Close picker"
                className="rounded-lg p-2 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="Type brand, shoe name, or foam..."
                  className="w-full rounded-lg border border-white/15 bg-[#18181E] pl-9 pr-3 py-2 text-base sm:text-sm text-white placeholder:text-zinc-500 focus:border-[#CCFF00] focus:outline-none min-h-[44px]"
                />
              </div>
              <select
                value={pickerCategory}
                onChange={(e) => setPickerCategory(e.target.value as ShoeCategory | 'All')}
                className="rounded-lg border border-white/15 bg-[#18181E] px-3 py-2 text-xs text-white min-h-[42px]"
              >
                <option value="All">All Categories</option>
                <option value="Running">Running</option>
                <option value="Training">Training</option>
                <option value="Casual">Casual</option>
                <option value="Outdoor">Outdoor</option>
                <option value="Comfort">Comfort</option>
              </select>
            </div>

            <div className="overflow-y-auto space-y-2 pr-1">
              {pickerResults.map((item) => {
                const already = compareIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={already}
                    onClick={() => handleAssignSlot(item.id)}
                    className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                      already
                        ? 'border-white/5 bg-white/5 opacity-45 cursor-not-allowed'
                        : 'border-white/10 bg-[#18181E] hover:border-[#CCFF00]/60'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{item.name}</div>
                      <div className="text-xs text-zinc-400">
                        {BRAND_MAP[item.brandId].name} · {item.category} · {item.cushioningTech}
                      </div>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <div className="font-mono text-sm font-bold text-[#CCFF00] tabular-nums">
                        ₹{item.priceINR.toLocaleString('en-IN')}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-400 tabular-nums">
                        {item.weightGrams}g
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
