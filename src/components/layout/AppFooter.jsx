import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const EXPLORE_LINKS = [
  { to: '/browse', label: 'Browse cars' },
  { to: '/questionnaire', label: 'Find my match' },
  { to: '/shortlist', label: 'My shortlist' },
];

export default function AppFooter() {
  const token = useAuthStore((s) => s.token);
  const year = new Date().getFullYear();

  const accountLinks = token
    ? [
        { to: '/profile', label: 'Profile' },
        { to: '/saved', label: 'Saved lists' },
      ]
    : [
        { to: '/login', label: 'Sign in' },
        { to: '/saved', label: 'Saved lists' },
      ];

  return (
    <footer className="mt-auto border-t border-border bg-navy text-blue-100">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 sm:py-14 sm:text-left">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 font-display text-lg font-bold text-white sm:justify-start"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm">
                CA
              </span>
              CarAdvisor
            </Link>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-blue-200/80 sm:mx-0">
              From confused to confident — a guided car shortlist engine that explains
              every pick in plain English.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-blue-200/90 transition hover:text-white hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Account
            </h3>
            <ul className="mt-4 space-y-2.5">
              {accountLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-blue-200/90 transition hover:text-white hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center sm:items-start">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Get started
            </h3>
            <p className="mt-4 max-w-xs text-sm text-blue-200/80">
              Answer 5–7 questions and get 3–4 cars matched to your priorities.
            </p>
            <Link
              to="/questionnaire"
              className="mt-4 inline-flex rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-900/30 transition hover:bg-accent-hover"
            >
              Start match finder
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-blue-300/70">
            © {year} CarAdvisor. All rights reserved.
          </p>
          <p className="text-xs text-blue-300/70">
            Built for smarter car buying — no endless browsing.
          </p>
        </div>
      </div>
    </footer>
  );
}
