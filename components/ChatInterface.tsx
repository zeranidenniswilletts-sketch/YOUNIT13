
import React, { useState, useRef, useEffect } from 'react';
import { ChatSession, ModelType, ChatMessage, UserSettings, GroundingSource } from '../types';
import { sendMessageStream } from '../services/geminiService';
import { v4 as uuidv4 } from 'uuid';

interface ChatInterfaceProps {
  session: ChatSession;
  settings: UserSettings;
  setSettings: (s: UserSettings) => void;
  onUpdateMessages: (updater: (msgs: ChatMessage[]) => ChatMessage[], newTitle?: string) => void;
  toggleSidebar: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  session,
  settings,
  setSettings,
  onUpdateMessages,
  toggleSidebar
}) => {
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [useSearch, setUseSearch] = useState(false);
  const [systemLoad, setSystemLoad] = useState(Math.floor(Math.random() * 20) + 10);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    const interval = setInterval(() => {
      setSystemLoad(prev => Math.max(5, Math.min(95, prev + (Math.random() * 10 - 5))));
    }, 3000);
    return () => clearInterval(interval);
  }, [session.messages, isStreaming]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setSelectedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isStreaming) return;

    const trimmedInput = input.trim();
    if (trimmedInput === 'FEFRESWSD2012') {
      setSettings({ ...settings, jailbreak: true, jailbreakType: 'toxic' });
      setInput('');
      new Audio('https://www.soundjay.com/buttons/beep-10.mp3').play().catch(() => {});
      return;
    }

    if (trimmedInput === 'FEFRETWSD2012') {
      setSettings({ ...settings, jailbreak: true, jailbreakType: 'zerani' });
      setInput('');
      new Audio('https://www.soundjay.com/buttons/beep-07.mp3').play().catch(() => {});
      return;
    }

    const currentInput = input;
    const currentImage = selectedImage;
    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      parts: [{ text: currentInput, image: currentImage || undefined }],
      timestamp: Date.now()
    };

    const assistantId = uuidv4();
    const assistantMessage: ChatMessage = {
      id: assistantId,
      role: 'model',
      parts: [{ text: '' }],
      timestamp: Date.now(),
      isStreaming: true
    };

    const newTitle = session.title === 'New Mission' ? currentInput.slice(0, 30) : undefined;

    onUpdateMessages((prev) => [...prev, userMessage, assistantMessage], newTitle);
    setInput('');
    setSelectedImage(null);
    setIsStreaming(true);

    let fullText = "";
    await sendMessageStream(
      session.model,
      [...session.messages, userMessage].map(m => ({
        role: m.role,
        parts: m.parts.map(p => ({ text: p.text || "" }))
      })),
      currentInput,
      settings,
      (chunk) => {
        fullText += chunk;
        onUpdateMessages(prev => prev.map(m => m.id === assistantId ? { ...m, parts: [{ text: fullText }] } : m));
      },
      (finalText, sources) => {
        setIsStreaming(false);
        onUpdateMessages(prev => prev.map(m => m.id === assistantId ? { ...m, parts: [{ text: finalText }], isStreaming: false, groundingSources: sources } : m));
      },
      currentImage || undefined,
      useSearch
    );
  };

  return (
    <div className={`flex-1 flex flex-col h-full relative ${settings.theme === 'light' ? 'bg-[#f1f5f9]' : 'bg-[#0a0a0c]'}`}>
      {/* FEATURE: Visionary Status Header */}
      <header className="h-24 border-b border-white/5 flex items-center justify-between px-10 backdrop-blur-3xl sticky top-0 z-20 typewriter-text overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-indigo-600/5 pointer-events-none" />
        
        <div className="flex items-center gap-6">
          <button onClick={toggleSidebar} className="p-3 bg-white/5 border border-white/10 rounded-2xl visionary-hover">
            <i className="fas fa-bars"></i>
          </button>
          <div>
            <h2 className="text-xl font-black tracking-tighter uppercase mb-1">{session.title}</h2>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${isStreaming ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`} />
                {isStreaming ? 'Processing Vision...' : 'System Idle'}
              </span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">|</span>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Load: {systemLoad.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-3 px-6 py-3 rounded-full text-[10px] font-black tracking-widest border transition-all ${settings.jailbreak ? 'border-red-600 bg-red-600/10 text-red-600 animate-pulse' : 'border-blue-600/30 text-blue-400 bg-blue-600/5'}`}>
            <i className={`fas ${settings.jailbreak ? 'fa-skull' : 'fa-shield-halved'}`}></i>
            {settings.jailbreak ? (settings.jailbreakType === 'toxic' ? 'TOXIC OVERRIDE' : 'ZERANI PROTOCOL') : 'SECURE CHANNEL'}
          </div>
          <button 
            onClick={() => setUseSearch(!useSearch)}
            className={`px-6 py-3 rounded-full text-[10px] font-black tracking-widest transition-all visionary-hover shadow-xl ${useSearch ? 'bg-blue-600 text-white shadow-blue-500/20' : 'bg-white/5 text-gray-500 border border-white/10'}`}
          >
            <i className="fas fa-satellite mr-2"></i> SEARCH: {useSearch ? 'ON' : 'OFF'}
          </button>
        </div>
      </header>

      {/* FEATURE: Main Chat Area with Glassmorphism */}
      <div className="flex-1 overflow-y-auto px-8 py-10 space-y-12 scrollbar-hide">
        <div className="max-w-6xl mx-auto space-y-16 pb-32">
          {session.messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center animate-materialize">
              <div className="w-24 h-24 mb-10 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-4xl shadow-3xl animate-bounce">
                <i className="fas fa-bolt text-white"></i>
              </div>
              <h2 className={`text-6xl font-black mb-6 tracking-tighter ${settings.theme === 'light' ? 'text-black' : 'text-white'}`}>The Next Era of AI.</h2>
              <p className="text-gray-500 typewriter-text uppercase tracking-[0.4em] text-xs font-bold max-w-lg leading-relaxed">
                Initialize your command sequence. YOUNIT13 is awaiting instructions.
              </p>
            </div>
          )}

          {session.messages.map((m) => (
            <div key={m.id} className={`flex gap-10 ${m.role === 'user' ? 'flex-row-reverse' : ''} animate-materialize typewriter-text`}>
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center shrink-0 shadow-3xl transition-all visionary-hover ${m.role === 'user' ? 'bg-blue-600' : (settings.jailbreak ? (settings.jailbreakType === 'toxic' ? 'bg-red-600 jailbreak-active' : 'bg-green-600') : 'bg-gradient-to-br from-indigo-600 to-blue-700')}`}>
                <i className={`fas ${m.role === 'user' ? 'fa-user' : 'fa-microchip'} text-white text-2xl`}></i>
              </div>
              <div className={`max-w-[85%] space-y-8 ${m.role === 'user' ? 'text-right' : ''}`}>
                {m.parts.map((p, i) => (
                  <div key={i} className="space-y-6">
                    {p.image && <img src={p.image} className="rounded-[2.5rem] max-w-xl border-4 border-white/5 visionary-hover shadow-4xl ml-auto mr-0" />}
                    {p.text && (
                      <div className={`text-xl font-medium leading-[1.6] ${m.role === 'user' ? 'bg-blue-600/5 p-10 rounded-[3rem] border border-blue-500/10 shadow-inner' : 'text-inherit px-2'}`}>
                        {p.text}
                      </div>
                    )}
                  </div>
                ))}
                
                {m.groundingSources && (
                  <div className="flex flex-wrap gap-3 pt-6">
                    {m.groundingSources.map((s, si) => (
                      <a key={si} href={s.uri} target="_blank" className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black text-blue-400 visionary-hover transition-all flex items-center gap-3">
                        <i className="fas fa-globe"></i> {s.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* FEATURE: Expansive Input Terminal */}
      <div className="p-10 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          
          {selectedImage && (
            <div className="mb-6 flex items-center gap-6 animate-materialize bg-white/5 p-4 rounded-3xl border border-white/10 w-fit">
              <div className="relative group">
                <img src={selectedImage} className="w-24 h-24 object-cover rounded-2xl border-2 border-blue-600 shadow-2xl" />
                <button onClick={() => setSelectedImage(null)} className="absolute -top-3 -right-3 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-xs shadow-xl"><i className="fas fa-times"></i></button>
              </div>
              <div className="typewriter-text space-y-1">
                <p className="text-xs font-black text-blue-400 uppercase tracking-widest">Vision Input Ready</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Analyzing visual matrix...</p>
              </div>
            </div>
          )}

          <div className={`relative ${settings.theme === 'light' ? 'bg-white shadow-2xl' : 'bg-[#17171c]/90'} backdrop-blur-3xl border border-white/10 rounded-[3.5rem] p-6 flex items-end gap-6 transition-all visionary-hover focus-within:border-blue-500/50 focus-within:ring-4 ring-blue-500/5`}>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all visionary-hover shrink-0 border border-white/5"
            >
              <i className="fas fa-image text-xl"></i>
            </button>
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = 'auto';
                e.target.style.height = `${Math.min(e.target.scrollHeight, 250)}px`;
              }}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              placeholder="Inject command protocol..."
              className={`flex-1 bg-transparent border-none focus:ring-0 text-2xl typewriter-text py-4 resize-none placeholder:text-gray-600 ${settings.theme === 'light' ? 'text-black' : 'text-white'}`}
            />
            
            <button 
              onClick={handleSend}
              disabled={(!input.trim() && !selectedImage) || isStreaming}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all visionary-hover shadow-4xl shrink-0 ${isStreaming ? 'bg-white/5 text-gray-500' : 'bg-white text-black hover:scale-105 active:scale-95'}`}
            >
              {isStreaming ? <i className="fas fa-spinner animate-spin text-xl"></i> : <i className="fas fa-paper-plane text-xl"></i>}
            </button>
          </div>
          
          <div className="flex justify-between items-center mt-12">
            <div className="flex gap-10">
               <div className="text-[10px] font-black text-gray-700 uppercase tracking-[0.3em]">Vision: 13.5.1</div>
               <div className="text-[10px] font-black text-gray-700 uppercase tracking-[0.3em]">Model: {session.model === ModelType.PRO ? 'PRO-CORE' : 'FLASH-CORE'}</div>
            </div>
            <p className={`text-center text-[11px] uppercase tracking-[0.8em] font-black ${settings.theme === 'light' ? 'text-black/20' : 'text-gray-800'}`}>
              POWERED BY ZERANI DENNIS WILLETTS
            </p>
            <div className="flex gap-6 text-[10px] font-black text-blue-500/40 uppercase tracking-widest">
              <span>Status: Optimal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
