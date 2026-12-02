import React from 'react';
import { GameView } from '../types/game';

interface HeaderProps {
  currentView: GameView;
  onNavigate: (view: GameView) => void;
  onStartUas: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onStartUas,
}) => {
  const navItems: { view: GameView; label: string }[] = [
    { view: 'MAP', label: 'Peta Belajar' },
    { view: 'STUDY', label: 'Buku Saku' },
    { view: 'REWARDS', label: 'Toko Hadiah' },
    { view: 'SYLLABUS', label: 'Daftar Isi' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#F6F9F7]/95 backdrop-blur-sm border-b border-emerald-950/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('MAP')}
          className="font-display text-lg font-extrabold tracking-tight text-emerald-950 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
        >
          Kuis Aswaja Kelas 5
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.view)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                  isActive
                    ? 'text-emerald-800 border-emerald-700 font-semibold'
                    : 'border-transparent hover:text-emerald-900 hover:border-emerald-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartUas}
            className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            Simulasi UAS
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav className="flex md:hidden items-center justify-around border-t border-emerald-950/10 bg-white/80 px-2 py-1.5 text-xs font-medium text-slate-600">
        {navItems.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className={`px-2 py-1.5 rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-emerald-800 font-semibold bg-emerald-50' : 'hover:text-emerald-900'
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
