import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { translations } from './locales';

// the translations
const resources = {
  en: { translation: translations.en },
  es: { translation: translations.es },
  fr: { translation: translations.fr },
  de: { translation: translations.de }
};

// Get browser language
const getBrowserLanguage = () => {
  const lang = navigator.language || navigator.userLanguage;
  return lang.split('-')[0]; // Get the base language (e.g., 'en' from 'en-US')
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('userLanguage') || getBrowserLanguage() || 'en',
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;