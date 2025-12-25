
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, Order, User, LoginLog, AppSettings, OrderStatus, AppRoute } from '../types';

interface AdminDashboardProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  users: User[];
  loginLogs: LoginLog[];
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  toggleUserBlock: (userId: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  products, 
  setProducts, 
  orders, 
  setOrders,
  users, 
  loginLogs,
  settings,
  setSettings,
  updateOrderStatus,
  toggleUserBlock
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'inventory' | 'stats' | 'users'>('inventory');
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<Omit<Product, 'id'>>({
    name: '', 
    price: 0, 
    description: '', 
    image: '', 
    category: 'Software', 
    reviews: [], 
    stock: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setProducts(prev => prev.map(p => p.id === editingId ? { ...form, id: p.id } : p));
      setEditingId(null);
    } else {
      setProducts(prev => [{ ...form, id: Date.now().toString() }, ...prev]);
    }
    // Clear form
    setForm({ name: '', price: 0, description: '', image: '', category: 'Software', reviews: [], stock: 0 });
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('PERMANENTLY DELETE THIS ASSET? This cannot be undone.')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6 bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter italic uppercase">Master Console</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mt-2">Operator Authority: Level 5 // {settings.terminalName}</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => navigate('/')} className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-black rounded-2xl transition-all uppercase text-[10px] tracking-widest">Visit Store</button>
          <button onClick={() => navigate('/admin/settings')} className="px-8 py-3 bg-lime-500 hover:bg-lime-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-lime-200 uppercase text-[10px] tracking-widest italic">System Config</button>
        </div>
      </div>

      <div className="flex bg-white rounded-3xl p-2 border border-gray-100 mb-10 shadow-sm overflow-x-auto">
        {[
          { id: 'inventory', label: 'Asset Management' },
          { id: 'stats', label: 'Sales Velocity' },
          { id: 'users', label: 'Operator Nodes' }
        ].map(t => (
          <button 
            key={t.id} 
            onClick={() => setActiveTab(t.id as any)}
            className={`flex-grow py-4 px-8 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === t.id ? 'bg-black text-lime-400 shadow-xl' : 'text-gray-400 hover:text-black'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'inventory' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-gray-100 sticky top-24">
              <h3 className="text-xl font-black italic uppercase tracking-tighter mb-8 text-gray-900">
                {editingId ? 'Modify Asset' : 'Deploy New Asset'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-2">Label</label>
                  <input 
                    type="text" 
                    value={form.name} 
                    onChange={e => setForm({...form, name: e.target.value})} 
                    placeholder="Product Label" 
                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 focus:border-lime-500 outline-none font-bold text-sm" 
                    required 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-2">Value ($)</label>
                    <input 
                      type="number" 
                      value={form.price} 
                      onChange={e => setForm({...form, price: parseFloat(e.target.value)})} 
                      placeholder="Price" 
                      className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-2">Available</label>
                    <input 
                      type="number" 
                      value={form.stock} 
                      onChange={e => setForm({...form, stock: parseInt(e.target.value)})} 
                      placeholder="Stock" 
                      className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" 
                      required 
                    />
                  </div>
                </div>
                <div>
                   <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-2">Media URL</label>
                   <input 
                    type="text" 
                    value={form.image} 
                    onChange={e => setForm({...form, image: e.target.value})} 
                    placeholder="Image URL" 
                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" 
                    required 
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-2">Classification</label>
                  <select 
                    value={form.category}
                    onChange={e => setForm({...form, category: e.target.value})}
                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm appearance-none"
                  >
                    {settings.categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block ml-2">Technical Description</label>
                  <textarea 
                    value={form.description} 
                    onChange={e => setForm({...form, description: e.target.value})} 
                    placeholder="Asset Description..." 
                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none resize-none font-bold text-sm" 
                    rows={4} 
                    required
                  ></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-black text-lime-400 font-black rounded-2xl shadow-2xl transition-all uppercase text-xs tracking-widest italic hover:bg-zinc-800">
                  {editingId ? 'Confirm Modification' : 'Deploy Asset'}
                </button>
                {editingId && (
                  <button type="button" onClick={() => {setEditingId(null); setForm({name:'', price:0, stock:0, image:'', category:'Software', description:'', reviews:[]})}} className="w-full py-2 text-[10px] font-black text-red-500 uppercase tracking-widest mt-2 hover:underline">Abort Edit</button>
                )}
              </form>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map(p => (
                <div key={p.id} className="bg-white p-6 rounded-[2.5rem] shadow-premium border border-gray-100 flex flex-col group hover:border-black transition-all">
                  <div className="relative aspect-video rounded-3xl overflow-hidden bg-gray-100 mb-6">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-black text-white px-3 py-1 rounded-xl text-[8px] font-black uppercase tracking-widest">{p.category}</span>
                    </div>
                  </div>
                  <h4 className="text-xl font-black uppercase italic tracking-tighter leading-none mb-2">{p.name}</h4>
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Market Value</p>
                      <p className="text-2xl font-black text-black italic">${p.price.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Stock</p>
                       <p className="text-sm font-black text-gray-900">{p.stock} Units</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <button onClick={() => startEdit(p)} className="flex-grow bg-zinc-900 text-white py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-lime-400 hover:text-black transition-all italic">Modify</button>
                    <button onClick={() => handleDelete(p.id)} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
          {[
            { label: 'Total Revenue', val: `$${orders.reduce((a, b) => a + b.total, 0).toLocaleString()}`, color: 'text-lime-600', sub: 'Verified across nodes' },
            { label: 'Settlement Queue', val: orders.filter(o => o.status === 'pending').length, color: 'text-orange-500', sub: 'Awaiting clearance' },
            { label: 'Global Repository', val: products.length, color: 'text-blue-500', sub: 'Deployed digital assets' }
          ].map((s, i) => (
            <div key={i} className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-premium group hover:border-black transition-all">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-4">{s.label}</p>
              <p className={`text-6xl font-black italic tracking-tighter ${s.color} leading-none mb-3`}>{s.val}</p>
              <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest">{s.sub}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-[3.5rem] shadow-premium border border-gray-100 overflow-hidden animate-fade-in">
          <div className="p-10 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-xl font-black uppercase italic tracking-tighter">Connected Node Operators</h3>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{users.length} Active Nodes</span>
          </div>
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-[0.5em]">
                <th className="px-10 py-6">Identifier</th>
                <th className="px-10 py-6">Access Role</th>
                <th className="px-10 py-6 text-right">Directives</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-10 py-8">
                    <p className="font-black text-gray-900 uppercase italic text-sm">{u.name || 'Anonymous Node'}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{u.email}</p>
                  </td>
                  <td className="px-10 py-8">
                    <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.2em] transition-all ${u.isBlocked ? 'bg-red-500 text-white' : 'bg-lime-400 text-black'}`}>
                      {u.isBlocked ? 'Revoked' : u.role}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <button onClick={() => toggleUserBlock(u.id)} className={`px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${u.isBlocked ? 'bg-black text-lime-400' : 'bg-gray-100 text-gray-500 hover:bg-red-500 hover:text-white'}`}>
                      {u.isBlocked ? 'Restore Access' : 'Wipe Access'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
