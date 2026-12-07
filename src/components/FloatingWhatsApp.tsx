import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

interface FloatingWhatsAppProps {
  phone: string;
  storeName: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phone,
  storeName,
}) => {
  const whatsappUrl = buildWhatsAppLink(
    phone,
    `Merhaba ${storeName}, ürünleriniz ve güncel fiyatlar hakkında bilgi almak istiyorum.`
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp İletişim Hattı"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 bg-[#141311] hover:bg-[#1E1C18] text-white border border-[#D4AF37]/50 px-4 py-3 rounded-full shadow-lg transition-colors"
    >
      <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide">
        WhatsApp İletişim
      </span>
    </a>
  );
};
