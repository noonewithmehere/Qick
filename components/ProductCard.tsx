
import React, { useState } from 'react';
import { Product, AppRoute } from '../types';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  addToCart?: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, addToCart }) => {
  const navigate = useNavigate();
  const [isExpanding, setIsExpanding] = useState(false);

  const handleBuyAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // 1. Show details (expand section)
    setIsExpanding(true);
    
    // 2. Add to cart & Redirect (with a tiny visual delay so they see the expansion)
    setTimeout(() => {
      if (addToCart) {
        addToCart(product);
        navigate(AppRoute.CART);
      }
    }, 400);
  };

  return (
    <div className="bg-white rounded-[2rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 group border border-transparent hover:border-lime-200 cursor-pointer flex flex-col h-full animate-slide-up relative overflow-hidden">
      
      {/* Product Image */}
      <div 
        onClick={() => navigate(AppRoute.PRODUCT.replace(':id', product.id))}
        className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50 mb-4"
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-black text-lime-400 px-2 py-1 rounded-lg text-[7px] font-black uppercase tracking-widest shadow-xl">
            {product.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div onClick={() => navigate(AppRoute.PRODUCT.replace(':id', product.id))} className="flex-grow">
        <h3 className="font-black text-gray-900 text-[11px] leading-tight uppercase tracking-tighter line-clamp-2 mb-2">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-black text-gray-900 tracking-tighter italic">
            ${product.price.toLocaleString()}
          </span>
          <div className="flex items-center space-x-1">
             <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
             <span className="text-[9px] font-black text-gray-400">4.9</span>
          </div>
        </div>
      </div>

      {/* Expanding Details Section (Animated on Buy Click) */}
      <div className={`transition-all duration-500 overflow-hidden ${isExpanding ? 'max-h-32 mb-4' : 'max-h-0'}`}>
        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
           <p className="text-[8px] font-bold text-gray-500 uppercase leading-relaxed tracking-tight">
             {product.description.slice(0, 80)}...
           </p>
           <div className="mt-2 text-[7px] font-black text-lime-600 uppercase tracking-widest flex items-center gap-1">
             <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
             INSTANT LICENSE ACTIVATED
           </div>
        </div>
      </div>

      {/* Buy Button */}
      <button 
        onClick={handleBuyAction}
        className={`w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest italic transition-all active:scale-95 shadow-lg ${isExpanding ? 'bg-lime-500 text-black animate-pulse' : 'bg-black text-lime-400 hover:bg-lime-400 hover:text-black'}`}
      >
        {isExpanding ? 'Processing...' : 'BUY NOW'}
      </button>
    </div>
  );
};

export default ProductCard;
