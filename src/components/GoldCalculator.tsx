import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { GoldRates, StoreInfo } from '../types';
import { buildWhatsAppLink, formatTRY } from '../data/storage';

interface GoldCalculatorProps {
  goldRates: GoldRates;
  storeInfo: StoreInfo;
}

const KARAT_META: Record<'24' | '22' | '18' | '14', { title: string; subtitle: string }> = {
  '24': { title: '24 Ayar', subtitle: 'Saf Külçe' },
  '22': { title: '22 Ayar', subtitle: 'Bilezik' },
  '18': { title: '18 Ayar', subtitle: 'Mücevher' },
  '14': { title: '14 Ayar', subtitle: 'Günlük Takı' },
};

const WORKMANSHIP_OPTIONS = [
  { label: 'İşçiliksiz / Yatırım', rate: 0, note: 'Ajda / Burma' },
  { label: 'Standart İşçilik', rate: 0.05, note: '+%5' },
  { label: 'Özel El İşçiliği', rate: 0.1, note: '+%10' },
];

export const GoldCalculator: React.FC<GoldCalculatorProps> = ({
  goldRates,
  storeInfo,
}) => {
  const [selectedKarat, setSelectedKarat] = useState<'24' | '22' | '18' | '14'>('22');
  const [weightInput, setWeightInput] = useState<string>('12.5');
  const [workmanshipRate, setWorkmanshipRate] = useState<number>(0);

  const unitPrice = {
    '24': goldRates.gram24k,
    '22': goldRates.gram22k,
    '18': goldRates.gram18k,
    '14': goldRates.gram14k,
  }[selectedKarat];

  const weight = parseFloat(weightInput.replace(',', '.')) || 0;
  const rawGoldValue = weight * unitPrice;
  const workmanshipValue = rawGoldValue * workmanshipRate;
  const totalPrice = rawGoldValue + workmanshipValue;

  const activeWorkmanship = WORKMANSHIP_OPTIONS.find((w) => w.rate === workmanshipRate);
  const whatsappMsg = `Merhaba Bayrak Kuyumculuk, ${weight} gram ${selectedKarat} Ayar (${activeWorkmanship?.label || ''}) için yaklaşık ${formatTRY(totalPrice)} tutarında güncel fiyat bilgisi alabilir miyim?`;
  const whatsappUrl = buildWhatsAppLink(storeInfo.whatsapp, whatsappMsg);

  const rateRows = [
    { name: '24 Ayar Has Altın (Gram)', price: goldRates.gram24k, accent: false },
    { name: '22 Ayar Bilezik (Gram)', price: goldRates.gram22k, accent: true },
    { name: '18 Ayar Mücevher (Gram)', price: goldRates.gram18k, accent: false },
    { name: '14 Ayar Takı (Gram)', price: goldRates.gram14k, accent: false },
    { name: 'Çeyrek Altın', price: goldRates.ceyrek, accent: false },
    { name: 'Yarım Altın', price: goldRates.yarim, accent: false },
    { name: 'Cumhuriyet / Ata Lira', price: goldRates.ata, accent: false },
  ];

  return (
    <section
      id="altin-hesaplama"
      className="py-16 lg:py-20 bg-[#F2EFE8] text-[#141311] border-y border-[#E2DCCE] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D1B] font-medium mb-2">
            Şeffaf Hesaplama
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141311]">
            Altın Değeri Hesaplama ve Günlük Kur
          </h2>
          <p className="text-sm text-stone-600 mt-2 leading-relaxed">
            Gramaj ve ayar bilgisine göre tahmini tutarı hesaplayabilir, kesin alış-satış fiyatı için mağazamızla doğrudan iletişime geçebilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E2DCCE] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-4">
              <h3 className="font-display text-2xl font-medium text-[#141311]">
                Gram &amp; Ayar Hesaplayıcı
              </h3>
              <span className="text-xs text-[#8A6D1B] font-medium tabular-nums">
                Birim: {formatTRY(unitPrice)} / gr
              </span>
            </div>

            <div>
              <span className="block text-xs uppercase tracking-wider text-stone-500 font-medium mb-2.5">
                Altın Ayarı
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(['24', '22', '18', '14'] as const).map((karat) => {
                  const active = selectedKarat === karat;
                  return (
                    <button
                      key={karat}
                      type="button"
                      onClick={() => setSelectedKarat(karat)}
                      className={`py-2.5 px-3 border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141311] text-white border-[#141311]'
                          : 'bg-[#FAF8F5] text-[#141311] border-[#E5DFD3] hover:border-[#9E7E24]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {KARAT_META[karat].title}
                      </span>
                      <span
                        className={`text-[11px] block ${
                          active ? 'text-[#D4AF37]' : 'text-stone-500'
                        }`}
                      >
                        {KARAT_META[karat].subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="gold-weight-input"
                  className="text-xs uppercase tracking-wider text-stone-500 font-medium"
                >
                  Ağırlık (Gram)
                </label>
                <div className="flex gap-1.5">
                  {['5', '10', '20', '35'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWeightInput(preset)}
                      className="text-[11px] px-2 py-0.5 bg-[#FAF8F5] border border-[#E2DCCE] text-stone-600 hover:text-[#141311] hover:border-[#9E7E24] transition-colors cursor-pointer tabular-nums"
                    >
                      {preset} gr
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <input
                  id="gold-weight-input"
                  type="number"
                  step="0.01"
                  min="0.1"
                  max="1000"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-full bg-[#FAF8F5] border border-[#D8D1C3] focus:border-[#141311] focus:outline-none px-4 py-3 text-[#141311] text-lg font-medium tabular-nums"
                />
                <span className="absolute right-4 top-3.5 text-stone-500 text-xs uppercase tracking-wider">
                  Gram
                </span>
              </div>
            </div>

            <div>
              <span className="block text-xs uppercase tracking-wider text-stone-500 font-medium mb-2.5">
                İşçilik Sınıfı
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {WORKMANSHIP_OPTIONS.map((opt) => {
                  const active = workmanshipRate === opt.rate;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setWorkmanshipRate(opt.rate)}
                      className={`py-2.5 px-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#141311] text-white border-[#141311]'
                          : 'bg-[#FAF8F5] border-[#E5DFD3] text-[#141311] hover:border-[#9E7E24]'
                      }`}
                    >
                      <span className="block text-xs font-medium">{opt.label}</span>
                      <span
                        className={`text-[11px] ${
                          active ? 'text-[#D4AF37]' : 'text-stone-500'
                        }`}
                      >
                        {opt.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#141311] text-white p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-stone-400">
                <span>Ham Altın Tutarı</span>
                <span className="tabular-nums text-stone-200">{formatTRY(rawGoldValue)}</span>
              </div>
              {workmanshipRate > 0 && (
                <div className="flex items-center justify-between text-xs text-stone-400">
                  <span>Tahmini İşçilik Payı</span>
                  <span className="tabular-nums text-[#D4AF37]">
                    +{formatTRY(workmanshipValue)}
                  </span>
                </div>
              )}
              <div className="pt-3 border-t border-[#2D2A23] flex items-baseline justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-stone-400 block">
                    Tahmini Toplam
                  </span>
                  <span className="text-xs text-stone-500 tabular-nums">
                    {weight || 0} gr · {selectedKarat} Ayar
                  </span>
                </div>
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#D4AF37] tabular-nums">
                  {formatTRY(totalPrice)}
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full py-3.5 px-4 text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp ile Kesin Fiyat Al</span>
            </a>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-[#E2DCCE] p-6">
              <div className="flex items-baseline justify-between border-b border-[#EFEAE0] pb-3 mb-2">
                <h3 className="font-display text-2xl font-medium text-[#141311]">
                  Günün Referans Kurları
                </h3>
                <span className="text-[11px] text-stone-500">{goldRates.lastUpdated}</span>
              </div>

              <div className="divide-y divide-[#EFEAE0] text-xs">
                {rateRows.map((row) => (
                  <div key={row.name} className="flex items-center justify-between py-3">
                    <span className="text-stone-700">{row.name}</span>
                    <span
                      className={`font-semibold tabular-nums ${
                        row.accent ? 'text-[#8A6D1B]' : 'text-[#141311]'
                      }`}
                    >
                      {formatTRY(row.price)}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 pt-3 border-t border-[#EFEAE0] text-[11px] text-stone-500 leading-relaxed">
                Gösterilen değerler serbest piyasa referans fiyatlarıdır. Kesin alım-satım kuru işlem anında mağazamızda veya WhatsApp hattımızda teyit edilir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
