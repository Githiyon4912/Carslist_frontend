import { Link } from 'react-router-dom';
import AppHeader from '../components/layout/AppHeader';
import CarCatalogCard from '../components/cars/CarCatalogCard';
import { useCars } from '../hooks/useCars';
import { useAuthStore } from '../store/authStore';
import { CardSkeleton } from '../components/ui/LoadingSkeleton';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&auto=format&fit=crop&q=85',
  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&auto=format&fit=crop&q=85',
  'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&auto=format&fit=crop&q=85',
];

const STEPS = [
  {
    step: '01',
    title: 'Tell us what matters',
    body: 'Budget, use case, fuel, safety — we weight each dimension to your answers.',
    icon: '🎯',
  },
  {
    step: '02',
    title: 'Watch the pool narrow',
    body: 'Live car previews update as you answer — proof the engine is working for you.',
    icon: '⚡',
  },
  {
    step: '03',
    title: 'Get confident picks',
    body: '3–4 matches with plain-English rationale — why this car, for you.',
    icon: '✓',
  },
];

export default function Landing() {
  const token = useAuthStore((s) => s.token);
  const { data, isLoading } = useCars({ limit: 12, sort: 'price-asc' });

  return (
    <div className="min-h-screen">
      <AppHeader />

      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA2KSIvPjwvZz48L3N2Zz4=')] opacity-40" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
              From confused to confident
            </p>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Your perfect car shortlist, explained.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-blue-100">
              Answer smart questions. We score every car in our database and return
              3–4 matches — each with a clear reason why it fits you.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/questionnaire"
                className="inline-flex items-center rounded-full bg-white px-8 py-3.5 text-base font-bold text-accent shadow-lg shadow-blue-900/30 transition hover:bg-blue-50"
              >
                Find my cars →
              </Link>
              {token ? (
                <>
                  <Link
                    to="/browse"
                    className="inline-flex items-center rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
                  >
                    Browse cars
                  </Link>
                  <Link
                    to="/profile"
                    className="inline-flex items-center rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
                  >
                    My account
                  </Link>
                </>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center rounded-full border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <img
                src={HERO_IMAGES[0]}
                alt="Sedan"
                className="col-span-2 h-48 w-full rounded-2xl object-cover shadow-2xl ring-2 ring-white/20"
              />
              <img
                src={HERO_IMAGES[1]}
                alt="SUV"
                className="h-36 w-full rounded-2xl object-cover shadow-xl ring-2 ring-white/20"
              />
              <img
                src={HERO_IMAGES[2]}
                alt="Sports car"
                className="h-36 w-full rounded-2xl object-cover shadow-xl ring-2 ring-white/20"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl glass px-5 py-4 shadow-xl">
              <p className="text-2xl font-bold text-accent">80+</p>
              <p className="text-sm text-ink-muted">cars scored for you</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured cars */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Explore inventory
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Popular cars in our database
            </h2>
            <p className="mt-2 max-w-lg text-sm text-ink-muted sm:text-base">
              Browse real models — or use our guided match finder for personalized picks.
            </p>
          </div>
          <Link
            to="/browse"
            className="shrink-0 rounded-xl border border-accent bg-accent-soft px-6 py-2.5 text-center text-sm font-bold text-accent hover:bg-accent hover:text-white sm:py-3"
          >
            Show more →
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data?.cars?.map((car) => (
              <CarCatalogCard key={car._id} car={car} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/browse"
            className="inline-flex rounded-xl bg-accent px-8 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/25"
          >
            Show all cars
          </Link>
        </div>
      </section>

      {/* Steps */}
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="grid gap-6 sm:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="card-shine rounded-2xl border border-border bg-surface-elevated p-6 transition-all"
            >
              <span className="text-3xl">{item.icon}</span>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-accent">
                Step {item.step}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>

        {/* CTA band */}
        <div className="mt-16 overflow-hidden rounded-3xl hero-gradient p-8 text-center text-white sm:p-12">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Ready to find your next car?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-blue-100">
            No endless browsing. Just 5–7 questions and a confident shortlist.
          </p>
          <Link
            to="/questionnaire"
            className="mt-8 inline-flex rounded-full bg-white px-10 py-3.5 font-bold text-accent shadow-lg transition hover:bg-blue-50"
          >
            Start now — it&apos;s free
          </Link>
        </div>
      </main>
    </div>
  );
}
