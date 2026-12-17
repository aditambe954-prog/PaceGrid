import { MouseEvent, useMemo } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Scale } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blog';
import { BRAND_MAP } from '../data/brands';
import { SHOE_MAP } from '../data/shoes';
import { BrandId, ShoeSKU } from '../types/footwear';
import { getBlogPath, getBrandPath } from '../utils/seo';
import { Breadcrumbs } from './Breadcrumbs';
import { ShoeCard } from './ShoeCard';

interface BlogViewProps {
  activeArticleId: string | null;
  compareIds: string[];
  onSelectArticle: (id: string | null) => void;
  onToggleCompare: (id: string) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  onLaunchComparePreset: (ids: string[]) => void;
  onNavigateHome: () => void;
  onSelectBrand: (brandId: BrandId) => void;
  onNavigateCatalog: () => void;
  onNavigateGaitFinder: () => void;
}

export function BlogView({
  activeArticleId,
  compareIds,
  onSelectArticle,
  onToggleCompare,
  onInspectShoe,
  onLaunchComparePreset,
  onNavigateHome,
  onSelectBrand,
  onNavigateCatalog,
  onNavigateGaitFinder,
}: BlogViewProps) {
  const activeArticle = useMemo(
    () => BLOG_ARTICLES.find((a) => a.id === activeArticleId || a.slug === activeArticleId) || null,
    [activeArticleId]
  );

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  if (activeArticle) {
    const featuredShoes = activeArticle.featuredShoeIds
      .map((id) => SHOE_MAP[id])
      .filter(Boolean);
    const otherArticles = BLOG_ARTICLES.filter((a) => a.id !== activeArticle.id);
    const mentionedBrandIds = Array.from(new Set(featuredShoes.map((s) => s.brandId)));
    const isWideCover = activeArticle.coverImage.includes('nike-alphafly-volt-running-shoe');

    return (
      <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/', onNavigate: onNavigateHome },
            { label: 'Blog', href: '/blog', onNavigate: () => onSelectArticle(null) },
            { label: activeArticle.category },
          ]}
        />

        {/* Back & Article Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <a
            href="/blog"
            onClick={(e) =>
              handleLink(e, () => {
                onSelectArticle(null);
              })
            }
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 hover:text-[#CCFF00] transition-colors min-h-[36px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Footwear Buying Guides</span>
          </a>

          <div className="text-xs text-zinc-400">
            {activeArticle.category} · {activeArticle.readTime} · {activeArticle.publishedDate}
          </div>
        </div>

        {/* Article Header & Hero Photography */}
        <article className="space-y-10">
          <header className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-semibold text-[#CCFF00]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.02]">
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
              {activeArticle.subtitle}
            </p>

            <div className="pt-2 text-xs text-zinc-400">
              By <span className="font-semibold text-white">{activeArticle.author}</span> ·{' '}
              {activeArticle.authorRole}
            </div>
          </header>

          <div className="rounded-2xl border border-white/10 bg-[#111115] overflow-hidden aspect-[16/9] max-h-[520px] w-full">
            <img
              src={activeArticle.coverImage}
              alt={activeArticle.coverAlt}
              width={isWideCover ? 960 : 800}
              height={isWideCover ? 536 : 598}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* 2-Column Editorial Reader Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sidebar: Chapter Index, Quick Compare CTA & Internal Brand Links */}
            <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#111115] p-6 space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Questions Answered In This Guide
                </div>
                <nav aria-label="Article sections" className="space-y-2.5">
                  {activeArticle.sections.map((sec) => (
                    <a
                      key={sec.heading}
                      href={`#${sec.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      className="block text-xs sm:text-sm text-zinc-300 hover:text-[#CCFF00] transition-colors leading-snug"
                    >
                      {sec.heading}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111115] p-6 space-y-3">
                <div className="text-xs font-semibold text-[#CCFF00]">
                  Compare Shoes From This Article
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Stack the top three models analyzed in this guide side-by-side on weight, heel drop, and live India prices.
                </p>
                <a
                  href="/compare"
                  onClick={(e) =>
                    handleLink(e, () => onLaunchComparePreset(activeArticle.featuredShoeIds.slice(0, 3)))
                  }
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#CCFF00] px-4 py-2.5 text-xs font-bold text-[#050505] hover:bg-[#d8ff33] transition-colors min-h-[40px]"
                >
                  <Scale className="w-4 h-4" />
                  <span>Compare Top 3 Mentioned</span>
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111115] p-6 space-y-3">
                <div className="text-xs font-semibold text-zinc-300">
                  Explore Referenced Brands &amp; Tools
                </div>
                <div className="flex flex-col gap-2 text-xs">
                  {mentionedBrandIds.map((bId) => (
                    <a
                      key={bId}
                      href={getBrandPath(bId)}
                      onClick={(e) => handleLink(e, () => onSelectBrand(bId))}
                      className="text-zinc-300 hover:text-[#CCFF00] hover:underline"
                    >
                      {BRAND_MAP[bId].name} India Showcase &amp; Prices →
                    </a>
                  ))}
                  <a
                    href="/gait-finder"
                    onClick={(e) => handleLink(e, onNavigateGaitFinder)}
                    className="text-zinc-300 hover:text-[#CCFF00] hover:underline"
                  >
                    Match Shoes With 60-Second Gait Finder →
                  </a>
                  <a
                    href="/catalog"
                    onClick={(e) => handleLink(e, onNavigateCatalog)}
                    className="text-zinc-300 hover:text-[#CCFF00] hover:underline"
                  >
                    Browse All 80 Models in India Catalog →
                  </a>
                </div>
              </div>
            </aside>

            {/* Long-Form Prose Column (Optimal 65-72ch Measure) */}
            <div className="lg:col-span-8 space-y-10 max-w-[72ch]">
              <p className="text-base sm:text-lg text-zinc-100 leading-[1.75] font-medium">
                {activeArticle.intro}
              </p>

              {activeArticle.sections.map((section) => {
                const anchorId = section.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                return (
                  <section key={section.heading} id={anchorId} className="space-y-4 scroll-mt-20">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className="text-[15px] sm:text-base text-zinc-300 leading-[1.78]"
                        >
                          {para}
                        </p>
                      ))}
                    </div>

                    {section.keyTakeaway && (
                      <div className="rounded-xl border border-white/15 bg-[#111115] p-5 space-y-1.5 mt-4">
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#CCFF00]">
                          Key Takeaway
                        </div>
                        <p className="text-sm text-zinc-100 leading-relaxed">
                          {section.keyTakeaway}
                        </p>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        </article>

        {/* Shoes Referenced in This Guide */}
        <section
          aria-labelledby="referenced-shoes-heading"
          className="pt-8 border-t border-white/10 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs text-zinc-400">Tested Models · Direct Spec Access</p>
              <h2
                id="referenced-shoes-heading"
                className="font-display text-3xl font-bold text-white tracking-tight"
              >
                Shoes Featured in This Article
              </h2>
            </div>
            <a
              href="/compare"
              onClick={(e) =>
                handleLink(e, () => onLaunchComparePreset(activeArticle.featuredShoeIds.slice(0, 3)))
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CCFF00] hover:underline"
            >
              <span>Open Side-by-Side Comparison</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredShoes.map((shoe) => (
              <ShoeCard
                key={shoe.id}
                shoe={shoe}
                isCompared={compareIds.includes(shoe.id)}
                onToggleCompare={onToggleCompare}
                onInspect={onInspectShoe}
              />
            ))}
          </div>
        </section>

        {/* Continue Reading */}
        <section className="pt-8 border-t border-white/10 space-y-5">
          <h2 className="font-display text-2xl font-bold text-white">Continue Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {otherArticles.map((art) => {
              const isWide = art.coverImage.includes('nike-alphafly-volt-running-shoe');
              return (
                <a
                  key={art.id}
                  href={getBlogPath(art.id)}
                  onClick={(e) => handleLink(e, () => onSelectArticle(art.id))}
                  className="group rounded-2xl border border-white/10 bg-[#111115] p-5 text-left hover:border-[#CCFF00]/60 transition-colors flex flex-col sm:flex-row gap-4 items-center"
                >
                  <img
                    src={art.coverImage}
                    alt={art.coverAlt}
                    width={isWide ? 960 : 800}
                    height={isWide ? 536 : 598}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-28 w-full sm:w-36 rounded-xl object-cover shrink-0"
                  />
                  <div className="space-y-1.5">
                    <div className="text-xs text-zinc-400">
                      {art.category} · {art.readTime}
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#CCFF00] transition-colors leading-snug">
                      {art.title}
                    </h3>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  // Blog Index View
  return (
    <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/', onNavigate: onNavigateHome },
          { label: 'Footwear Blog' },
        ]}
      />

      <header className="space-y-2 max-w-2xl">
        <p className="text-xs text-[#CCFF00] font-medium">
          PaceGrid Journal · Long-Form Indian Footwear Guides
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Indian Running &amp; Footwear Buying Guides
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          In-depth reporting on marathon superfoams, sub-₹2,000 Indian value shoes, monsoon rubber grip, and biomechanics across local city roads.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {BLOG_ARTICLES.map((article) => {
          const href = getBlogPath(article.id);
          const isWide = article.coverImage.includes('nike-alphafly-volt-running-shoe');
          return (
            <article
              key={article.id}
              className="group rounded-2xl border border-white/10 bg-[#111115] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/25"
            >
              <div>
                <a
                  href={href}
                  onClick={(e) => handleLink(e, () => onSelectArticle(article.id))}
                  className="relative w-full aspect-[16/10] bg-[#17171D] overflow-hidden block text-left"
                >
                  <img
                    src={article.coverImage}
                    alt={article.coverAlt}
                    width={isWide ? 960 : 800}
                    height={isWide ? 536 : 598}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent"
                  />
                </a>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-semibold text-[#CCFF00]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    <a
                      href={href}
                      onClick={(e) => handleLink(e, () => onSelectArticle(article.id))}
                      className="text-left hover:text-[#CCFF00] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {article.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="text-xs text-zinc-400 truncate">{article.author}</div>
                <a
                  href={href}
                  onClick={(e) => handleLink(e, () => onSelectArticle(article.id))}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#CCFF00] hover:underline whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
