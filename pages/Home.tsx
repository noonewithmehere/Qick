
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, AppRoute } from '../types';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  products: Product[];
  addToCart: (p: Product) => void;
}

const Home: React.FC<HomeProps> = ({ products, addToCart }) => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in pt-6 md:pt-0">
      <div className="container mx-auto px-4">
        {/* Banner Section */}
        <div className="mb-8 rounded-3xl overflow-hidden shadow-2xl relative aspect-[21/9] bg-black">
          <img src="https://images.unsplash.com/photo-1550745679-3283f5c9e29a?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover opacity-60" alt="Banner" />
          <div className="absolute inset-0 p-6 flex flex-col justify-center">
            <span className="bg-lime-500 text-black px-2 py-0.5 rounded-lg text-[8px] font-black w-fit mb-3">NEW DROP</span>
            <h2 className="text-3xl md:text-6xl font-black text-white italic leading-none mb-3 tracking-tighter uppercase">Algorithm<br/>Revolution</h2>
            <button 
              onClick={() => navigate(AppRoute.DISCOVER)}
              className="bg-white text-black px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest w-fit hover:bg-lime-500 transition-colors italic active:scale-95"
            >
              Explore Now
            </button>
          </div>
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-6 px-2">
          <h2 className="text-lg font-black italic tracking-tighter uppercase">Recommended Assets</h2>
          <span 
            onClick={() => navigate(AppRoute.DISCOVER)}
            className="text-[9px] font-black text-lime-600 uppercase tracking-widest cursor-pointer hover:underline"
          >
            View All
          </span>
        </div>

        {/* Product Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 pb-12">
            {products.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">No assets matching criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
