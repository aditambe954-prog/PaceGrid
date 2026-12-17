import { MouseEvent, useState, useMemo } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Scale } from 'lucide-react';
import { BRAND_MAP } from '../data/brands';
import { SHOES } from '../data/shoes';
import { ShoeCategory, ShoeSKU } from '../types/footwear';
import { Breadcrumbs } from './Breadcrumbs';
import { ShoeImage } from './ShoeImage';

interface GaitFinderProps {
  onInspectShoe: (shoe: ShoeSKU) => void;
  onLaunchCompare: (ids: string[]) => void;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onOpenBlogArticle: (articleId: string | null) => void;
}

type GoalChoice = ShoeCategory;
type ArchChoice = 'neutral' | 'flat-overpronate' | 'high-arch';
type BudgetChoice = 'under-2000' | '2000-6000' | '6000-12000' | 'flagship';
type ClimateChoice = 'summer-heat' | 'monsoon-wet' | 'dusty-track' | 'city-asphalt';

export function GaitFinder({
  onInspectShoe,
  onLaunchCompare,
  onNavigateHome,
  onNavigateCatalog,
  onOpenBlogArticle,
}: GaitFinderProps) {
  const [step, setStep] = useState<number>(1);
  const [goal, setGoal] = useState<GoalChoice>('Running');
  const [arch, setArch] = useState<ArchChoice>('neutral');
  const [budget, setBudget] = useState<BudgetChoice>('2000-6000');
  const [climate, setClimate] = useState<ClimateChoice>('city-asphalt');
  const [showResults, setShowResults] = useState<boolean>(false);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  const recommendations = useMemo(() => {
    const scored = SHOES.map((shoe) => {
      let score = 0;

      if (shoe.category === goal) score += 45;
      else if (goal === 'Running' && shoe.category === 'Comfort') score += 15;
      else if (goal === 'Comfort' && shoe.category === 'Casual') score += 12;

      if (budget === 'under-2000') {
        score += shoe.priceINR <= 2100 ? 35 : -30;
      } else if (budget === '2000-6000') {
        if (shoe.priceINR >= 1800 && shoe.priceINR <= 6500) score += 35;
        else if (shoe.priceINR < 1800) score += 18;
        else score -= 20;
      } else if (budget === '6000-12000') {
        if (shoe.priceINR >= 5500 && shoe.priceINR <= 12500) score += 35;
        else if (shoe.priceINR < 5500) score += 15;
        else score -= 10;
      } else {
        score += shoe.priceINR >= 10000 ? 30 : 10;
      }

      if (arch === 'flat-overpronate') {
        if (shoe.pronation === 'Stability' || shoe.pronation === 'Motion Control') score += 22;
        else score += 4;
      } else if (arch === 'high-arch') {
        if (shoe.pronation === 'Neutral' && shoe.heelDropMm >= 8) score += 18;
      } else {
        if (shoe.pronation === 'Neutral') score += 12;
      }

      if (climate === 'summer-heat') {
        score += shoe.breathabilityScore * 2.2;
        if (shoe.indianClimate === 'Hot & Humid Mesh') score += 14;
      } else if (climate === 'monsoon-wet') {
        score += shoe.tractionScore * 2.4;
        if (shoe.indianClimate === 'Monsoon High-Grip' || shoe.indianClimate === 'Rocky Trail & Mud')
          score += 18;
      } else if (climate === 'dusty-track') {
        score += shoe.durabilityScore * 2.0;
        if (shoe.indianClimate === 'Dusty Track & Turf') score += 14;
      } else {
        if (shoe.indianClimate === 'All-Weather Asphalt') score += 12;
        score += shoe.durabilityScore;
      }

      return { shoe, score };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [goal, arch, budget, climate]);

  const restartQuiz = () => {
    setShowResults(false);
    setStep(1);
  };

  return (
    <main className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/', onNavigate: onNavigateHome },
          { label: 'Gait Finder Quiz' },
        ]}
      />

      <div className="space-y-2">
        <p className="text-xs text-[#CCFF00] font-medium">
          60-Second Deterministic Fit Engine
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Running Shoe &amp; Gait Finder for Indian Roads
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          Answer four quick questions covering your sport, foot arch, rupee budget, and local Indian weather surface to reveal your top three matched shoes.
        </p>
      </div>

      {!showResults ? (
        <section className="rounded-2xl border border-white/10 bg-[#111115] p-6 sm:p-8 space-y-6">
          {/* Progress indicator */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="text-xs font-mono text-zinc-400 tabular-nums">
              Step 0{step} of 04
            </div>
            <div className="flex gap-1.5 flex-1 max-w-xs">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`h-1.5 flex-1 rounded-sm ${
                    n <= step ? 'bg-[#CCFF00]' : 'bg-white/15'
                  }`}
                />
              ))}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-white">
                01. What will you wear these shoes for most?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {(
                  [
                    { id: 'Running', title: 'Road Running & 5K–42K', desc: 'Morning tarmac loops, tempo, marathon prep' },
                    { id: 'Training', title: 'Gym, CrossFit & HIIT', desc: 'Squats, deadlifts, sleds, indoor turf' },
                    { id: 'Comfort', title: 'Walking & All-Day Standing', desc: 'Park walks, travel, plantar relief' },
                    { id: 'Outdoor', title: 'Trekking & Monsoon Trails', desc: 'Western Ghats, rocky gravel, puddles' },
                    { id: 'Casual', title: 'Smart Casual & Streetwear', desc: 'Office commutes, campus, daily style' },
                  ] as { id: GoalChoice; title: string; desc: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setGoal(opt.id);
                      setStep(2);
                    }}
                    className={`rounded-xl border p-4 text-left transition-colors min-h-[92px] ${
                      goal === opt.id
                        ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                        : 'border-white/10 bg-[#18181E] hover:border-white/30'
                    }`}
                  >
                    <div className="text-sm font-bold text-white">{opt.title}</div>
                    <div className="mt-1 text-xs text-zinc-400">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-white">
                02. How does your foot arch strike the ground?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      id: 'neutral',
                      title: 'Neutral / Even Wear',
                      desc: 'Standard arch height; outsole wears evenly across the forefoot.',
                    },
                    {
                      id: 'flat-overpronate',
                      title: 'Flat Feet / Inward Roll',
                      desc: 'Ankles roll inward (overpronation); needs Stability or Guidance support.',
                    },
                    {
                      id: 'high-arch',
                      title: 'High Arch / Heavy Heel Strike',
                      desc: 'Needs softer max-cushion midsoles to absorb concrete impact.',
                    },
                  ] as { id: ArchChoice; title: string; desc: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setArch(opt.id);
                      setStep(3);
                    }}
                    className={`rounded-xl border p-5 text-left transition-colors ${
                      arch === opt.id
                        ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                        : 'border-white/10 bg-[#18181E] hover:border-white/30'
                    }`}
                  >
                    <div className="text-sm font-bold text-white">{opt.title}</div>
                    <div className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-white">
                03. Select your comfortable budget in ₹
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(
                  [
                    { id: 'under-2000', title: 'Under ₹2,000', desc: 'Campus, Sparx, Red Tape value leaders' },
                    { id: '2000-6000', title: '₹2,000 – ₹6,000', desc: 'Entry Nike/Adidas/Asics, Woodland & Skechers' },
                    { id: '6000-12000', title: '₹6,000 – ₹12,000', desc: 'NITRO, Pegasus, Nano, Arch Fit tier' },
                    { id: 'flagship', title: '₹12,000+ Flagships', desc: 'Carbon supershoes, Kayano 31, Ultraboost 5' },
                  ] as { id: BudgetChoice; title: string; desc: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setBudget(opt.id);
                      setStep(4);
                    }}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      budget === opt.id
                        ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                        : 'border-white/10 bg-[#18181E] hover:border-white/30'
                    }`}
                  >
                    <div className="font-mono text-base font-bold text-[#CCFF00] tabular-nums">
                      {opt.title}
                    </div>
                    <div className="mt-1 text-xs text-zinc-400">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-bold text-white">
                04. Pick your primary Indian weather &amp; surface
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      id: 'summer-heat',
                      title: '40°C+ Summer Heat & Coastal Humidity',
                      desc: 'Prioritizes open-cell engineered mesh and rapid sweat airflow.',
                    },
                    {
                      id: 'monsoon-wet',
                      title: 'Monsoon Rain, Wet Tarmac & Mud Trails',
                      desc: 'Prioritizes Continental / PUMAGRIP / deep lug wet-road braking.',
                    },
                    {
                      id: 'dusty-track',
                      title: 'Dusty Tracks, Gravel & Rough Footpaths',
                      desc: 'Prioritizes high-abrasion rubber longevity and stitched uppers.',
                    },
                    {
                      id: 'city-asphalt',
                      title: 'Concrete Roads, Treadmills & Indoor Floors',
                      desc: 'Balanced shock attenuation for hard urban pavements.',
                    },
                  ] as { id: ClimateChoice; title: string; desc: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setClimate(opt.id);
                      setShowResults(true);
                    }}
                    className={`rounded-xl border p-5 text-left transition-colors ${
                      climate === opt.id
                        ? 'border-[#CCFF00] bg-[#CCFF00]/10'
                        : 'border-white/10 bg-[#18181E] hover:border-white/30'
                    }`}
                  >
                    <div className="text-sm font-bold text-white">{opt.title}</div>
                    <div className="mt-1 text-xs text-zinc-400">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 disabled:opacity-40 min-h-[40px]"
            >
              Previous Step
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#CCFF00] px-4 py-2 text-xs font-bold text-[#050505] min-h-[40px]"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowResults(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#CCFF00] px-5 py-2 text-xs font-bold text-[#050505] min-h-[40px]"
              >
                <span>Reveal Top 3 Matches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          <div className="rounded-2xl border border-[#CCFF00]/40 bg-[#111115] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#CCFF00] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Your Top 3 Matched Shoes
                </h2>
                <p className="text-xs text-zinc-400">
                  Goal: {goal} · Arch: {arch} · Budget: {budget} · Climate: {climate}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onLaunchCompare(recommendations.map((r) => r.shoe.id))}
                className="inline-flex items-center gap-2 rounded-lg bg-[#CCFF00] px-4 py-2.5 text-xs font-bold text-[#050505] min-h-[40px]"
              >
                <Scale className="w-4 h-4" />
                <span>Compare All 3 Side-by-Side</span>
              </button>
              <button
                type="button"
                onClick={restartQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-zinc-300 hover:text-white min-h-[40px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recommendations.map(({ shoe }, idx) => (
              <article
                key={shoe.id}
                className="rounded-2xl border border-white/15 bg-[#111115] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#CCFF00]">
                      Match #0{idx + 1}
                    </span>
                    <span className="text-zinc-400">{BRAND_MAP[shoe.brandId].name}</span>
                  </div>

                  <div className="rounded-xl bg-[#17171D] aspect-[4/3] overflow-hidden">
                    <ShoeImage
                      shoe={shoe}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">{shoe.name}</h3>
                    <div className="font-mono text-base font-bold text-[#CCFF00] tabular-nums mt-0.5">
                      ₹{shoe.priceINR.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">{shoe.tagline}</p>

                  <div className="text-xs text-zinc-300 space-y-1 pt-2 border-t border-white/10">
                    <div>Foam: {shoe.cushioningTech}</div>
                    <div>Climate: {shoe.indianClimate}</div>
                    <div className="font-mono tabular-nums">
                      Specs: {shoe.weightGrams}g · {shoe.heelDropMm}mm drop
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectShoe(shoe)}
                  className="w-full rounded-lg border border-white/20 bg-white/5 py-2.5 text-xs font-semibold text-white hover:bg-[#CCFF00] hover:text-[#050505] hover:border-[#CCFF00] transition-colors min-h-[40px]"
                >
                  Inspect Full Specs &amp; Retailers
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* AI Snippet Arch Guide & Links */}
      <section className="rounded-2xl border border-white/10 bg-[#111115] p-6 sm:p-8 space-y-3">
        <h2 className="font-display text-2xl font-bold text-white">
          How Do You Know Your Arch Type for Running Shoes?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          Check a wet footprint on dry concrete: a full flat outline indicates flat feet requiring stability support, a thin curved band connects heel and forefoot on neutral feet, and an almost disconnected middle band shows high arches needing extra plush cushioning.
        </p>
        <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-bold">
          <a
            href="/blog/monsoon-asphalt-flat-arches-indian-guide"
            onClick={(e) => handleLink(e, () => onOpenBlogArticle('monsoon-asphalt-flat-arches-indian-guide'))}
            className="inline-flex items-center gap-1 text-[#CCFF00] hover:underline"
          >
            <span>Read Flat Arches &amp; Monsoon Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/catalog"
            onClick={(e) => handleLink(e, onNavigateCatalog)}
            className="inline-flex items-center gap-1 text-[#CCFF00] hover:underline"
          >
            <span>Browse All 80 Footwear Models</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </main>
  );
}
