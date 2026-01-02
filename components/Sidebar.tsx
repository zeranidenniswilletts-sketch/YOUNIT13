
import React from 'react';
import { ChatSession } from '../types';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onOpenSettings: () => void;
  isOpen: boolean;
  toggleSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onOpenSettings,
  isOpen,
  toggleSidebar
}) => {
  return (
    <aside className={`
      ${isOpen ? 'translate-x-0 w-80' : '-translate-x-full w-0'}
      fixed md:relative z-50 h-full bg-[#0d0d10] border-r border-white/5 transition-all duration-500 ease-in-out flex flex-col typewriter-text
    `}>
      <div className="p-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-3xl">
            <i className="fas fa-microchip text-white text-sm"></i>
          </div>
          <span className="font-black text-2xl tracking-tighter text-white">YOUNIT13</span>
        </div>
        <button onClick={toggleSidebar} className="md:hidden text-gray-500 p-2"><i className="fas fa-times text-xl"></i></button>
      </div>

      <div className="px-8 mb-10">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-4 py-5 rounded-[1.5rem] bg-blue-600 hover:bg-blue-700 text-white font-black transition-all visionary-hover shadow-3xl text-sm tracking-widest"
        >
          <i className="fas fa-plus"></i>
          <span>NEW SESSION</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-4 custom-scrollbar">
        <div className="px-4 mb-6">
           <p className="text-[10px] text-gray-600 font-black uppercase tracking-[0.4em]">Intelligence Memory</p>
        </div>
        
        {sessions.length === 0 && (
          <div className="px-4 py-10 text-center">
            <p className="text-[10px] text-gray-700 font-bold uppercase tracking-widest">No previous visions found.</p>
          </div>
        )}

        {sessions.map(session => (
          <div 
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={`
              group flex items-center justify-between p-5 rounded-[1.5rem] cursor-pointer transition-all visionary-hover border border-transparent
              ${currentSessionId === session.id ? 'bg-white/5 text-white border-white/10 shadow-xl' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'}
            `}
          >
            <div className="flex items-center gap-4 overflow-hidden">
              <div className={`w-2 h-2 rounded-full ${currentSessionId === session.id ? 'bg-blue-500' : 'bg-gray-800'}`} />
              <span className="text-sm font-black truncate tracking-tight">{session.title}</span>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onDeleteSession(session.id); }}
              className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 text-red-500 rounded-xl transition-all"
            >
              <i className="fas fa-trash text-xs"></i>
            </button>
          </div>
        ))}
      </div>

      {/* Sidebar Footer Dashboard */}
      <div className="p-8 space-y-4">
        <div className="bg-white/5 rounded-3xl p-6 border border-white/5 space-y-4">
           <div className="flex justify-between items-center">
              <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Neural Link</p>
              <span className="text-[9px] font-black text-green-500 uppercase">Active</span>
           </div>
           <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-blue-600 rounded-full" />
           </div>
        </div>

        <button 
          onClick={onOpenSettings}
          className="w-full flex items-center gap-5 p-5 rounded-[2rem] bg-white/5 text-gray-400 hover:text-white transition-all visionary-hover border border-white/5 hover:border-blue-500/30 shadow-2xl"
        >
          <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center shrink-0">
            <i className="fas fa-terminal text-sm"></i>
          </div>
          <div className="text-left overflow-hidden">
            <p className="text-xs font-black tracking-widest uppercase">Protocol</p>
            <p className="text-[9px] text-gray-600 font-bold uppercase truncate">Settings & Training</p>
          </div>
        </button>
      </div>
    </aside>
  );
};
