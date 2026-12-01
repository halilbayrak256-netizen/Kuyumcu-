import React, { useState } from 'react';
import { Product, ProductCategory, StoreInfo, AdminAuth, GoldRates } from '../types';
import {
  Package,
  Store,
  Map,
  KeyRound,
  TrendingUp,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  Upload,
  LogOut,
  ExternalLink,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';
import { LUXURY_PRESET_IMAGES, sanitizeMapUrl } from '../data/storage';

interface AdminDashboardProps {
  storeInfo: StoreInfo;
  adminAuth: AdminAuth;
  products: Product[];
  goldRates: GoldRates;
  onSaveStoreInfo: (info: StoreInfo) => void;
  onSaveAdminAuth: (auth: AdminAuth) => void;
  onSaveProducts: (products: Product[]) => void;
  onSaveGoldRates: (rates: GoldRates) => void;
  onResetAllData: () => void;
  onLogout: () => void;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  storeInfo,
  adminAuth,
  products,
  goldRates,
  onSaveStoreInfo,
  onSaveAdminAuth,
  onSaveProducts,
  onSaveGoldRates,
  onResetAllData,
  onLogout,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'store' | 'map' | 'rates' | 'security'>('products');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Store Info Form state
  const [storeForm, setStoreForm] = useState<StoreInfo>({ ...storeInfo });

  // Map Embed Code state
  const [mapInput, setMapInput] = useState<string>(storeInfo.mapEmbedUrl);

  // Gold Rates state
  const [ratesForm, setRatesForm] = useState<GoldRates>({ ...goldRates });

  // Admin Security state
  const [adminEmail, setAdminEmail] = useState<string>(adminAuth.email);
  const [adminPhone, setAdminPhone] = useState<string>(adminAuth.phone || '0532 602 02 58');
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [securityError, setSecurityError] = useState<string>('');

  // Product CRUD Modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Product Form state
  const [productForm, setProductForm] = useState<{
    name: string;
    category: ProductCategory;
    karat: string;
    gram: number;
    price: number;
    image: string;
    description: string;
    inStock: boolean;
    isFeatured: boolean;
  }>({
    name: '',
    category: 'Bilezik',
    karat: '22 Ayar',
    gram: 10,
    price: 30000,
    image: LUXURY_PRESET_IMAGES[0].url,
    description: '',
    inStock: true,
    isFeatured: false,
  });

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  // Open product modal for new product
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: 'Bilezik',
      karat: '22 Ayar',
      gram: 15.0,
      price: 45000,
      image: LUXURY_PRESET_IMAGES[0].url,
      description: 'Akçakale kuyumculuk kalitesiyle işlenmiş özel model.',
      inStock: true,
      isFeatured: false,
    });
    setIsProductModalOpen(true);
  };

  // Open product modal for editing
  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category,
      karat: prod.karat,
      gram: prod.gram,
      price: prod.price,
      image: prod.image,
      description: prod.description,
      inStock: prod.inStock,
      isFeatured: prod.isFeatured,
    });
    setIsProductModalOpen(true);
  };

  // Save product (Add or Update)
  const handleSaveProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim()) return;

    if (editingProduct) {
      // Update
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...p,
              ...productForm,
            }
          : p
      );
      onSaveProducts(updated);
      showToast('Ürün başarıyla güncellendi.');
    } else {
      // Create new
      const newProd: Product = {
        id: `prod-${Date.now()}`,
        ...productForm,
        createdAt: new Date().toISOString(),
      };
      onSaveProducts([newProd, ...products]);
      showToast('Yeni ürün vitrine eklendi.');
    }

    setIsProductModalOpen(false);
  };

  // Delete product
  const handleDeleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    onSaveProducts(updated);
    setDeleteConfirmId(null);
    showToast('Ürün vitrinden silindi.');
  };

  // Handle local image file upload (converts to base64 data URL)
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setProductForm((prev) => ({
            ...prev,
            image: uploadEvent.target!.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Store Info
  const handleSaveStoreInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveStoreInfo(storeForm);
    showToast('Mağaza iletişim ve adres bilgileri güncellendi.');
  };

  // Save Map Embed Code
  const handleSaveMapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = sanitizeMapUrl(mapInput);
    const updated = {
      ...storeInfo,
      mapEmbedUrl: cleanUrl,
    };
    onSaveStoreInfo(updated);
    setStoreForm(updated);
    showToast('Google Harita kodu başarıyla güncellendi.');
  };

  // Save Gold Rates
  const handleSaveRatesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...ratesForm,
      lastUpdated: `Son Güncelleme: ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}`,
    };
    onSaveGoldRates(updated);
    showToast('Canlı altın ve piyasa fiyatları güncellendi.');
  };

  // Save Admin Security (Email & Password)
  const handleSaveSecuritySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError('');

    if (currentPassword !== adminAuth.passwordHash) {
      setSecurityError('Mevcut şifreniz hatalı.');
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setSecurityError('Yeni şifreler eşleşmiyor.');
      return;
    }

    const updatedAuth: AdminAuth = {
      email: adminEmail.trim(),
      phone: adminPhone.trim(),
      passwordHash: newPassword.trim() ? newPassword.trim() : adminAuth.passwordHash,
    };

    onSaveAdminAuth(updatedAuth);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showToast('Yönetici e-posta, telefon ve şifresi başarıyla güncellendi.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col overflow-hidden animate-fadeIn">
      {/* Admin Top Header */}
      <header className="h-16 bg-[#141414] border-b border-[#d4af37]/30 px-4 sm:px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full bg-[#d4af37] text-black font-bold font-serif flex items-center justify-center text-sm">
              B
            </span>
            <span className="font-serif-luxury text-lg tracking-wider font-semibold text-white">
              {storeInfo.name} · Yönetici Masası
            </span>
          </div>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded text-[11px] bg-[#d4af37]/15 text-[#d4af37] border border-[#d4af37]/30">
            {adminAuth.email}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs text-stone-300 hover:text-white bg-[#1e1e1e] hover:bg-[#282828] border border-stone-800 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Siteyi Önizle</span>
          </button>

          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs text-rose-300 hover:text-rose-100 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-900/60 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {successToast && (
        <div className="absolute top-20 right-6 z-50 bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 px-4 py-2.5 rounded-lg text-xs flex items-center gap-2 shadow-xl animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-[#0d0d0d] border-b md:border-b-0 md:border-r border-stone-800 p-4 shrink-0 flex md:flex-col justify-between overflow-x-auto">
          <nav className="flex md:flex-col gap-1.5 min-w-max md:min-w-0">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-medium transition-all text-left cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-md'
                  : 'text-stone-300 hover:bg-[#161616] hover:text-white'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Ürün Yönetimi ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('store')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-medium transition-all text-left cursor-pointer ${
                activeTab === 'store'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-md'
                  : 'text-stone-300 hover:bg-[#161616] hover:text-white'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>İşletme & İletişim</span>
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-medium transition-all text-left cursor-pointer ${
                activeTab === 'map'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-md'
                  : 'text-stone-300 hover:bg-[#161616] hover:text-white'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Harita (Maps Embed)</span>
            </button>

            <button
              onClick={() => setActiveTab('rates')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-medium transition-all text-left cursor-pointer ${
                activeTab === 'rates'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-md'
                  : 'text-stone-300 hover:bg-[#161616] hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Canlı Altın Kurları</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-xs font-medium transition-all text-left cursor-pointer ${
                activeTab === 'security'
                  ? 'bg-[#d4af37] text-black font-semibold shadow-md'
                  : 'text-stone-300 hover:bg-[#161616] hover:text-white'
              }`}
            >
              <KeyRound className="w-4 h-4" />
              <span>Giriş & Şifre Değiştir</span>
            </button>
          </nav>

          <div className="hidden md:block pt-4 border-t border-stone-800/80">
            <button
              onClick={() => {
                if (window.confirm('Tüm ürünleri ve ayarları ilk varsayılan haline döndürmek istiyor musunuz?')) {
                  onResetAllData();
                  showToast('Tüm veriler varsayılan Bayrak Kuyumculuk ayarlarına sıfırlandı.');
                }
              }}
              className="flex items-center gap-2 text-[11px] text-stone-500 hover:text-stone-300 transition-colors cursor-pointer w-full"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Varsayılanlara Sıfırla</span>
            </button>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto bg-[#0a0a0a]">
          {/* TAB 1: ÜRÜN YÖNETİMİ */}
          {activeTab === 'products' && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-800">
                <div>
                  <h2 className="text-xl font-serif-luxury font-semibold text-white">
                    Ürün Kataloğu Yönetimi (CRUD)
                  </h2>
                  <p className="text-xs text-stone-400">
                    Vitrindeki bilezik, yüzük, kolye, saat ve aksesuarları ekleyin, güncelleyin veya kaldırın.
                  </p>
                </div>
                <button
                  onClick={handleOpenAddProduct}
                  className="gold-button px-4 py-2.5 rounded text-xs font-semibold uppercase tracking-wider flex items-center gap-2 self-start cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Ürün Ekle</span>
                </button>
              </div>

              {/* Product Table */}
              <div className="luxury-card rounded-xl overflow-hidden border border-stone-800">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#141414] text-stone-400 uppercase tracking-wider border-b border-stone-800">
                      <tr>
                        <th className="py-3 px-4">Görsel</th>
                        <th className="py-3 px-4">Ürün Adı</th>
                        <th className="py-3 px-4">Kategori</th>
                        <th className="py-3 px-4">Ayar</th>
                        <th className="py-3 px-4">Gramaj</th>
                        <th className="py-3 px-4">Fiyat (₺)</th>
                        <th className="py-3 px-4">Durum</th>
                        <th className="py-3 px-4 text-right">İşlem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-800/60 text-stone-300">
                      {products.map((item) => (
                        <tr key={item.id} className="hover:bg-[#161616]/70 transition-colors">
                          <td className="py-2.5 px-4">
                            <div className="w-12 h-12 rounded bg-stone-900 border border-stone-800 overflow-hidden flex items-center justify-center">
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </td>
                          <td className="py-2.5 px-4 font-medium text-white max-w-xs truncate">
                            {item.name}
                            {item.isFeatured && (
                              <span className="ml-2 text-[9px] uppercase px-1.5 py-0.5 bg-[#d4af37]/20 text-[#d4af37] rounded">
                                Öne Çıkan
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-4 text-stone-400">{item.category}</td>
                          <td className="py-2.5 px-4 text-[#d4af37] font-medium">{item.karat}</td>
                          <td className="py-2.5 px-4 font-mono tabular-nums">{item.gram} gr</td>
                          <td className="py-2.5 px-4 font-mono tabular-nums font-semibold text-white">
                            {item.price.toLocaleString('tr-TR')} ₺
                          </td>
                          <td className="py-2.5 px-4">
                            <span
                              className={`text-[11px] font-medium ${
                                item.inStock ? 'text-emerald-400' : 'text-amber-400'
                              }`}
                            >
                              {item.inStock ? 'Stokta' : 'Sipariş'}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right space-x-2">
                            <button
                              onClick={() => handleOpenEditProduct(item)}
                              className="p-1.5 rounded bg-stone-800 hover:bg-stone-700 text-stone-200 hover:text-white transition-colors cursor-pointer"
                              title="Düzenle"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(item.id)}
                              className="p-1.5 rounded bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 hover:text-rose-100 transition-colors cursor-pointer"
                              title="Sil"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: İŞLETME BİLGİLERİ */}
          {activeTab === 'store' && (
            <div className="max-w-2xl space-y-6">
              <div className="pb-4 border-b border-stone-800">
                <h2 className="text-xl font-serif-luxury font-semibold text-white">
                  İşletme & İletişim Bilgileri
                </h2>
                <p className="text-xs text-stone-400">
                  Mağazanın telefon, WhatsApp, adres ve çalışma saatlerini buradan düzenleyin.
                </p>
              </div>

              <form onSubmit={handleSaveStoreInfoSubmit} className="luxury-card rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    İşletme Adı
                  </label>
                  <input
                    type="text"
                    value={storeForm.name}
                    onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })}
                    required
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      Telefon Numarası
                    </label>
                    <input
                      type="text"
                      value={storeForm.phone}
                      onChange={(e) => setStoreForm({ ...storeForm, phone: e.target.value })}
                      required
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      WhatsApp Hattı Numarası
                    </label>
                    <input
                      type="text"
                      value={storeForm.whatsapp}
                      onChange={(e) => setStoreForm({ ...storeForm, whatsapp: e.target.value })}
                      required
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Açık Adres Metni
                  </label>
                  <textarea
                    rows={3}
                    value={storeForm.address}
                    onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })}
                    required
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Çalışma Saatleri
                  </label>
                  <input
                    type="text"
                    value={storeForm.workingHours}
                    onChange={(e) => setStoreForm({ ...storeForm, workingHours: e.target.value })}
                    required
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Üst Kayan Duyuru Metni
                  </label>
                  <input
                    type="text"
                    value={storeForm.announcement}
                    onChange={(e) => setStoreForm({ ...storeForm, announcement: e.target.value })}
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="gold-button px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Bilgileri Kaydet
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: HARİTA AYARI */}
          {activeTab === 'map' && (
            <div className="max-w-3xl space-y-6">
              <div className="pb-4 border-b border-stone-800">
                <h2 className="text-xl font-serif-luxury font-semibold text-white">
                  Google Harita (Maps Embed) Ayarı
                </h2>
                <p className="text-xs text-stone-400">
                  Google Haritalar&apos;dan aldığınız &quot;Haritayı yerleştir&quot; (iframe) kodunu veya bağlantısını buraya yapıştırın. Ana sayfadaki harita anında güncellenecektir.
                </p>
              </div>

              <form onSubmit={handleSaveMapSubmit} className="luxury-card rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Google Maps Embed / iframe Kodu veya URL
                  </label>
                  <textarea
                    rows={4}
                    value={mapInput}
                    onChange={(e) => setMapInput(e.target.value)}
                    placeholder='Örn: <iframe src="https://maps.google.com/..." ...></iframe> veya https://...'
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono leading-relaxed"
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    İster doğrudan iframe kodunu komple yapıştırın, sistem içindeki bağlantıyı otomatik olarak ayıklar.
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="gold-button px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Harita Kodunu Uygula & Kaydet
                  </button>
                </div>
              </form>

              {/* Live Map Preview Box */}
              <div className="luxury-card rounded-xl p-6 space-y-3">
                <span className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold">
                  Canlı Harita Önizlemesi
                </span>
                <div className="rounded-lg overflow-hidden border border-stone-800 h-64 bg-black">
                  <iframe
                    title="Önizleme Haritası"
                    src={sanitizeMapUrl(mapInput)}
                    width="100%"
                    height="100%"
                    className="border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CANLI ALTIN KURLARI */}
          {activeTab === 'rates' && (
            <div className="max-w-2xl space-y-6">
              <div className="pb-4 border-b border-stone-800">
                <h2 className="text-xl font-serif-luxury font-semibold text-white">
                  Piyasa & Altın Fiyatları Ayarı
                </h2>
                <p className="text-xs text-stone-400">
                  Sitedeki canlı altın hesaplama aracının ve göstergelerin kullandığı gram ve sikke fiyatlarını güncelleyin.
                </p>
              </div>

              <form onSubmit={handleSaveRatesSubmit} className="luxury-card rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      24 Ayar Has Gram Altın (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.gram24k}
                      onChange={(e) => setRatesForm({ ...ratesForm, gram24k: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      22 Ayar Bilezik Gram (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.gram22k}
                      onChange={(e) => setRatesForm({ ...ratesForm, gram22k: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      18 Ayar Gram (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.gram18k}
                      onChange={(e) => setRatesForm({ ...ratesForm, gram18k: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      14 Ayar Gram (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.gram14k}
                      onChange={(e) => setRatesForm({ ...ratesForm, gram14k: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      Çeyrek Altın (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.ceyrek}
                      onChange={(e) => setRatesForm({ ...ratesForm, ceyrek: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      Yarım Altın (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.yarim}
                      onChange={(e) => setRatesForm({ ...ratesForm, yarim: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      Cumhuriyet / Ata Lira (₺)
                    </label>
                    <input
                      type="number"
                      value={ratesForm.ata}
                      onChange={(e) => setRatesForm({ ...ratesForm, ata: Number(e.target.value) })}
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="gold-button px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Fiyatları Güncelle
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 5: YÖNETİCİ GİRİŞ BİLGİLERİ */}
          {activeTab === 'security' && (
            <div className="max-w-md space-y-6">
              <div className="pb-4 border-b border-stone-800">
                <h2 className="text-xl font-serif-luxury font-semibold text-white">
                  Yönetici Giriş Bilgileri
                </h2>
                <p className="text-xs text-stone-400">
                  Admin paneline erişmek için kullandığınız e-posta ve şifrenizi buradan güncelleyebilirsiniz.
                </p>
              </div>

              {securityError && (
                <div className="p-3 rounded bg-rose-950/50 border border-rose-800/80 text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{securityError}</span>
                </div>
              )}

              <form onSubmit={handleSaveSecuritySubmit} className="luxury-card rounded-xl p-6 space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Yönetici E-Postası
                  </label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Doğrulama & Giriş Telefon Numarası
                  </label>
                  <input
                    type="text"
                    value={adminPhone}
                    onChange={(e) => setAdminPhone(e.target.value)}
                    required
                    placeholder="0532 602 02 58"
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white font-mono"
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    Telefonla SMS kodlu giriş veya şifre sıfırlama kodları bu numaraya yönlendirilir.
                  </p>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                    Mevcut Şifre (Doğrulama İçin)
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    placeholder="Mevcut şifrenizi giriniz"
                    className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="border-t border-stone-800 pt-3 space-y-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      Yeni Şifre (Değiştirmek İstemiyorsanız Boş Bırakın)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Yeni şifreniz"
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-400 font-medium mb-1.5">
                      Yeni Şifre Tekrar
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Yeni şifrenizi tekrar yazın"
                      className="w-full bg-[#161616] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="gold-button px-5 py-2.5 rounded text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Giriş Bilgilerini Güncelle
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#141414] border border-rose-900/60 rounded-xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-base font-semibold text-white">Ürünü Silmek İstiyor Musunuz?</h3>
            <p className="text-xs text-stone-400">
              Bu altın veya takı modeli vitrinden tamamen kaldırılacaktır. Bu işlem geri alınamaz.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-3.5 py-1.5 rounded text-xs text-stone-300 hover:bg-stone-800 transition-colors cursor-pointer"
              >
                İptal
              </button>
              <button
                onClick={() => handleDeleteProduct(deleteConfirmId)}
                className="px-3.5 py-1.5 rounded text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium transition-colors cursor-pointer"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Add / Edit Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <div className="relative bg-[#141414] border border-[#d4af37]/40 rounded-xl p-6 max-w-2xl w-full my-8 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <h3 className="text-lg font-serif-luxury font-semibold text-white">
                {editingProduct ? 'Ürünü Düzenle' : 'Vitrine Yeni Ürün Ekle'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="text-stone-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProductSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider text-stone-400 font-medium mb-1">
                  Ürün Adı
                </label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="Örn: 22 Ayar El İşçiliği Ajurlu Trabzon Bilezik"
                  required
                  className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-medium mb-1">
                    Kategori
                  </label>
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({ ...productForm, category: e.target.value as ProductCategory })
                    }
                    className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-white"
                  >
                    <option value="Bilezik">Bilezik</option>
                    <option value="Yüzük">Yüzük</option>
                    <option value="Kolye">Kolye</option>
                    <option value="Saat">Saat</option>
                    <option value="Aksesuar">Aksesuar</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-medium mb-1">
                    Altın Ayarı
                  </label>
                  <select
                    value={productForm.karat}
                    onChange={(e) => setProductForm({ ...productForm, karat: e.target.value })}
                    className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-white"
                  >
                    <option value="24 Ayar">24 Ayar (Saf / Külçe)</option>
                    <option value="22 Ayar">22 Ayar (Geleneksel)</option>
                    <option value="18 Ayar">18 Ayar (Mücevher)</option>
                    <option value="14 Ayar">14 Ayar (Modern Takı)</option>
                    <option value="Mücevher">Mücevher & Saat</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-medium mb-1">
                    Ağırlık (Gram)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.1"
                    value={productForm.gram}
                    onChange={(e) => setProductForm({ ...productForm, gram: parseFloat(e.target.value) || 0 })}
                    required
                    className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-medium mb-1">
                    Fiyat (₺)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: parseInt(e.target.value) || 0 })}
                    required
                    className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>

              {/* Photo selection with 3 ways: Presets, Upload, URL */}
              <div className="space-y-2">
                <label className="block uppercase tracking-wider text-stone-400 font-medium">
                  Ürün Fotoğrafı
                </label>

                {/* Preset Picker */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-stone-400">Hazır Lüks Fotoğraflardan Seç:</span>
                  <div className="grid grid-cols-5 gap-2">
                    {LUXURY_PRESET_IMAGES.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setProductForm({ ...productForm, image: preset.url })}
                        className={`relative rounded border aspect-square overflow-hidden cursor-pointer transition-all ${
                          productForm.image === preset.url
                            ? 'border-[#d4af37] ring-2 ring-[#d4af37]/60'
                            : 'border-stone-800 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Or Upload file / paste URL */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <span className="text-[11px] text-stone-400 block mb-1">Bilgisayardan / Telefondan Yükle:</span>
                    <label className="flex items-center gap-2 px-3 py-2 rounded bg-[#1a1a1a] border border-stone-700 hover:border-[#d4af37] text-stone-300 hover:text-white cursor-pointer transition-colors">
                      <Upload className="w-4 h-4 text-[#d4af37]" />
                      <span className="text-xs truncate">Dosya Seç (PNG/JPG)</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div>
                    <span className="text-[11px] text-stone-400 block mb-1">Veya Görsel URL&apos;si Yapıştır:</span>
                    <input
                      type="text"
                      value={productForm.image}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      placeholder="https://..."
                      className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-xs text-white truncate"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-stone-400 font-medium mb-1">
                  Ürün Açıklaması
                </label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Ürün işçiliği, özellikleri ve detayları..."
                  className="w-full bg-[#1a1a1a] border border-stone-700 focus:border-[#d4af37] rounded px-3 py-2 text-white"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="accent-[#d4af37] w-4 h-4 rounded"
                  />
                  <span className="text-stone-300">Stokta Mevcut</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.isFeatured}
                    onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                    className="accent-[#d4af37] w-4 h-4 rounded"
                  />
                  <span className="text-stone-300">Öne Çıkarılan Vitrin Ürünü</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-800">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 rounded text-stone-400 hover:text-white transition-colors cursor-pointer"
                >
                  Vazgeç
                </button>
                <button
                  type="submit"
                  className="gold-button px-6 py-2 rounded font-semibold uppercase tracking-wider cursor-pointer"
                >
                  {editingProduct ? 'Güncellemeleri Kaydet' : 'Ürünü Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
