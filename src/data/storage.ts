import { Product, StoreInfo, AdminAuth, GoldRates } from '../types';

export const INITIAL_STORE_INFO: StoreInfo = {
  name: 'BAYRAK KUYUMCULUK',
  phone: '0532 602 02 58',
  whatsapp: '0532 602 02 58',
  address: 'Fevzi Çakmak Mahallesi, Akçakale Şanlıurfa Yolu, 63500 Akçakale/Şanlıurfa. İbrahim Gündoğan Caddesi Başkent Apartmanı No: F4',
  workingHours: 'Pazartesi - Cumartesi: 08:30 - 19:30 | Pazar: Randevu ile Açık',
  announcement: '✨ BAYRAK KUYUMCULUK · Akçakale / Şanlıurfa Güvenilir Altın & Mücevherat Vitrini · WhatsApp ile Doğrudan Sipariş ve Fiyat Bilgisi',
  // Valid default Google Maps embed for Akçakale Şanlıurfa
  mapEmbedUrl: 'https://maps.google.com/maps?q=Ak%C3%A7akale%2C%20%C5%9Eanl%C4%B1urfa%2C%20T%C3%BCrkiye&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const INITIAL_ADMIN_AUTH: AdminAuth = {
  email: 'admin@bayrak.com',
  phone: '0532 602 02 58',
  passwordHash: 'Bayrak63*',
};

export const INITIAL_GOLD_RATES: GoldRates = {
  gram24k: 3180,
  gram22k: 2950,
  gram18k: 2420,
  gram14k: 1890,
  ceyrek: 5210,
  yarim: 10420,
  tam: 20840,
  ata: 21390,
  lastUpdated: 'Canlı Piyasa Göstergesi (Kapalıçarşı & Güneydoğu)',
};

export const LUXURY_PRESET_IMAGES = [
  {
    name: '22 Ayar Trabzon Ajurlu Bilezik',
    url: '/src/assets/images/product_gold_bangle_1793811110693.jpg',
    category: 'Bilezik' as const,
  },
  {
    name: '18 Ayar Pırlanta Tektaş Yüzük',
    url: '/src/assets/images/product_diamond_ring_1793811111371.jpg',
    category: 'Yüzük' as const,
  },
  {
    name: '22 Ayar Reşat & Trabzon Hasır Gerdanlık',
    url: '/src/assets/images/product_gold_necklace_1793811112638.jpg',
    category: 'Kolye' as const,
  },
  {
    name: 'Lüks Altın & Çelik Kronograf Saat',
    url: '/src/assets/images/product_luxury_watch_1793811112592.jpg',
    category: 'Saat' as const,
  },
  {
    name: 'Vitrin Özel Koleksiyonu',
    url: '/src/assets/images/hero_jewelry_showcase_1793811108975.jpg',
    category: 'Aksesuar' as const,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: '22 Ayar El İşçiliği Ajurlu Trabzon Bilezik',
    category: 'Bilezik',
    karat: '22 Ayar',
    gram: 24.5,
    price: 74250,
    image: '/src/assets/images/product_gold_bangle_1793811110693.jpg',
    description: 'Akçakale kuyumculuk geleneğine uygun, 22 ayar saf altın üzerinde geleneksel ajurlu ve kabartmalı usta el işlemesi.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-01T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: '18 Ayar Pırlanta Montür Tektaş Yüzük',
    category: 'Yüzük',
    karat: '18 Ayar',
    gram: 4.8,
    price: 38500,
    image: '/src/assets/images/product_diamond_ring_1793811111371.jpg',
    description: '0.45 Karat F-VS berraklığında ışıltılı pırlanta, 18 ayar sarı altın tırnaklı montür tasarımı ile ömür boyu şıklık.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-01T11:00:00Z',
  },
  {
    id: 'prod-3',
    name: '22 Ayar Reşat Baskılı Hasır Altın Gerdanlık',
    category: 'Kolye',
    karat: '22 Ayar',
    gram: 42.0,
    price: 129000,
    image: '/src/assets/images/product_gold_necklace_1793811112638.jpg',
    description: 'Düğün ve özel günler için prestijli, altın pullu ve hasır örgülü geleneksel Şanlıurfa gerdanlık tasarımı.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-01T12:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Geneve Klasik Çift Renk Altın Kaplama Kronograf Saat',
    category: 'Saat',
    karat: 'Mücevher',
    gram: 85.0,
    price: 49500,
    image: '/src/assets/images/product_luxury_watch_1793811112592.jpg',
    description: 'Safir kristal cam, altın ve paslanmaz çelik kasa, lacivert kadran detaylı prestijli erkek kronograf saat.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-01T13:00:00Z',
  },
  {
    id: 'prod-5',
    name: '22 Ayar Şarnelli Ajda Model Düz Bilezik',
    category: 'Bilezik',
    karat: '22 Ayar',
    gram: 10.2,
    price: 30800,
    image: '/src/assets/images/product_gold_bangle_1793811110693.jpg',
    description: 'Hem günlük kullanıma hem yatırıma uygun, işçilik kaybı minimum olan popüler 22 ayar Ajda bilezik modeli.',
    inStock: true,
    isFeatured: false,
    createdAt: '2026-11-02T09:00:00Z',
  },
  {
    id: 'prod-6',
    name: '14 Ayar Baget Kesim Taşlı Zarafet Yüzük',
    category: 'Yüzük',
    karat: '14 Ayar',
    gram: 3.4,
    price: 9800,
    image: '/src/assets/images/product_diamond_ring_1793811111371.jpg',
    description: 'Modern geometrik hatlar, 14 ayar sarı altın üzerine titizlikle mıhlanmış ışıltılı zirkon ve baget taşlar.',
    inStock: true,
    isFeatured: false,
    createdAt: '2026-11-02T10:00:00Z',
  },
  {
    id: 'prod-7',
    name: '22 Ayar Dorika Toplu Modern Gerdanlık Kolye',
    category: 'Kolye',
    karat: '22 Ayar',
    gram: 18.6,
    price: 56900,
    image: '/src/assets/images/product_gold_necklace_1793811112638.jpg',
    description: 'Parlak ve kumlu dorika altın topların ahengiyle modern kadının zarafetini tamamlayan 22 ayar kolye.',
    inStock: true,
    isFeatured: false,
    createdAt: '2026-11-02T11:00:00Z',
  },
  {
    id: 'prod-8',
    name: '24 Ayar 10 Gram Yatırımlık Sertifikalı Külçe Altın',
    category: 'Aksesuar',
    karat: '24 Ayar',
    gram: 10.0,
    price: 32000,
    image: '/src/assets/images/hero_jewelry_showcase_1793811108975.jpg',
    description: '995.0 safiyette, İstanbul Altın Rafinerisi / Nadir damgalı, orijinal ambalajında ve seri numaralı yatırım altını.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-02T12:00:00Z',
  },
];

// Helper functions for LocalStorage management
const KEYS = {
  STORE_INFO: 'bayrak_store_info',
  ADMIN_AUTH: 'bayrak_admin_auth',
  PRODUCTS: 'bayrak_products',
  GOLD_RATES: 'bayrak_gold_rates',
  SESSION: 'bayrak_admin_session',
};

export const StorageService = {
  getStoreInfo(): StoreInfo {
    try {
      const data = localStorage.getItem(KEYS.STORE_INFO);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_STORE_INFO;
  },

  saveStoreInfo(info: StoreInfo): void {
    localStorage.setItem(KEYS.STORE_INFO, JSON.stringify(info));
  },

  getAdminAuth(): AdminAuth {
    try {
      const data = localStorage.getItem(KEYS.ADMIN_AUTH);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          email: parsed.email || INITIAL_ADMIN_AUTH.email,
          phone: parsed.phone || INITIAL_ADMIN_AUTH.phone,
          passwordHash: parsed.passwordHash || INITIAL_ADMIN_AUTH.passwordHash,
        };
      }
    } catch {
      // fallback
    }
    return INITIAL_ADMIN_AUTH;
  },

  saveAdminAuth(auth: AdminAuth): void {
    localStorage.setItem(KEYS.ADMIN_AUTH, JSON.stringify(auth));
  },

  getProducts(): Product[] {
    try {
      const data = localStorage.getItem(KEYS.PRODUCTS);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_PRODUCTS;
  },

  saveProducts(products: Product[]): void {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },

  getGoldRates(): GoldRates {
    try {
      const data = localStorage.getItem(KEYS.GOLD_RATES);
      if (data) return JSON.parse(data);
    } catch {
      // fallback
    }
    return INITIAL_GOLD_RATES;
  },

  saveGoldRates(rates: GoldRates): void {
    localStorage.setItem(KEYS.GOLD_RATES, JSON.stringify(rates));
  },

  isAdminLoggedIn(): boolean {
    return localStorage.getItem(KEYS.SESSION) === 'true';
  },

  setAdminLoggedIn(status: boolean): void {
    if (status) {
      localStorage.setItem(KEYS.SESSION, 'true');
    } else {
      localStorage.removeItem(KEYS.SESSION);
    }
  },

  resetAllData(): void {
    localStorage.setItem(KEYS.STORE_INFO, JSON.stringify(INITIAL_STORE_INFO));
    localStorage.setItem(KEYS.ADMIN_AUTH, JSON.stringify(INITIAL_ADMIN_AUTH));
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(KEYS.GOLD_RATES, JSON.stringify(INITIAL_GOLD_RATES));
  },
};

// Extracts clean URL if user pastes a full <iframe src="..." ...> tag or bare URL
export function sanitizeMapUrl(input: string): string {
  if (!input) return INITIAL_STORE_INFO.mapEmbedUrl;
  const trimmed = input.trim();
  if (trimmed.startsWith('<iframe') || trimmed.includes('src=')) {
    const match = trimmed.match(/src=["']([^"']+)["']/i);
    if (match && match[1]) {
      return match[1];
    }
  }
  return trimmed;
}

// Builds WhatsApp link for direct inquiry
export function buildWhatsAppLink(phone: string, text?: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const targetPhone = cleanPhone.startsWith('90')
    ? cleanPhone
    : cleanPhone.startsWith('0')
    ? '9' + cleanPhone
    : '90' + cleanPhone;

  const url = `https://wa.me/${targetPhone}`;
  if (text) {
    return `${url}?text=${encodeURIComponent(text)}`;
  }
  return url;
}

// Normalizes Turkish phone numbers to last 10 digits for accurate comparisons
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return digits;
}

