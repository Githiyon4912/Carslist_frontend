import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import ProfileDropdown from './ProfileDropdown';

export default function AppHeader({ dark = false }) {
  const token = useAuthStore((s) => s.token);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header
      className={
        dark
          ? 'absolute inset-x-0 top-0 z-50 bg-transparent'
          : 'sticky top-0 z-50 border-b border-border/60 glass'
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          to="/"
          className={`flex items-center gap-2 font-display text-lg font-bold sm:text-xl ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm text-white">
            CA
          </span>
          CarAdvisor
        </Link>
        <nav className="flex items-center gap-2 text-sm sm:gap-3">
          <Link
            to="/browse"
            className={`rounded-full px-3 py-1.5 font-medium ${
              dark ? 'text-blue-100 hover:text-white' : 'text-ink-muted hover:text-accent'
            }`}
          >
            Browse
          </Link>
          <Link
            to="/questionnaire"
            className={`rounded-full px-3 py-1.5 font-medium ${
              dark ? 'text-blue-100 hover:text-white' : 'text-ink-muted hover:text-accent'
            } ${isHome ? 'hidden sm:inline' : ''}`}
          >
            Find My Match
          </Link>
          {token && (
            <Link
              to="/shortlist"
              className={`hidden rounded-full px-3 py-1.5 font-medium sm:inline ${
                dark ? 'text-blue-100 hover:text-white' : 'text-ink-muted hover:text-accent'
              }`}
            >
              Shortlist
            </Link>
          )}
          {token ? (
            <ProfileDropdown dark={dark} />
          ) : (
            <Link
              to="/login"
              className={`rounded-full px-4 py-2 font-semibold transition ${
                dark
                  ? 'bg-white/15 text-white backdrop-blur hover:bg-white/25'
                  : 'bg-accent text-white shadow-md shadow-blue-500/25 hover:bg-accent-hover'
              }`}
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
