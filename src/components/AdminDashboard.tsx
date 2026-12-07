import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Edit3,
  ExternalLink,
  KeyRound,
  LogOut,
  Map,
  Package,
  Plus,
  RotateCcw,
  Store,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { AdminAuth, GoldRates, Product, StoreInfo } from '../types';
import { formatTRY, sanitizeMapUrl } from '../data/storage';
import { ProductFormModal, ProductFormValues } from './admin/ProductFormModal';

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

type AdminTab = 'products' | 'store' | 'map' | 'rates' | 'security';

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
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [toast, setToast] = useState<string | null>(null);

  const [storeForm, setStoreForm] = useState<StoreInfo>({ ...storeInfo });
  const [mapInput, setMapInput] = useState<string>(storeInfo.mapEmbedUrl);
  const [ratesForm, setRatesForm] = useState<GoldRates>({ ...goldRates });

  const [adminEmail, setAdminEmail] = useState(adminAuth.email);
  const [adminPhone, setAdminPhone] = useState(adminAuth.phone || '0532 602 02 58');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityError, setSecurityError] = useState('');

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleSaveProduct = (values: ProductFormValues) => {
    if (editingProduct) {
      onSaveProducts(
        products.map((p) => (p.id === editingProduct.id ? { ...p, ...values } : p))
      );
      notify('Ürün güncellendi.');
    } else {
      const next: Product = {
        id: `prod-${Date.now()}`,
        ...values,
        createdAt: new Date().toISOString(),
      };
      onSaveProducts([next, ...products]);
      notify('Yeni ürün eklendi.');
    }
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    onSaveProducts(products.filter((p) => p.id !== id));
    setDeleteConfirmId(null);
    notify('Ürün silindi.');
  };

  const handleSaveStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveStoreInfo(storeForm);
    notify('Mağaza bilgileri kaydedildi.');
  };

  const handleSaveMapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = { ...storeInfo, mapEmbedUrl: sanitizeMapUrl(mapInput) };
    onSaveStoreInfo(updated);
    setStoreForm(updated);
    notify('Harita konumu güncellendi.');
  };

  const handleSaveRatesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveGoldRates({
      ...ratesForm,
      lastUpdated: `Güncelleme: ${new Date().toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
      })}`,
    });
    notify('Altın kurları güncellendi.');
  };

  const handleSaveSecuritySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError('');

    if (currentPassword !== adminAuth.passwordHash) {
      setSecurityError('Mevcut şifre hatalı.');
      return;
    }
    if (newPassword && newPassword !== confirmPassword) {
      setSecurityError('Yeni şifreler eşleşmiyor.');
      return;
    }

    onSaveAdminAuth({
      email: adminEmail.trim(),
      phone: adminPhone.trim(),
      passwordHash: newPassword.trim() || adminAuth.passwordHash,
    });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    notify('Giriş bilgileri güncellendi.');
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'products', label: `Ürünler (${products.length})`, icon: <Package className="w-4 h-4" /> },
    { id: 'store', label: 'Mağaza Bilgileri', icon: <Store className="w-4 h-4" /> },
    { id: 'map', label: 'Harita Ayarı', icon: <Map className="w-4 h-4" /> },
    { id: 'rates', label: 'Altın Kurları', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'security', label: 'Hesap & Şifre', icon: <KeyRound className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#FAF8F5] text-[#141311] flex flex-col overflow-hidden">
      <header className="h-16 bg-[#0E0D0B] text-white border-b border-[#27241E] px-4 sm:px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <span className="font-display text-xl tracking-[0.12em] font-semibold">
            {storeInfo.name} · Yönetim
          </span>
          <span className="hidden sm:inline text-xs text-stone-400">
            {adminAuth.email}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-stone-300 hover:text-white border border-[#2D2A23] hover:border-[#D4AF37]/50 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Vitrine Dön</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-300 hover:text-white border border-rose-900/50 hover:bg-rose-950/60 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Çıkış</span>
          </button>
        </div>
      </header>

      {toast && (
        <div className="absolute top-20 right-6 z-50 bg-[#141311] text-white border border-[#D4AF37]/50 px-4 py-2.5 text-xs flex items-center gap-2 shadow-lg">
          <Check className="w-4 h-4 text-[#D4AF37]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <aside className="w-full md:w-60 bg-white border-b md:border-b-0 md:border-r border-[#E5DFD3] p-4 shrink-0 flex md:flex-col justify-between overflow-x-auto">
          <nav className="flex md:flex-col gap-1 min-w-max md:min-w-0">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141311] text-white'
                      : 'text-stone-600 hover:bg-[#FAF8F5] hover:text-[#141311]'
                  }`}
                >
                  <span className={active ? 'text-[#D4AF37]' : 'text-stone-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden md:block pt-4 border-t border-[#EFEAE0]">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex items-center gap-2 text-[11px] text-stone-500 hover:text-[#141311] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Varsayılanlara Sıfırla</span>
              </button>
            ) : (
              <div className="space-y-2 text-[11px]">
                <p className="text-stone-700 font-medium">Tüm veriler sıfırlansın mı?</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAllData();
                      setConfirmReset(false);
                      notify('Varsayılan ayarlara dönüldü.');
                    }}
                    className="px-2.5 py-1 bg-rose-700 text-white cursor-pointer"
                  >
                    Evet
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1 border border-[#DED7C9] text-stone-600 cursor-pointer"
                  >
                    İptal
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {activeTab === 'products' && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5DFD3]">
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#141311]">
                    Ürün Kataloğu
                  </h2>
                  <p className="text-xs text-stone-500">
                    Vitrindeki ürünleri ekleyin, düzenleyin veya kaldırın.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setIsProductModalOpen(true);
                  }}
                  className="btn-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider flex items-center gap-2 self-start cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Ürün</span>
                </button>
              </div>

              <div className="bg-white border border-[#E5DFD3] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F2EFE8] text-stone-600 uppercase tracking-wider border-b border-[#E5DFD3]">
                      <tr>
                        <th className="py-3 px-4">Görsel</th>
                        <th className="py-3 px-4">Ürün Adı</th>
                        <th className="py-3 px-4">Kategori</th>
                        <th className="py-3 px-4">Ayar</th>
                        <th className="py-3 px-4">Gram</th>
                        <th className="py-3 px-4">Fiyat</th>
                        <th className="py-3 px-4">Stok</th>
                        <th className="py-3 px-4 text-right">İşlem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFEAE0]">
                      {products.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FAF8F5] transition-colors">
                          <td className="py-2.5 px-4">
                            <div className="w-11 h-11 bg-[#F2EFE8] border border-[#E5DFD3] overflow-hidden">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </td>
                          <td className="py-2.5 px-4 font-medium text-[#141311] max-w-xs truncate">
                            {item.name}
                          </td>
                          <td className="py-2.5 px-4 text-stone-600">{item.category}</td>
                          <td className="py-2.5 px-4 text-[#8A6D1B] font-medium">{item.karat}</td>
                          <td className="py-2.5 px-4 tabular-nums">{item.gram} gr</td>
                          <td className="py-2.5 px-4 tabular-nums font-semibold">
                            {formatTRY(item.price)}
                          </td>
                          <td className="py-2.5 px-4">
                            <span
                              className={
                                item.inStock ? 'text-emerald-700' : 'text-amber-700'
                              }
                            >
                              {item.inStock ? 'Stokta' : 'Sipariş'}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProduct(item);
                                setIsProductModalOpen(true);
                              }}
                              className="p-1.5 border border-[#DED7C9] hover:border-[#141311] text-stone-700 cursor-pointer"
                              title="Düzenle"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(item.id)}
                              className="p-1.5 border border-rose-200 hover:bg-rose-50 text-rose-700 cursor-pointer"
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

          {activeTab === 'store' && (
            <div className="max-w-2xl space-y-6">
              <div className="pb-4 border-b border-[#E5DFD3]">
                <h2 className="font-display text-2xl font-medium text-[#141311]">
                  Mağaza ve İletişim Bilgileri
                </h2>
              </div>

              <form
                onSubmit={handleSaveStoreSubmit}
                className="bg-white border border-[#E5DFD3] p-6 space-y-4 text-xs"
              >
                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    İşletme Adı
                  </label>
                  <input
                    type="text"
                    value={storeForm.name}
                    onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                      Telefon
                    </label>
                    <input
                      type="text"
                      value={storeForm.phone}
                      onChange={(e) => setStoreForm({ ...storeForm, phone: e.target.value })}
                      required
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                      WhatsApp Numarası
                    </label>
                    <input
                      type="text"
                      value={storeForm.whatsapp}
                      onChange={(e) => setStoreForm({ ...storeForm, whatsapp: e.target.value })}
                      required
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    Açık Adres
                  </label>
                  <textarea
                    rows={3}
                    value={storeForm.address}
                    onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })}
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    Çalışma Saatleri
                  </label>
                  <input
                    type="text"
                    value={storeForm.workingHours}
                    onChange={(e) =>
                      setStoreForm({ ...storeForm, workingHours: e.target.value })
                    }
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    Üst Duyuru Satırı
                  </label>
                  <input
                    type="text"
                    value={storeForm.announcement}
                    onChange={(e) =>
                      setStoreForm({ ...storeForm, announcement: e.target.value })
                    }
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold px-5 py-2.5 font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Bilgileri Kaydet
                </button>
              </form>
            </div>
          )}

          {activeTab === 'map' && (
            <div className="max-w-3xl space-y-6">
              <div className="pb-4 border-b border-[#E5DFD3]">
                <h2 className="font-display text-2xl font-medium text-[#141311]">
                  Google Harita Ayarı
                </h2>
                <p className="text-xs text-stone-500">
                  Google Haritalar yerleştirme (iframe) kodunu veya bağlantısını yapıştırın.
                </p>
              </div>

              <form
                onSubmit={handleSaveMapSubmit}
                className="bg-white border border-[#E5DFD3] p-6 space-y-4 text-xs"
              >
                <textarea
                  rows={4}
                  value={mapInput}
                  onChange={(e) => setMapInput(e.target.value)}
                  placeholder='<iframe src="https://maps.google.com/..." ...></iframe>'
                  className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 leading-relaxed"
                />
                <button
                  type="submit"
                  className="btn-gold px-5 py-2.5 font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Haritayı Güncelle
                </button>
              </form>

              <div className="bg-white border border-[#E5DFD3] p-5 space-y-3">
                <span className="text-xs uppercase tracking-wider text-stone-500 font-medium block">
                  Önizleme
                </span>
                <div className="border border-[#DED7C9] h-64">
                  <iframe
                    title="Harita Önizleme"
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

          {activeTab === 'rates' && (
            <div className="max-w-2xl space-y-6">
              <div className="pb-4 border-b border-[#E5DFD3]">
                <h2 className="font-display text-2xl font-medium text-[#141311]">
                  Altın Kurları
                </h2>
              </div>

              <form
                onSubmit={handleSaveRatesSubmit}
                className="bg-white border border-[#E5DFD3] p-6 space-y-4 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(
                    [
                      ['gram24k', '24 Ayar Gram (TL)'],
                      ['gram22k', '22 Ayar Bilezik Gram (TL)'],
                      ['gram18k', '18 Ayar Gram (TL)'],
                      ['gram14k', '14 Ayar Gram (TL)'],
                      ['ceyrek', 'Çeyrek Altın (TL)'],
                      ['yarim', 'Yarım Altın (TL)'],
                      ['ata', 'Ata Lira (TL)'],
                    ] as const
                  ).map(([field, label]) => (
                    <div key={field}>
                      <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                        {label}
                      </label>
                      <input
                        type="number"
                        value={ratesForm[field]}
                        onChange={(e) =>
                          setRatesForm({ ...ratesForm, [field]: Number(e.target.value) })
                        }
                        className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 tabular-nums"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  className="btn-gold px-5 py-2.5 font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Kurları Güncelle
                </button>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="max-w-md space-y-6">
              <div className="pb-4 border-b border-[#E5DFD3]">
                <h2 className="font-display text-2xl font-medium text-[#141311]">
                  Yönetici Hesap Ayarları
                </h2>
              </div>

              {securityError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{securityError}</span>
                </div>
              )}

              <form
                onSubmit={handleSaveSecuritySubmit}
                className="bg-white border border-[#E5DFD3] p-6 space-y-4 text-xs"
              >
                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    Yönetici E-postası
                  </label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    Yetkili Telefon Numarası
                  </label>
                  <input
                    type="text"
                    value={adminPhone}
                    onChange={(e) => setAdminPhone(e.target.value)}
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2 tabular-nums"
                  />
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                    Mevcut Şifre
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                  />
                </div>

                <div className="border-t border-[#EFEAE0] pt-3 space-y-3">
                  <div>
                    <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                      Yeni Şifre (İsteğe Bağlı)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-stone-600 font-medium mb-1">
                      Yeni Şifre Tekrar
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-[#DED7C9] focus:border-[#141311] focus:outline-none px-3 py-2"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-gold px-5 py-2.5 font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Değişiklikleri Kaydet
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <div className="bg-white border border-[#DED7C9] p-6 max-w-sm w-full space-y-4">
            <h3 className="font-display text-xl font-medium text-[#141311]">
              Ürün Silinsin Mi?
            </h3>
            <p className="text-xs text-stone-600">
              Seçili ürün vitrinden kalıcı olarak kaldırılacaktır.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="px-3.5 py-1.5 text-xs text-stone-600 hover:text-[#141311] cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={() => handleDeleteProduct(deleteConfirmId)}
                className="px-4 py-1.5 text-xs bg-rose-700 hover:bg-rose-800 text-white cursor-pointer"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {isProductModalOpen && (
        <ProductFormModal
          initialProduct={editingProduct}
          onSave={handleSaveProduct}
          onClose={() => setIsProductModalOpen(false)}
        />
      )}
    </div>
  );
};
