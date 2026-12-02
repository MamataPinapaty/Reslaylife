import { useEffect, useState } from 'react';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  UserCheck,
  PenSquare,
} from 'lucide-react';
import type { NavSection, UserAccount } from '../types/reslay';
import { ANNOUNCEMENTS } from '../data/seedData';

interface HeaderNavProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenJoin: () => void;
  onOpenSignIn: () => void;
  currentUser: UserAccount | null;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'stories', label: 'Her Stories' },
  { id: 'media', label: 'Photos & Videos' },
  { id: 'inspiration', label: 'Daily Inspiration' },
  { id: 'careers', label: 'Career Comeback' },
  { id: 'learning', label: 'Free Learning' },
  { id: 'live', label: 'Live Sessions' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'shop', label: 'Shop' },
  { id: 'editor', label: "Editor's Corner" },
  { id: 'contact', label: 'Contact' },
];

export function HeaderNav({
  activeSection,
  onNavigate,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenJoin,
  onOpenSignIn,
  currentUser,
  onSignOut,
}: HeaderNavProps) {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleNav = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="sticky top-0 z-40">
      {showAnnouncement && (
        <div
          className="h-8 bg-gradient-to-r from-[#5B21B6] via-[#C2185B] to-[#EA580C] text-white px-4 flex items-center justify-center relative text-xs font-medium tracking-wide"
          role="region"
          aria-label="Inspiration announcement"
        >
          <p className="truncate max-w-[85vw] text-center">
            {ANNOUNCEMENTS[announcementIdx]}
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#FBF8F3]/95 backdrop-blur-md border-b border-stone-200/90">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] rounded-md"
          >
            <span className="w-8 h-8 rounded-full bg-[#23103A] flex items-center justify-center shrink-0 overflow-hidden ring-1 ring-amber-400/50">
              <svg
                viewBox="0 0 32 32"
                className="w-7 h-7 animate-[spin_14s_linear_infinite]"
                aria-hidden="true"
              >
                <g fill="#FBBF24">
                  <ellipse cx="16" cy="5.2" rx="2.3" ry="4.5" />
                  <ellipse cx="16" cy="26.8" rx="2.3" ry="4.5" />
                  <ellipse cx="5.2" cy="16" rx="4.5" ry="2.3" />
                  <ellipse cx="26.8" cy="16" rx="4.5" ry="2.3" />
                  <ellipse cx="8.4" cy="8.4" rx="2.3" ry="4.5" transform="rotate(-45 8.4 8.4)" />
                  <ellipse cx="23.6" cy="23.6" rx="2.3" ry="4.5" transform="rotate(-45 23.6 23.6)" />
                  <ellipse cx="23.6" cy="8.4" rx="2.3" ry="4.5" transform="rotate(45 23.6 8.4)" />
                  <ellipse cx="8.4" cy="23.6" rx="2.3" ry="4.5" transform="rotate(45 8.4 23.6)" />
                </g>
                <g fill="#F59E0B">
                  <ellipse cx="11.9" cy="6.1" rx="1.8" ry="3.6" transform="rotate(-22.5 11.9 6.1)" />
                  <ellipse cx="20.1" cy="25.9" rx="1.8" ry="3.6" transform="rotate(-22.5 20.1 25.9)" />
                  <ellipse cx="20.1" cy="6.1" rx="1.8" ry="3.6" transform="rotate(22.5 20.1 6.1)" />
                  <ellipse cx="11.9" cy="25.9" rx="1.8" ry="3.6" transform="rotate(22.5 11.9 25.9)" />
                  <ellipse cx="6.1" cy="11.9" rx="3.6" ry="1.8" transform="rotate(-22.5 6.1 11.9)" />
                  <ellipse cx="25.9" cy="20.1" rx="3.6" ry="1.8" transform="rotate(-22.5 25.9 20.1)" />
                  <ellipse cx="6.1" cy="20.1" rx="3.6" ry="1.8" transform="rotate(22.5 6.1 20.1)" />
                  <ellipse cx="25.9" cy="11.9" rx="3.6" ry="1.8" transform="rotate(22.5 25.9 11.9)" />
                </g>
                <circle
                  cx="16"
                  cy="16"
                  r="5.6"
                  fill="#5C2D0C"
                  stroke="#FDE68A"
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />
                <circle cx="16" cy="16" r="4.1" fill="#78350F" />
                <circle cx="14.5" cy="14.6" r="0.7" fill="#FDE68A" />
                <circle cx="17.4" cy="14.9" r="0.7" fill="#FDE68A" />
                <circle cx="15.8" cy="17.2" r="0.7" fill="#FDE68A" />
              </svg>
            </span>
            <span className="font-serif text-xl font-bold tracking-tight text-stone-900">
              ReSlay Life
            </span>
          </button>

          <nav
            className="hidden xl:flex items-center gap-4 text-[13px] font-medium text-stone-700 overflow-x-auto"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B21B6] ${
                    active
                      ? 'border-[#C2185B] text-[#C2185B] font-semibold'
                      : 'border-transparent hover:text-stone-950 hover:border-stone-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search ReSlay Life"
              className="w-9 h-9 rounded-full flex items-center justify-center text-stone-700 hover:bg-stone-200/60 transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-stone-700 hover:bg-stone-200/60 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C2185B] text-white text-[11px] font-semibold tabular-nums flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNav('contribute')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap shrink-0"
            >
              <PenSquare className="w-3.5 h-3.5" />
              Contribute
            </button>

            <button
              type="button"
              onClick={onOpenJoin}
              className="hidden md:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#5B21B6]/30 text-[#5B21B6] hover:bg-[#5B21B6]/5 transition-colors whitespace-nowrap shrink-0"
            >
              Join Our Community
            </button>

            {currentUser ? (
              <button
                type="button"
                onClick={onSignOut}
                title="Sign out"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-stone-900 text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 max-w-[160px]"
              >
                <UserCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{currentUser.name}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSignIn}
                className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-900 text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="xl:hidden w-10 h-10 rounded-lg flex items-center justify-center text-stone-800 hover:bg-stone-200/70 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-stone-200 bg-[#FBF8F3] px-4 py-4 max-h-[75vh] overflow-y-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#C2185B]/10 text-[#C2185B] font-semibold'
                        : 'text-stone-700 hover:bg-stone-200/50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-stone-200">
              <button
                type="button"
                onClick={() => handleNav('contribute')}
                className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#C2185B] text-white"
              >
                Contribute
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenJoin();
                }}
                className="px-4 py-2.5 rounded-lg text-xs font-semibold border border-[#5B21B6] text-[#5B21B6]"
              >
                Join Our Community
              </button>
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSignOut();
                  }}
                  className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-stone-900 text-white"
                >
                  Sign Out ({currentUser.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSignIn();
                  }}
                  className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-stone-900 text-white"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
