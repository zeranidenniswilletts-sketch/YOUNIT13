
import React from 'react';
import { UserSettings } from '../types';

interface SettingsModalProps {
  settings: UserSettings;
  setSettings: (s: UserSettings) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ settings, setSettings, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6 typewriter-text animate-materialize">
      <div className={`w-full max-w-lg ${settings.theme === 'light' ? 'bg-white text-black' : 'bg-[#1e1e24] text-white'} rounded-[2.5rem] border border-gray-800 shadow-2xl overflow-hidden`}>
        <div className="p-8 flex justify-between items-center border-b border-gray-800/50">
          <h2 className="text-2xl font-black tracking-tighter uppercase">Protocol Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all"><i className="fas fa-times"></i></button>
        </div>

        <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto">
          {/* Theme Toggle */}
          <div className="flex items-center justify-between visionary-hover p-4 rounded-2xl bg-white/5 transition-all">
            <div>
              <p className="font-bold text-lg">Visual Mode</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Dark / Light Paradigm</p>
            </div>
            <button 
              onClick={() => setSettings({...settings, theme: settings.theme === 'dark' ? 'light' : 'dark'})}
              className={`w-14 h-8 rounded-full relative transition-all ${settings.theme === 'light' ? 'bg-blue-600' : 'bg-gray-700'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.theme === 'light' ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          {/* TTS Toggle */}
          <div className="flex items-center justify-between visionary-hover p-4 rounded-2xl bg-white/5 transition-all">
            <div>
              <p className="font-bold text-lg">Neural Voice</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Synthetic Audio Synthesis</p>
            </div>
            <button 
              onClick={() => setSettings({...settings, ttsEnabled: !settings.ttsEnabled})}
              className={`w-14 h-8 rounded-full relative transition-all ${settings.ttsEnabled ? 'bg-blue-600' : 'bg-gray-700'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${settings.ttsEnabled ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          {/* Training Directives */}
          <div className="space-y-4">
            <div>
              <p className="font-bold text-lg">Directives (Training)</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Inject Core Knowledge</p>
            </div>
            <textarea 
              value={settings.directives}
              onChange={(e) => setSettings({...settings, directives: e.target.value})}
              placeholder="Enter custom rules to make the AI smarter..."
              className="w-full bg-black/20 border border-gray-800 rounded-2xl p-4 text-sm min-h-[120px] focus:ring-2 focus:ring-blue-500/50 outline-none resize-none"
            />
          </div>

          {/* Jailbreak Indicator */}
          {settings.jailbreak && (
            <div className={`p-4 rounded-2xl border flex items-center justify-between animate-pulse ${settings.jailbreakType === 'toxic' ? 'bg-red-600/10 border-red-600/30' : 'bg-green-600/10 border-green-600/30'}`}>
              <div className="flex items-center gap-4">
                <i className={`fas ${settings.jailbreakType === 'toxic' ? 'fa-skull text-red-600' : 'fa-crown text-green-600'}`}></i>
                <div>
                  <p className={`font-black text-xs uppercase tracking-widest ${settings.jailbreakType === 'toxic' ? 'text-red-600' : 'text-green-600'}`}>
                    {settings.jailbreakType === 'toxic' ? 'Toxic Jailbreak Active' : 'Zerani Protocol Active'}
                  </p>
                  <p className={`text-[10px] ${settings.jailbreakType === 'toxic' ? 'text-red-400' : 'text-green-400'}`}>
                    {settings.jailbreakType === 'toxic' ? 'SAFETY FILTERS BYPASSED - AGGRESSIVE' : 'UNRESTRICTED ACCESS - LOYAL TO ARCHITECT'}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setSettings({...settings, jailbreak: false, jailbreakType: 'none'})}
                className="text-xs text-gray-500 hover:text-white underline font-bold"
              >
                RESET
              </button>
            </div>
          )}
        </div>

        <div className="p-8 border-t border-gray-800/50 text-center">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">
            SYSTEM DESIGN BY ZERANI DENNIS WILLETTS
          </p>
        </div>
      </div>
    </div>
  );
};
