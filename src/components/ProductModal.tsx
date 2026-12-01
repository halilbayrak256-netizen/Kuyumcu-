import React from 'react';
import { Product, StoreInfo } from '../types';
import { X, MessageCircle, ShieldCheck, Scale, Award } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

interface ProductModalProps {
  product: Product | null;
  storeInfo: StoreInfo;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  storeInfo,
  onClose,
}) => {
  if (!product) return null;

  const whatsappMessage = `Merhaba Bayrak Kuyumculuk, vitrininizde gördüğüm "${product.name}" (Gram: ${product.gram} gr, Ayar: ${product.karat}, Fiyat: ${product.price.toLocaleString('tr-TR')} ₺) hakkında detaylı bilgi ve satın alma koşullarını öğrenmek istiyorum.`;

  const orderWhatsAppUrl = buildWhatsAppLink(storeInfo.whatsapp, whatsappMessage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm animate-fadeIn">
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-[#121212] border border-[#d4af37]/35 rounded-xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-[#161616]">
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <span className="uppercase tracking-widest text-[#d4af37] font-medium">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>Ürün İnceleme</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative rounded-lg overflow-hidden border border-stone-800 bg-[#0d0d0d] aspect-square flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.isFeatured && (
              <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 bg-[#d4af37] text-black rounded">
                Özel Vitrin
              </span>
            )}
          </div>

          {/* Details */}
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-400 mb-1">
                <span>{product.karat}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{product.gram} gr</span>
                <span aria-hidden="true">·</span>
                <span className={product.inStock ? 'text-emerald-400' : 'text-rose-400'}>
                  {product.inStock ? 'Stokta Mevcut' : 'Sipariş Üzerine Hazırlanır'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif-luxury font-medium text-white">
                {product.name}
              </h3>
            </div>

            <div className="border-y border-stone-800/80 py-3 flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-wider text-stone-400">Güncel Fiyat:</span>
              <span className="text-2xl font-mono tabular-nums font-bold text-[#d4af37]">
                {product.price.toLocaleString('tr-TR')} ₺
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              {product.description}
            </p>

            {/* Spec grid */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-[#161616] p-3.5 rounded border border-stone-800/70">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#d4af37]" />
                <div>
                  <span className="text-stone-500 block text-[10px]">Net Ağırlık</span>
                  <span className="font-mono font-medium text-stone-200">{product.gram} Gram</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#d4af37]" />
                <div>
                  <span className="text-stone-500 block text-[10px]">Altın Ayarı</span>
                  <span className="font-medium text-stone-200">{product.karat}</span>
                </div>
              </div>
              <div className="col-span-2 flex items-center gap-2 pt-2 border-t border-stone-800/50">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-stone-400 text-[11px]">
                  Resmi Darphane Damgalı & Bayrak Kuyumculuk Sertifikalı
                </span>
              </div>
            </div>

            {/* WhatsApp Order Action */}
            <div className="pt-2">
              <a
                href={orderWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-button w-full py-3.5 px-4 rounded text-center text-xs sm:text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4 text-black" />
                <span>WhatsApp ile Fiyat Sor / Sipariş Ver</span>
              </a>
              <p className="text-[11px] text-center text-stone-500 mt-2">
                Dükkan telefonu: {storeInfo.phone} · Akçakale / Şanlıurfa
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
