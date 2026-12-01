export type ProductCategory = 'Bilezik' | 'Yüzük' | 'Kolye' | 'Saat' | 'Aksesuar';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  karat: string; // e.g. '22 Ayar', '14 Ayar', '24 Ayar', '18 Ayar'
  gram: number;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface StoreInfo {
  name: string;
  phone: string;
  whatsapp: string;
  address: string;
  workingHours: string;
  announcement: string;
  mapEmbedUrl: string;
}

export interface AdminAuth {
  email: string;
  phone: string; // authorized phone number for SMS login and password recovery
  passwordHash: string; // stored plaintext/simple in localStorage for 100% local operation
}

export interface GoldRates {
  gram24k: number;
  gram22k: number;
  gram18k: number;
  gram14k: number;
  ceyrek: number;
  yarim: number;
  tam: number;
  ata: number;
  lastUpdated: string;
}
