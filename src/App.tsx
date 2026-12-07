import { useEffect, useState } from 'react';
import { AdminAuth, GoldRates, Product, StoreInfo } from './types';
import { StorageService } from './data/storage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GoldCalculator } from './components/GoldCalculator';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { AboutAndTrust } from './components/AboutAndTrust';
import { StoreMap } from './components/StoreMap';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => StorageService.getStoreInfo());
  const [adminAuth, setAdminAuth] = useState<AdminAuth>(() => StorageService.getAdminAuth());
  const [products, setProducts] = useState<Product[]>(() => StorageService.getProducts());
  const [goldRates, setGoldRates] = useState<GoldRates>(() => StorageService.getGoldRates());

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => StorageService.isAdminLoggedIn());
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const wantsAdmin =
      path.includes('/admin') ||
      path.includes('/yonetici') ||
      hash === '#admin' ||
      hash === '#yonetici';

    if (!wantsAdmin) return;

    if (StorageService.isAdminLoggedIn()) {
      setIsAdminDashboardOpen(true);
    } else {
      setIsLoginModalOpen(true);
    }
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveStoreInfo = (next: StoreInfo) => {
    setStoreInfo(next);
    StorageService.saveStoreInfo(next);
  };

  const handleSaveAdminAuth = (next: AdminAuth) => {
    setAdminAuth(next);
    StorageService.saveAdminAuth(next);
  };

  const handleSaveProducts = (next: Product[]) => {
    setProducts(next);
    StorageService.saveProducts(next);
  };

  const handleSaveGoldRates = (next: GoldRates) => {
    setGoldRates(next);
    StorageService.saveGoldRates(next);
  };

  const handleResetAllData = () => {
    StorageService.resetAllData();
    setStoreInfo(StorageService.getStoreInfo());
    setAdminAuth(StorageService.getAdminAuth());
    setProducts(StorageService.getProducts());
    setGoldRates(StorageService.getGoldRates());
  };

  const handleLoginSuccess = () => {
    setIsAdminLoggedIn(true);
    StorageService.setAdminLoggedIn(true);
    setIsLoginModalOpen(false);
    setIsAdminDashboardOpen(true);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    StorageService.setAdminLoggedIn(false);
    setIsAdminDashboardOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141311] flex flex-col">
      <Header
        storeInfo={storeInfo}
        isAdmin={isAdminLoggedIn}
        onOpenAdmin={() =>
          isAdminLoggedIn ? setIsAdminDashboardOpen(true) : setIsLoginModalOpen(true)
        }
        onNavigateToCatalog={() => scrollToSection('katalog')}
        onNavigateToCalculator={() => scrollToSection('altin-hesaplama')}
        onNavigateToMap={() => scrollToSection('magaza-konum')}
      />

      <main className="flex-1">
        <Hero
          storeInfo={storeInfo}
          goldRates={goldRates}
          onExploreCatalog={() => scrollToSection('katalog')}
          onOpenCalculator={() => scrollToSection('altin-hesaplama')}
        />

        <ProductCatalog
          products={products}
          storeInfo={storeInfo}
          onSelectProduct={setSelectedProduct}
        />

        <GoldCalculator goldRates={goldRates} storeInfo={storeInfo} />

        <AboutAndTrust />

        <StoreMap storeInfo={storeInfo} />
      </main>

      <Footer
        storeInfo={storeInfo}
        isAdmin={isAdminLoggedIn}
        onOpenAdmin={() =>
          isAdminLoggedIn ? setIsAdminDashboardOpen(true) : setIsLoginModalOpen(true)
        }
        onNavigateToCatalog={() => scrollToSection('katalog')}
        onNavigateToCalculator={() => scrollToSection('altin-hesaplama')}
        onNavigateToMap={() => scrollToSection('magaza-konum')}
      />

      <FloatingWhatsApp phone={storeInfo.whatsapp} storeName={storeInfo.name} />

      <ProductModal
        product={selectedProduct}
        storeInfo={storeInfo}
        onClose={() => setSelectedProduct(null)}
      />

      {isLoginModalOpen && (
        <AdminLoginModal
          adminAuth={adminAuth}
          storePhone={storeInfo.phone}
          onSaveAdminAuth={handleSaveAdminAuth}
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setIsLoginModalOpen(false)}
        />
      )}

      {isAdminDashboardOpen && isAdminLoggedIn && (
        <AdminDashboard
          storeInfo={storeInfo}
          adminAuth={adminAuth}
          products={products}
          goldRates={goldRates}
          onSaveStoreInfo={handleSaveStoreInfo}
          onSaveAdminAuth={handleSaveAdminAuth}
          onSaveProducts={handleSaveProducts}
          onSaveGoldRates={handleSaveGoldRates}
          onResetAllData={handleResetAllData}
          onLogout={handleLogout}
          onClose={() => setIsAdminDashboardOpen(false)}
        />
      )}
    </div>
  );
}
