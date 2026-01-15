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

