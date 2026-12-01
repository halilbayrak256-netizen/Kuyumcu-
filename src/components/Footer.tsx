import React from 'react';
import { StoreInfo } from '../types';
import { Phone, MapPin, Clock, Lock, ShieldCheck } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

interface FooterProps {
  storeInfo: StoreInfo;
  isAdmin: boolean;
  onOpenAdmin: () => void;
  onNavigateToCatalog: () => void;
  onNavigateToCalculator: () => void;
  onNavigateToMap: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  storeInfo,
  isAdmin,
  onOpenAdmin,
  onNavigateToCatalog,
  onNavigateToCalculator,
  onNavigateToMap,
}) => {
  const whatsappUrl = buildWhatsAppLink(
    storeInfo.whatsapp,
    'Merhaba Bayrak Kuyumculuk, ürünleriniz ve güncel fiyatlar hakkında bilgi almak istiyorum.'
  );

  return (
    <footer className="bg-[#080808] border-t border-[#d4af37]/20 text-stone-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full border border-[#d4af37] flex items-center justify-center bg-[#141414] text-[#d4af37] font-serif font-bold text-base">
                B
              </span>
              <span className="text-xl font-serif-luxury tracking-widest text-white font-semibold">
                {storeInfo.name}
              </span>
            </div>
            <p className="text-stone-400 font-light leading-relaxed max-w-sm">
              Akçakale ve Şanlıurfa&apos;da güvenin, zarafetin ve yatırımın vazgeçilmez adresi. 22 ayar altın, bilezik, pırlanta ve takı koleksiyonlarımızla hizmetinizdeyiz.
            </p>
            <div className="pt-2 text-stone-400">
              <p className="text-stone-300 font-medium">{storeInfo.workingHours}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs">
              Hızlı Menü
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={onNavigateToCatalog}
                  className="hover:text-[#d4af37] transition-colors cursor-pointer"
                >
                  Altın & Mücevher Kataloğu
                </button>
              </li>
              <li>
                <button
                  onClick={onNavigateToCalculator}
                  className="hover:text-[#d4af37] transition-colors cursor-pointer"
                >
                  Canlı Altın Değeri Hesapla
                </button>
              </li>
              <li>
                <a
                  href="#hakkimizda"
                  className="hover:text-[#d4af37] transition-colors"
                >
                  Hakkımızda & Kalite Politikası
                </a>
              </li>
              <li>
                <button
                  onClick={onNavigateToMap}
                  className="hover:text-[#d4af37] transition-colors cursor-pointer"
                >
                  Mağaza Konumu & Harita
                </button>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline"
                >
                  WhatsApp Hızlı Destek
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-semibold uppercase tracking-wider text-xs">
              İletişim & Adres
            </h4>
            <div className="space-y-2 text-stone-400 leading-relaxed font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{storeInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a
                  href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`}
                  className="text-stone-200 hover:text-[#d4af37] font-mono"
                >
                  {storeInfo.phone}
                </a>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161616] hover:bg-[#222222] text-stone-400 hover:text-[#d4af37] border border-stone-800 transition-colors cursor-pointer text-[11px]"
              >
                {isAdmin ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Yönetim Masası (Giriş Yapıldı)</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Yönetici Paneli Girişi</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-400">
          <p>© {new Date().getFullYear()} {storeInfo.name} · Tüm Hakları Saklıdır.</p>
          <div className="flex items-center gap-3">
            <span>Akçakale / Şanlıurfa</span>
            <span aria-hidden="true">·</span>
            <span>Tam Ayar Kuyumcu Güvencesi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
