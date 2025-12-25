
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppSettings, AppRoute } from '../types';

interface AdminSettingsProps {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
}

const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, setSettings }) => {
  const navigate = useNavigate();

  const handleUpdate = (updates: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl animate-slide-up pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => navigate(AppRoute.ADMIN)} 
            className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-black shadow-sm hover:bg-black hover:text-white transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <h1 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter leading-none">System Configuration</h1>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-black text-lime-600 uppercase tracking-[0.3em] block">Status: Encrypted</span>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">{settings.terminalName}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {/* Identity Section */}
        <section className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-2xl">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-8 flex items-center space-x-3">
            <span className="w-2 h-8 bg-lime-400"></span>
            <span>Terminal Identity</span>
          </h2>
          <div className="space-y-8">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-3 block">Network Signature (Terminal Name)</label>
              <input 
                type="text" 
                value={settings.terminalName}
                onChange={(e) => handleUpdate({ terminalName: e.target.value })}
                placeholder="Ex: QICK-GATE v3.0"
                className="w-full p-6 rounded-[1.5rem] bg-gray-50 border-2 border-transparent focus:border-black outline-none font-black text-sm transition-all uppercase tracking-widest"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-3 block">Primary Support Node (Email)</label>
              <input 
                type="email" 
                value={settings.supportEmail}
                onChange={(e) => handleUpdate({ supportEmail: e.target.value })}
                placeholder="Ex: support@qick.systems"
                className="w-full p-6 rounded-[1.5rem] bg-gray-50 border-2 border-transparent focus:border-black outline-none font-black text-sm transition-all"
              />
            </div>
          </div>
        </section>

        {/* Global Protocols */}
        <section className="bg-black text-white p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <svg className="w-48 h-48" fill="white" viewBox="0 0 20 20"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-8 text-lime-400">Core Protocols</h2>
          <div className="space-y-6">
            <div className="p-8 bg-white/5 rounded-[2.5rem] flex items-center justify-between border border-white/10 group transition-all hover:bg-white/10">
              <div>
                <span className="text-sm font-black uppercase italic text-white group-hover:text-lime-400">Maintenance Mode</span>
                <p className="text-[9px] text-zinc-500 uppercase font-black mt-1">Disconnects all public operator nodes</p>
              </div>
              <button 
                onClick={() => handleUpdate({ maintenanceMode: !settings.maintenanceMode })}
                className={`w-20 h-10 rounded-full relative transition-all shadow-inner ${settings.maintenanceMode ? 'bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'bg-zinc-800'}`}
              >
                <div className={`absolute top-1.5 w-7 h-7 bg-white rounded-full transition-all shadow-xl ${settings.maintenanceMode ? 'left-11' : 'left-1.5'}`}></div>
              </button>
            </div>
            <div className="p-8 bg-white/5 rounded-[2.5rem] flex items-center justify-between border border-white/10 group transition-all hover:bg-white/10">
              <div>
                <span className="text-sm font-black uppercase italic text-white group-hover:text-lime-400">Public Feedback (Reviews)</span>
                <p className="text-[9px] text-zinc-500 uppercase font-black mt-1">Enable/Disable user review submissions</p>
              </div>
              <button 
                onClick={() => handleUpdate({ allowReviews: !settings.allowReviews })}
                className={`w-20 h-10 rounded-full relative transition-all shadow-inner ${settings.allowReviews ? 'bg-lime-400' : 'bg-zinc-800'}`}
              >
                <div className={`absolute top-1.5 w-7 h-7 bg-white rounded-full transition-all shadow-xl ${settings.allowReviews ? 'left-11' : 'left-1.5'}`}></div>
              </button>
            </div>
          </div>
        </section>

        {/* Economic Control */}
        <section className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-2xl">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-8">Economic Engine</h2>
          <div className="p-10 bg-gray-900 rounded-[2.5rem] text-white">
            <div className="flex justify-between items-end mb-10">
              <div>
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] mb-4 block">Site-Wide Settlement Reduction</span>
                <span className="text-7xl font-black italic text-lime-400 tracking-tighter leading-none">-{settings.globalDiscount}%</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-black text-lime-400 uppercase tracking-widest animate-pulse">Broadcast Active</span>
              </div>
            </div>
            <div className="relative pt-2">
              <input 
                type="range" 
                min="0" 
                max="90" 
                step="5"
                value={settings.globalDiscount}
                onChange={(e) => handleUpdate({ globalDiscount: parseInt(e.target.value) })}
                className="w-full h-4 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-lime-400" 
              />
              <div className="flex justify-between mt-6 text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                <span>Base Line (0%)</span>
                <span>Max Override (90%)</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminSettings;
