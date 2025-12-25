
import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { AppRoute } from '../types';

interface GlobalHeaderProps {
  searchTerm: string;
  setSearchTerm: (s: string) => void;
  selectedCategory: string;
  setSelectedCategory: (c: string) => void;
  categories: string[];
  cartCount: number;
}

const GlobalHeader: React.FC<GlobalHeaderProps> = ({ 
  searchTerm, 
  setSearchTerm, 
  selectedCategory, 
  setSelectedCategory, 
  categories
}) => {
  const location = useLocation();
  
  const isHome = location.pathname === AppRoute.HOME;
  const isDiscover = location.pathname === AppRoute.DISCOVER;

  return (
    <div className="sticky top-0 z-50 bg-white">
      {/* Brand & Search Section (Mobile Only) */}
      {(isHome || isDiscover) && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to={AppRoute.HOME} className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-lime-400 font-black italic">Q</div>
              <span className="text-xl font-black text-gray-900 italic tracking-tighter uppercase">QICK</span>
            </Link>
          </div>
          
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-12 py-3 bg-gray-50 rounded-2xl border-none outline-none font-bold text-sm placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-gray-100 transition-all"
            />
            <svg className="h-5 w-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>
      )}

      {/* Category Selection (Only Home/Discover) */}
      {(isHome || isDiscover) && (
        <div className="bg-white overflow-x-auto hide-scrollbar whitespace-nowrap py-4 px-4 border-b border-gray-100 flex space-x-6 md:hidden">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="flex flex-col items-center group transition-all"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${selectedCategory === cat ? 'bg-black shadow-lg scale-110' : 'bg-gray-100 group-hover:bg-gray-200'}`}>
                <span className={`text-[8px] font-black uppercase italic ${selectedCategory === cat ? 'text-lime-400' : 'text-gray-900'}`}>{cat.charAt(0)}</span>
              </div>
              <span className={`text-[8px] font-black uppercase mt-1.5 tracking-widest ${selectedCategory === cat ? 'text-black' : 'text-gray-400'}`}>{cat}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default GlobalHeader;
