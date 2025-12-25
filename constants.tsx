
import { Product } from './types';

export const ADMIN_EMAIL = 'admin@qick.com';
export const ADMIN_PASSWORD = 'password123';

const MOCK_REVIEWS = [
  { id: 'r1', userName: 'Sarah J.', rating: 5, comment: 'Incredible speed, worth every penny for our dev team.', date: Date.now() - 100000 },
  { id: 'r2', userName: 'Michael R.', rating: 4, comment: 'Solid documentation and implementation was a breeze.', date: Date.now() - 500000 }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Enterprise Search Algorithm v4',
    price: 499.00,
    description: 'Proprietary vector-search implementation optimized for low-latency retrieval on datasets exceeding 100M records. Fully multi-threaded and cloud-ready.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&w=800&q=80',
    category: 'Software',
    reviews: [...MOCK_REVIEWS],
    stock: 25
  },
  {
    id: '2',
    name: 'Secure-Gate VPN Protocol',
    price: 129.99,
    description: 'A custom layer-2 tunneling protocol designed for extreme privacy. Zero-knowledge architecture with automatic rotating keys.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    category: 'Security',
    reviews: [],
    stock: 50
  },
  {
    id: '3',
    name: 'AI Content Analyzer Pro',
    price: 89.00,
    description: 'Natural Language Processing module for sentiment analysis and entity extraction. Includes pre-trained models for 15 languages.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    category: 'Enterprise',
    reviews: [],
    stock: 100
  }
];
