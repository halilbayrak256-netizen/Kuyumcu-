import React, { useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import { Product, StoreInfo } from '../types';
import { buildWhatsAppLink, formatTRY } from '../data/storage';

interface ProductCatalogProps {
  products: Product[];
  storeInfo: StoreInfo;
  onSelectProduct: (product: Product) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'gram-asc' | 'gram-desc';

const CATEGORIES = ['Tümü', 'Bilezik', 'Yüzük', 'Kolye', 'Saat', 'Aksesuar'] as const;
const KARAT_OPTIONS = ['Tümü', '24 Ayar', '22 Ayar', '18 Ayar', '14 Ayar', 'Mücevher'] as const;

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  storeInfo,
  onSelectProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [selectedKarat, setSelectedKarat] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products
      .filter((item) => {
        if (selectedCategory !== 'Tümü' && item.category !== selectedCategory) return false;
        if (selectedKarat !== 'Tümü' && !item.karat.includes(selectedKarat)) return false;
        if (query) {
          const haystack = `${item.name} ${item.category} ${item.karat} ${item.description}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'gram-asc':
            return a.gram - b.gram;
          case 'gram-desc':
            return b.gram - a.gram;
          default:
            return Number(b.isFeatured) - Number(a.isFeatured);
        }
      });
  }, [products, selectedCategory, selectedKarat, searchQuery, sortBy]);

  return (
    <section id="katalog" className="py-16 lg:py-20 bg-[#FAF8F5] text-[#141311] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD3]">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D1B] font-medium mb-2">
              Mağaza Vitrini · {filteredProducts.length} Parça
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141311]">
              Koleksiyonlar ve Özel Modeller
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Model, ayar veya kategori ara..."
              className="w-full bg-white border border-[#DED7C9] focus:border-[#9E7E24] focus:outline-none rounded-sm pl-9 pr-8 py-2 text-xs text-[#141311] placeholder:text-stone-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700 cursor-pointer"
                aria-label="Aramayı temizle"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="py-6 space-y-4">
          <div className="flex items-center gap-6 overflow-x-auto border-b border-[#EAE5DA]">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`pb-3 text-xs uppercase tracking-[0.14em] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#141311] text-[#141311] font-semibold'
                      : 'border-transparent text-stone-500 hover:text-[#141311]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="text-stone-500 mr-1 shrink-0">Ayar:</span>
              {KARAT_OPTIONS.map((karat) => {
                const active = selectedKarat === karat;
                return (
                  <button
                    key={karat}
                    type="button"
                    onClick={() => setSelectedKarat(karat)}
                    className={`px-2.5 py-1 rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#141311] text-white font-medium'
                        : 'bg-[#EFECE5] text-stone-600 hover:text-[#141311]'
                    }`}
                  >
                    {karat}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-stone-500">
                Sıralama:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-[#DED7C9] rounded-sm px-2.5 py-1 text-xs text-[#141311] focus:outline-none focus:border-[#9E7E24] cursor-pointer"
              >
                <option value="featured">Vitrin Sırası</option>
                <option value="price-asc">Fiyat: Artan</option>
                <option value="price-desc">Fiyat: Azalan</option>
                <option value="gram-asc">Ağırlık: Hafiften Ağıra</option>
                <option value="gram-desc">Ağırlık: Ağırdan Hafife</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E5DFD3] max-w-md mx-auto mt-4 p-8">
            <p className="text-stone-600 text-sm mb-4">
              Seçtiğiniz kriterlere uyan bir ürün bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('Tümü');
                setSelectedKarat('Tümü');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#141311] text-white text-xs rounded-sm hover:bg-stone-800 transition-colors cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {filteredProducts.map((product) => {
              const whatsappUrl = buildWhatsAppLink(
                storeInfo.whatsapp,
                `Merhaba Bayrak Kuyumculuk, "${product.name}" (${product.karat}, ${product.gram} gr, ${formatTRY(product.price)}) hakkında bilgi almak istiyorum.`
              );

              return (
                <article
                  key={product.id}
                  className="bg-white border border-[#E7E1D5] hover:border-[#C5A235] transition-all duration-200 hover:-translate-y-0.5 flex flex-col group"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] bg-[#F2EFE8] overflow-hidden cursor-pointer block w-full text-left"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    {!product.inStock && (
                      <span className="absolute top-3 left-3 text-[11px] px-2 py-0.5 bg-[#141311]/90 text-white">
                        Sipariş Üzerine
                      </span>
                    )}
                  </button>

                  <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-stone-500 mb-1.5 tabular-nums">
                        <span className="text-[#8A6D1B] font-medium">{product.karat}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{product.gram} gr</span>
                        <span aria-hidden="true"> · </span>
                        <span>{product.category}</span>
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left text-[15px] font-medium text-[#141311] leading-snug line-clamp-2 hover:text-[#8A6D1B] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </div>

                    <div className="pt-3 border-t border-[#EFEAE0] flex items-center justify-between gap-2">
                      <span className="text-[15px] font-semibold text-[#141311] tabular-nums">
                        {formatTRY(product.price)}
                      </span>

                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-stone-600 hover:text-[#141311] underline underline-offset-4 cursor-pointer"
                        >
                          İncele
                        </button>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#141311] hover:text-[#128C7E] font-medium"
                          title="WhatsApp ile sor"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#1CA64C]" />
                          <span>Sor</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
