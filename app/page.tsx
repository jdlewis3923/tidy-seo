import Link from 'next/link';
import { allPages } from '@/lib/pages';

export default function Home() {
  const cleaning = allPages.filter((p) => p.serviceCategory === 'cleaning');
  const lawn = allPages.filter((p) => p.serviceCategory === 'lawn');
  const detail = allPages.filter((p) => p.serviceCategory === 'detail');

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <div className="border-l-4 border-tidy-yellow pl-6 mb-16">
        <p className="text-tidy-blue text-sm font-semibold tracking-widest mb-3">TIDY · MIAMI</p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">More life, less chores.</h1>
        <p className="text-xl text-muted mt-4">
          House. Lawn. Car. One subscription. Same Pro every visit.
        </p>
      </div>

      <Section title="House Cleaning" pages={cleaning} />
      <Section title="Lawn Care" pages={lawn} />
      <Section title="Car Detailing" pages={detail} />
    </main>
  );
}

function Section({ title, pages }: { title: string; pages: { slug: string; headline: string; location: string }[] }) {
  if (!pages.length) return null;
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-tidy-blue mb-4">{title}</h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {pages.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/${p.slug}`}
              className="block rounded-lg border border-slate/30 bg-ink/40 p-4 hover:border-tidy-blue transition"
            >
              <div className="text-sm text-muted">{p.location}</div>
              <div className="text-lg font-semibold mt-1 lowercase">{p.headline}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
