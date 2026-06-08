import { useRef, useCallback, useEffect } from "react";

export function useAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const playFrequency = useCallback(
    (freq: number, duration = 1.5, type: OscillatorType = "sine") => {
      stopPlayback();
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);

      oscRef.current = osc;
      gainRef.current = gain;
    },
    [getCtx]
  );

  const stopPlayback = useCallback(() => {
    try {
      oscRef.current?.stop();
    } catch {}
    oscRef.current = null;
    gainRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopPlayback();
      ctxRef.current?.close();
    };
  }, [stopPlayback]);

  return { playFrequency, stopPlayback, getCtx };
}
