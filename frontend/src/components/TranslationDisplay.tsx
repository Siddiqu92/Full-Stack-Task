import { useTranslationStore } from '../store/translationStore';
import './TranslationDisplay.css';

const TranslationDisplay: React.FC = () => {
  const { translations, error } = useTranslationStore();

  if (error) {
    return (
      <div className="translation-display">
        <div className="error-message">
          ⚠️ {error}
        </div>
      </div>
    );
  }

  if (translations.length === 0) {
    return (
      <div className="translation-display">
        <div className="empty-state">
          <p> No translations yet</p>
          <p className="empty-hint">Start recording to see translations appear here in real-time!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="translation-display">
      <div className="translations-list">
        {translations.map((translation) => (
          <div key={translation.id} className="translation-item">
            <div className="translation-header">
              <span className="language-badge">{translation.targetLanguage.toUpperCase()}</span>
              <span className="timestamp">
                {new Date(translation.timestamp).toLocaleTimeString()}
              </span>
            </div>
            <div className="translation-content">
              <div className="original-text">
                <strong>Original:</strong> {translation.original}
              </div>
              <div className="translated-text">
                <strong>Translated:</strong> {translation.translated}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranslationDisplay;

