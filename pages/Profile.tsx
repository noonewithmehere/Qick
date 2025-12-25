
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Product, Order } from '../types';

interface ProfileProps {
  user: User | null;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, products, setProducts, orders, onLogout }) => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Product, 'id'>>({
    name: '',
    price: 0,
    description: '',
    image: '',
    category: 'Software',
    reviews: [],
    stock: 100
  });

  if (!user) return null;

  const isAdmin = user.role === 'admin';
  const activeAssets = orders.flatMap(order => order.items);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.image) {
      alert("CRITICAL ERROR: Asset media (Image) is required for deployment.");
      return;
    }

    if (editingId) {
      setProducts(prev => prev.map(p => p.id === editingId ? { ...form, id: p.id } : p));
      setEditingId(null);
    } else {
      setProducts(prev => [{ ...form, id: `ASSET-${Date.now()}` }, ...prev]);
    }
    setForm({ name: '', price: 0, description: '', image: '', category: 'Software', reviews: [], stock: 100 });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      price: p.price,
      description: p.description,
      image: p.image,
      category: p.category,
      reviews: p.reviews || [],
      stock: p.stock
    });
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('PERMANENTLY DELETE ASSET FROM REPOSITORY?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="animate-fade-in pb-32 container mx-auto px-4 py-6 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate(-1)} 
            className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-black shadow-sm active:scale-90 transition-all hover:bg-black hover:text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-2xl font-black text-gray-900 uppercase italic tracking-tighter">
            {isAdmin ? 'Master Control Node' : 'Terminal Profile'}
          </h1>
        </div>
        <button 
          onClick={onLogout}
          className="text-[9px] font-black uppercase text-red-500 hover:text-red-700 tracking-widest border-b border-red-200"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="md:col-span-1 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-lime-400 font-black italic text-xl mb-4 shadow-xl">
            {user.email.charAt(0).toUpperCase()}
          </div>
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Operator ID</p>
          <p className="font-bold text-gray-900 mb-4 truncate text-sm">{user.email}</p>
          
          <div className="space-y-3">
             <div>
                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Access Protocol</p>
                <span className={`inline-block px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest mt-1 ${isAdmin ? 'bg-lime-500 text-black' : 'bg-gray-100 text-gray-600'}`}>
                  {isAdmin ? 'CHIEF ADMINISTRATOR' : 'STANDARD OPERATOR'}
                </span>
             </div>
          </div>
        </div>

        <div className="md:col-span-2 bg-black text-white p-6 rounded-[2rem] border-2 border-lime-400/20 relative overflow-hidden flex flex-col justify-center">
           <div className="relative z-10">
              <h3 className="text-lg font-black italic uppercase tracking-tighter text-lime-400 mb-1">
                {isAdmin ? 'SYSTEMS UNLOCKED' : 'SYSTEMS NOMINAL'}
              </h3>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed max-w-sm">
                {isAdmin ? 'Chief Administrator access granted. All asset parameters are modifiable via this terminal.' : 'Digital assets verified. Encryption active. All non-physical products and service handshakes are secured.'}
              </p>
           </div>
           <div className="absolute right-0 bottom-0 opacity-10">
              <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
           </div>
        </div>
      </div>

      {isAdmin && (
        <div className="mb-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border-2 border-black animate-fade-in overflow-hidden">
          <h2 className="text-xl font-black italic uppercase tracking-tighter mb-8 flex items-center gap-3">
            <span className="w-2 h-6 bg-lime-500"></span>
            {editingId ? 'Modify Digital Asset' : 'Deploy New Asset'}
          </h2>
          
          <form onSubmit={handleProductSubmit} className="space-y-6">
            {/* Live Image Preview & Selector */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
               <div className="w-full md:w-48 aspect-square bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-all group relative" onClick={() => fileInputRef.current?.click()}>
                  {form.image ? (
                    <>
                      <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                        <span className="text-[8px] font-black text-white uppercase tracking-widest">Change Media</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-4">
                       <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Select Image</p>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
               </div>

               <div className="flex-grow w-full space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      value={form.name} 
                      onChange={e => setForm({...form, name: e.target.value})} 
                      placeholder="Asset Title" 
                      className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" 
                      required 
                    />
                    <input 
                      type="number" 
                      value={form.price} 
                      onChange={e => setForm({...form, price: parseFloat(e.target.value)})} 
                      placeholder="Market Price ($)" 
                      className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" 
                      required 
                    />
                  </div>
                  <input 
                    type="text" 
                    value={form.image} 
                    onChange={e => setForm({...form, image: e.target.value})} 
                    placeholder="Or Paste Asset URL (HTTPS://...)" 
                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" 
                  />
                  <textarea 
                    value={form.description} 
                    onChange={e => setForm({...form, description: e.target.value})} 
                    placeholder="Technical Description..." 
                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none resize-none font-bold text-sm" 
                    rows={3} 
                    required
                  ></textarea>
               </div>
            </div>

            <div className="flex gap-4">
              <button type="submit" className="flex-grow py-5 bg-black text-lime-400 font-black rounded-2xl shadow-xl transition-all uppercase text-xs tracking-widest italic hover:bg-zinc-800 active:scale-95">
                {editingId ? 'Push Global Update' : 'Initialize Fleet Deployment'}
              </button>
              {editingId && (
                <button type="button" onClick={() => {setEditingId(null); setForm({name:'', price:0, description:'', image:'', category:'Software', reviews:[], stock:100})}} className="px-8 py-5 bg-gray-100 text-gray-500 font-black rounded-2xl uppercase text-[10px] tracking-widest italic">Abort Task</button>
              )}
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl overflow-hidden flex flex-col min-h-[400px]">
        <div className="bg-gray-900 p-6 flex justify-between items-center">
           <div className="flex items-center space-x-3">
             <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse"></div>
             <h2 className="text-[11px] font-black text-lime-400 uppercase tracking-[0.2em] italic">
               {isAdmin ? 'Global Repository Management' : 'Deployed Digital Assets'}
             </h2>
           </div>
           <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">
             {isAdmin ? `Total Assets: ${products.length}` : `Verified Licenses: ${activeAssets.length}`}
           </span>
        </div>

        <div className="p-8 flex-grow">
          {(isAdmin ? products : activeAssets).length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {(isAdmin ? products : activeAssets).map((asset, i) => (
                <div key={`${asset.id}-${i}`} className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-black transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-gray-100 flex-shrink-0">
                      <img src={asset.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-900 uppercase italic leading-none mb-1">{asset.name}</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">${asset.price.toLocaleString()}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-[8px] font-black text-lime-600 uppercase tracking-widest">{isAdmin ? 'Live in Store' : 'Active License'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {isAdmin ? (
                      <>
                        <button onClick={() => startEdit(asset)} className="px-4 py-2 bg-zinc-900 text-white text-[8px] font-black uppercase tracking-widest rounded-lg hover:bg-black transition-all">Modify</button>
                        <button onClick={() => handleDelete(asset.id)} className="px-4 py-2 bg-red-100 text-red-500 text-[8px] font-black uppercase tracking-widest rounded-lg hover:bg-red-500 hover:text-white transition-all">Sever</button>
                      </>
                    ) : (
                      <button className="px-4 py-2 bg-black text-white text-[8px] font-black uppercase tracking-widest rounded-lg hover:bg-lime-500 hover:text-black transition-all">Access Asset</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6 border border-dashed border-gray-200">
                <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">No Active Deployments</p>
              <p className="text-[8px] font-bold text-gray-300 uppercase tracking-widest max-w-[200px]">Initialize a procurement handshake to deploy assets to this node.</p>
              <button 
                onClick={() => navigate('/')}
                className="mt-8 px-8 py-3 bg-black text-lime-400 text-[9px] font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform italic"
              >
                Procurement Catalog
              </button>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-100">
           <div className="flex items-center justify-between px-4">
              <div className="flex items-center space-x-2">
                <span className="text-[7px] font-black text-gray-400 uppercase tracking-[0.3em]">Encryption:</span>
                <span className="text-[7px] font-black text-lime-600 uppercase tracking-[0.3em]">AES-256 Enabled</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[7px] font-black text-gray-400 uppercase tracking-[0.3em]">Auth Token:</span>
                <span className="text-[7px] font-mono font-bold text-gray-400">QK-{user.uid.split('-').pop()}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
