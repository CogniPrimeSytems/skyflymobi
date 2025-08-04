
'use client';

import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import en from '@/locales/en.json';
import ss from '@/locales/ss.json';
import zu from '@/locales/zu.json';
import fr from '@/locales/fr.json';
import es from '@/locales/es.json';
import de from '@/locales/de.json';


type Locale = 'en' | 'ss' | 'zu' | 'fr' | 'es' | 'de';

const translations = { en, ss, zu, fr, es, de };

type Translations = typeof en;

interface LocalizationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof Translations, options?: Record<string, string | number>) => string;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const LocalizationProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>('en');
  const { toast } = useToast();

  useEffect(() => {
    const storedLocale = localStorage.getItem('locale') as Locale | null;
    if (storedLocale && Object.keys(translations).includes(storedLocale)) {
      setLocale(storedLocale);
    }
  }, []);

  const handleSetLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem('locale', newLocale);
    let languageName = 'English';
    if (newLocale === 'ss') languageName = 'siSwati';
    if (newLocale === 'zu') languageName = 'Zulu';
    if (newLocale === 'fr') languageName = 'Français';
    if (newLocale === 'es') languageName = 'Español';
    if (newLocale === 'de') languageName = 'Deutsch';
    toast({
      title: 'Language Switched',
      description: `The language has been set to ${languageName}.`,
    });
  };

  const t = (key: keyof Translations, options?: Record<string, string | number>): string => {
    let text = translations[locale][key] || translations['en'][key] || key;
    if (options) {
      Object.keys(options).forEach((optKey) => {
        text = text.replace(new RegExp(`{{${optKey}}}`, 'g'), String(options[optKey]));
      });
    }
    return text;
  };

  const value = {
    locale,
    setLocale: handleSetLocale,
    t,
  };

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
