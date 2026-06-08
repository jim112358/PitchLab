import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import * as d3 from "d3";
import { useAudio } from "../hooks/useAudio";
import {
  TUNING_SYSTEMS,
  DIATONIC_NOTES,
  DIATONIC_INDICES,
  A4_FREQ,
  A4_MIDI,
  centsToFrequency,
} from "../data/tuningHistory";

const TUNING_IDS = ["equalTemperament", "pythagorean", "justIntonation", "meantone"] as const;

export default function PitchVisualizer() {
  const { t } = useTranslation();
  const { playFrequency, stopPlayback } = useAudio();
  const [selectedTuning, setSelectedTuning] = useState<string>("pythagorean");
  const [playingNote, setPlayingNote] = useState<string | null>(null);
  const [baseFreq, setBaseFreq] = useState(A4_FREQ);
  const chartRef = useRef<SVGSVGElement>(null);

  // Get cents for each note in the selected tuning
  const getNoteCents = (noteIndex: number): number => {
    const fn = TUNING_SYSTEMS[selectedTuning];
    return fn ? fn(noteIndex) : noteIndex * 100;
  };

  // Calculate frequency for a note name (e.g., "A4")
  const getNoteFrequency = (noteName: string, octave = 4): number => {
    const noteIdx = DIATONIC_NOTES.indexOf(noteName);
    if (noteIdx === -1) return 440;
    const semitoneIdx = DIATONIC_INDICES[noteIdx];
    const midiNote = semitoneIdx + (octave + 1) * 12;
    const centsFromA4 = getNoteCents(semitoneIdx) - getNoteCents(DIATONIC_INDICES[5]); // relative to A
    return baseFreq * Math.pow(2, (midiNote - A4_MIDI) / 12 + centsFromA4 / 1200);
  };

  const handlePlay = (noteName: string) => {
    stopPlayback();
    const freq = getNoteFrequency(noteName);
    setPlayingNote(noteName);
    playFrequency(freq, 1.5, "triangle");
    setTimeout(() => setPlayingNote(null), 1600);
  };

  // D3 chart
  useEffect(() => {
    if (!chartRef.current) return;

    const svg = d3.select(chartRef.current);
    svg.selectAll("*").remove();

    const width = chartRef.current.clientWidth || 600;
    const height = 280;
    const margin = { top: 20, right: 20, bottom: 40, left: 50 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;

    const data = DIATONIC_NOTES.map((note, i) => ({
      note,
      cents: getNoteCents(DIATONIC_INDICES[i]) - DIATONIC_INDICES[i] * 100,
    }));

    const x = d3
      .scaleBand()
      .domain(data.map((d) => d.note))
      .range([0, innerW])
      .padding(0.3);

    const yExtent = d3.extent(data, (d) => d.cents) as [number, number];
    const yMax = Math.max(Math.abs(yExtent[0]), Math.abs(yExtent[1]), 20);
    const y = d3
      .scaleLinear()
      .domain([-yMax, yMax])
      .range([innerH, 0])
      .nice();

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Zero line
    g.append("line")
      .attr("x1", 0)
      .attr("x2", innerW)
      .attr("y1", y(0))
      .attr("y2", y(0))
      .attr("stroke", "#c19a55")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "4,4");

    // Bars
    g.selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (d) => x(d.note)!)
      .attr("y", (d) => (d.cents >= 0 ? y(d.cents) : y(0)))
      .attr("width", x.bandwidth())
      .attr("height", (d) => Math.abs(y(d.cents) - y(0)))
      .attr("rx", 4)
      .attr("fill", (d) => {
        const absCents = Math.abs(d.cents);
        if (absCents < 2) return "#8b9e7a"; // sage - very close
        if (absCents < 10) return "#d4a853"; // gold
        return "#c4734f"; // rust - significant deviation
      })
      .attr("opacity", 0.85);

    // Labels
    g.selectAll("text.bar-label")
      .data(data)
      .join("text")
      .attr("class", "bar-label")
      .attr("x", (d) => x(d.note)! + x.bandwidth() / 2)
      .attr("y", (d) => (d.cents >= 0 ? y(d.cents) - 6 : y(d.cents) + 14))
      .attr("text-anchor", "middle")
      .attr("font-size", "11px")
      .attr("font-family", "monospace")
      .attr("fill", "#5c4f3c")
      .text((d) => `${d.cents > 0 ? "+" : ""}${d.cents.toFixed(1)}¢`);

    // X axis
    g.append("g")
      .attr("transform", `translate(0,${innerH})`)
      .call(d3.axisBottom(x))
      .attr("font-size", "13px")
      .attr("font-family", "serif")
      .attr("color", "#7a6a50");

    // Y axis label
    g.append("text")
      .attr("transform", "rotate(-90)")
      .attr("y", -40)
      .attr("x", -innerH / 2)
      .attr("text-anchor", "middle")
      .attr("font-size", "12px")
      .attr("fill", "#9c8967")
      .text(t("visualizer.centsDeviation"));
  }, [selectedTuning, t]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink-800 mb-3">
          {t("visualizer.title")}
        </h1>
        <p className="text-ink-500 text-lg font-light">{t("visualizer.subtitle")}</p>
      </div>

      {/* Controls */}
      <div className="bg-parchment-100 border border-parchment-300 rounded-2xl p-6 mb-8">
        <div className="flex flex-wrap items-end gap-4">
          {/* Tuning Selector */}
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs text-ink-400 font-medium block mb-1.5">
              {t("visualizer.selectTuning")}
            </label>
            <div className="flex flex-wrap gap-2">
              {TUNING_IDS.map((id) => (
                <button
                  key={id}
                  onClick={() => setSelectedTuning(id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    selectedTuning === id
                      ? "bg-ink-700 text-parchment-100 shadow-md"
                      : "bg-parchment-200 text-ink-600 hover:bg-parchment-300"
                  }`}
                >
                  {t(`visualizer.tunings.${id}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Base Frequency */}
          <div>
            <label className="text-xs text-ink-400 font-medium block mb-1.5">
              {t("visualizer.baseFrequency")} (A4)
            </label>
            <input
              type="range"
              min="415"
              max="466"
              step="1"
              value={baseFreq}
              onChange={(e) => setBaseFreq(Number(e.target.value))}
              className="w-32 accent-accent-gold"
            />
            <span className="text-sm font-mono text-ink-600 ml-2">{baseFreq} Hz</span>
          </div>
        </div>
      </div>

      {/* D3 Chart */}
      <div className="bg-parchment-100 border border-parchment-300 rounded-2xl p-6 mb-8">
        <h3 className="font-serif text-lg font-bold text-ink-700 mb-4">
          {t("visualizer.centsDeviation")}
        </h3>
        <svg ref={chartRef} className="w-full" viewBox="0 0 600 280" preserveAspectRatio="xMidYMid meet" />
        <p className="text-xs text-ink-400 mt-3 text-center">
          🟢 = 接近平均律 &nbsp;|&nbsp; 🟡 = 微小偏差 &nbsp;|&nbsp; 🟠 = 明显偏差
        </p>
      </div>

      {/* Playable Notes */}
      <div className="bg-parchment-100 border border-parchment-300 rounded-2xl p-6">
        <h3 className="font-serif text-lg font-bold text-ink-700 mb-4">
          {t("visualizer.playNote")}
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {DIATONIC_NOTES.map((note) => {
            const isPlaying = playingNote === note;
            const freq = getNoteFrequency(note);
            return (
              <button
                key={note}
                onClick={() => handlePlay(note)}
                className={`relative py-4 rounded-xl font-serif text-lg font-bold transition-all duration-200 ${
                  isPlaying
                    ? "bg-accent-gold text-white shadow-lg scale-105"
                    : "bg-parchment-200 text-ink-700 hover:bg-parchment-300 hover:shadow-md"
                }`}
              >
                {note}
                <span className="block text-[10px] font-mono font-normal opacity-60 mt-1">
                  {freq.toFixed(1)} Hz
                </span>
                {isPlaying && (
                  <span className="absolute -top-2 -right-2 text-sm">🔊</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
