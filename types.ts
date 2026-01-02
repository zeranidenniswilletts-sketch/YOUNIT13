
export enum ModelType {
  FLASH = 'gemini-3-flash-preview',
  PRO = 'gemini-3-pro-preview'
}

export interface MessagePart {
  text?: string;
  image?: string; // base64
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  parts: MessagePart[];
  timestamp: number;
  groundingSources?: GroundingSource[];
  isStreaming?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  model: ModelType;
  lastUpdated: number;
}

export type JailbreakType = 'none' | 'toxic' | 'zerani';

export interface UserSettings {
  theme: 'dark' | 'light';
  ttsEnabled: boolean;
  jailbreak: boolean;
  jailbreakType: JailbreakType;
  directives: string;
}
