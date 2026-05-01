import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { allPages, getPageBySlug, SITE_URL, type PageData } from '@/lib/pages';

export const dynamic = 'force-static';
export const revalidate = false;

export async function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const page = getPageBySlug(params.slug);
  if (!page) return {};
  return {
    title: page.metaTitle.replace(' | Tidy', ''),
    description: page.metaDescription,
    alternates: { canonical: `${SITE_URL}/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE_URL}/${page.slug}`,
      type: 'website'
    }
  };
}

export default function LandingPage({ params }: { params: { slug: string } }) {
  const page = getPageBySlug(params.slug);
  if (!page) return notFound();

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.metaTitle.replace(' | Tidy', ''),
    description: page.metaDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: 'Tidy Home Concierge LLC',
      url: SITE_URL,
      areaServed: {
        '@type': 'City',
        name: page.location,
        address: { '@type': 'PostalAddress', addressLocality: page.location, addressRegion: 'FL', postalCode: page.zipCodes[0] }
      }
    },
    url: `${SITE_URL}/${page.slug}`
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1 bg-tidy-yellow" />
        <div className="mx-auto max-w-5xl px-6 pt-16 md:pt-24 pb-12">
          <div className="text-tidy-blue text-sm font-semibold tracking-widest mb-4">
            {page.location.toUpperCase()} · {page.zipCodes.join(' / ')}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight lowercase leading-[0.95]">
            {page.headline}
          </h1>
          <p className="text-xl md:text-2xl text-muted mt-6 max-w-2xl">{page.subheadline}</p>
          <div className="flex flex-wrap gap-3 mt-10">
            <Link
              href={page.primaryCTAUrl}
              className="bg-tidy-yellow text-navy font-bold px-8 py-4 rounded-md hover:opacity-90 transition"
            >
              {page.primaryCTA}
            </Link>
            <Link
              href={page.secondaryCTAUrl}
              className="border border-tidy-blue text-tidy-blue font-semibold px-8 py-4 rounded-md hover:bg-tidy-blue/10 transition"
            >
              {page.secondaryCTA}
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-ink/40 border-y border-slate/20">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-3">
            {page.benefits.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-lg">
                <span className="text-tidy-yellow mt-1">▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY HERE */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-tidy-blue text-sm font-semibold tracking-widest mb-3">WHY TIDY IN {page.location.toUpperCase()}</h2>
        <p className="text-2xl leading-relaxed">{page.whyTidyHere}</p>
        <p className="text-lg text-muted mt-6">{page.localRelevance}</p>
      </section>

      {/* MID CTA */}
      <section className="bg-tidy-blue/10 border-y border-tidy-blue/30">
        <div className="mx-auto max-w-5xl px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-tidy-blue text-sm font-semibold tracking-widest mb-1">$50 OFF YOUR FIRST MONTH</div>
            <p className="text-2xl font-semibold">Set it once. We handle the rest.</p>
          </div>
          <Link
            href={page.primaryCTAUrl}
            className="bg-tidy-yellow text-navy font-bold px-8 py-4 rounded-md hover:opacity-90 transition whitespace-nowrap"
          >
            {page.primaryCTA}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-tidy-blue text-sm font-semibold tracking-widest mb-6">QUESTIONS</h2>
        <div className="space-y-6">
          {page.faq.map((f, i) => (
            <div key={i} className="border-l-2 border-tidy-yellow pl-5">
              <h3 className="text-xl font-semibold mb-2">{f.q}</h3>
              <p className="text-lg text-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="bg-ink/40 border-t border-slate/20">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="text-tidy-blue text-sm font-semibold tracking-widest mb-6">EXPLORE MORE</h2>
          <ul className="grid md:grid-cols-2 gap-3">
            {page.internalLinks.map((link, i) => (
              <li key={i}>
                <Link
                  href={link.url}
                  className="block rounded-md border border-slate/30 px-4 py-3 hover:border-tidy-blue hover:bg-tidy-blue/5 transition"
                >
                  → {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 lowercase">{page.headline}</h2>
        <p className="text-xl text-muted mb-10">$50 off your first month. Cancel anytime.</p>
        <Link
          href={page.primaryCTAUrl}
          className="inline-block bg-tidy-yellow text-navy font-bold px-10 py-5 rounded-md text-lg hover:opacity-90 transition"
        >
          {page.primaryCTA}
        </Link>
      </section>

      <footer className="border-t border-slate/20 py-8 text-center text-muted text-sm">
        Tidy Home Concierge LLC · Pinecrest + Kendall + Palmetto Bay, FL · jointidy.co
      </footer>
    </main>
  );
}
