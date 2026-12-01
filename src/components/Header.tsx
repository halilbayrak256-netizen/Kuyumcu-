import React from 'react';
import { StoreInfo } from '../types';
import { Phone, ShieldCheck, Lock } from 'lucide-react';

interface HeaderProps {
  storeInfo: StoreInfo;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onNavigateToCatalog: () => void;
  onNavigateToCalculator: () => void;
  onNavigateToMap: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  storeInfo,
  isAdmin,
  onOpenAdmin,
  onNavigateToCatalog,
  onNavigateToCalculator,
  onNavigateToMap,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#d4af37]/20">
      {/* Top Announcement Bar */}
      <div className="bg-[#141414] border-b border-[#d4af37]/15 py-1.5 px-4 text-xs tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-stone-300">
          <p className="truncate font-light text-stone-300">
            {storeInfo.announcement}
          </p>
          <div className="flex items-center gap-4 text-xs font-mono shrink-0">
            <a
              href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-stone-300 hover:text-[#d4af37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>{storeInfo.phone}</span>
            </a>
            <span className="text-stone-700">|</span>
            <span className="hidden sm:inline text-stone-400">Akçakale / Şanlıurfa</span>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="flex items-center gap-3 text-xl sm:text-2xl font-serif-luxury tracking-widest text-[#f5f5f5] whitespace-nowrap shrink-0 group"
        >
          <span className="w-8 h-8 rounded-full border border-[#d4af37]/60 flex items-center justify-center bg-[#141414] text-[#d4af37] font-serif font-bold text-base shadow-[0_0_12px_rgba(212,175,55,0.2)]">
            B
          </span>
          <span className="font-semibold tracking-[0.2em] group-hover:text-[#d4af37] transition-colors">
            {storeInfo.name}
          </span>
        </a>

        {/* Zone 2: 4-5 clean single-line nav links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wider uppercase text-stone-300">
          <button
            onClick={onNavigateToCatalog}
            className="hover:text-[#d4af37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Koleksiyon
          </button>
          <button
            onClick={onNavigateToCalculator}
            className="hover:text-[#d4af37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Altın Hesaplama
          </button>
          <a
            href="#hakkimizda"
            className="hover:text-[#d4af37] transition-colors whitespace-nowrap shrink-0"
          >
            Hakkımızda
          </a>
          <button
            onClick={onNavigateToMap}
            className="hover:text-[#d4af37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mağaza & Konum
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenAdmin}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase rounded transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              isAdmin
                ? 'bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/40 hover:bg-[#d4af37]/25'
                : 'bg-[#1a1a1a] text-stone-300 border border-stone-800 hover:border-[#d4af37]/50 hover:text-white'
            }`}
          >
            {isAdmin ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Yönetim Paneli</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-stone-400" />
                <span>Yönetici Girişi</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
