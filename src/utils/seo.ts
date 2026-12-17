import { BRAND_MAP } from '../data/brands';
import { BLOG_ARTICLES } from '../data/blog';
import { SHOES } from '../data/shoes';
import { AppView, BrandId, CatalogFilters, ShoeCategory } from '../types/footwear';

const DEFAULT_PUBLIC_ORIGIN =
  'https://ais-pre-4khhqjts3gojajxzuc4adb-945783250296.asia-northeast1.run.app';

export interface ParsedRoute {
  view: AppView;
  brandId: BrandId;
  articleId: string | null;
  catalogPartial?: Partial<CatalogFilters>;
  needsCanonicalReplace?: boolean;
  canonicalPath: string;
}

const BRAND_SLUG_MAP: Record<BrandId, string> = {
  nike: 'nike',
  adidas: 'adidas',
  puma: 'puma',
  reebok: 'reebok',
  skechers: 'skechers',
  asics: 'asics',
  campus: 'campus',
  redtape: 'red-tape',
  sparx: 'sparx',
  woodland: 'woodland',
};

const SLUG_TO_BRAND: Record<string, BrandId> = {
  nike: 'nike',
  adidas: 'adidas',
  puma: 'puma',
  reebok: 'reebok',
  skechers: 'skechers',
  asics: 'asics',
  campus: 'campus',
  'red-tape': 'redtape',
  redtape: 'redtape',
  sparx: 'sparx',
  woodland: 'woodland',
};

export function getBrandPath(brandId: BrandId): string {
  return `/brands/${BRAND_SLUG_MAP[brandId]}`;
}

export function getBlogPath(articleId?: string | null): string {
  if (!articleId) return '/blog';
  const article = BLOG_ARTICLES.find((a) => a.id === articleId || a.slug === articleId);
  return article ? `/blog/${article.slug}` : '/blog';
}

export function getViewPath(
  view: AppView,
  opts?: { brandId?: BrandId; articleId?: string | null; category?: ShoeCategory; budget?: CatalogFilters['budget'] }
): string {
  switch (view) {
    case 'home':
      return '/';
    case 'brand':
      return getBrandPath(opts?.brandId || 'nike');
    case 'catalog': {
      const params = new URLSearchParams();
      if (opts?.category) params.set('category', opts.category.toLowerCase());
      if (opts?.budget && opts.budget !== 'all') params.set('budget', opts.budget);
      const q = params.toString();
      return q ? `/catalog?${q}` : '/catalog';
    }
    case 'compare':
      return '/compare';
    case 'gait-finder':
      return '/gait-finder';
    case 'blog':
      return getBlogPath(opts?.articleId);
    default:
      return '/';
  }
}

export function parseRouteFromLocation(pathname: string, search: string): ParsedRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { view: 'home', brandId: 'nike', articleId: null, canonicalPath: '/' };
  }

  if (segments[0] === 'brands') {
    if (segments.length === 1) {
      return {
        view: 'brand',
        brandId: 'nike',
        articleId: null,
        canonicalPath: '/brands/nike',
        needsCanonicalReplace: true,
      };
    }
    if (segments.length === 2) {
      const rawSlug = segments[1].toLowerCase();
      const matched = SLUG_TO_BRAND[rawSlug];
      if (matched) {
        const canonicalPath = getBrandPath(matched);
        return {
          view: 'brand',
          brandId: matched,
          articleId: null,
          canonicalPath,
          needsCanonicalReplace: normalized !== canonicalPath,
        };
      }
    }
    return {
      view: 'not-found',
      brandId: 'nike',
      articleId: null,
      canonicalPath: normalized,
    };
  }

  if (segments[0] === 'catalog' && segments.length === 1) {
    const params = new URLSearchParams(search);
    const catParam = params.get('category')?.toLowerCase();
    const budgetParam = params.get('budget')?.toLowerCase();

    const categoryMap: Record<string, ShoeCategory> = {
      running: 'Running',
      training: 'Training',
      casual: 'Casual',
      outdoor: 'Outdoor',
      comfort: 'Comfort',
    };

    const budgetMap: Record<string, CatalogFilters['budget']> = {
      'under-2000': 'under-2000',
      '2000-5000': '2000-5000',
      '5000-10000': '5000-10000',
      '10000-plus': '10000-plus',
    };

    const catalogPartial: Partial<CatalogFilters> = {};
    if (catParam && categoryMap[catParam]) catalogPartial.category = categoryMap[catParam];
    if (budgetParam && budgetMap[budgetParam]) catalogPartial.budget = budgetMap[budgetParam];

    return {
      view: 'catalog',
      brandId: 'nike',
      articleId: null,
      catalogPartial,
      canonicalPath: '/catalog',
      needsCanonicalReplace: normalized !== '/catalog',
    };
  }

  if (segments[0] === 'compare' && segments.length === 1) {
    return {
      view: 'compare',
      brandId: 'nike',
      articleId: null,
      canonicalPath: '/compare',
      needsCanonicalReplace: normalized !== '/compare',
    };
  }

  if (segments[0] === 'gait-finder' && segments.length === 1) {
    return {
      view: 'gait-finder',
      brandId: 'nike',
      articleId: null,
      canonicalPath: '/gait-finder',
      needsCanonicalReplace: normalized !== '/gait-finder',
    };
  }

  if (segments[0] === 'blog') {
    if (segments.length === 1) {
      return {
        view: 'blog',
        brandId: 'nike',
        articleId: null,
        canonicalPath: '/blog',
        needsCanonicalReplace: normalized !== '/blog',
      };
    }
    if (segments.length === 2) {
      const slug = segments[1].toLowerCase();
      const found = BLOG_ARTICLES.find((a) => a.slug === slug || a.id === slug);
      if (found) {
        return {
          view: 'blog',
          brandId: 'nike',
          articleId: found.id,
          canonicalPath: `/blog/${found.slug}`,
          needsCanonicalReplace: normalized !== `/blog/${found.slug}`,
        };
      }
    }
    return {
      view: 'not-found',
      brandId: 'nike',
      articleId: null,
      canonicalPath: normalized,
    };
  }

  // Unknown path renders friendly 404 page
  return {
    view: 'not-found',
    brandId: 'nike',
    articleId: null,
    canonicalPath: normalized,
  };
}

interface PageMeta {
  title: string;
  description: string;
  robots: string;
  ogType: 'website' | 'article';
  image: string;
  canonicalPath: string;
  schema: Record<string, unknown>[];
}

const BRAND_SEO_COPY: Record<BrandId, { title: string; description: string }> = {
  nike: {
    title: 'Nike Sports Shoes in India: Prices & Reviews | PaceGrid',
    description:
      'Explore 8 Nike running, gym, and lifestyle shoes in India from ₹4,495. Compare ZoomX foam, Metcon stability, and live Amazon, Flipkart & Myntra prices.',
  },
  adidas: {
    title: 'Adidas Sports Shoes in India: Adizero & Grip | PaceGrid',
    description:
      'Browse 8 Adidas running, turf, and everyday shoes in India from ₹3,999. Compare Lightstrike Pro, Continental monsoon rubber, and official retailer links.',
  },
  puma: {
    title: 'Puma Sports Shoes in India: NITRO & Pricing | PaceGrid',
    description:
      'Discover 8 Puma NITRO running, training, and streetwear shoes in India from ₹2,799. Compare PUMAGRIP traction, heel drop, weight, and live India deals.',
  },
  reebok: {
    title: 'Reebok Gym & Training Shoes in India: Guide | PaceGrid',
    description:
      'Compare 8 Reebok CrossFit, HIIT, and classic court shoes in India from ₹2,499. Inspect Floatride foam, Nano X4 heel stability, and live marketplace links.',
  },
  skechers: {
    title: 'Skechers Walking & Arch Fit Shoes in India | PaceGrid',
    description:
      'Explore 8 Skechers Arch Fit, Go Walk, and Slip-ins shoes in India from ₹3,299. Built for flat arches, standing shifts, and plush morning walks.',
  },
  asics: {
    title: 'Asics Running & Marathon Shoes in India | PaceGrid',
    description:
      'Compare 8 Asics marathon, PureGEL, and 4D Guidance stability shoes in India from ₹4,999. Use our Kobe shock simulator and find your ideal road shoe.',
  },
  campus: {
    title: 'Campus Sports Shoes Under ₹2,000 in India | PaceGrid',
    description:
      'Explore 8 budget Campus running and walking shoes in India from ₹999. Compare Air Capsule heel cushioning, wide Indian forefoot fits, and daily value.',
  },
  redtape: {
    title: 'Red Tape Casual & Gym Sneakers in India | PaceGrid',
    description:
      'Browse 8 Red Tape smart-casual sneakers and athleisure trainers in India from ₹1,499. Compare memory foam comfort, clean PU uppers, and street prices.',
  },
  sparx: {
    title: 'Sparx Running & Walking Shoes Under ₹2,000 | PaceGrid',
    description:
      'Compare 8 durable Sparx sports and daily walking shoes in India from ₹799. Inspect Phylon-TPR traction built for rough Indian tracks and monsoon roads.',
  },
  woodland: {
    title: 'Woodland Trekking & Monsoon Boots in India | PaceGrid',
    description:
      'Explore 8 rugged Woodland trekking boots and trail shoes in India from ₹2,695. Inspect oiled nubuck uppers and 6mm monsoon grip lugs for trails.',
  },
};

const BLOG_SEO_COPY: Record<string, { title: string; description: string }> = {
  'carbon-plates-vs-superfoams-india': {
    title: 'Carbon Plates vs Superfoams on Indian Roads | PaceGrid',
    description:
      'Are ₹22,000 carbon marathon shoes worth it on Indian asphalt? Compare Pebax energy return, cost per km, and smart 2-shoe rotations before buying.',
  },
  'sub-2000-indian-shoe-blueprint': {
    title: 'Best Sports Shoes Under ₹2,000 in India | PaceGrid',
    description:
      'Campus, Sparx, and Red Tape tested under ₹2,000 in India. Compare Phylon Air Capsules, wide Indian forefoot fits, and when to upgrade to ₹4,500.',
  },
  'monsoon-asphalt-flat-arches-indian-guide': {
    title: 'Monsoon Grip & Flat Arch Shoe Guide India | PaceGrid',
    description:
      'Prevent wet-road slips and concrete knee pain in India. Compare Continental, PUMAGRIP, Asics 4D Guidance stability, and Woodland monsoon trail lugs.',
  },
};

export function getPageMeta(
  view: AppView,
  brandId: BrandId,
  articleId: string | null,
  origin: string,
  currentPathname = '/'
): PageMeta {
  const safeOrigin = origin || DEFAULT_PUBLIC_ORIGIN;

  if (view === 'not-found') {
    const cleanPath = currentPathname.replace(/\/+$/, '') || '/404';
    return {
      title: 'Page Not Found (404) — Sports Shoes India | PaceGrid',
      description:
        'The page you requested could not be found on PaceGrid. Explore our 80-model Indian sports shoe catalog, 10 brand showcases, comparison tool, and guides.',
      robots: 'noindex, follow',
      ogType: 'website',
      image: `${safeOrigin}/src/assets/images/nike-alphafly-volt-running-shoe.jpg`,
      canonicalPath: cleanPath,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: '404 Page Not Found | PaceGrid',
          url: `${safeOrigin}${cleanPath}`,
        },
      ],
    };
  }

  if (view === 'brand') {
    const brand = BRAND_MAP[brandId];
    const seo = BRAND_SEO_COPY[brandId];
    const path = getBrandPath(brandId);
    const brandShoes = SHOES.filter((s) => s.brandId === brandId);

    return {
      title: seo.title,
      description: seo.description,
      robots: 'index, follow',
      ogType: 'website',
      image: `${safeOrigin}${brand.heroImage}`,
      canonicalPath: path,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
            { '@type': 'ListItem', position: 2, name: `${brand.name} India`, item: `${safeOrigin}${path}` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: `${brand.name} Sports Shoes in India`,
          description: seo.description,
          numberOfItems: brandShoes.length,
          itemListElement: brandShoes.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Product',
              name: `${brand.name} ${s.name}`,
              description: s.tagline,
              brand: { '@type': 'Brand', name: brand.name },
              category: s.category,
              offers: {
                '@type': 'Offer',
                price: s.priceINR,
                priceCurrency: 'INR',
                availability: 'https://schema.org/InStock',
              },
            },
          })),
        },
      ],
    };
  }

  if (view === 'catalog') {
    return {
      title: 'Compare 80+ Sports Shoes in India by Price | PaceGrid',
      description:
        'Filter 80 sports shoes across 10 brands in India by running, gym, walking, UK size, ₹799–₹24,995 budget, and monsoon or summer road conditions.',
      robots: 'index, follow',
      ogType: 'website',
      image: `${safeOrigin}/src/assets/images/asics-road-running-blue-shoe.jpg`,
      canonicalPath: '/catalog',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
            { '@type': 'ListItem', position: 2, name: 'Footwear Catalog', item: `${safeOrigin}/catalog` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'India Sports Footwear Catalog',
          description: '80 sports shoes across 10 brands filterable by use case, rupee price, UK size, and Indian weather conditions.',
          url: `${safeOrigin}/catalog`,
        },
      ],
    };
  }

  if (view === 'compare') {
    return {
      title: 'Compare Sports Shoes Side-by-Side in India | PaceGrid',
      description:
        'Stack up to 3 sports shoes side-by-side on weight, heel drop, cushioning foam, monsoon traction, and live Amazon, Flipkart, and Myntra India prices.',
      robots: 'index, follow',
      ogType: 'website',
      image: `${safeOrigin}/src/assets/images/puma-deviate-nitro-running-shoe.jpg`,
      canonicalPath: '/compare',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
            { '@type': 'ListItem', position: 2, name: 'Compare Shoes', item: `${safeOrigin}/compare` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'PaceGrid 3-Way Footwear Comparison Engine',
          applicationCategory: 'ShoppingApplication',
          operatingSystem: 'All',
          url: `${safeOrigin}/compare`,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        },
      ],
    };
  }

  if (view === 'gait-finder') {
    return {
      title: 'Running Shoe & Gait Finder Quiz for India | PaceGrid',
      description:
        'Take our 60-second shoe finder quiz to match your foot arch, rupee budget, and Indian monsoon or summer roads to your top three sports shoe models.',
      robots: 'index, follow',
      ogType: 'website',
      image: `${safeOrigin}/src/assets/images/asics-gel-kayano-running-shoe.jpg`,
      canonicalPath: '/gait-finder',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
            { '@type': 'ListItem', position: 2, name: 'Gait Finder', item: `${safeOrigin}/gait-finder` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'PaceGrid Gait Finder & Indian Climate Shoe Match',
          applicationCategory: 'HealthApplication',
          operatingSystem: 'All',
          url: `${safeOrigin}/gait-finder`,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        },
      ],
    };
  }

  if (view === 'blog') {
    const article = articleId ? BLOG_ARTICLES.find((a) => a.id === articleId || a.slug === articleId) : null;
    if (article) {
      const seo = BLOG_SEO_COPY[article.slug] || {
        title: `${article.title.slice(0, 48)} | PaceGrid`,
        description: article.subtitle.slice(0, 158),
      };
      const path = `/blog/${article.slug}`;
      return {
        title: seo.title,
        description: seo.description,
        robots: 'index, follow',
        ogType: 'article',
        image: `${safeOrigin}${article.coverImage}`,
        canonicalPath: path,
        schema: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${safeOrigin}/blog` },
              { '@type': 'ListItem', position: 3, name: article.title, item: `${safeOrigin}${path}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: seo.description,
            image: `${safeOrigin}${article.coverImage}`,
            author: { '@type': 'Person', name: article.author },
            publisher: { '@type': 'Organization', name: 'PaceGrid' },
            datePublished: '2026-08-21',
            mainEntityOfPage: `${safeOrigin}${path}`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.sections.map((sec) => ({
              '@type': 'Question',
              name: sec.heading,
              acceptedAnswer: {
                '@type': 'Answer',
                text: sec.paragraphs[0],
              },
            })),
          },
        ],
      };
    }

    return {
      title: 'Indian Running & Footwear Buying Guides Blog | PaceGrid',
      description:
        'Read lab-tested footwear guides for India: carbon plates vs. superfoams, sub-₹2,000 Campus & Sparx reviews, and monsoon traction and flat-arch advice.',
      robots: 'index, follow',
      ogType: 'website',
      image: `${safeOrigin}/src/assets/images/campus-air-capsule-running-shoe.jpg`,
      canonicalPath: '/blog',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${safeOrigin}/` },
            { '@type': 'ListItem', position: 2, name: 'Footwear Blog', item: `${safeOrigin}/blog` },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'PaceGrid Footwear Journal',
          description: 'Long-form testing, biomechanics, and buyer guides for Indian runners and walkers.',
          url: `${safeOrigin}/blog`,
        },
      ],
    };
  }

  return {
    title: 'Sports Shoes in India: Compare Top 10 Brands | PaceGrid',
    description:
      'Compare 80+ sports shoes from Nike, Adidas, Puma, Asics, Skechers, Campus, Sparx & Woodland in India. Filter by rupee price, gait, and monsoon grip.',
    robots: 'index, follow',
    ogType: 'website',
    image: `${safeOrigin}/src/assets/images/nike-alphafly-volt-running-shoe.jpg`,
    canonicalPath: '/',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'PaceGrid',
        url: `${safeOrigin}/`,
        description:
          'India sports shoe brand showcase and 80-model comparison platform spanning Nike, Adidas, Puma, Reebok, Skechers, Asics, Campus, Red Tape, Sparx, and Woodland.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which sports shoe brand is best in India under ₹2,000?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Campus and Sparx lead the Indian under-₹2,000 category for daily running and walking, while Red Tape dominates smart-casual gym-to-office sneakers.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which running shoes offer the best monsoon wet-road grip in India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Adidas shoes with Continental rubber and Puma models featuring PUMAGRIP deliver the highest wet-asphalt braking traction during Indian monsoons, while Woodland 6mm lug boots lead off-road trails.',
            },
          },
          {
            '@type': 'Question',
            name: 'What running shoes are best for flat feet and concrete knees?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Runners with flat feet or overpronation benefit most from Asics 4D Guidance stability models such as the GEL-KAYANO 31, while daily walkers get podiatrist-contoured support from Skechers Arch Fit.',
            },
          },
        ],
      },
    ],
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageSEO(view: AppView, brandId: BrandId, articleId: string | null) {
  const origin = window.location.origin;
  const meta = getPageMeta(view, brandId, articleId, origin, window.location.pathname);
  const canonicalUrl = `${origin}${meta.canonicalPath}`;

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'robots', meta.robots);

  setMetaTag('property', 'og:type', meta.ogType);
  setMetaTag('property', 'og:site_name', 'PaceGrid');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', meta.image);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', meta.image);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const scriptId = 'pacegrid-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.schema);
}
