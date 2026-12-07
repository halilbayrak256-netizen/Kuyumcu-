import { AdminAuth, GoldRates, Product, StoreInfo } from '../types';
import heroShowcaseImg from '../assets/images/hero_jewelry_showcase_1793811108975.jpg';
import bangleImg from '../assets/images/product_gold_bangle_1793811110693.jpg';
import ringImg from '../assets/images/product_diamond_ring_1793811111371.jpg';
import necklaceImg from '../assets/images/product_gold_necklace_1793811112638.jpg';
import watchImg from '../assets/images/product_luxury_watch_1793811112592.jpg';

export const HERO_IMAGE = heroShowcaseImg;

const LEGACY_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_jewelry_showcase_1793811108975.jpg': heroShowcaseImg,
  '/src/assets/images/product_gold_bangle_1793811110693.jpg': bangleImg,
  '/src/assets/images/product_diamond_ring_1793811111371.jpg': ringImg,
  '/src/assets/images/product_gold_necklace_1793811112638.jpg': necklaceImg,
  '/src/assets/images/product_luxury_watch_1793811112592.jpg': watchImg,
};

function resolveImage(src: string): string {
  return LEGACY_ASSET_MAP[src] || src;
}

export const INITIAL_STORE_INFO: StoreInfo = {
  name: 'BAYRAK KUYUMCULUK',
  phone: '0532 602 02 58',
  whatsapp: '0532 602 02 58',
  address:
    'Fevzi Çakmak Mahallesi, Akçakale Şanlıurfa Yolu, 63500 Akçakale/Şanlıurfa. İbrahim Gündoğan Caddesi Başkent Apartmanı No: F4',
  workingHours: 'Pazartesi - Cumartesi: 08:30 - 19:30 | Pazar: Randevu ile Açık',
  announcement: 'Akçakale, Şanlıurfa · Tüm altın ürünlerimiz resmi ayar damgalı ve sertifikalıdır',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Ak%C3%A7akale%2C%20%C5%9Eanl%C4%B1urfa%2C%20T%C3%BCrkiye&t=&z=15&ie=UTF8&iwloc=&output=embed',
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
  lastUpdated: 'Gün İçi Mağaza Kuru',
};

export const PRESET_IMAGES = [
  { name: '22 Ayar Ajurlu Bilezik', url: bangleImg, category: 'Bilezik' as const },
  { name: '18 Ayar Pırlanta Tektaş', url: ringImg, category: 'Yüzük' as const },
  { name: '22 Ayar Hasır Gerdanlık', url: necklaceImg, category: 'Kolye' as const },
  { name: 'Altın & Çelik Kronograf', url: watchImg, category: 'Saat' as const },
  { name: 'Vitrin Koleksiyonu', url: heroShowcaseImg, category: 'Aksesuar' as const },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: '22 Ayar El İşçiliği Ajurlu Trabzon Bilezik',
    category: 'Bilezik',
    karat: '22 Ayar',
    gram: 24.5,
    price: 74250,
    image: bangleImg,
    description:
      'Geleneksel ajurlu ve kabartmalı usta el işlemesi 22 ayar altın bilezik. Düğün ve özel günler için klasik form.',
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
    image: ringImg,
    description:
      '0.45 Karat F-VS berraklığında pırlanta ve 18 ayar sarı altın tırnaklı montür ile sade tektaş tasarımı.',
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
    image: necklaceImg,
    description:
      'Altın pullu ve el örgüsü hasır detaylarıyla hazırlanmış geleneksel Şanlıurfa gerdanlık modeli.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-01T12:00:00Z',
  },
  {
    id: 'prod-4',
    name: 'Geneve Klasik Çift Renk Kronograf Saat',
    category: 'Saat',
    karat: 'Mücevher',
    gram: 85.0,
    price: 49500,
    image: watchImg,
    description:
      'Safir kristal cam, altın kaplama detaylar ve paslanmaz çelik kasa ile lacivert kadranlı erkek kol saati.',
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
    image: bangleImg,
    description:
      'Günlük kullanım ve birikime uygun, işçilik farkı düşük 22 ayar sade Ajda bilezik.',
    inStock: true,
    isFeatured: false,
    createdAt: '2026-11-02T09:00:00Z',
  },
  {
    id: 'prod-6',
    name: '14 Ayar Baget Kesim Taşlı Yüzük',
    category: 'Yüzük',
    karat: '14 Ayar',
    gram: 3.4,
    price: 9800,
    image: ringImg,
    description:
      'Geometrik hatlı, 14 ayar sarı altın üzerine mıhlanmış baget taşlı zarif günlük yüzük.',
    inStock: true,
    isFeatured: false,
    createdAt: '2026-11-02T10:00:00Z',
  },
  {
    id: 'prod-7',
    name: '22 Ayar Dorika Toplu Gerdanlık Kolye',
    category: 'Kolye',
    karat: '22 Ayar',
    gram: 18.6,
    price: 56900,
    image: necklaceImg,
    description:
      'Parlak ve kumlu dorika topların sırayla dizildiği modern 22 ayar altın kolye.',
    inStock: true,
    isFeatured: false,
    createdAt: '2026-11-02T11:00:00Z',
  },
  {
    id: 'prod-8',
    name: '24 Ayar 10 Gram Sertifikalı Külçe Altın',
    category: 'Aksesuar',
    karat: '24 Ayar',
    gram: 10.0,
    price: 32000,
    image: heroShowcaseImg,
    description:
      '995.0 saflıkta, seri numaralı ve orijinal ambalajında yatırımlık 10 gram külçe altın.',
    inStock: true,
    isFeatured: true,
    createdAt: '2026-11-02T12:00:00Z',
  },
];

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
      // ignore corrupt storage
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
      // ignore corrupt storage
    }
    return INITIAL_ADMIN_AUTH;
  },

  saveAdminAuth(auth: AdminAuth): void {
    localStorage.setItem(KEYS.ADMIN_AUTH, JSON.stringify(auth));
  },

  getProducts(): Product[] {
    try {
      const data = localStorage.getItem(KEYS.PRODUCTS);
      if (data) {
        const parsed = JSON.parse(data) as Product[];
        return parsed.map((p) => ({ ...p, image: resolveImage(p.image) }));
      }
    } catch {
      // ignore corrupt storage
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
      // ignore corrupt storage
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

export function sanitizeMapUrl(input: string): string {
  if (!input) return INITIAL_STORE_INFO.mapEmbedUrl;
  const trimmed = input.trim();
  if (trimmed.startsWith('<iframe') || trimmed.includes('src=')) {
    const match = trimmed.match(/src=["']([^"']+)["']/i);
    if (match?.[1]) return match[1];
  }
  return trimmed;
}

export function buildWhatsAppLink(phone: string, text?: string): string {
  const digits = phone.replace(/\D/g, '');
  const target = digits.startsWith('90')
    ? digits
    : digits.startsWith('0')
    ? `9${digits}`
    : `90${digits}`;

  const url = `https://wa.me/${target}`;
  return text ? `${url}?text=${encodeURIComponent(text)}` : url;
}

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

export function formatTRY(amount: number): string {
  return `${Math.round(amount).toLocaleString('tr-TR')} TL`;
}
