import React from 'react';
import { GoldRates, StoreInfo } from '../types';
import { ArrowRight, MessageCircle, Sparkles, TrendingUp } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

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

  return (
    <section className="relative overflow-hidden bg-[#0d0d0d] border-b border-[#d4af37]/20">
      {/* Decorative Gold Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Brand Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-[#d4af37] font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gelenekten Geleceğe Asil İhtişam</span>
              <span aria-hidden="true" className="text-stone-600">·</span>
              <span className="text-stone-400">Akçakale / Şanlıurfa</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-luxury font-medium tracking-tight text-[#f5f5f5] leading-[1.15]" style={{ textWrap: 'balance' }}>
              Zamanın ve Altının <br className="hidden sm:inline" />
              <span className="gold-gradient-text font-semibold italic">
                Ebedi Zarafeti
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-2xl">
              Akçakale&apos;nin köklü kuyumculuk güvencesiyle hazırlanan 22 ayar geleneksel burma ve Trabzon hasır bilezikler, pırlanta tektaş yüzükler, gerdanlıklar ve yatırımlık külçe altınlar ile ışıltınıza değer katın.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreCatalog}
                className="gold-button px-7 py-3.5 rounded text-sm tracking-wider uppercase font-semibold flex items-center gap-3 cursor-pointer"
              >
                <span>Koleksiyonu İncele</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded text-sm tracking-wider uppercase font-medium text-stone-200 bg-[#161616] hover:bg-[#202020] border border-stone-800 hover:border-[#d4af37]/40 transition-all flex items-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Fiyat Hattı</span>
              </a>
            </div>

            {/* Quality Pillars */}
            <div className="pt-6 border-t border-stone-800/80 grid grid-cols-3 gap-4 text-xs">
              <div>
                <span className="block text-[#d4af37] font-serif text-lg font-semibold tracking-wide">%100</span>
                <span className="text-stone-400 font-light">Ayar & Damga Garantisi</span>
              </div>
              <div>
                <span className="block text-[#d4af37] font-serif text-lg font-semibold tracking-wide">Özel</span>
                <span className="text-stone-400 font-light">Atölye El İşçiliği</span>
              </div>
              <div>
                <span className="block text-[#d4af37] font-serif text-lg font-semibold tracking-wide">Güvenilir</span>
                <span className="text-stone-400 font-light">Akçakale Esnaf Güvencesi</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-lg overflow-hidden border border-[#d4af37]/30 shadow-2xl shadow-black/80 group">
              <img
                src="/src/assets/images/hero_jewelry_showcase_1793811108975.jpg"
                alt="Bayrak Kuyumculuk Lüks Altın Koleksiyonu"
                referrerPolicy="no-referrer"
                className="w-full h-[380px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#d4af37] font-medium">Öne Çıkan Vitrin</p>
                  <p className="text-lg font-serif-luxury text-white">Akçakale Hasır & Ajur Serisi</p>
                </div>
                <button
                  onClick={onOpenCalculator}
                  className="px-3 py-1.5 rounded text-xs bg-black/60 backdrop-blur-md border border-[#d4af37]/40 text-stone-200 hover:text-[#d4af37] hover:border-[#d4af37] transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Gram Hesapla</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Rates Live Ticker Strip */}
      <div className="bg-[#121212] border-t border-b border-[#d4af37]/20 py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#d4af37] uppercase tracking-wider font-medium shrink-0">
            <TrendingUp className="w-4 h-4" />
            <span>Piyasa Göstergesi</span>
            <span aria-hidden="true" className="text-stone-700">|</span>
            <span className="text-stone-400 normal-case font-normal text-[11px]">{goldRates.lastUpdated}</span>
          </div>

          <div className="w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <div className="flex items-center gap-6 text-xs whitespace-nowrap">
              <div className="flex items-center gap-2">
                <span className="text-stone-400">24 Ayar Gram:</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {goldRates.gram24k.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <span className="text-stone-700">·</span>
              <div className="flex items-center gap-2">
                <span className="text-stone-400">22 Ayar Bilezik:</span>
                <span className="font-mono tabular-nums font-semibold text-[#d4af37]">
                  {goldRates.gram22k.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <span className="text-stone-700">·</span>
              <div className="flex items-center gap-2">
                <span className="text-stone-400">Çeyrek Altın:</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {goldRates.ceyrek.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <span className="text-stone-700">·</span>
              <div className="flex items-center gap-2">
                <span className="text-stone-400">Yarım Altın:</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {goldRates.yarim.toLocaleString('tr-TR')} ₺
                </span>
              </div>
              <span className="text-stone-700">·</span>
              <div className="flex items-center gap-2">
                <span className="text-stone-400">Ata Lira:</span>
                <span className="font-mono tabular-nums font-semibold text-white">
                  {goldRates.ata.toLocaleString('tr-TR')} ₺
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
