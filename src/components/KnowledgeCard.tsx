import { useTranslation } from "react-i18next";

interface KnowledgeCardProps {
  periodId: string;
  onClose: () => void;
}

export default function KnowledgeCard({ periodId, onClose }: KnowledgeCardProps) {
  const { t } = useTranslation();
  const period = t(`timeline.periods.${periodId}`, {
    returnObjects: true,
  }) as Record<string, unknown>;

  const details = (period?.details as string[]) || [];
  const keyRatios = (period?.keyRatios as Array<{ name: string; ratio: string; cents: number }>) || [];

  return (
    <div className="bg-parchment-100 border-2 border-accent-gold/40 rounded-2xl p-6 shadow-xl animate-in fade-in slide-in-from-top-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-xs font-mono text-ink-400">{period?.era as string}</span>
          <h3 className="font-serif font-bold text-xl text-ink-800 mt-1">
            {period?.title as string}
          </h3>
          <p className="text-sm text-ink-500 mt-0.5">📍 {period?.location as string}</p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-parchment-200 text-ink-400 hover:text-ink-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Summary */}
      <p className="text-ink-600 leading-relaxed mb-5">
        {period?.summary as string}
      </p>

      {/* Details */}
      {details.length > 0 && (
        <div className="mb-5">
          <h4 className="text-sm font-semibold text-ink-700 mb-2 font-serif">
            {t("visualizer.selectTuning") === "Select Tuning" ? "Key Insights" : "关键细节"}
          </h4>
          <ul className="space-y-2">
            {details.map((detail, i) => (
              <li key={i} className="flex gap-2 text-sm text-ink-600">
                <span className="text-accent-gold mt-0.5 flex-shrink-0">◆</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Ratios */}
      {keyRatios.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-ink-700 mb-2 font-serif">
            {t("visualizer.selectTuning") === "Select Tuning" ? "Key Ratios" : "关键音程比"}
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {keyRatios.map((kr, i) => (
              <div
                key={i}
                className="bg-parchment-200/50 rounded-lg px-3 py-2 flex items-center justify-between"
              >
                <span className="text-xs text-ink-500">{kr.name}</span>
                <div className="text-right">
                  <span className="text-sm font-mono text-ink-700">{kr.ratio}</span>
                  <span className="text-xs text-ink-400 ml-1.5">{kr.cents}¢</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
