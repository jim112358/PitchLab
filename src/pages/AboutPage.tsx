import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">🎵</div>
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink-800 mb-4">
        {t("about.title")}
      </h1>
      <p className="text-ink-500 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
        {t("about.description")}
      </p>

      <div className="bg-parchment-100 border border-parchment-300 rounded-2xl p-8 mb-8">
        <h3 className="font-serif text-lg font-bold text-ink-700 mb-3">
          {t("about.techStack")}
        </h3>
        <p className="text-ink-500 font-mono text-sm">{t("about.techItems")}</p>
      </div>

      <p className="text-xs text-ink-400">{t("about.version")}</p>
      <p className="text-sm text-ink-500 mt-6 italic">{t("about.thanks")}</p>
    </div>
  );
}
