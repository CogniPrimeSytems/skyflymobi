'use client';

import { createContext, useState, useContext, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

type Locale = 'en' | 'ss' | 'zu';

interface LocalizationContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const LocalizationProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocale] = useState<Locale>('en');
  const { toast } = useToast();

  const handleSetLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    let languageName = 'English';
    if (newLocale === 'ss') languageName = 'siSwati';
    if (newLocale === 'zu') languageName = 'Zulu';
    toast({
      title: 'Language Switched',
      description: `The language has been set to ${languageName}.`,
    });
  };

  const value = {
    locale,
    setLocale: handleSetLocale,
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
