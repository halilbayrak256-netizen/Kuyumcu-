import React from 'react';
import { Award, Gem, Shield, HeartHandshake } from 'lucide-react';

export const AboutAndTrust: React.FC = () => {
  return (
    <section id="hakkimizda" className="py-16 bg-[#0d0d0d] border-b border-[#d4af37]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Brand Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#d4af37] font-medium">
              <Award className="w-4 h-4" />
              <span>Köklü Güven ve Zarafet</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-white leading-tight">
              Akçakale&apos;de Nesilden Nesile <br />
              <span className="gold-gradient-text italic font-semibold">
                Süregelen Altın Güveni
              </span>
            </h2>

            <div className="space-y-4 text-stone-300 font-light text-sm sm:text-base leading-relaxed">
              <p>
                <strong>BAYRAK KUYUMCULUK</strong> olarak Şanlıurfa Akçakale&apos;de, düğün takılarından geleneksel burma bileziklere, pırlanta tektaşlardan yatırımlık külçe altına uzanan geniş ürün yelpazemizle hizmet veriyoruz.
              </p>
              <p>
                Bizim için kuyumculuk yalnızca bir ticaret değil, ailelerin en mutlu anlarına ortak olmak ve nesiller boyu saklanacak hatıralara değer katmaktır. Her bir ürünümüz tam ayar garantisi ve güvenilir esnaflık ahlakıyla vitrinimizde yer alır.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-6 text-xs text-stone-400">
              <div className="border-l-2 border-[#d4af37] pl-3">
                <span className="text-white font-semibold block text-sm">Resmi T.C. Damgası</span>
                <span>Tüm altınlarda ayar güvencesi</span>
              </div>
              <div className="border-l-2 border-[#d4af37] pl-3">
                <span className="text-white font-semibold block text-sm">Özel Atölye Siparişi</span>
                <span>Kişiye özel ölçü & tasarım</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Feature Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="luxury-card p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">Tam Ayar & Damga</h3>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                22, 24, 18 ve 14 ayar tüm ürünlerimizde resmi darphane damgaları ve hassas terazi ölçümü mevcuttur.
              </p>
            </div>

            <div className="luxury-card p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <Gem className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">Geleneksel Ustalık</h3>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                Trabzon hasırı, Şanlıurfa akıtması, burma bilezik ve modern baget modellerinde usta el işçiliği.
              </p>
            </div>

            <div className="luxury-card p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">Şeffaf Fiyat Politikası</h3>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                Günün canlı altın piyasası üzerinden dürüst ve şeffaf hesaplama, uygun işçilik oranları.
              </p>
            </div>

            <div className="luxury-card p-5 rounded-xl space-y-3">
              <div className="w-10 h-10 rounded bg-[#1a1a1a] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-white">Akçakale Güvencesi</h3>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                İbrahim Gündoğan Caddesi Başkent Apartmanı&apos;ndaki mağazamızda yüz yüze güler yüzlü hizmet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
