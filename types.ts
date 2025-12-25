
export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  reviews: Review[];
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'pending' | 'shipped' | 'delivered' | 'canceled';

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: number;
  customerEmail: string;
  isDigital: true;
}

export interface LoginLog {
  id: string;
  email: string;
  timestamp: number;
  status: 'SUCCESS' | 'FAILED';
  node: string;
}

export interface User {
  id: string; 
  uid: string;
  email: string;
  name: string;
  age: number;
  role: 'admin' | 'user';
  createdAt: number;
  lastLogin?: number;
  isBlocked?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Banner {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  isActive: boolean;
}

export interface AppSettings {
  maintenanceMode: boolean;
  globalDiscount: number;
  supportEmail: string;
  terminalName: string;
  allowReviews: boolean;
  accentColor: string;
  categories: Category[];
  banners: Banner[];
}

export enum AppRoute {
  HOME = '/',
  DISCOVER = '/discover',
  PRODUCT = '/product/:id',
  LOGIN = '/login',
  REGISTER = '/register',
  PROFILE = '/profile',
  CART = '/cart',
  CHECKOUT = '/checkout',
  PAYMENT = '/payment-gateway',
  ADMIN = '/admin'
}
