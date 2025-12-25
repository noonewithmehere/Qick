
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AppRoute, User } from '../types';

interface RegisterProps {
  onRegister: (user: User) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const googlePreloadEmail = location.state?.googleEmail || '';

  const [email, setEmail] = useState(googlePreloadEmail);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isAuthorizing, setIsAuthorizing] = useState(false);

  useEffect(() => {
    if (googlePreloadEmail) {
      setEmail(googlePreloadEmail);
    }
  }, [googlePreloadEmail]);

  const handleGoogleAuth = () => {
    setIsAuthorizing(true);
    setTimeout(() => {
      setEmail('google.operator@gmail.com');
      setIsAuthorizing(false);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!googlePreloadEmail && password !== confirmPassword) {
      setError('SECURITY MISMATCH: PASSWORDS DO NOT ALIGN');
      return;
    }

    if (!name.trim()) {
      setError('IDENTITY ERROR: FULL NAME IS REQUIRED');
      return;
    }

    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 1) {
      setError('IDENTITY ERROR: INVALID AGE DATA');
      return;
    }

    onRegister({
      id: `USR-${Date.now()}`,
      uid: `QICK-UID-${Math.random().toString(36).toUpperCase().substr(2, 6)}`,
      email,
      name,
      age: ageNum,
      role: 'user',
      createdAt: Date.now()
    });

    navigate(AppRoute.HOME);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 relative">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md animate-fade-in border-4 border-black mt-20 mb-20 md:mt-0 md:mb-0">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-lime-400 font-black italic mx-auto mb-6 text-3xl shadow-xl">Q</div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic leading-none">
            {googlePreloadEmail ? 'FINALIZE PROFILE' : 'NEW OPERATOR'}
          </h2>
        </div>

        {error && <div className="mb-6 p-4 bg-red-100 border-2 border-red-500 text-red-700 font-black uppercase text-xs tracking-widest text-center">{error}</div>}

        {!googlePreloadEmail && (
          <button 
            onClick={handleGoogleAuth}
            disabled={isAuthorizing}
            className="w-full mb-6 flex items-center justify-center space-x-3 border-2 border-gray-100 py-4 rounded-2xl hover:bg-gray-50 transition-all active:scale-95"
          >
            {isAuthorizing ? <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div> : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Register via Google</span>
              </>
            )}
          </button>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Identity Email" className={`w-full px-5 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-black outline-none font-bold text-sm ${googlePreloadEmail ? 'opacity-50 pointer-events-none' : ''}`} required readOnly={!!googlePreloadEmail} />
          <div className="grid grid-cols-3 gap-4">
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" className="col-span-2 px-5 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-black outline-none font-bold text-sm" required />
            <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="Age" className="px-5 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-black outline-none font-bold text-sm" required />
          </div>
          {!googlePreloadEmail && (
            <>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Secure Passkey" className="w-full px-5 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-black outline-none font-bold text-sm" required />
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm Passkey" className="w-full px-5 py-4 rounded-2xl bg-gray-100 border-2 border-transparent focus:border-black outline-none font-bold text-sm" required />
            </>
          )}
          <button type="submit" className="w-full bg-black text-lime-400 font-black py-4 rounded-2xl shadow-2xl transition-all active:scale-[0.98] uppercase tracking-[0.2em] italic mt-4">
            {googlePreloadEmail ? 'FINALIZE PROFILE' : 'INITIALIZE ACCOUNT'}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-100 text-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Already Registered? <Link to={AppRoute.LOGIN} className="text-black font-black underline decoration-lime-400 decoration-4">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
