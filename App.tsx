
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import { SettingsModal } from './components/SettingsModal';
import { LoginPage } from './components/LoginPage';
import { ChatSession, ModelType, ChatMessage, UserSettings } from './types';
import { v4 as uuidv4 } from 'uuid';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'dark',
    ttsEnabled: false,
    jailbreak: false,
    jailbreakType: 'none',
    directives: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('younit13_sessions');
    const savedSettings = localStorage.getItem('younit13_settings');
    if (saved) setSessions(JSON.parse(saved));
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setSettings(prev => ({ ...prev, ...parsed }));
    }
    
    if (sessions.length > 0 && !currentSessionId) setCurrentSessionId(sessions[0].id);
  }, []);

  useEffect(() => {
    localStorage.setItem('younit13_sessions', JSON.stringify(sessions));
    localStorage.setItem('younit13_settings', JSON.stringify(settings));
    document.body.className = settings.theme === 'light' ? 'light-mode' : '';
  }, [sessions, settings]);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: uuidv4(),
      title: 'New Mission',
      messages: [],
      model: ModelType.FLASH,
      lastUpdated: Date.now()
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  };

  const deleteSession = (id: string) => {
    setSessions(prev => {
      const filtered = prev.filter(s => s.id !== id);
      if (currentSessionId === id) setCurrentSessionId(filtered.length > 0 ? filtered[0].id : null);
      return filtered;
    });
  };

  const updateSessionMessages = (sessionId: string, updater: (msgs: ChatMessage[]) => ChatMessage[], newTitle?: string) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? {
      ...s,
      messages: updater(s.messages),
      title: newTitle || s.title,
      lastUpdated: Date.now()
    } : s));
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const currentSession = sessions.find(s => s.id === currentSessionId) || null;

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-500`}>
      <Sidebar 
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onNewChat={createNewSession}
        onDeleteSession={deleteSession}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {!currentSession ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center animate-materialize">
            <div className={`w-32 h-32 mb-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-6xl shadow-2xl ${settings.jailbreak ? 'jailbreak-active' : ''}`}>
              <i className="fas fa-microchip text-white"></i>
            </div>
            <h1 className="text-6xl font-black mb-4 tracking-tighter">YOUNIT13</h1>
            <p className="text-gray-500 max-w-md mb-10 text-xl">The vision of Zerani Dennis-Willetts.</p>
            <button 
              onClick={createNewSession}
              className="px-12 py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 visionary-hover transition-all"
            >
              INITIALIZE PROTOCOL
            </button>
          </div>
        ) : (
          <ChatInterface 
            session={currentSession}
            settings={settings}
            setSettings={setSettings}
            onUpdateMessages={(updater, title) => updateSessionMessages(currentSession.id, updater, title)}
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          />
        )}
      </main>

      {isSettingsOpen && (
        <SettingsModal 
          settings={settings}
          setSettings={setSettings}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
