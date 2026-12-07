import React from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { StoreInfo } from '../types';
import { buildWhatsAppLink, sanitizeMapUrl } from '../data/storage';

interface StoreMapProps {
  storeInfo: StoreInfo;
}

export const StoreMap: React.FC<StoreMapProps> = ({ storeInfo }) => {
  const mapSrc = sanitizeMapUrl(storeInfo.mapEmbedUrl);
  const whatsappUrl = buildWhatsAppLink(
    storeInfo.whatsapp,
    'Merhaba Bayrak Kuyumculuk, mağaza adresiniz ve çalışma saatleriniz hakkında bilgi alabilir miyim?'
  );
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${storeInfo.name} ${storeInfo.address}`
  )}`;

  return (
    <section
      id="magaza-konum"
      className="py-16 lg:py-20 bg-[#F2EFE8] text-[#141311] border-t border-[#E2DCCE] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D1B] font-medium mb-2">
            Mağaza &amp; İletişim
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141311]">
            Akçakale Mağazamızı Ziyaret Edin
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white border border-[#E2DCCE] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-medium text-[#141311]">
                  {storeInfo.name}
                </h3>
                <p className="text-xs text-stone-500 mt-1">Akçakale, Şanlıurfa</p>
              </div>

              <div className="space-y-4 text-xs text-stone-600 border-t border-[#EFEAE0] pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6D1B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#141311] block mb-0.5">Adres</span>
                    <p className="leading-relaxed">{storeInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8A6D1B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#141311] block mb-0.5">
                      Telefon &amp; WhatsApp
                    </span>
                    <a
                      href={`tel:${storeInfo.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-[#141311] hover:text-[#8A6D1B] tabular-nums"
                    >
                      {storeInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8A6D1B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#141311] block mb-0.5">
                      Çalışma Saatleri
                    </span>
                    <p>{storeInfo.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold py-3 px-4 text-xs font-semibold uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Yol Tarifi Al</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-[#FAF8F5] hover:bg-[#EFECE5] border border-[#D8D1C3] text-[#141311] text-xs font-medium tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#1CA64C]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#DED7C9] bg-white min-h-[360px] sm:min-h-[420px]">
            {mapSrc ? (
              <iframe
                title="Bayrak Kuyumculuk Mağaza Konumu"
                src={mapSrc}
                width="100%"
                height="100%"
                className="w-full h-full min-h-[360px] sm:min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                <MapPin className="w-7 h-7 text-[#8A6D1B]" />
                <p className="text-sm text-[#141311] font-medium">{storeInfo.address}</p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold py-2 px-4 text-xs font-semibold"
                >
                  Haritada Aç
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
