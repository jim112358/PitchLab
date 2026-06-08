import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PERIOD_ORDER } from "../data/tuningHistory";
import KnowledgeCard from "./KnowledgeCard";

export default function Timeline() {
  const { t } = useTranslation();
  const [selectedPeriod, setSelectedPeriod] = useState<string | null>(null);

  // Map each period to an approximate year for positioning
  const periodYears: Record<string, number> = {
    pythagorean: -500,
    chinese: -400,
    justIntonation: 1500,
    meantone: 1650,
    equalTemperament: 1750,
    modern: 1950,
  };

  const minYear = -600;
  const maxYear = 2020;
  const totalSpan = maxYear - minYear;

  const getPosition = (year: number) => ((year - minYear) / totalSpan) * 100;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink-800 mb-3">
          {t("timeline.title")}
        </h1>
        <p className="text-ink-500 text-lg font-light max-w-2xl mx-auto leading-relaxed">
          {t("timeline.subtitle")}
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Central line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-parchment-400 -translate-x-1/2" />

        {/* Year markers */}
        <div className="relative h-10 mb-4">
          {[-500, 0, 500, 1000, 1500, 2000].map((year) => (
            <div
              key={year}
              className="absolute -translate-x-1/2 text-xs text-ink-400 font-mono"
              style={{ left: `${getPosition(year)}%` }}
            >
              {year < 0 ? `${Math.abs(year)} BCE` : year}
            </div>
          ))}
        </div>

        {/* Period nodes */}
        {PERIOD_ORDER.map((periodId, index) => {
          const year = periodYears[periodId];
          const isLeft = index % 2 === 0;
          const period = t(`timeline.periods.${periodId}`, {
            returnObjects: true,
          }) as Record<string, unknown>;

          return (
            <div key={periodId} className="relative mb-8 last:mb-0">
              {/* Node dot */}
              <button
                onClick={() =>
                  setSelectedPeriod(selectedPeriod === periodId ? null : periodId)
                }
                className="absolute left-1/2 -translate-x-1/2 z-10 w-5 h-5 rounded-full bg-accent-gold border-4 border-parchment-100 shadow-md hover:scale-125 transition-transform duration-200"
                style={{ top: "0px" }}
                aria-label={period?.title as string}
              />

              {/* Content card */}
              <div
                className={`w-[calc(50%-2rem)] ${isLeft ? "mr-auto pr-8 text-right" : "ml-auto pl-8 text-left"}`}
              >
                <div
                  className={`inline-block cursor-pointer group ${
                    selectedPeriod === periodId ? "ring-2 ring-accent-gold rounded-xl" : ""
                  }`}
                  onClick={() =>
                    setSelectedPeriod(selectedPeriod === periodId ? null : periodId)
                  }
                >
                  <div className="bg-parchment-100 border border-parchment-300 rounded-xl p-5 hover:shadow-lg hover:border-accent-gold/50 transition-all duration-300">
                    <span className="text-xs font-mono text-ink-400 block mb-1">
                      {period?.era as string}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-ink-800 group-hover:text-accent-gold transition-colors">
                      {period?.title as string}
                    </h3>
                    <p className="text-xs text-ink-400 mt-1">
                      📍 {period?.location as string}
                    </p>
                    <p className="text-sm text-ink-600 mt-2 leading-relaxed line-clamp-3">
                      {period?.summary as string}
                    </p>
                  </div>
                </div>
              </div>

              {/* Expanded card */}
              {selectedPeriod === periodId && (
                <div className="mt-4 mx-auto max-w-2xl">
                  <KnowledgeCard
                    periodId={periodId}
                    onClose={() => setSelectedPeriod(null)}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
