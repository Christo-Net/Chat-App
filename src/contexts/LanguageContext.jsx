import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../i18n';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('userLanguage') || i18n.language || 'en';
  });

  const [renderKey, setRenderKey] = useState(0);

  useEffect(() => {
    // Update document direction for RTL languages if needed
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('userLanguage', newLanguage);
    i18n.changeLanguage(newLanguage);
    
    // Force a re-render of the entire app by changing a state that's used in the provider
    setRenderKey(prev => prev + 1);
  };

  const value = {
    language,
    changeLanguage,
    renderKey
  };

  return (
    <LanguageContext.Provider value={value} key={renderKey}>
      {children}
    </LanguageContext.Provider>
  );
};