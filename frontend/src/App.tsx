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
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <h1>🎤 Voice Translation</h1>
          <p className="subtitle">Record your voice and get real-time translations</p>
          <div className="connection-status">
            <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
              {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
            </span>
          </div>
        </header>

        <main className="app-main">
          <VoiceRecorder />
          
          {translations.length > 0 && (
            <div className="translations-header">
              <h2>Translations</h2>
              <button 
                onClick={clearTranslations}
                className="clear-button"
                aria-label="Clear all translations"
              >
                Clear All
              </button>
            </div>
          )}

          <TranslationDisplay />
        </main>
      </div>
    </div>
  );
}

export default App;

