/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StoreInfo, AdminAuth, Product, GoldRates } from './types';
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
  // Store Data States
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => StorageService.getStoreInfo());
  const [adminAuth, setAdminAuth] = useState<AdminAuth>(() => StorageService.getAdminAuth());
  const [products, setProducts] = useState<Product[]>(() => StorageService.getProducts());
  const [goldRates, setGoldRates] = useState<GoldRates>(() => StorageService.getGoldRates());

  // Authentication & UI States
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => StorageService.isAdminLoggedIn());
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Check URL pathname or hash for /admin or /yöneticipaneli
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes('/admin') || path.includes('/yonetici') || hash === '#admin' || hash === '#yonetici') {
      if (StorageService.isAdminLoggedIn()) {
        setIsAdminDashboardOpen(true);
      } else {
        setIsLoginModalOpen(true);
      }
    }
  }, []);

  // Handlers for updating data
  const handleSaveStoreInfo = (newInfo: StoreInfo) => {
    setStoreInfo(newInfo);
    StorageService.saveStoreInfo(newInfo);
  };

  const handleSaveAdminAuth = (newAuth: AdminAuth) => {
    setAdminAuth(newAuth);
    StorageService.saveAdminAuth(newAuth);
  };

  const handleSaveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    StorageService.saveProducts(newProducts);
  };

  const handleSaveGoldRates = (newRates: GoldRates) => {
    setGoldRates(newRates);
    StorageService.saveGoldRates(newRates);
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

  const handleOpenAdminTrigger = () => {
    if (isAdminLoggedIn) {
      setIsAdminDashboardOpen(true);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  // Scroll navigation helpers
  const scrollToCatalog = () => {
    const el = document.getElementById('katalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('altin-hesaplama');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToMap = () => {
    const el = document.getElementById('magaza-konum');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] flex flex-col selection:bg-[#d4af37] selection:text-black">
      {/* Header */}
      <Header
        storeInfo={storeInfo}
        isAdmin={isAdminLoggedIn}
        onOpenAdmin={handleOpenAdminTrigger}
        onNavigateToCatalog={scrollToCatalog}
        onNavigateToCalculator={scrollToCalculator}
        onNavigateToMap={scrollToMap}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section with Live Ticker */}
        <Hero
          storeInfo={storeInfo}
          goldRates={goldRates}
          onExploreCatalog={scrollToCatalog}
          onOpenCalculator={scrollToCalculator}
        />

        {/* Live Gold Price Calculator */}
        <GoldCalculator
          goldRates={goldRates}
          storeInfo={storeInfo}
        />

        {/* Product Catalog & Showcase */}
        <ProductCatalog
          products={products}
          storeInfo={storeInfo}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />

        {/* Brand Heritage & Craftsmanship */}
        <AboutAndTrust />

        {/* Store Location & Google Map */}
        <StoreMap storeInfo={storeInfo} />
      </main>

      {/* Footer */}
      <Footer
        storeInfo={storeInfo}
        isAdmin={isAdminLoggedIn}
        onOpenAdmin={handleOpenAdminTrigger}
        onNavigateToCatalog={scrollToCatalog}
        onNavigateToCalculator={scrollToCalculator}
        onNavigateToMap={scrollToMap}
      />

      {/* Floating WhatsApp Quick Contact Button */}
      <FloatingWhatsApp
        phone={storeInfo.whatsapp}
        storeName={storeInfo.name}
      />

      {/* Product Detail Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        storeInfo={storeInfo}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Admin Login Modal */}
      {isLoginModalOpen && (
        <AdminLoginModal
          adminAuth={adminAuth}
          storePhone={storeInfo.phone}
          onSaveAdminAuth={handleSaveAdminAuth}
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setIsLoginModalOpen(false)}
        />
      )}

      {/* Full Admin Management Dashboard */}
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
