"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function Field() {
  const net = useRef<HTMLCanvasElement>(null);
  const wave = useRef<HTMLCanvasElement>(null);
  const animation = useRef<ReturnType<typeof import("@/lib/field").drawField>>(undefined);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    import("@/lib/field").then(({ drawField }) => {
      if (!cancelled && net.current && wave.current) {
        animation.current = drawField(net.current, wave.current, preference.matches);
      }
    });
    return () => {
      cancelled = true;
      animation.current?.dispose();
      animation.current = undefined;
    };
  }, []);

  useEffect(() => {
    animation.current?.setStill(paused || reduced);
  }, [paused, reduced]);

  return (
    <>
      <canvas className="network" ref={net} aria-hidden="true" />
      <canvas className="ribbon" ref={wave} aria-hidden="true" />
      {!reduced && (
        <button
          className="motion-toggle icon-btn"
          aria-label={paused ? "Play animation" : "Pause animation"}
          title={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </>
  );
}
