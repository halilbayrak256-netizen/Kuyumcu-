import React from 'react';

const CRAFT_PILLARS = [
  {
    title: 'Tam Ayar & Resmi Damga',
    detail:
      '22, 24, 18 ve 14 ayar tüm ürünlerimiz resmi darphane ve ayar damgalı olup hassas terazi ölçümü ile teslim edilir.',
  },
  {
    title: 'Yöresel ve Klasik Ustalık',
    detail:
      'Trabzon hasırı, Şanlıurfa akıtması, Adana burması ve modern pırlanta montürlerde deneyimli atölye işçiliği.',
  },
  {
    title: 'Şeffaf Alım & Satım',
    detail:
      'Günün piyasa koşulları doğrultusunda net gramaj, açık işçilik hesabı ve güvene dayalı esnaflık anlayışı.',
  },
  {
    title: 'Özel Ölçü ve Sipariş',
    detail:
      'Düğün setleri, bilezik ölçüleri ve kişisel tasarım talepleriniz için mağazamızda birebir ölçü ve danışmanlık.',
  },
];

export const AboutAndTrust: React.FC = () => {
  return (
    <section id="hakkimizda" className="py-16 lg:py-20 bg-[#FAF8F5] text-[#141311] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D1B] font-medium">
              Bayrak Kuyumculuk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141311] leading-tight">
              Akçakale&apos;de Güven ve Esnaflık Geleneği
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Şanlıurfa Akçakale&apos;de düğün takılarından geleneksel burma bileziklere, pırlanta tektaşlardan yatırımlık külçe altınlara uzanan seçkimizle hizmet veriyoruz.
            </p>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Her alışverişte doğru gramaj, resmi ayar damgası ve satış sonrası desteği temel ilke olarak benimsiyoruz.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#E5DFD3]">
            {CRAFT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 bg-white border-r border-b border-[#E5DFD3] space-y-2"
              >
                <h3 className="font-display text-xl font-semibold text-[#141311]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
