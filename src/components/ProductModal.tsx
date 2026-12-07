import React from 'react';
import { Award, MessageCircle, Scale, ShieldCheck, X } from 'lucide-react';
import { Product, StoreInfo } from '../types';
import { buildWhatsAppLink, formatTRY } from '../data/storage';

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

  const whatsappMessage = `Merhaba Bayrak Kuyumculuk, "${product.name}" (${product.gram} gr, ${product.karat}, ${formatTRY(product.price)}) hakkında bilgi almak istiyorum.`;
  const orderWhatsAppUrl = buildWhatsAppLink(storeInfo.whatsapp, whatsappMessage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl bg-white text-[#141311] border border-[#DED7C9] shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#EFEAE0] bg-[#FAF8F5]">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span className="uppercase tracking-widest text-[#8A6D1B] font-medium">
              {product.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>Ürün Detayı</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-stone-500 hover:text-[#141311] transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-[#F2EFE8] border border-[#E5DFD3] aspect-square overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-xs text-stone-500 mb-1.5 tabular-nums">
                <span className="text-[#8A6D1B] font-medium">{product.karat}</span>
                <span aria-hidden="true"> · </span>
                <span>{product.gram} gr</span>
                <span aria-hidden="true"> · </span>
                <span className={product.inStock ? 'text-emerald-700' : 'text-amber-700'}>
                  {product.inStock ? 'Stokta Mevcut' : 'Sipariş Üzerine'}
                </span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#141311]">
                {product.name}
              </h3>
            </div>

            <div className="border-y border-[#EFEAE0] py-3.5 flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-wider text-stone-500">
                Liste Fiyatı
              </span>
              <span className="text-2xl font-semibold text-[#141311] tabular-nums">
                {formatTRY(product.price)}
              </span>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">{product.description}</p>

            <div className="grid grid-cols-2 gap-3 text-xs bg-[#FAF8F5] p-3.5 border border-[#E5DFD3]">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#8A6D1B]" />
                <div>
                  <span className="text-stone-500 block text-[11px]">Ağırlık</span>
                  <span className="font-medium text-[#141311] tabular-nums">
                    {product.gram} Gram
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#8A6D1B]" />
                <div>
                  <span className="text-stone-500 block text-[11px]">Ayar</span>
                  <span className="font-medium text-[#141311]">{product.karat}</span>
                </div>
              </div>
              <div className="col-span-2 flex items-center gap-2 pt-2 border-t border-[#E5DFD3]">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-stone-600 text-[11px]">
                  Resmi damgalı ve Bayrak Kuyumculuk ayar sertifikalıdır.
                </span>
              </div>
            </div>

            <div>
              <a
                href={orderWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full py-3.5 px-4 text-center text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ile Bilgi Al / Sipariş Ver</span>
              </a>
              <p className="text-[11px] text-center text-stone-500 mt-2 tabular-nums">
                Mağaza telefonu: {storeInfo.phone}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
