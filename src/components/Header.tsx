import React from 'react';
import { Menu, ShieldCheck, Sparkles, Lock, Coins, Search } from 'lucide-react';
import { Currency } from '../types';

interface HeaderProps {
  onToggleMobileNav: () => void;
  onOpenAIModal: () => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleMobileNav,
  onOpenAIModal,
  currency,
  setCurrency,
}) => {
  return (
    <header
      id="app-header"
      className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4"
    >
      {/* Left: Mobile Menu Trigger + Security Badge */}
      <div className="flex items-center gap-3">
        <button
          id="mobile-nav-toggle-btn"
          onClick={onToggleMobileNav}
          className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-bold shadow-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>Ma'lumotlar Xavfsizligi: 100% Shifrlangan</span>
        </div>
      </div>

      {/* Right: Currency Picker & AI Advisor Button */}
      <div className="flex items-center gap-3">
        {/* Currency Switcher */}
        <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            id="currency-usd-btn"
            onClick={() => setCurrency('USD')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              currency === 'USD'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            USD ($)
          </button>
          <button
            id="currency-uzs-btn"
            onClick={() => setCurrency('UZS')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              currency === 'UZS'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            UZS (so'm)
          </button>
          <button
            id="currency-eur-btn"
            onClick={() => setCurrency('EUR')}
            className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              currency === 'EUR'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            EUR (€)
          </button>
        </div>

        {/* AI Travel Assistant Trigger */}
        <button
          id="open-ai-advisor-header-btn"
          onClick={onOpenAIModal}
          className="px-3.5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-extrabold rounded-xl shadow-md shadow-indigo-600/20 border border-indigo-400/30 flex items-center gap-2 cursor-pointer transition-all active:scale-98"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden sm:inline">AI Maslahatchi</span>
        </button>
      </div>
    </header>
  );
};
