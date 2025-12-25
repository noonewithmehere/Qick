
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppRoute, User } from '../types';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const inputEmail = email.trim().toLowerCase();

    // MASTER ADMIN CHECK (PRIORITY)
    if (inputEmail === ADMIN_EMAIL.toLowerCase()) {
      if (password === ADMIN_PASSWORD) {
        const adminUser: User = {
          id: 'ADMIN-MASTER',
          uid: 'UID-ADMIN-001',
          email: ADMIN_EMAIL,
          name: 'Global Administrator',
          age: 30,
          role: 'admin',
          createdAt: Date.now()
        };
        onLogin(adminUser);
        // Save to storage for app state consistency
        localStorage.setItem('qick_auth_session', JSON.stringify(adminUser));
        navigate(AppRoute.ADMIN);
        return;
      } else {
        setError('CRITICAL: Admin password mismatch. Please check your credentials.');
        return;
      }
    }

    // REGULAR OPERATOR CHECK
    const savedUsers = JSON.parse(localStorage.getItem('qick_operators') || '[]');
    const user = savedUsers.find((u: User) => u.email.toLowerCase() === inputEmail);

    if (user) {
      if (password === 'password123' || user.password === password) { // Simple fallback
        onLogin(user);
        navigate(AppRoute.HOME);
      } else {
        setError('Invalid password for this operator node.');
      }
    } else {
      setError('Operator node not found. Please register or use Admin credentials.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-white">
      <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-premium w-full max-w-md animate-fade-in border border-gray-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-lime-400 font-black italic mx-auto mb-6 text-3xl shadow-xl">Q</div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Authorize Access</h2>
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-2">Enter your secure credentials below</p>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-2">Identifier (Email)</label>
            <input 
              type="text" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="admin@qick.com" 
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-lime-500 focus:ring-4 focus:ring-lime-50/50 outline-none transition-all font-bold text-sm" 
              required 
            />
          </div>
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-2">Security Key</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••" 
              className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-lime-500 focus:ring-4 focus:ring-lime-50/50 outline-none transition-all font-bold text-sm" 
              required 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-black text-lime-400 font-black py-5 rounded-2xl shadow-2xl transition-all active:scale-95 uppercase text-xs tracking-[0.3em] italic hover:bg-zinc-800"
          >
            Login to Terminal
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
            Don't have an account? <Link to={AppRoute.REGISTER} className="text-black underline decoration-lime-400 decoration-4">Register</Link>
          </p>
          <div className="mt-6 p-4 bg-gray-50 rounded-2xl">
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Admin Demo Access:</p>
            <p className="text-[9px] font-mono text-gray-600 mt-1 uppercase">admin@qick.com / password123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
