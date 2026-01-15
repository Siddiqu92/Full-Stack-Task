# Complete Build Guide - Scratch Se Project Banana

## 📋 Table of Contents
1. [Sabse Pehle Command Line Commands](#step-1-command-line-setup)
2. [Sab Files Ki List](#step-2-files-ki-list)
3. [Complete Step-by-Step Process](#step-3-complete-process)

---

## STEP 1: Command Line Setup (Sabse Pehle)

### Terminal 1: Root Folder Setup
```bash
# 1. Project folder banayein
mkdir "Full stack Engineering Task"
cd "Full stack Engineering Task"

# 2. Root package.json initialize karein
npm init -y

# 3. Root dependencies install karein
npm install concurrently --save-dev
```

### Terminal 2: Backend Setup
```bash
# Root folder se
cd "Full stack Engineering Task"

# Backend folder banayein
mkdir backend
cd backend

# Backend package.json initialize
npm init -y

# Backend dependencies install
npm install express socket.io cors dotenv

# src folder banayein
mkdir src
```

### Terminal 3: Frontend Setup
```bash
# Root folder se
cd "Full stack Engineering Task"

# Frontend folder banayein
mkdir frontend
cd frontend

# Vite + React + TypeScript setup
npm create vite@latest . -- --template react-ts

# Frontend dependencies install
npm install socket.io-client zustand
```

---

## STEP 2: Files Ki Complete List

### 📁 Root Folder Files (3 files)
1. `package.json`
2. `.gitignore`
3. `README.md` (optional initially)

### 📁 Backend Folder Files (3 files)
1. `package.json`
2. `src/server.js`
3. `.gitignore` (optional)

### 📁 Frontend Folder Files (18 files)

#### Root Frontend Files (5 files)
1. `package.json`
2. `vite.config.ts`
3. `tsconfig.json`
4. `tsconfig.node.json`
5. `index.html`

#### Frontend/src Files (8 files)
6. `src/main.tsx`
7. `src/App.tsx`
8. `src/index.css`
9. `src/App.css`
10. `src/vite-env.d.ts`

#### Frontend/src/components (4 files)
11. `src/components/VoiceRecorder.tsx`
12. `src/components/VoiceRecorder.css`
13. `src/components/TranslationDisplay.tsx`
14. `src/components/TranslationDisplay.css`

#### Frontend/src/store (2 files)
15. `src/store/socketStore.ts`
16. `src/store/translationStore.ts`

#### Frontend/src/types (1 file)
17. `src/types/speech-recognition.d.ts`

#### Frontend/public (1 file)
18. `public/vite.svg` (optional)

---

## STEP 3: Complete Process (End Tak)

### Phase 1: Root Setup (5 minutes)

#### File 1: `package.json` (Root)
```json
{
  "name": "voice-translation-app",
  "version": "1.0.0",
  "description": "Real-time voice recording and translation application",
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:frontend\"",
    "dev:frontend": "cd frontend && npm run dev",
    "dev:backend": "cd backend && npm run dev",
    "install:all": "npm install && cd frontend && npm install && cd ../backend && npm install"
  },
  "keywords": ["voice", "translation", "websocket", "react"],
  "author": "",
  "license": "MIT",
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

#### File 2: `.gitignore` (Root)
```
node_modules/
frontend/node_modules/
backend/node_modules/
dist/
frontend/dist/
backend/dist/
build/
.env
.env.local
.env.*.local
backend/.env
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
Thumbs.db
coverage/
*.pid
*.seed
*.pid.lock
```

---

### Phase 2: Backend Setup (15 minutes)

#### File 1: `backend/package.json`
```json
{
  "name": "voice-translation-backend",
  "version": "1.0.0",
  "type": "module",
  "description": "Backend server for voice translation app",
  "main": "src/server.js",
  "scripts": {
    "dev": "node --watch src/server.js",
    "start": "node src/server.js"
  },
  "keywords": ["websocket", "socket.io", "translation"],
  "author": "",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2",
    "socket.io": "^4.7.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}
```

#### File 2: `backend/src/server.js`
```javascript
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Translation function
// Currently uses mock translation. To use OpenAI API:
// 1. Install: npm install openai
// 2. Add OPENAI_API_KEY to .env
// 3. Replace this function with:
//
// import OpenAI from 'openai';
// const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
//
// async function translateText(text, targetLanguage = 'es') {
//   const response = await openai.chat.completions.create({
//     model: 'gpt-3.5-turbo',
//     messages: [{
//       role: 'user',
//       content: `Translate the following text to ${targetLanguage}: ${text}`
//     }],
//     temperature: 0.3,
//   });
//   return {
//     original: text,
//     translated: response.choices[0].message.content,
//     targetLanguage
//   };
// }
async function translateText(text, targetLanguage = 'es') {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock translation - replace with actual API call in production
  return {
    original: text,
    translated: `[${targetLanguage.toUpperCase()}] ${text}`,
    targetLanguage
  };
}

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  socket.on('translate', async (data) => {
    try {
      const { text, targetLanguage = 'es' } = data;
      
      if (!text || text.trim().length === 0) {
        socket.emit('translation-error', { error: 'Empty text provided' });
        return;
      }

      console.log(`Translating: "${text}" to ${targetLanguage}`);
      
      const translation = await translateText(text, targetLanguage);
      
      socket.emit('translation-result', translation);
    } catch (error) {
      console.error('Translation error:', error);
      socket.emit('translation-error', { 
        error: error.message || 'Translation failed' 
      });
    }
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.io server ready for connections`);
});
```

#### File 3: `backend/.gitignore` (Optional)
```
node_modules
.env
*.log
dist
```

---

### Phase 3: Frontend Setup (2-3 hours)

#### Step 1: Frontend Root Files

##### File 1: `frontend/package.json`
```json
{
  "name": "voice-translation-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "socket.io-client": "^4.7.2",
    "zustand": "^4.4.7"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "@vitejs/plugin-react": "^4.2.1",
    "eslint": "^8.55.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "typescript": "^5.2.2",
    "vite": "^5.0.8"
  }
}
```

##### File 2: `frontend/vite.config.ts`
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/socket.io': {
        target: 'http://localhost:3001',
        ws: true
      }
    }
  }
})
```

##### File 3: `frontend/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src", "src/vite-env.d.ts"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

##### File 4: `frontend/tsconfig.node.json`
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

##### File 5: `frontend/index.html`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Voice Translation App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### Step 2: Frontend/src Core Files

##### File 6: `frontend/src/vite-env.d.ts`
```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SOCKET_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

##### File 7: `frontend/src/main.tsx`
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

##### File 8: `frontend/src/index.css`
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #f7f7f8;
  min-height: 100vh;
  padding: 32px 20px 40px;
}

#root {
  width: 100%;
  max-width: 960px;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}
```

#### Step 3: Store Files (State Management)

##### File 9: `frontend/src/store/translationStore.ts`
```typescript
import { create } from 'zustand';

export interface Translation {
  id: string;
  original: string;
  translated: string;
  targetLanguage: string;
  timestamp: number;
}

interface TranslationState {
  translations: Translation[];
  error: string | null;
  addTranslation: (data: Omit<Translation, 'id' | 'timestamp'>) => void;
  clearTranslations: () => void;
  setError: (error: string | null) => void;
}

export const useTranslationStore = create<TranslationState>((set) => ({
  translations: [],
  error: null,

  addTranslation: (data) => {
    const translation: Translation = {
      ...data,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
    };
    
    set((state) => ({
      translations: [...state.translations, translation],
      error: null, // Clear error on successful translation
    }));
  },

  clearTranslations: () => {
    set({ translations: [], error: null });
  },

  setError: (error) => {
    set({ error });
    // Auto-clear error after 5 seconds
    setTimeout(() => {
      set({ error: null });
    }, 5000);
  },
}));
```

##### File 10: `frontend/src/store/socketStore.ts`
```typescript
import { create } from 'zustand';
import { io, Socket } from 'socket.io-client';
import { useTranslationStore } from './translationStore';

interface SocketState {
  socket: Socket | null;
  isConnected: boolean;
  error: string | null;
  connect: () => void;
  disconnect: () => void;
}

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

export const useSocketStore = create<SocketState>((set, get) => {
  let socketInstance: Socket | null = null;

  return {
    socket: null,
    isConnected: false,
    error: null,

    connect: () => {
      // Don't reconnect if already connected
      if (get().isConnected && socketInstance) {
        return;
      }

      console.log('Connecting to socket server...');
      socketInstance = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      socketInstance.on('connect', () => {
        console.log('Socket connected:', socketInstance?.id);
        set({ isConnected: true, error: null, socket: socketInstance });
      });

      socketInstance.on('disconnect', () => {
        console.log('Socket disconnected');
        set({ isConnected: false });
      });

      socketInstance.on('connect_error', (error) => {
        console.error('Socket connection error:', error);
        set({ 
          isConnected: false, 
          error: 'Failed to connect to server. Make sure the backend is running.' 
        });
      });

      // Listen for translation results
      socketInstance.on('translation-result', (data) => {
        console.log('Translation received:', data);
        useTranslationStore.getState().addTranslation(data);
      });

      // Listen for translation errors
      socketInstance.on('translation-error', (error) => {
        console.error('Translation error:', error);
        useTranslationStore.getState().setError(error.error);
      });

      set({ socket: socketInstance });
    },

    disconnect: () => {
      if (socketInstance) {
        socketInstance.disconnect();
        socketInstance = null;
        set({ socket: null, isConnected: false });
      }
    },
  };
});
```

#### Step 4: Type Definitions

##### File 11: `frontend/src/types/speech-recognition.d.ts`
```typescript
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
  isFinal: boolean;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message: string;
}

interface Window {
  SpeechRecognition: {
    new (): SpeechRecognition;
  };
  webkitSpeechRecognition: {
    new (): SpeechRecognition;
  };
}
```

#### Step 5: Main App Component

##### File 12: `frontend/src/App.tsx`
```typescript
import { useEffect } from 'react';
import VoiceRecorder from './components/VoiceRecorder';
import TranslationDisplay from './components/TranslationDisplay';
import { useTranslationStore } from './store/translationStore';
import { useSocketStore } from './store/socketStore';
import './App.css';

function App() {
  const { translations, clearTranslations } = useTranslationStore();
  const { connect, disconnect, isConnected } = useSocketStore();

  useEffect(() => {
    // Connect to socket when app loads
    connect();

    // Cleanup on unmount
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="title-block">
          <p className="eyebrow">Realtime voice translation harness</p>
          <h1>Voice translation workbench</h1>
          <p className="subtitle">
            Speak into your microphone to see translations as they happen.
          </p>
        </div>
        <div className="status-block">
          <span className={`status-dot ${isConnected ? 'ok' : 'warn'}`} />
          <span className="status-text">
            {isConnected ? 'Socket connected' : 'Reconnecting...'}
          </span>
        </div>
      </header>

      <main className="app-main">
        <section className="panel">
          <div className="panel-header">
            <h2>Recording controls</h2>
            <div className="panel-subtext">Keep it running while you test socket flow.</div>
          </div>
          <VoiceRecorder />
        </section>

        <section className="panel translations-panel">
          <div className="panel-header">
            <div>
              <h2>Translations stream</h2>
              <div className="panel-subtext">Translated sentences will appear here once recording starts.</div>
            </div>
            {translations.length > 0 && (
              <button
                onClick={clearTranslations}
                className="text-button"
                aria-label="Clear all translations"
              >
                Clear list
              </button>
            )}
          </div>
          <TranslationDisplay />
        </section>
      </main>
    </div>
  );
}

export default App;
```

##### File 13: `frontend/src/App.css`
```css
.app-shell {
  width: 100%;
  color: #111;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;
  padding: 10px 4px 6px;
  margin-bottom: 28px;
}

.title-block h1 {
  margin: 4px 0 6px;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.eyebrow {
  font-size: 0.9rem;
  color: #5b5b66;
  margin: 0 0 2px 3px;
}

.subtitle {
  color: #3d3d45;
  font-size: 1rem;
  max-width: 620px;
  line-height: 1.5;
}

.status-block {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border: 1px solid #dcdfe4;
  border-radius: 8px;
  background: #fbfbfc;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.status-dot.ok {
  background: #1a7f37;
}

.status-dot.warn {
  background: #b33a3a;
}

.status-text {
  font-size: 0.95rem;
  color: #1f2328;
}

.app-main {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.panel {
  background: #ffffff;
  border: 1px solid #dcdfe4;
  border-radius: 8px;
  padding: 18px 20px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
}

.panel-header h2 {
  font-size: 1.15rem;
  margin: 0 0 2px;
  color: #111;
}

.panel-subtext {
  font-size: 0.95rem;
  color: #4a4f58;
}

.text-button {
  background: #1f6feb;
  color: #fff;
  border: 1px solid #1f6feb;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 0.95rem;
  cursor: pointer;
}

.text-button:hover {
  background: #1456c4;
  border-color: #1456c4;
}

@media (max-width: 768px) {
  .app-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .status-block {
    order: -1;
  }

  .panel {
    padding: 16px 16px 18px;
  }
}
```

#### Step 6: Components (Sabse Important)

##### File 14: `frontend/src/components/VoiceRecorder.tsx`
*(Ye sabse bada file hai - 350 lines - manually likhni hogi)*

```typescript
import { useState, useRef, useEffect } from 'react';
import { useSocketStore } from '../store/socketStore';
import { useTranslationStore } from '../store/translationStore';
import './VoiceRecorder.css';

interface VoiceRecorderProps {}

const VoiceRecorder: React.FC<VoiceRecorderProps> = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [currentSentence, setCurrentSentence] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);
  const sentenceBufferRef = useRef<string>('');
  const isRecordingRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);

  const { socket, isConnected } = useSocketStore();
  const { setError } = useTranslationStore();

  const formatElapsed = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  const isSpeechRecognitionAvailable = () => {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  };

  const initializeSpeechRecognition = () => {
    if (!isSpeechRecognitionAvailable()) {
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return null;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }

      if (interimTranscript) {
        setCurrentSentence(interimTranscript);
      }

      if (finalTranscript) {
        sentenceBufferRef.current += finalTranscript;
        
        const sentences = sentenceBufferRef.current.match(/[^.!?]+[.!?]+/g);
        if (sentences) {
          sentences.forEach((sentence: string) => {
            const trimmedSentence = sentence.trim();
            if (trimmedSentence && socket && isConnected) {
              socket.emit('translate', { 
                text: trimmedSentence, 
                targetLanguage: 'es' 
              });
            }
          });
          
          sentenceBufferRef.current = sentenceBufferRef.current.replace(/[^.!?]+[.!?]+/g, '').trim();
        }
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'no-speech') {
        return;
      }
      setError(`Speech recognition error: ${event.error}`);
    };

    recognition.onend = () => {
      if (isRecordingRef.current && !isPausedRef.current) {
        try {
          recognition.start();
        } catch (error) {
          console.error('Error restarting recognition:', error);
        }
      }
    };

    return recognition;
  };

  useEffect(() => {
    return () => {
      stopRecording();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!isRecording || isPaused) {
      return;
    }

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRecording, isPaused]);

  const startAudioVisualization = (stream: MediaStream) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }

    const source = audioContextRef.current.createMediaStreamSource(stream);
    analyserRef.current = audioContextRef.current.createAnalyser();
    analyserRef.current.fftSize = 256;
    source.connect(analyserRef.current);

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);

    const updateLevel = () => {
      if (analyserRef.current && isRecordingRef.current) {
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        setAudioLevel(average);
        animationFrameRef.current = requestAnimationFrame(updateLevel);
      }
    };

    updateLevel();
  };

  const startRecording = async () => {
    try {
      if (!isSpeechRecognitionAvailable()) {
        setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        } 
      });

      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus',
      });

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      startAudioVisualization(stream);

      const recognition = initializeSpeechRecognition();
      if (recognition) {
        recognitionRef.current = recognition;
        recognition.start();
      }

      isRecordingRef.current = true;
      isPausedRef.current = false;
      setIsRecording(true);
      setIsPaused(false);
      sentenceBufferRef.current = '';
      setElapsedSeconds(0);
    } catch (error) {
      console.error('Error starting recording:', error);
      setError('Failed to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    isRecordingRef.current = false;
    isPausedRef.current = false;
    setIsRecording(false);
    setIsPaused(false);
    setAudioLevel(0);
    setCurrentSentence('');
    sentenceBufferRef.current = '';
    setElapsedSeconds(0);
  };

  const pauseRecording = () => {
    if (isRecording && !isPaused) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      isPausedRef.current = true;
      setIsPaused(true);
    }
  };

  const resumeRecording = () => {
    if (isRecording && isPaused) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch (error) {
          const recognition = initializeSpeechRecognition();
          if (recognition) {
            recognitionRef.current = recognition;
            recognition.start();
          }
        }
      }
      isPausedRef.current = false;
      setIsPaused(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="voice-recorder">
        <div className="recorder-error">
          Not connected to server. Waiting for socket to come back up…
        </div>
      </div>
    );
  }

  return (
    <div className="voice-recorder">
      <div className="recorder-container">
        <div className="recorder-topline">
          <div className="recorder-label">Microphone input</div>
          <div className={`connection-hint ${isConnected ? 'ok' : 'warn'}`}>
            {isConnected ? 'Socket connected' : 'Reconnecting...'}
          </div>
        </div>

        <div className="audio-visualizer">
          <div
            className="audio-level-bar"
            style={{
              width: `${Math.min(audioLevel * 1.5, 100)}%`,
              opacity: isRecording ? 1 : 0.35,
            }}
          />
        </div>

        <div className="recorder-controls">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="record-button primary"
              aria-label="Start recording"
            >
              Start recording
            </button>
          ) : (
            <>
              {isPaused ? (
                <button
                  onClick={resumeRecording}
                  className="record-button ghost"
                  aria-label="Resume recording"
                >
                  Resume
                </button>
              ) : (
                <button
                  onClick={pauseRecording}
                  className="record-button ghost"
                  aria-label="Pause recording"
                >
                  Pause
                </button>
              )}
              <button
                onClick={stopRecording}
                className="record-button danger"
                aria-label="Stop recording"
              >
                Stop recording
              </button>
            </>
          )}
        </div>

        <div className="recorder-status">
          {isRecording && (
            <div className="status-row">
              <span className={`status-dot ${isPaused ? 'paused' : 'recording'}`} />
              <span className="status-text">
                {isPaused ? 'Paused' : 'Recording…'} • {formatElapsed(elapsedSeconds)}
              </span>
            </div>
          )}
          {!isRecording && <span className="status-text">Ready to capture audio.</span>}
        </div>

        {currentSentence && (
          <div className="current-sentence">
            <div className="current-label">Processing</div>
            <div className="current-text">{currentSentence}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceRecorder;
```

##### File 15: `frontend/src/components/VoiceRecorder.css`
```css
.voice-recorder {
  width: 100%;
}

.recorder-container {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px;
  background: #fafbfc;
  border: 1px solid #dcdfe4;
  border-radius: 8px;
}

.recorder-topline {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95rem;
  color: #2c2f36;
}

.recorder-label {
  font-weight: 600;
  letter-spacing: -0.01em;
}

.connection-hint {
  font-size: 0.9rem;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #dcdfe4;
  background: #fff;
}

.connection-hint.ok {
  color: #1a7f37;
}

.connection-hint.warn {
  color: #b33a3a;
}

.audio-visualizer {
  width: 100%;
  height: 10px;
  background-color: #e9ebef;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.audio-level-bar {
  height: 100%;
  background: #1f6feb;
  transition: width 0.1s ease-out, opacity 0.2s;
  border-radius: 4px;
}

.recorder-controls {
  display: flex;
  justify-content: flex-start;
  gap: 10px;
  flex-wrap: wrap;
}

.record-button {
  padding: 12px 16px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid transparent;
  background: #eef2f7;
  color: #1f2328;
}

.record-button.primary {
  background: #1f6feb;
  color: #fff;
  border-color: #1f6feb;
}

.record-button.ghost {
  background: #ffffff;
  border-color: #c9ccd3;
  color: #1f2328;
}

.record-button.danger {
  background: #b33a3a;
  color: #fff;
  border-color: #b33a3a;
}

.record-button:hover {
  filter: brightness(0.96);
}

.current-sentence {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 8px;
  padding: 10px 12px;
  border: 1px dashed #c9ccd3;
  border-radius: 8px;
  background: #fff;
  font-size: 0.95rem;
}

.recorder-status {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 24px;
}

.status-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.status-dot.recording {
  background: #c62828;
}

.status-dot.paused {
  background: #c2a014;
}

.status-text {
  font-size: 0.95rem;
  color: #2b2f36;
}

.current-label {
  color: #4a4f58;
  font-weight: 600;
}

.current-text {
  color: #111;
  line-height: 1.4;
}

.recorder-error {
  padding: 18px 16px;
  background-color: #fff6e0;
  border: 1px solid #e9d5a1;
  border-radius: 8px;
  color: #665119;
  text-align: left;
  font-weight: 600;
}

@media (max-width: 768px) {
  .recorder-container {
    padding: 16px;
  }

  .recorder-topline {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  .current-sentence {
    grid-template-columns: 1fr;
  }
}
```

##### File 16: `frontend/src/components/TranslationDisplay.tsx`
```typescript
import { useTranslationStore } from '../store/translationStore';
import './TranslationDisplay.css';

const TranslationDisplay: React.FC = () => {
  const { translations, error } = useTranslationStore();

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  if (error) {
    return (
      <div className="translation-display">
        <div className="error-message">
          {error}
        </div>
      </div>
    );
  }

  if (translations.length === 0) {
    return (
      <div className="translation-display">
        <div className="empty-state">
          <p>Waiting for audio input…</p>
          <p className="empty-hint">Translated sentences will appear here once recording starts.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="translation-display">
      <div className="translations-list">
        {translations.map((translation) => (
          <div key={translation.id} className="translation-item">
            <div className="translation-meta">
              <span className="timestamp">[{formatTime(translation.timestamp)}]</span>
              <span className="language-tags">
                EN → {translation.targetLanguage.toUpperCase()}
              </span>
            </div>
            <div className="text-block original">
              <span className="label">Original</span>
              <p>{translation.original}</p>
            </div>
            <div className="text-block translated">
              <span className="label">Translated</span>
              <p>{translation.translated}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranslationDisplay;
```

##### File 17: `frontend/src/components/TranslationDisplay.css`
```css
.translation-display {
  width: 100%;
}

.translations-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 520px;
  overflow-y: auto;
  padding-right: 6px;
}

.translations-list::-webkit-scrollbar {
  width: 8px;
}

.translations-list::-webkit-scrollbar-thumb {
  background: #c9ccd3;
  border-radius: 4px;
}

.translation-item {
  background: #fff;
  border: 1px solid #dcdfe4;
  border-radius: 8px;
  padding: 12px 14px;
}

.translation-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  color: #4a4f58;
  font-size: 0.92rem;
}

.language-tags {
  font-weight: 600;
  letter-spacing: 0.01em;
}

.timestamp {
  color: #6a707c;
}

.text-block {
  padding: 10px 10px 12px;
  border-radius: 6px;
  margin-bottom: 8px;
  line-height: 1.5;
}

.text-block:last-child {
  margin-bottom: 0;
}

.text-block.original {
  background: #f5f7fa;
  color: #24292f;
}

.text-block.translated {
  background: #eef4ff;
  color: #1f2a44;
  font-weight: 600;
}

.label {
  display: block;
  font-size: 0.85rem;
  color: #4a4f58;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.empty-state {
  text-align: left;
  padding: 26px 20px;
  background: #fff;
  border: 1px dashed #c9ccd3;
  border-radius: 8px;
}

.empty-state p {
  font-size: 1.05rem;
  color: #2c2f36;
  margin: 0 0 6px;
}

.empty-hint {
  font-size: 0.95rem !important;
  color: #5b5f66 !important;
}

.error-message {
  padding: 18px;
  background-color: #fff6f6;
  border: 1px solid #f0c2c2;
  border-radius: 8px;
  color: #9c2f2f;
  text-align: left;
  font-weight: 600;
}

@media (max-width: 768px) {
  .translation-item {
    padding: 12px;
  }

  .translation-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
```

---

## STEP 4: Testing & Running

### Commands:
```bash
# Root folder se
npm run dev
```

### Check:
1. Backend port 3001 pe chal raha hai
2. Frontend port 5173 pe chal raha hai
3. Browser mein http://localhost:5173 open karein
4. Microphone permission allow karein
5. "Start recording" click karein
6. Bol kar test karein

---

## Summary: File Creation Order

### Priority 1 (Pehle ye banayein):
1. Root `package.json`
2. Backend `package.json` + `server.js`
3. Frontend `package.json` + config files

### Priority 2 (Phir ye):
4. Store files (socketStore, translationStore)
5. Type definitions
6. Main App component

### Priority 3 (Last mein):
7. VoiceRecorder component (sabse important)
8. TranslationDisplay component
9. CSS files
10. README.md

---

## Time Estimate

- **Setup & Config**: 30 minutes
- **Backend Code**: 30 minutes
- **Frontend Core**: 1 hour
- **VoiceRecorder Component**: 1-1.5 hours (sabse lamba)
- **Styling**: 30 minutes
- **Testing**: 30 minutes

**Total: 3-4 hours**

---

## Tips

1. **Pehle backend test karein** - Simple server chal jaye
2. **Phir frontend basic UI** - Connection status dikh jaye
3. **Phir voice recording** - Web Speech API integrate karein
4. **Last mein polish** - Styling aur error handling

**Screen recording ke liye har step explain karte hue karein!**

