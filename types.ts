import { LucideIcon } from 'lucide-react';

export interface MasFile {
  name: string;
  date: string;
  size: string;
}

export interface ProductSpecs {
  [key: string]: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  code: string;
  description: string;
  features: string[];
  specs: ProductSpecs;
  masFiles: MasFile[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  desc: string;
}

export type ScreenName = 'Home' | 'Catalog' | 'Detail' | 'Quote';

export interface RouteParams {
  categoryId?: string;
  categoryName?: string;
  product?: Product;
}

export interface NavigationProps {
  navigate: (screen: ScreenName, params?: RouteParams) => void;
  goBack: () => void;
}

export interface ScreenProps {
  navigation: NavigationProps;
  route: {
    params: RouteParams;
  };
}