import React, { useState } from 'react';
import { GoldRates, StoreInfo } from '../types';
import { Calculator, MessageCircle, Info } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

interface GoldCalculatorProps {
  goldRates: GoldRates;
  storeInfo: StoreInfo;
}

export const GoldCalculator: React.FC<GoldCalculatorProps> = ({
  goldRates,
  storeInfo,
}) => {
  const [selectedKarat, setSelectedKarat] = useState<'24' | '22' | '18' | '14'>('22');
  const [weightInput, setWeightInput] = useState<string>('12.5');
  const [workmanshipType, setWorkmanshipType] = useState<number>(0); // 0 = Yatırımlık/Düşük, 0.05 = Standart, 0.10 = Özel Tasarım

  const getGramBasePrice = () => {
    switch (selectedKarat) {
      case '24':
        return goldRates.gram24k;
      case '22':
        return goldRates.gram22k;
      case '18':
        return goldRates.gram18k;
      case '14':
        return goldRates.gram14k;
      default:
        return goldRates.gram22k;
    }
  };

  const gramPrice = getGramBasePrice();
  const weight = parseFloat(weightInput.replace(',', '.')) || 0;
  const rawGoldValue = weight * gramPrice;
  const workmanshipValue = rawGoldValue * workmanshipType;
  const totalEstimatedPrice = rawGoldValue + workmanshipValue;

  const karatLabels: Record<string, string> = {
    '24': '24 Ayar (Saf / Külçe)',
    '22': '22 Ayar (Bilezik & Klasik)',
    '18': '18 Ayar (Pırlanta & Saat)',
    '14': '14 Ayar (Modern Takı)',
  };

  const getWorkmanshipName = () => {
    if (workmanshipType === 0) return 'İşçiliksiz / Yatırımlık (Örn: Ajda / Burma)';
    if (workmanshipType === 0.05) return 'Standart Takı İşçiliği';
    return 'Özel Tasarım & Taşlı El Emeği';
  };

  const calculationWhatsAppMsg = `Merhaba Bayrak Kuyumculuk, Altın Hesaplama Aracı üzerinden hesapladığım ${weight} gram ${karatLabels[selectedKarat]} (${getWorkmanshipName()}) için yaklaşık ${totalEstimatedPrice.toLocaleString('tr-TR')} ₺ tutarında güncel fiyat ve atölye imkanlarınız hakkında bilgi alabilir miyim?`;

  const whatsappInquiryUrl = buildWhatsAppLink(storeInfo.whatsapp, calculationWhatsAppMsg);

  return (
    <section id="altin-hesaplama" className="py-16 bg-[#0a0a0a] border-b border-[#d4af37]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs tracking-[0.2em] uppercase text-[#d4af37] font-medium">
            <Calculator className="w-4 h-4" />
            <span>Şeffaf & Canlı Fiyatlandırma</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-white">
            Canlı Altın Değeri <span className="gold-gradient-text italic font-semibold">Hesaplama Aracı</span>
          </h2>
          <p className="text-stone-400 text-sm font-light">
            Elinizdeki bilezik, takı veya yatırımlık altınların gram ve ayarına göre anlık piyasa değerini hesaplayın, mağazamıza gelmeden doğrudan WhatsApp üzerinden kesin fiyat teklifi alın.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Calculator Box */}
          <div className="lg:col-span-7 luxury-card rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <h3 className="text-lg font-serif-luxury text-white flex items-center gap-2">
                <span>Altın Hesaplama Parametreleri</span>
              </h3>
              <span className="text-xs text-[#d4af37] font-mono tabular-nums">
                Birim Gram: {gramPrice.toLocaleString('tr-TR')} ₺
              </span>
            </div>

            {/* 1. Karat Selection */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-2.5">
                1. Altın Ayarını Seçiniz
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(['24', '22', '18', '14'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSelectedKarat(k)}
                    className={`py-3 px-3 text-xs font-semibold rounded border transition-all cursor-pointer text-center ${
                      selectedKarat === k
                        ? 'bg-[#d4af37] text-black border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                        : 'bg-[#181818] text-stone-300 border-stone-800 hover:border-stone-600'
                    }`}
                  >
                    <span className="block text-sm font-bold">{k} Ayar</span>
                    <span className="text-[10px] opacity-80 block truncate">
                      {k === '24' ? 'Saf Altın' : k === '22' ? 'Bilezik' : k === '18' ? 'Mücevher' : 'Takı'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Weight input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium">
                  2. Ağırlık / Gram Giriniz
                </label>
                <div className="flex gap-2">
                  {['5', '10', '20', '35'].map((quickGram) => (
                    <button
                      key={quickGram}
                      type="button"
                      onClick={() => setWeightInput(quickGram)}
                      className="text-[11px] px-2 py-0.5 rounded bg-[#1e1e1e] text-stone-300 hover:text-[#d4af37] border border-stone-800 transition-colors cursor-pointer"
                    >
                      +{quickGram}g
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0.1"
                  max="1000"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  placeholder="Örn: 15.20"
                  className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] focus:outline-none rounded px-4 py-3 text-white font-mono text-lg tabular-nums placeholder:text-stone-600"
                />
                <span className="absolute right-4 top-3 text-stone-400 font-medium text-sm">
                  Gram (gr)
                </span>
              </div>
            </div>

            {/* 3. Workmanship Selection */}
            <div>
              <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-2.5">
                3. İşçilik Türü (İsteğe Bağlı)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { label: 'İşçiliksiz / Yatırım', rate: 0, sub: '%0 Kayıp' },
                  { label: 'Standart Takı', rate: 0.05, sub: '+%5 İşçilik' },
                  { label: 'Özel El Sanatı', rate: 0.10, sub: '+%10 İşçilik' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setWorkmanshipType(item.rate)}
                    className={`py-2.5 px-3 text-left rounded border transition-all cursor-pointer ${
                      workmanshipType === item.rate
                        ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                        : 'bg-[#161616] border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <span className="block text-xs font-medium text-stone-200">{item.label}</span>
                    <span className="text-[11px] text-[#d4af37]">{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Calculation Result Preview Box */}
            <div className="bg-[#181818] border border-[#d4af37]/30 rounded-lg p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-stone-400">
                <span>Net Altın Değeri:</span>
                <span className="font-mono tabular-nums text-stone-300">
                  {rawGoldValue.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺
                </span>
              </div>
              {workmanshipType > 0 && (
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>Tahmini İşçilik & Atölye Payı:</span>
                  <span className="font-mono tabular-nums text-[#d4af37]">
                    +{workmanshipValue.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺
                  </span>
                </div>
              )}
              <div className="border-t border-stone-800 pt-3 flex items-baseline justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold block">
                    Tahmini Toplam Değer
                  </span>
                  <span className="text-[11px] text-stone-400 font-light">
                    {weight || 0} gr · {selectedKarat} Ayar
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-white gold-gradient-text">
                    {totalEstimatedPrice.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Inquiry Button */}
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-button w-full py-3.5 px-4 rounded text-center text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-4 h-4 text-stone-900" />
              <span>WhatsApp ile Bu Hesap İçin Teklif Al</span>
            </a>
          </div>

          {/* Reference Market Rates Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="luxury-card rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                <h3 className="text-base font-serif-luxury text-white">
                  Günün Referans Altın Fiyatları
                </h3>
                <span className="text-[11px] text-stone-400">Akçakale Vitrini</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-stone-800/60">
                  <span className="text-stone-300 font-medium">24 Ayar Has Altın (Gram)</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {goldRates.gram24k.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-stone-800/60">
                  <span className="text-stone-300 font-medium">22 Ayar Bilezik (Gram)</span>
                  <span className="font-mono tabular-nums font-semibold text-[#d4af37]">
                    {goldRates.gram22k.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-stone-800/60">
                  <span className="text-stone-300 font-medium">18 Ayar Mücevher (Gram)</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {goldRates.gram18k.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-stone-800/60">
                  <span className="text-stone-300 font-medium">14 Ayar Takı (Gram)</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {goldRates.gram14k.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-stone-800/60">
                  <span className="text-stone-300 font-medium">Yeni Tarihli Çeyrek Altın</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {goldRates.ceyrek.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-stone-800/60">
                  <span className="text-stone-300 font-medium">Yarım Altın</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {goldRates.yarim.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-stone-300 font-medium">Cumhuriyet / Ata Lira</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {goldRates.ata.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-[#141414] rounded border border-stone-800 text-[11px] text-stone-400 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <p>
                  Altın fiyatları serbest piyasa koşullarına göre anlık değişkenlik gösterebilir. Kesin alış-satış ve takas işlemleri için dükkanımızı ziyaret edebilir ya da WhatsApp üzerinden anında teyit alabilirsiniz.
                </p>
              </div>
            </div>

            {/* Store Guarantee Box */}
            <div className="bg-[#121212] border border-[#d4af37]/25 rounded-xl p-5 text-xs text-stone-300 space-y-2">
              <p className="text-[#d4af37] font-semibold uppercase tracking-wider text-[11px]">
                Bayrak Kuyumculuk Güvencesi
              </p>
              <p className="text-stone-400 font-light leading-relaxed">
                Tüm ürünlerimiz T.C. Darphane ve kuyumcu damgalı olup, gramaj ve ayar hassasiyetleri mühürlü sertifikalar ile teslim edilir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
