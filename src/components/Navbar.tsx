import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useEduspace } from '../context/EduspaceContext';
import { AppView } from '../types/lms';

const NAV_ITEMS: Array<{ label: string; view: AppView }> = [
  { label: 'Katalog', view: 'catalog' },
  { label: "O'qituvchilar", view: 'instructors' },
  { label: 'Kabinet', view: 'dashboard' },
  { label: 'Sertifikatlar', view: 'certificates' },
  { label: 'Sevimlilar', view: 'favorites' },
];

export function Navbar() {
  const { view, navigate, currentUser, openAuthModal } = useEduspace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (target: AppView) => {
    setMobileMenuOpen(false);
    if (target === 'catalog') {
      navigate('catalog', { category: 'Barchasi' });
      return;
    }
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-xl font-extrabold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
        >
          EDUSPACE
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Asosiy navigatsiya">
          {NAV_ITEMS.map((item) => {
            const active =
              view === item.view ||
              (item.view === 'catalog' && (view === 'course-detail' || view === 'lesson' || view === 'quiz'));
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-violet-700' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-0.5 bg-violet-700" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {currentUser ? (
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="hidden sm:inline-flex max-w-[190px] items-center rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-700 whitespace-nowrap shrink-0"
            >
              <span className="truncate">{currentUser.fullName}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="hidden sm:inline-flex items-center rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-700 whitespace-nowrap shrink-0"
            >
              Kirish
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = view === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    active ? 'bg-violet-50 text-violet-700' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2">
              {currentUser ? (
                <button
                  type="button"
                  onClick={() => handleNavClick('dashboard')}
                  className="w-full rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-medium text-white"
                >
                  {currentUser.fullName} — Kabinet
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal('login');
                  }}
                  className="w-full rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-medium text-white"
                >
                  Kirish / Ro‘yxatdan o‘tish
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
