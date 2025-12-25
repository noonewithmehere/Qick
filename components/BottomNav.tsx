
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppRoute, User } from '../types';

interface BottomNavProps {
  cartCount: number;
  user: User | null;
}

const BottomNav: React.FC<BottomNavProps> = ({ cartCount, user }) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  const accountLink = user ? AppRoute.PROFILE : AppRoute.LOGIN;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around h-16 md:hidden z-[90] bottom-nav-shadow">
      <Link to={AppRoute.HOME} className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive(AppRoute.HOME) ? 'text-lime-600' : 'text-gray-400'}`}>
        <svg className="w-6 h-6" fill={isActive(AppRoute.HOME) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
        <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
      </Link>
      
      <Link to={AppRoute.DISCOVER} className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive(AppRoute.DISCOVER) ? 'text-lime-600' : 'text-gray-400'}`}>
        <svg className="w-6 h-6" fill={isActive(AppRoute.DISCOVER) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span className="text-[10px] font-bold uppercase tracking-widest">Discover</span>
      </Link>

      <Link to={AppRoute.CART} className={`flex flex-col items-center justify-center w-full h-full space-y-1 relative transition-colors ${isActive(AppRoute.CART) ? 'text-lime-600' : 'text-gray-400'}`}>
        <div className="relative">
          <svg className="w-6 h-6" fill={isActive(AppRoute.CART) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-black text-lime-400 text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest">Cart</span>
      </Link>

      <Link to={accountLink} className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive(accountLink) ? 'text-lime-600' : 'text-gray-400'}`}>
        <svg className="w-6 h-6" fill={isActive(accountLink) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
        <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
      </Link>
    </div>
  );
};

export default BottomNav;
