
import React from 'react';
import { Link } from 'react-router-dom';
import { AppRoute, User } from '../types';

interface NavbarProps {
  user: User | null;
  cartCount: number;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, cartCount, onLogout }) => {
  return (
    <nav className="hidden md:flex bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 h-20 items-center">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to={AppRoute.HOME} className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-lime-400 font-black italic shadow-lg">Q</div>
          <span className="text-2xl font-black tracking-tighter text-gray-900 italic">QICK PREMIUM</span>
        </Link>

        <div className="flex items-center space-x-10">
          <div className="hidden lg:flex items-center space-x-8 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">
            <Link to={AppRoute.HOME} className="hover:text-black transition">Solutions</Link>
            <Link to={AppRoute.DISCOVER} className="hover:text-black transition">Security</Link>
            <Link to={AppRoute.HOME} className="hover:text-black transition">Enterprise</Link>
          </div>

          <div className="flex items-center space-x-6">
            {user ? (
              <div className="flex items-center space-x-6">
                <Link to={AppRoute.PROFILE} className="flex items-center space-x-3 group">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-black font-black text-[10px] group-hover:bg-black group-hover:text-lime-400 transition-all uppercase italic">
                    {user.email.charAt(0)}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black">Profile</span>
                </Link>
                {user.role === 'admin' && (
                  <Link to={AppRoute.ADMIN} className="text-[10px] font-black uppercase tracking-widest text-lime-600 border border-lime-600 px-3 py-1 rounded-lg">Admin</Link>
                )}
                <button onClick={onLogout} className="text-[10px] font-black uppercase text-red-400 hover:text-red-600">Logout</button>
              </div>
            ) : (
              <Link to={AppRoute.LOGIN} className="text-[10px] font-black uppercase tracking-[0.2em] bg-black text-lime-400 px-6 py-2 rounded-xl">Terminal Login</Link>
            )}

            <Link to={AppRoute.CART} className="relative group p-2 bg-gray-50 rounded-xl hover:bg-lime-100 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-black text-lime-400 text-[8px] font-black px-1.5 rounded-full">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
