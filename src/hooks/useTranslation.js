import { useTranslation as useI18nTranslation } from 'react-i18next';
import { useLanguage } from '../contexts/LanguageContext';

export const useAppTranslation = () => {
  const { i18n } = useI18nTranslation();
  const { language, changeLanguage } = useLanguage();

  const t = (key, options) => {
    return i18n.t(key, options);
  };

  return {
    t,
    language,
    changeLanguage,
    i18n
  };
};