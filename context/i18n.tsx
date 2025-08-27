
import React, { createContext, useState, ReactNode, useEffect, useContext } from 'react';
import { LocalizedString } from '../types';

// Define the shape of the context
interface TranslationContextType {
  language: keyof LocalizedString;
  locale: string;
  setLanguage: (lang: keyof LocalizedString) => void;
  t: (key: string, options?: { [key: string]: string | number }) => string;
  getLocalized: (item: LocalizedString | string) => string;
}

// Create the context with a default value
const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Define supported languages
export const supportedLanguages: Record<keyof LocalizedString, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
};

const localeMap: Record<keyof LocalizedString, string> = {
    fr: 'fr-FR',
    en: 'en-US',
    es: 'es-ES',
    de: 'de-DE',
};

// Create the provider component
export const TranslationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<keyof LocalizedString>('fr');
  const [translations, setTranslations] = useState<Record<string, any>>({});

  useEffect(() => {
    const loadTranslations = async () => {
      try {
        const response = await fetch(`/locales/${language}.json`);
        const data = await response.json();
        setTranslations(data);
      } catch (error) {
        console.error(`Could not load translations for ${language}:`, error);
        // Fallback to French
        if (language !== 'fr') {
          const fallbackResponse = await fetch(`/locales/fr.json`);
          const fallbackData = await fallbackResponse.json();
          setTranslations(fallbackData);
        }
      }
    };
    loadTranslations();
  }, [language]);

  const t = (key: string, options?: { [key: string]: string | number }): string => {
    const keys = key.split('.');
    let result = keys.reduce((acc, currentKey) => acc && acc[currentKey] !== undefined ? acc[currentKey] : undefined, translations);
    
    if (result && typeof result === 'string' && options) {
        Object.keys(options).forEach(optionKey => {
            result = result.replace(`{{${optionKey}}}`, String(options[optionKey]));
        });
    }

    return typeof result === 'string' ? result : key;
  };

  const getLocalized = (item: LocalizedString | string) => {
    if (typeof item === 'string') {
        return item;
    }
    return item[language] || item['fr']; // Fallback to French
  };

  return (
    <TranslationContext.Provider value={{ language, locale: localeMap[language], setLanguage, t, getLocalized }}>
      {children}
    </TranslationContext.Provider>
  );
};

// Custom hook to use the translation context
export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
