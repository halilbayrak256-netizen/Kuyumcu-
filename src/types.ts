export type ProductCategory = 'Bilezik' | 'Yüzük' | 'Kolye' | 'Saat' | 'Aksesuar';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  karat: string;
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
  phone: string;
  passwordHash: string;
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
