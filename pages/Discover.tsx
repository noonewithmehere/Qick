
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, AppRoute } from '../types';

interface DiscoverProps {
  products: Product[];
}

const Discover: React.FC<DiscoverProps> = ({ products }) => {
  const navigate = useNavigate();

  const trendingAssets = useMemo(() => {
    return [...products].sort(() => 0.5 - Math.random()).slice(0, 3);
  }, [products]);

  const surpriseMe = () => {
    const randomProduct = products[Math.floor(Math.random() * products.length)];
    navigate(AppRoute.PRODUCT.replace(':id', randomProduct.id));
  };

  return (
    <div className="animate-fade-in pb-20 pt-4 md:pt-0">
      {/* Compact Header */}
      <div className="bg-black text-white px-6 py-10 md:py-20 rounded-b-[2.5rem] shadow-2xl overflow-hidden relative mb-10">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-lime-400 font-black uppercase text-[8px] tracking-[0.4em] mb-2 block">Experimental Engine</span>
          <h1 className="text-3xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-6">
            Future<br/><span className="text-lime-400">Assets</span>
          </h1>
          <button 
            onClick={surpriseMe}
            className="bg-white text-black px-6 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center space-x-2 hover:bg-lime-500 transition-all active:scale-95 italic shadow-lg shadow-white/5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            <span>Surprise Me</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6 ml-2">Verified Repositories</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trendingAssets.map((asset, idx) => (
            <div 
              key={asset.id}
              onClick={() => navigate(AppRoute.PRODUCT.replace(':id', asset.id))}
              className="group cursor-pointer relative aspect-[1.1/1] rounded-[2.5rem] overflow-hidden bg-gray-900 shadow-xl transition-all hover:shadow-lime-500/10"
            >
              <img src={asset.image} alt={asset.name} className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <span className="text-lime-400 font-black text-[8px] uppercase tracking-widest mb-1 block">Trend Index {idx + 1}</span>
                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter leading-none mb-3">{asset.name}</h3>
                <div className="flex items-center space-x-3">
                  <span className="text-md font-black text-white italic">${asset.price.toLocaleString()}</span>
                  <div className="w-7 h-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-lime-500 group-hover:text-black transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Discover;
