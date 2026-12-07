import React from 'react';
import { Lock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { StoreInfo } from '../types';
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
    <footer className="bg-[#0E0D0B] border-t border-[#27241E] text-stone-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-display text-2xl tracking-[0.16em] text-white font-semibold block">
              {storeInfo.name}
            </span>
            <p className="text-stone-400 leading-relaxed max-w-sm">
              Akçakale ve Şanlıurfa&apos;da 22 ayar bilezik, pırlanta, kolye, saat ve yatırım altınlarıyla güvenilir kuyumculuk hizmeti.
            </p>
            <p className="text-stone-300">{storeInfo.workingHours}</p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-medium uppercase tracking-wider text-[11px]">
              Sayfalar
            </h4>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={onNavigateToCatalog}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Ürün Kataloğu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateToCalculator}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Altın Değeri Hesapla
                </button>
              </li>
              <li>
                <a href="#hakkimizda" className="hover:text-[#D4AF37] transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateToMap}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Mağaza Konumu
                </button>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-200 hover:text-[#25D366] transition-colors"
                >
                  WhatsApp İletişim
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-medium uppercase tracking-wider text-[11px]">
              İletişim
            </h4>
            <div className="space-y-2.5 text-stone-400 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{storeInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`}
                  className="text-stone-200 hover:text-[#D4AF37] tabular-nums"
                >
                  {storeInfo.phone}
                </a>
              </div>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#181612] hover:bg-[#221F1A] text-stone-300 hover:text-[#D4AF37] border border-[#2C2820] transition-colors cursor-pointer text-[11px]"
              >
                {isAdmin ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Yönetim Paneli Açık</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Yönetici Girişi</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#201D18] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>
            © {new Date().getFullYear()} {storeInfo.name} · Tüm hakları saklıdır.
          </p>
          <span>Akçakale / Şanlıurfa</span>
        </div>
      </div>
    </footer>
  );
};
