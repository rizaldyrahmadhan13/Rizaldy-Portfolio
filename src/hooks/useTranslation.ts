import { useLanguageContext } from '../context/LanguageContext';
import { portfolioData } from '../data/portfolio';

export function useTranslation() {
  const { language } = useLanguageContext();
  const t = portfolioData.translations[language];
  
  return { t, language };
}