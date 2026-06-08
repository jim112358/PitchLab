import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <div className="text-7xl mb-8 animate-bounce">🎶</div>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink-800 mb-4">
        {t("app.title")}
      </h1>
      <p className="text-ink-400 text-xl font-light mb-2">{t("app.subtitle")}</p>
      <p className="text-ink-500 text-lg font-light mb-12 italic">
        {t("app.tagline")}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/timeline"
          className="inline-flex items-center gap-2 px-8 py-4 bg-ink-700 text-parchment-100 rounded-2xl font-serif text-lg font-bold hover:bg-ink-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <span>📜</span>
          {t("nav.timeline")}
        </Link>
        <Link
          to="/visualizer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-parchment-200 text-ink-700 rounded-2xl font-serif text-lg font-bold hover:bg-parchment-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-parchment-400"
        >
          <span>📊</span>
          {t("nav.visualizer")}
        </Link>
      </div>
    </div>
  );
}
