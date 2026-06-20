import React from 'react';
import { ClipboardList, Clock, CheckCircle2, TrendingUp } from 'lucide-react';

export default function StatsSummary({ tasks }) {
  const total = tasks.length;
  const todo = tasks.filter(t => t.status === 'todo').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
      {/* Total Card */}
      <div className="glass-panel p-5 rounded-2xl flex items-center justify-between transition duration-300 hover:border-purple-500/35">
        <div>
          <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">Toplam Görev</p>
          <h3 className="text-3xl font-bold mt-1 text-white">{total}</h3>
        </div>
        <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
          <ClipboardList className="w-6 h-6" />
        </div>
      </div>

      {/* Todo/Active Card */}
      <div className="glass-panel p-5 rounded-2xl flex items-center justify-between transition duration-300 hover:border-blue-500/35">
        <div>
          <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">Yapılacak</p>
          <h3 className="text-3xl font-bold mt-1 text-white">{todo}</h3>
        </div>
        <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
          <Clock className="w-6 h-6" />
        </div>
      </div>

      {/* In Progress Card */}
      <div className="glass-panel p-5 rounded-2xl flex items-center justify-between transition duration-300 hover:border-amber-500/35">
        <div>
          <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">Devam Eden</p>
          <h3 className="text-3xl font-bold mt-1 text-white">{inProgress}</h3>
        </div>
        <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
          <Clock className="w-6 h-6 pulse-dot" />
        </div>
      </div>

      {/* Completed Card */}
      <div className="glass-panel p-5 rounded-2xl flex items-center justify-between transition duration-300 hover:border-emerald-500/35">
        <div>
          <p className="text-slate-400 text-sm font-medium tracking-wide uppercase font-semibold">Tamamlanan</p>
          <h3 className="text-3xl font-bold mt-1 text-white">{completed}</h3>
        </div>
        <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
          <CheckCircle2 className="w-6 h-6" />
        </div>
      </div>

      {/* Progress Bar (Merged view or banner below stats) */}
      <div className="col-span-1 md:col-span-4 glass-panel p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg text-white">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-white">Genel Tamamlanma Oranı</h4>
            <p className="text-xs text-slate-400">Hedeflerinize ulaşma durumunuz</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-2/3">
          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700/50">
            <div 
              className="bg-gradient-to-r from-purple-500 via-indigo-500 to-emerald-500 h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <span className="text-sm font-bold text-white whitespace-nowrap min-w-[36px]">{completionRate}%</span>
        </div>
      </div>
    </div>
  );
}
