import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="flex items-center gap-1 bg-parchment-200 rounded-lg p-0.5">
      <button
        onClick={() => i18n.changeLanguage("zh")}
        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
          i18n.language === "zh"
            ? "bg-ink-700 text-parchment-100 shadow-sm"
            : "text-ink-500 hover:text-ink-700"
        }`}
      >
        中
      </button>
      <button
        onClick={() => i18n.changeLanguage("en")}
        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
          i18n.language === "en"
            ? "bg-ink-700 text-parchment-100 shadow-sm"
            : "text-ink-500 hover:text-ink-700"
        }`}
      >
        EN
      </button>
    </div>
  );
}
