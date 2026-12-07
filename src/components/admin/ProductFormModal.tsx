import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { Product, ProductCategory } from '../../types';
import { PRESET_IMAGES } from '../../data/storage';

export interface ProductFormValues {
  name: string;
  category: ProductCategory;
  karat: string;
  gram: number;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  isFeatured: boolean;
}

interface ProductFormModalProps {
  initialProduct: Product | null;
  onSave: (values: ProductFormValues) => void;
  onClose: () => void;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  initialProduct,
  onSave,
  onClose,
}) => {
  const [form, setForm] = useState<ProductFormValues>(() =>
    initialProduct
      ? {
          name: initialProduct.name,
          category: initialProduct.category,
          karat: initialProduct.karat,
          gram: initialProduct.gram,
          price: initialProduct.price,
          image: initialProduct.image,
          description: initialProduct.description,
          inStock: initialProduct.inStock,
          isFeatured: initialProduct.isFeatured,
        }
      : {
          name: '',
          category: 'Bilezik',
          karat: '22 Ayar',
          gram: 15,
          price: 45000,
          image: PRESET_IMAGES[0].url,
          description: '',
          inStock: true,
          isFeatured: false,
        }
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setForm((prev) => ({ ...prev, image: ev.target!.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({ ...form, name: form.name.trim() });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative bg-white text-[#141311] border border-[#DED7C9] p-6 max-w-2xl w-full my-8 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-[#EFEAE0]">
          <h3 className="font-display text-2xl font-medium text-[#141311]">
            {initialProduct ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-stone-400 hover:text-[#141311] p-1 cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
              Ürün Adı
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Örn: 22 Ayar Ajurlu Trabzon Bilezik"
              required
              className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                Kategori
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as ProductCategory })
                }
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311]"
              >
                <option value="Bilezik">Bilezik</option>
                <option value="Yüzük">Yüzük</option>
                <option value="Kolye">Kolye</option>
                <option value="Saat">Saat</option>
                <option value="Aksesuar">Aksesuar</option>
              </select>
            </div>

            <div>
              <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                Ayar
              </label>
              <select
                value={form.karat}
                onChange={(e) => setForm({ ...form, karat: e.target.value })}
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311]"
              >
                <option value="24 Ayar">24 Ayar</option>
                <option value="22 Ayar">22 Ayar</option>
                <option value="18 Ayar">18 Ayar</option>
                <option value="14 Ayar">14 Ayar</option>
                <option value="Mücevher">Mücevher &amp; Saat</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                Ağırlık (Gram)
              </label>
              <input
                type="number"
                step="0.01"
                min="0.1"
                value={form.gram}
                onChange={(e) =>
                  setForm({ ...form, gram: parseFloat(e.target.value) || 0 })
                }
                required
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311] tabular-nums"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                Fiyat (TL)
              </label>
              <input
                type="number"
                min="1"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: parseInt(e.target.value, 10) || 0 })
                }
                required
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311] tabular-nums"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block uppercase tracking-wider text-stone-600 font-medium">
              Ürün Fotoğrafı
            </label>

            <div className="grid grid-cols-5 gap-2">
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => setForm({ ...form, image: preset.url })}
                  className={`aspect-square overflow-hidden border cursor-pointer transition-opacity ${
                    form.image === preset.url
                      ? 'border-[#141311] ring-2 ring-[#D4AF37]'
                      : 'border-[#DED7C9] opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <label className="flex items-center gap-2 px-3 py-2 bg-[#FAF8F5] border border-[#DED7C9] hover:border-[#141311] text-stone-700 cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-[#8A6D1B]" />
                <span className="truncate">Cihazdan Fotoğraf Yükle</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Görsel URL adresi..."
                className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311] truncate"
              />
            </div>
          </div>

          <div>
            <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
              Açıklama
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Ürün özellikleri ve işçilik detayları..."
              className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 text-[#141311]"
            />
          </div>

          <div className="flex items-center gap-6 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                className="accent-[#141311] w-4 h-4"
              />
              <span className="text-stone-700">Stokta Mevcut</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                className="accent-[#141311] w-4 h-4"
              />
              <span className="text-stone-700">Öne Çıkar</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EFEAE0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-stone-600 hover:text-[#141311] cursor-pointer"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="btn-gold px-6 py-2 font-semibold uppercase tracking-wider cursor-pointer"
            >
              {initialProduct ? 'Kaydet' : 'Ürünü Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
