
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product, AppRoute, User } from '../types';

interface ProductDetailsProps {
  products: Product[];
  addToCart: (p: Product) => void;
  user: User | null;
  userOrders: string[];
  // Added onAddReview to fix the mismatch with App.tsx
  onAddReview: () => void;
}

// Destructured all props to satisfy TypeScript and allow internal usage
const ProductDetails: React.FC<ProductDetailsProps> = ({ products, addToCart, user, userOrders, onAddReview }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [loading, setLoading] = useState(false);

  if (!product) return null;

  const handleBuyNow = () => {
    setLoading(true);
    setTimeout(() => {
      addToCart(product);
      navigate(AppRoute.CART);
    }, 600);
  };

  return (
    <div className="container mx-auto px-4 py-10 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: Product Image */}
        <div className="relative group">
          <div className="aspect-square rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-premium">
            <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col justify-center">
          <div className="mb-4">
            <span className="bg-lime-100 text-lime-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{product.category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-6">{product.name}</h1>
          <div className="flex items-center gap-2 mb-8">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}
            </div>
            <span className="text-sm font-bold text-gray-400">({product.reviews.length} Expert Reviews)</span>
          </div>

          <p className="text-gray-500 text-lg leading-relaxed mb-10">{product.description}</p>

          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 mb-10">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Standard License</p>
                <p className="text-5xl font-black text-gray-900 tracking-tighter">${product.price.toLocaleString()}</p>
              </div>
              <p className="text-sm font-bold text-lime-600">Verified Deployment</p>
            </div>
            
            <button 
              onClick={handleBuyNow}
              disabled={loading}
              className="w-full bg-lime-500 hover:bg-lime-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-lime-200 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  <span>AUTHORIZE PROCUREMENT</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                   <img src={`https://i.pravatar.cc/150?u=${i}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-xs font-medium text-gray-400">Purchased by 500+ professionals this month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
