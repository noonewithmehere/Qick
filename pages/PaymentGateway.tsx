
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '../types';

const PaymentGateway: React.FC = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'processing' | 'success'>('processing');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        navigate(AppRoute.HOME);
      }, 3500);
    }, 4500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-12 rounded-[3.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] border border-gray-100 text-center animate-slide-up">
        {status === 'processing' ? (
          <>
            <div className="relative w-24 h-24 mx-auto mb-10">
              <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-lime-500 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-4 bg-gray-50 rounded-full flex items-center justify-center">
                 <div className="w-1.5 h-1.5 bg-lime-500 rounded-full animate-ping"></div>
              </div>
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-4 italic uppercase tracking-tighter leading-none">Settling Assets</h2>
            <p className="text-gray-400 font-bold uppercase text-[9px] tracking-widest leading-relaxed">Securing clearance with the banking node. Do not disconnect terminal.</p>
            <div className="mt-12 flex justify-center space-x-3">
              <div className="w-1 h-1 bg-lime-500 rounded-full animate-bounce delay-75"></div>
              <div className="w-1 h-1 bg-lime-500 rounded-full animate-bounce delay-150"></div>
              <div className="w-1 h-1 bg-lime-500 rounded-full animate-bounce delay-300"></div>
            </div>
          </>
        ) : (
          <div className="animate-fade-in">
            <div className="w-24 h-24 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
              <svg className="h-12 w-12 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-4 italic uppercase tracking-tighter">Settled</h2>
            <p className="text-gray-400 font-bold uppercase text-[9px] tracking-widest mb-10 leading-relaxed max-w-[250px] mx-auto">Asset credentials have been dispatched to your identity terminal. Transmission successful.</p>
            <div className="h-1 w-full bg-gray-50 rounded-full overflow-hidden">
              <div className="h-full bg-lime-500 w-full animate-loading-bar"></div>
            </div>
            <p className="text-[8px] font-black text-gray-300 uppercase mt-4 tracking-widest">Returning to Base...</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes loadingBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-loading-bar {
          animation: loadingBar 3.5s linear forwards;
        }
      `}</style>
    </div>
  );
};

export default PaymentGateway;
