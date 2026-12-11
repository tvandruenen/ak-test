import React from 'react';
import { Compass } from 'lucide-react';

export type AppView = 'start' | 'quiz' | 'results' | 'progress' | 'teacher';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onPrimaryAction: () => void;
  primaryLabel: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onPrimaryAction,
  primaryLabel,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'start', label: 'Oefenen' },
    { id: 'progress', label: 'Voortgang' },
    { id: 'teacher', label: 'Docent & Vragen' },
  ];

  const activeTab = currentView === 'quiz' || currentView === 'results' ? 'start' : currentView;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand title */}
        <button
          type="button"
          onClick={() => onNavigate('start')}
          className="inline-flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display hover:text-sky-800 transition-colors"
        >
          <Compass className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
          <span>AK Examencoach</span>
        </button>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Hoofdnavigatie"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-sky-700 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-3.5 sm:px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobiele navigatie"
        className="md:hidden flex items-center justify-around border-t border-slate-100 bg-white px-2"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex-1 py-2 text-xs font-medium text-center border-b-2 transition-colors whitespace-nowrap ${
                isActive
                  ? 'border-sky-700 text-sky-900 font-semibold'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
