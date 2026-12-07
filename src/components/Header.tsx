import React from 'react';
import { Phone, ShieldCheck, Lock } from 'lucide-react';
import { StoreInfo } from '../types';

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
    <header className="sticky top-0 z-40 w-full bg-[#0E0D0B]/95 backdrop-blur-md border-b border-[#27241E]">
      <div className="bg-[#161411] border-b border-[#24211B] py-2 px-4 text-xs text-stone-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="truncate text-stone-400">{storeInfo.announcement}</p>
          <div className="flex items-center gap-4 shrink-0 tabular-nums">
            <a
              href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-stone-200 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{storeInfo.phone}</span>
            </a>
            <span className="hidden sm:inline text-stone-600">·</span>
            <span className="hidden sm:inline text-stone-400">Akçakale / Şanlıurfa</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        <a
          href="#"
          className="font-display text-2xl sm:text-[26px] tracking-[0.16em] text-white font-semibold whitespace-nowrap shrink-0 hover:text-[#D4AF37] transition-colors"
        >
          {storeInfo.name}
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-wide text-stone-300">
          <button
            type="button"
            onClick={onNavigateToCatalog}
            className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Koleksiyon
          </button>
          <button
            type="button"
            onClick={onNavigateToCalculator}
            className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Altın Hesaplama
          </button>
          <a
            href="#hakkimizda"
            className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            Hakkımızda
          </a>
          <button
            type="button"
            onClick={onNavigateToMap}
            className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mağaza &amp; Konum
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium tracking-wide rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isAdmin
                ? 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#D4AF37]/25'
                : 'bg-[#191714] text-stone-300 border border-[#2D2A23] hover:border-[#D4AF37]/50 hover:text-white'
            }`}
          >
            {isAdmin ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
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
