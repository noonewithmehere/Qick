
import React from 'react';
import { Link } from 'react-router-dom';
import { AppRoute } from '../types';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-10 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <Link to={AppRoute.HOME} className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-lime-400 font-black italic">Q</div>
              <span className="text-xl font-black tracking-tighter text-gray-900 uppercase italic">QICK</span>
            </Link>
            <div className="h-4 w-[1px] bg-gray-200 hidden md:block"></div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
              © 2025 QICK SYSTEMS INC.
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <span className="text-[8px] font-bold italic tracking-[0.4em] text-gray-300 uppercase">
              Encrypted Session // Active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
