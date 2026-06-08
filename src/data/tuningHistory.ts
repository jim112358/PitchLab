export interface TuningPeriod {
  id: string;
  era: string;
  title: string;
  location: string;
  summary: string;
  details: string[];
  keyRatios: KeyRatio[];
}

export interface KeyRatio {
  name: string;
  ratio: string;
  cents: number;
}

export interface TuningSystem {
  id: string;
  name: string;
  getFrequency(baseFreq: number, noteIndex: number, octave: number): number;
  getCents(noteIndex: number): number;
}

export const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const DIATONIC_NOTES = ["C", "D", "E", "F", "G", "A", "B"];
export const DIATONIC_INDICES = [0, 2, 4, 5, 7, 9, 11]; // C D E F G A B in semitones

// A4 = 440 Hz
export const A4_FREQ = 440;
export const A4_MIDI = 69;

// Cents for Equal Temperament semitones
export function equalTemperamentCents(semitones: number): number {
  return semitones * 100;
}

// Pythagorean tuning: stack pure fifths (702 cents each)
export function pythagoreanCents(noteIndex: number): number {
  // C-based: C=0, G=1, D=2, A=3, E=4, B=5, F#=6...
  // Use circle of fifths: each fifth adds 702 cents, modulo 1200
  const fifthsFromC = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
  const fifthIndex = fifthsFromC[noteIndex % 12];
  let cents = (fifthIndex * 702) % 1200;
  if (cents < 0) cents += 1200;
  return cents;
}

// Just Intonation (based on C major scale)
export function justIntonationCents(noteIndex: number): number {
  const justCents = [0, 112, 204, 316, 386, 498, 590, 702, 814, 884, 1018, 1088];
  return justCents[noteIndex % 12];
}

// 1/4-comma meantone
export function meantoneCents(noteIndex: number): number {
  // Each fifth is 696.578 cents (pure 702 - 1/4 syntonic comma of 21.506)
  const fifth = 696.578;
  const fifthsFromC = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
  const fifthIndex = fifthsFromC[noteIndex % 12];
  let cents = (fifthIndex * fifth) % 1200;
  if (cents < 0) cents += 1200;
  return Math.round(cents);
}

export function centsToFrequency(baseFreq: number, cents: number): number {
  return baseFreq * Math.pow(2, cents / 1200);
}

export const TUNING_SYSTEMS: Record<string, (noteIndex: number) => number> = {
  equalTemperament: equalTemperamentCents,
  pythagorean: pythagoreanCents,
  justIntonation: justIntonationCents,
  meantone: meantoneCents,
};

export const PERIOD_ORDER = [
  "pythagorean",
  "chinese",
  "justIntonation",
  "meantone",
  "equalTemperament",
  "modern",
] as const;
