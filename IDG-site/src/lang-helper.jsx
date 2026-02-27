import i18next from "i18next";
export const lngs = {
  fr: { nativeName: "Français" },
  en: { nativeName: "English" },
};
export const LanguageChange = Object.keys(lngs).map((lng) => (
  <button
    type="submit"
    key={lng}
    onClick={() => i18next.changeLanguage(lng)}
    disabled={i18next.resolvedLanguage === lng}
  >
    {lngs[lng].nativeName}
  </button>
));
