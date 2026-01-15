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

