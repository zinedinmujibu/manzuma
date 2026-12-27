import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import { translations, type Language } from "../constants/translations";

type TranslationKey = keyof typeof translations.en;

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const LANGUAGE_STORAGE_KEY = "manzuma_language";

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    async function loadLanguage() {
      try {
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);

        if (
          savedLanguage === "en" ||
          savedLanguage === "om" ||
          savedLanguage === "am"
        ) {
          setLanguageState(savedLanguage);
        }
      } catch (error) {
        console.error("Could not load saved language:", error);
      } finally {
        setIsLoaded(true);
      }
    }

    loadLanguage();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    async function saveLanguage() {
      try {
        await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      } catch (error) {
        console.error("Could not save language:", error);
      }
    }

    saveLanguage();
  }, [language, isLoaded]);

  function setLanguage(newLanguage: Language) {
    setLanguageState(newLanguage);
  }

  function t(key: TranslationKey) {
    return translations[language][key];
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
