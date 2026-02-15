import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import translationEN from "../locales/en/translation.json";
import translationAR from "../locales/ar/translation.json";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: translationEN },
      ar: { translation: translationAR }
    },
    lng: "ar",          // اللغة الافتراضية
    fallbackLng: "en",  // لو النص مش موجود بالعربي، يظهر الإنجليزي
    interpolation: {
      escapeValue: false // React بتحمي النصوص تلقائي من XSS
    }
  });

export default i18n;
 