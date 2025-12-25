
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem, AppRoute } from '../types';

interface CartProps {
  cart: CartItem[];
  onRemove: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ cart, onRemove }) => {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center min-h-[80vh] flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl border border-gray-100 animate-slide-up">
          <div className="w-24 h-24 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="h-10 w-10 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          </div>
          <h2 className="text-2xl font-black text-gray-900 uppercase italic tracking-tighter mb-4">Vault is Empty</h2>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-10 leading-relaxed">Your procurement list is currently void. Initialize a search to add assets.</p>
          <button 
            onClick={() => navigate(AppRoute.HOME)} 
            className="w-full bg-black text-lime-400 py-4 rounded-2xl font-black uppercase tracking-widest italic hover:scale-105 transition-all"
          >
            Go to Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl animate-slide-up">
      {/* Back Button */}
      <div className="flex items-center space-x-4 mb-10">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-black shadow-sm hover:shadow-md transition-all"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <h1 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter">Your Assets</h1>
      </div>

      <div className="space-y-6 mb-12">
        {cart.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center space-x-6 hover:shadow-md transition-all">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-grow">
              <span className="text-[9px] font-black text-lime-600 uppercase tracking-widest">{item.category}</span>
              <h3 className="text-lg font-black text-gray-900 uppercase italic tracking-tighter leading-none mb-2">{item.name}</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight line-clamp-1">{item.description}</p>
            </div>
            <div className="text-right flex flex-col items-end space-y-3">
              <span className="text-xl font-black italic tracking-tighter text-gray-900">${item.price.toLocaleString()}</span>
              <button 
                onClick={() => onRemove(item.id)}
                className="text-[9px] font-black uppercase tracking-widest text-red-400 hover:text-red-600 border-b border-transparent hover:border-red-600 transition-all"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-black text-white p-10 rounded-[3rem] shadow-2xl border-2 border-lime-400/20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Total Settlement</span>
            <span className="text-5xl font-black italic tracking-tighter text-lime-400 leading-none">${total.toLocaleString()}</span>
          </div>
          <div className="text-right text-gray-500 uppercase font-black text-[9px] tracking-widest">
            {cart.length} Asset Items // Secured
          </div>
        </div>
        
        <button 
          onClick={() => navigate(AppRoute.CHECKOUT)}
          className="w-full bg-lime-400 hover:bg-white text-black font-black py-6 rounded-[2rem] shadow-lg transition-all active:scale-95 uppercase text-xs tracking-[0.3em] italic"
        >
          Initialize Authorization
        </button>
        <p className="text-[8px] text-center text-gray-500 font-bold uppercase tracking-[0.4em] mt-6">
          Encrypted Transaction Protocol Active
        </p>
      </div>
    </div>
  );
};

export default Cart;
