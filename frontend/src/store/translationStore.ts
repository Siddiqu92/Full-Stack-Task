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

