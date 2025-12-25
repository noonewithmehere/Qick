
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem, User, AppRoute, Order } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  user: User;
  onPlaceOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'isDigital'>) => string;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, user, onPlaceOrder }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      onPlaceOrder({
        userId: user.id,
        items: cart,
        total: total,
        customerEmail: user.email
      });
      navigate(AppRoute.PAYMENT);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    } else {
      navigate(-1);
    }
  };

  if (cart.length === 0) {
    navigate(AppRoute.HOME);
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl animate-slide-up pb-32">
      {/* Wizard Header */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-black text-gray-900 uppercase italic tracking-tighter mb-2">Procurement Wizard</h1>
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${currentStep === s ? 'bg-black text-lime-400 scale-110 shadow-lg' : currentStep > s ? 'bg-lime-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                {currentStep > s ? '✓' : s}
              </div>
              {s < 3 && <div className={`h-[2px] w-8 mx-2 ${currentStep > s ? 'bg-lime-500' : 'bg-gray-100'}`}></div>}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-2xl min-h-[400px] flex flex-col">
        {currentStep === 1 && (
          <div className="animate-fade-in flex-grow">
            <h2 className="text-xl font-black uppercase italic tracking-tighter mb-6">Step 1: Identity Node</h2>
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Operator Terminal</p>
               <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-lime-400 font-black italic">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{user.email}</p>
                    <p className="text-[8px] font-black text-lime-600 uppercase tracking-widest">Authenticated & Secure</p>
                  </div>
               </div>
            </div>
            <p className="text-[10px] text-gray-400 font-bold uppercase leading-relaxed tracking-tight">
              Our AI brain has verified your session hash. By proceeding, you authorize this terminal to initialize a secure payment handshake.
            </p>
          </div>
        )}

        {currentStep === 2 && (
          <div className="animate-fade-in flex-grow">
            <h2 className="text-xl font-black uppercase italic tracking-tighter mb-6">Step 2: Asset Validation</h2>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center space-x-3">
                    <img src={item.image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                    <span className="text-[10px] font-black uppercase tracking-tight text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-[10px] font-black italic text-lime-600">${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="p-4 bg-lime-50 rounded-2xl border-2 border-lime-100 flex items-center space-x-3">
               <svg className="w-5 h-5 text-lime-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zM10 14a4 4 0 100-8 4 4 0 000 8zm0-2a2 2 0 110-4 2 2 0 010 4z" clipRule="evenodd"></path></svg>
               <span className="text-[9px] font-black text-lime-700 uppercase tracking-widest leading-none">All assets verified for instant distribution.</span>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="animate-fade-in flex-grow">
            <h2 className="text-xl font-black uppercase italic tracking-tighter mb-6">Step 3: Final Settlement</h2>
            <div className="bg-black text-white p-8 rounded-3xl mb-8 relative overflow-hidden">
               <div className="relative z-10">
                  <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block mb-2">Authorized Total</span>
                  <span className="text-5xl font-black italic text-lime-400 tracking-tighter">${total.toLocaleString()}</span>
                  <p className="text-[8px] font-black text-gray-400 uppercase mt-4 tracking-widest">Includes lifetime digital maintenance</p>
               </div>
               <div className="absolute top-0 right-0 opacity-10">
                  <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
               </div>
            </div>
            <p className="text-[10px] text-center text-gray-400 font-black uppercase tracking-widest italic">
              Ready to initialize QICK-GATE v3.0 Protocol
            </p>
          </div>
        )}

        {/* Wizard Actions */}
        <div className="mt-auto pt-8 flex items-center space-x-4">
           <button 
             onClick={handleBack}
             className="px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest text-gray-400 border border-gray-100 hover:bg-gray-50 transition-all"
           >
             {currentStep === 1 ? 'Cancel' : 'Back'}
           </button>
           <button 
             onClick={handleNext}
             className="flex-grow bg-black text-lime-400 py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] italic shadow-2xl hover:bg-gray-800 transition-all active:scale-95"
           >
             {currentStep === 3 ? 'Authorize Now' : 'Continue Path'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
