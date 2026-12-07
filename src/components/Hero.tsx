import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { GoldRates, StoreInfo } from '../types';
import { buildWhatsAppLink, formatTRY, HERO_IMAGE } from '../data/storage';

interface HeroProps {
  storeInfo: StoreInfo;
  goldRates: GoldRates;
  onExploreCatalog: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  storeInfo,
  goldRates,
  onExploreCatalog,
  onOpenCalculator,
}) => {
  const whatsappUrl = buildWhatsAppLink(
    storeInfo.whatsapp,
    'Merhaba Bayrak Kuyumculuk, güncel altın fiyatları ve modelleriniz hakkında bilgi almak istiyorum.'
  );

  const tickerItems = [
    { label: '24 Ayar Gram', value: goldRates.gram24k, highlight: false },
    { label: '22 Ayar Bilezik', value: goldRates.gram22k, highlight: true },
    { label: 'Çeyrek Altın', value: goldRates.ceyrek, highlight: false },
    { label: 'Yarım Altın', value: goldRates.yarim, highlight: false },
    { label: 'Ata Lira', value: goldRates.ata, highlight: false },
  ];

  return (
    <section className="bg-[#0E0D0B] text-white border-b border-[#27241E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
              Akçakale · Şanlıurfa
            </p>

            <h1
              className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Geleneksel Altın İşçiliği, Güvenle Buluşuyor
            </h1>

            <p className="text-base text-stone-300 font-light leading-relaxed max-w-xl">
              22 ayar Trabzon hasır ve burma bileziklerden sertifikalı pırlanta yüzüklere, yatırımlık külçe altınlardan özel düğün setlerine kadar her parça tam ayar damgasıyla vitrinimizde yerini alır.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="btn-gold px-6 py-3 rounded-sm text-xs tracking-wider uppercase font-semibold inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span>Koleksiyonu İncele</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-sm text-xs tracking-wider uppercase font-medium text-stone-200 border border-[#322E26] hover:border-[#D4AF37]/60 hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp ile Sor</span>
              </a>
            </div>

            <div className="pt-6 border-t border-[#26231D] grid grid-cols-3 gap-6">
              <div>
                <span className="block font-display text-xl text-[#D4AF37] font-semibold">
                  T.C. Damgalı
                </span>
                <span className="text-xs text-stone-400">Resmi ayar garantisi</span>
              </div>
              <div>
                <span className="block font-display text-xl text-[#D4AF37] font-semibold">
                  Usta İşi
                </span>
                <span className="text-xs text-stone-400">Özel atölye üretimi</span>
              </div>
              <div>
                <span className="block font-display text-xl text-[#D4AF37] font-semibold">
                  Şeffaf Kur
                </span>
                <span className="text-xs text-stone-400">Anlık piyasa hesabı</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative border border-[#2C2820] bg-[#161411] overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="Bayrak Kuyumculuk vitrin koleksiyonu"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="px-5 py-4 bg-[#14120F] border-t border-[#26231D] flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                    Vitrin Seçkisi
                  </p>
                  <p className="font-display text-lg text-white">
                    22 Ayar Hasır, Ajur ve Düğün Setleri
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="text-xs text-stone-300 hover:text-[#D4AF37] border border-[#322E26] hover:border-[#D4AF37]/50 px-3.5 py-2 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Gram Hesapla
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#151310] border-t border-[#26231D] py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs shrink-0">
            <span className="uppercase tracking-[0.16em] text-[#D4AF37] font-medium">
              Günlük Piyasa
            </span>
            <span className="text-stone-600">·</span>
            <span className="text-stone-400">{goldRates.lastUpdated}</span>
          </div>

          <div className="w-full md:w-auto overflow-x-auto">
            <div className="flex items-center gap-6 text-xs whitespace-nowrap tabular-nums">
              {tickerItems.map((item, idx) => (
                <React.Fragment key={item.label}>
                  {idx > 0 && <span className="text-stone-700">/</span>}
                  <div className="flex items-center gap-2">
                    <span className="text-stone-400">{item.label}:</span>
                    <span
                      className={`font-semibold ${
                        item.highlight ? 'text-[#D4AF37]' : 'text-white'
                      }`}
                    >
                      {formatTRY(item.value)}
                    </span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
