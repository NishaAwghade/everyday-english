import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronDown,
  Menu,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SKILL_LINKS = [
  { to: '/learn', label: 'All Levels (A1–C2)' },
  { to: '/vocabulary', label: 'Vocabulary' },
  { to: '/grammar', label: 'Grammar' },
  { to: '/speaking', label: 'Speaking' },
  { to: '/reading', label: 'Reading' },
  { to: '/writing', label: 'Writing' },
  { to: '/listening', label: 'Listening' },
];

export function Navbar() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setMobileOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 ${
      isActive
        ? 'bg-sage-100 text-forest-900 font-semibold'
        : 'text-forest-800 hover:bg-ivory-200 hover:text-forest-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300 bg-ivory-50/95 backdrop-blur-sm">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        {/* Brand */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-forest-900 focus-visible:outline-sage-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sage-600 text-white">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold tracking-tight text-forest-900">
              Everyday English
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-sage-700 sm:block">
              Learn • Practise • Grow
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSkillsOpen((v) => !v)}
              onBlur={() => setTimeout(() => setSkillsOpen(false), 180)}
              aria-expanded={skillsOpen}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-forest-800 transition-colors hover:bg-ivory-200"
            >
              Learn
              <ChevronDown className="h-4 w-4 text-sage-600" aria-hidden="true" />
            </button>
            {skillsOpen && (
              <div className="absolute left-0 mt-1.5 w-52 rounded-xl border border-ivory-300 bg-white p-1.5 shadow-card">
                {SKILL_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setSkillsOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-forest-800 transition-colors hover:bg-sage-50 hover:text-forest-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/vocabulary" className={navLinkClass}>
            Vocabulary
          </NavLink>
          <NavLink to="/grammar" className={navLinkClass}>
            Grammar
          </NavLink>
          <NavLink to="/practice" className={navLinkClass}>
            Practice
          </NavLink>
          <NavLink to="/daily" className={navLinkClass}>
            Daily
          </NavLink>
          <NavLink to="/progress" className={navLinkClass}>
            My Progress
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              <span className="inline-flex items-center gap-1 text-sage-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Admin
              </span>
            </NavLink>
          )}
        </nav>

        {/* Search + Auth Desktop */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <form onSubmit={handleSearch} role="search" className="relative">
            <label htmlFor="desktop-global-search" className="sr-only">
              Search lessons and vocabulary
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/50"
              aria-hidden="true"
            />
            <input
              id="desktop-global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-36 rounded-lg border border-ivory-300 bg-white py-1.5 pl-9 pr-3 text-sm text-forest-900 placeholder:text-forest-700/50 transition-all focus:w-48 focus:border-sage-500 focus:outline-none xl:w-44"
            />
          </form>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/progress"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-ivory-300 bg-white px-3 py-1.5 text-sm font-medium text-forest-800 hover:bg-sage-50"
              >
                <User className="h-4 w-4 text-sage-600" aria-hidden="true" />
                <span className="max-w-[110px] truncate">
                  {profile?.display_name || user.email?.split('@')[0] || 'Account'}
                </span>
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium text-forest-700 hover:bg-ivory-200"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/auth" className="btn-secondary whitespace-nowrap px-3.5 py-1.5 text-sm">
                Log in
              </Link>
              <Link to="/auth?mode=register" className="btn-primary whitespace-nowrap px-3.5 py-1.5 text-sm">
                Create Account
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-ivory-300 bg-white p-2 text-forest-800 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-ivory-300 bg-ivory-50 px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} role="search" className="mb-4 flex gap-2">
            <label htmlFor="mobile-global-search" className="sr-only">
              Search lessons and vocabulary
            </label>
            <input
              id="mobile-global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lessons, grammar, words..."
              className="input-field flex-1 bg-white"
            />
            <button type="submit" className="btn-primary px-4">
              Search
            </button>
          </form>

          <div className="grid grid-cols-2 gap-1.5">
            {SKILL_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/practice"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Practice & Quizzes
            </NavLink>
            <NavLink
              to="/daily"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Daily Learning
            </NavLink>
            <NavLink
              to="/progress"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              My Progress
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                Admin CMS
              </NavLink>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-ivory-300 pt-4">
            {user ? (
              <>
                <Link
                  to="/progress"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary flex-1"
                >
                  Profile ({profile?.display_name || 'Account'})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    signOut();
                  }}
                  className="btn-subtle"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary flex-1"
                >
                  Log in
                </Link>
                <Link
                  to="/auth?mode=register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary flex-1"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
