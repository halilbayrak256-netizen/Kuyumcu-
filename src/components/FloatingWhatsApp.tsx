import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

interface FloatingWhatsAppProps {
  phone: string;
  storeName: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phone,
  storeName,
}) => {
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  const whatsappUrl = buildWhatsAppLink(
    phone,
    `Merhaba ${storeName}, ürünleriniz ve güncel fiyatlar hakkında bilgi almak istiyorum.`
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Tooltip speech bubble */}
      {showTooltip && (
        <div className="relative bg-[#161616] text-stone-200 border border-[#d4af37]/40 shadow-xl rounded-lg py-2 px-3 text-xs max-w-xs animate-bounce-subtle hidden sm:flex items-center gap-2">
          <div>
            <p className="font-semibold text-white text-[11px]">{storeName}</p>
            <p className="text-stone-400 text-[10px]">WhatsApp ile doğrudan fiyat ve bilgi alın</p>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-stone-500 hover:text-stone-300 ml-1 p-0.5"
            aria-label="Kapat"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#161616] border-b border-r border-[#d4af37]/40 transform rotate-45" />
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp İletişim Hattı"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
      >
        {/* Pulsing rings */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping opacity-75" />
        <span className="absolute -inset-1.5 rounded-full border border-[#d4af37]/60" />
        <MessageCircle className="w-7 h-7 fill-white stroke-none relative z-10" />
      </a>
    </div>
  );
};
