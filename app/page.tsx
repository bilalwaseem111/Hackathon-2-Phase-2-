'use client';
import { Plus, Trash2, CheckCircle, Circle, Zap } from 'lucide-react';

export default function TodoApp() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-xl shadow-2xl">
        <div className="flex items-center gap-2 mb-8">
          <div className="bg-cyan-500 p-2 rounded-lg">
            <Zap className="text-slate-900" size={20} fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            TaskFlow
          </h1>
        </div>
        
        <div className="relative mb-6">
          <input 
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 px-5 outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
            placeholder="Next task..."
          />
          <button className="absolute right-2 top-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold p-2 rounded-lg transition-colors">
            <Plus size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-800/50 rounded-xl hover:bg-slate-800/50 transition-all group">
            <div className="flex items-center gap-3">
              <Circle className="text-slate-600" size={20} />
              <span className="text-slate-300">Build the future</span>
            </div>
            <Trash2 className="text-slate-600 opacity-0 group-hover:opacity-100 hover:text-red-400 cursor-pointer transition-all" size={18} />
          </div>
        </div>
      </div>
    </div>
  );
}