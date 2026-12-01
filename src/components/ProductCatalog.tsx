import React, { useState, useMemo } from 'react';
import { Product, ProductCategory, StoreInfo } from '../types';
import { Search, Eye, MessageCircle, SlidersHorizontal, Check } from 'lucide-react';
import { buildWhatsAppLink } from '../data/storage';

interface ProductCatalogProps {
  products: Product[];
  storeInfo: StoreInfo;
  onSelectProduct: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  storeInfo,
  onSelectProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedKaratFilter, setSelectedKaratFilter] = useState<string>('Tümü');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'gram-asc' | 'gram-desc'>('featured');

  const categories: string[] = ['Tümü', 'Bilezik', 'Yüzük', 'Kolye', 'Saat', 'Aksesuar'];
  const karatOptions: string[] = ['Tümü', '24 Ayar', '22 Ayar', '18 Ayar', '14 Ayar', 'Mücevher'];

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        // Category filter
        if (selectedCategory !== 'Tümü' && item.category !== selectedCategory) {
          return false;
        }
        // Karat filter
        if (selectedKaratFilter !== 'Tümü' && !item.karat.includes(selectedKaratFilter)) {
          return false;
        }
        // Search filter
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase().trim();
          const matchName = item.name.toLowerCase().includes(q);
          const matchCategory = item.category.toLowerCase().includes(q);
          const matchKarat = item.karat.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          if (!matchName && !matchCategory && !matchKarat && !matchDesc) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'gram-asc') return a.gram - b.gram;
        if (sortBy === 'gram-desc') return b.gram - a.gram;
        // featured default
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      });
  }, [products, selectedCategory, selectedKaratFilter, searchQuery, sortBy]);

  return (
    <section id="katalog" className="py-16 bg-[#0d0d0d] border-b border-[#d4af37]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#d4af37] font-medium mb-2">
              <span>Seçkin Altın & Mücevher Vitrini</span>
              <span aria-hidden="true" className="text-stone-700">·</span>
              <span className="text-stone-400 font-normal">{filteredProducts.length} Model</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-medium text-white">
              Koleksiyonlar & <span className="gold-gradient-text italic font-semibold">Özel Tasarımlar</span>
            </h2>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Model veya ayar ara..."
              className="w-full bg-[#161616] border border-stone-800 focus:border-[#d4af37] focus:outline-none rounded pl-10 pr-4 py-2 text-xs text-stone-200 placeholder:text-stone-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-stone-500 hover:text-stone-300 text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Filter & Sorting Controls */}
        <div className="space-y-4 mb-8">
          {/* Category Tabs (Segmented Button Controls) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium rounded tracking-wider uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#d4af37] text-black font-semibold shadow-[0_0_12px_rgba(212,175,55,0.25)]'
                    : 'bg-[#161616] text-stone-400 hover:text-white hover:bg-[#202020] border border-stone-800/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sub Filters: Karat & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-stone-400 pt-2 border-t border-stone-900">
            {/* Karat selector */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-stone-500 font-medium shrink-0 flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#d4af37]" />
                Ayar:
              </span>
              {karatOptions.map((k) => (
                <button
                  key={k}
                  onClick={() => setSelectedKaratFilter(k)}
                  className={`px-2.5 py-1 rounded text-[11px] transition-colors cursor-pointer ${
                    selectedKaratFilter === k
                      ? 'bg-[#2a2415] text-[#d4af37] border border-[#d4af37]/40 font-medium'
                      : 'text-stone-400 hover:text-stone-200 bg-[#141414] border border-transparent'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            {/* Sort selector */}
            <div className="flex items-center gap-2">
              <span className="text-stone-500">Sırala:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Ürünleri sırala"
                className="bg-[#161616] border border-stone-800 rounded px-2.5 py-1 text-xs text-stone-300 focus:outline-none focus:border-[#d4af37] cursor-pointer"
              >
                <option value="featured">Öne Çıkanlar</option>
                <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
                <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
                <option value="gram-asc">Ağırlık: Hafiften Ağıra</option>
                <option value="gram-desc">Ağırlık: Ağırdan Hafife</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center luxury-card rounded-xl p-8 max-w-md mx-auto">
            <p className="text-stone-400 text-sm mb-4">
              Arama kriterlerinize uygun altın veya takı modeli bulunamadı.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Tümü');
                setSelectedKaratFilter('Tümü');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#202020] text-stone-200 text-xs rounded hover:bg-[#303030] transition-colors cursor-pointer"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const whatsappOrderUrl = buildWhatsAppLink(
                storeInfo.whatsapp,
                `Merhaba Bayrak Kuyumculuk, "${product.name}" (${product.karat}, ${product.gram} gr, ${product.price.toLocaleString('tr-TR')} ₺) hakkında bilgi almak ve sipariş vermek istiyorum.`
              );

              return (
                <div
                  key={product.id}
                  className="luxury-card rounded-xl overflow-hidden flex flex-col group border border-stone-800/80 hover:border-[#d4af37]/50 transition-all duration-300"
                >
                  {/* Image container */}
                  <div
                    onClick={() => onSelectProduct(product)}
                    className="relative aspect-[4/3] bg-[#121212] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-3">
                      <span className="px-3 py-1 rounded bg-black/80 backdrop-blur-sm text-[11px] text-[#d4af37] font-medium border border-[#d4af37]/40 flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detayları İncele</span>
                      </span>
                    </div>

                    {product.isFeatured && (
                      <span className="absolute top-2.5 left-2.5 text-[10px] uppercase font-semibold px-2 py-0.5 bg-[#d4af37] text-black rounded shadow-sm">
                        Öne Çıkan
                      </span>
                    )}

                    {!product.inStock && (
                      <span className="absolute top-2.5 right-2.5 text-[10px] uppercase font-semibold px-2 py-0.5 bg-stone-900/90 text-stone-300 border border-stone-700 rounded">
                        Sipariş Üzerine
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      {/* Zero-Pill Unboxed Metadata */}
                      <div className="flex items-center gap-2 text-xs text-stone-400 mb-1.5 font-light">
                        <span className="text-[#d4af37] font-medium">{product.karat}</span>
                        <span aria-hidden="true" className="text-stone-700">·</span>
                        <span className="font-mono tabular-nums text-stone-300">{product.gram} gr</span>
                        <span aria-hidden="true" className="text-stone-700">·</span>
                        <span className="text-stone-400">{product.category}</span>
                      </div>

                      <h3
                        onClick={() => onSelectProduct(product)}
                        className="text-sm font-semibold text-stone-100 line-clamp-1 group-hover:text-[#d4af37] transition-colors cursor-pointer"
                        title={product.name}
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-stone-400 line-clamp-2 mt-1 font-light leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Price and CTA row */}
                    <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-stone-400 block uppercase tracking-wider">Fiyat</span>
                        <span className="text-base font-mono tabular-nums font-bold text-white">
                          {product.price.toLocaleString('tr-TR')} ₺
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onSelectProduct(product)}
                          title="Detaylı Görünüm"
                          className="p-2 rounded bg-[#1c1c1c] hover:bg-[#282828] text-stone-300 hover:text-white transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={whatsappOrderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp Sipariş"
                          className="px-3 py-1.5 rounded bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] text-xs font-medium transition-all flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Sor</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
