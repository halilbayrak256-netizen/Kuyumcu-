import React from 'react';
import { StoreInfo } from '../types';
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, sanitizeMapUrl } from '../data/storage';

interface StoreMapProps {
  storeInfo: StoreInfo;
}

export const StoreMap: React.FC<StoreMapProps> = ({ storeInfo }) => {
  const mapSrc = sanitizeMapUrl(storeInfo.mapEmbedUrl);
  const cleanPhone = storeInfo.phone.replace(/\s+/g, '');
  const whatsappUrl = buildWhatsAppLink(storeInfo.whatsapp, 'Merhaba Bayrak Kuyumculuk, mağaza adresiniz ve çalışma saatleriniz hakkında bilgi alabilir miyim?');

  // Direct Google Maps navigation link
  const googleMapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Bayrak Kuyumculuk Akçakale Şanlıurfa İbrahim Gündoğan Caddesi Başkent Apartmanı'
  )}`;

  return (
    <section id="magaza-konum" className="py-16 bg-[#0a0a0a] border-b border-[#d4af37]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs tracking-[0.2em] uppercase text-[#d4af37] font-medium">
            <MapPin className="w-4 h-4" />
            <span>Fiziki Mağazamız & İletişim</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-white">
            Akçakale&apos;de <span className="gold-gradient-text italic font-semibold">Bizi Ziyaret Edin</span>
          </h2>
          <p className="text-stone-400 text-sm font-light">
            Sizleri mağazamızda ağırlamaktan onur duyarız. Altın, takı veya özel tasarım siparişleriniz için çayımızı içmeye bekleriz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Store Info details */}
          <div className="lg:col-span-5 luxury-card rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">
                  Mağaza Lokasyonu
                </span>
                <h3 className="text-xl sm:text-2xl font-serif-luxury text-white mt-1">
                  {storeInfo.name}
                </h3>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 text-xs text-stone-300">
                <div className="p-2.5 rounded bg-[#1c1c1c] text-[#d4af37] shrink-0 border border-stone-800">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block mb-0.5">Açık Adres:</span>
                  <p className="leading-relaxed text-stone-300 font-light">
                    {storeInfo.address}
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-3.5 text-xs text-stone-300">
                <div className="p-2.5 rounded bg-[#1c1c1c] text-[#d4af37] shrink-0 border border-stone-800">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block mb-0.5">Telefon & WhatsApp:</span>
                  <p className="font-mono text-stone-200">{storeInfo.phone}</p>
                  <p className="text-stone-500 text-[11px] mt-0.5">Hızlı cevap ve fiyat danışma hattı</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 text-xs text-stone-300">
                <div className="p-2.5 rounded bg-[#1c1c1c] text-[#d4af37] shrink-0 border border-stone-800">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white block mb-0.5">Çalışma Saatleri:</span>
                  <p className="text-stone-300">{storeInfo.workingHours}</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-button py-3 px-4 rounded text-xs font-semibold uppercase tracking-wider text-center flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Yol Tarifi Al</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded bg-[#1a1a1a] hover:bg-[#252525] border border-stone-800 hover:border-[#d4af37]/40 text-stone-200 text-xs font-medium tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Konum</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Area */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#d4af37]/30 bg-[#121212] min-h-[380px] sm:min-h-[440px] relative shadow-xl">
            {mapSrc ? (
              <iframe
                title="Bayrak Kuyumculuk Harita Konumu"
                src={mapSrc}
                width="100%"
                height="100%"
                className="w-full h-full min-h-[380px] sm:min-h-[440px] border-0 grayscale-[0.2] contrast-[1.1] opacity-90 hover:opacity-100 transition-opacity"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                <MapPin className="w-8 h-8 text-[#d4af37]" />
                <p className="text-sm text-stone-300 font-medium">Google Harita Konumu</p>
                <p className="text-xs text-stone-500 max-w-sm">
                  {storeInfo.address}
                </p>
                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-button py-2 px-4 rounded text-xs font-semibold"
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
