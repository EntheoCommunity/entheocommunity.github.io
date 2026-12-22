"use client";

import { useEffect, useState } from "react";
import { askText } from "@/data/ask";

const STEPS = 12;
const STEP_SECONDS = 5;

/**
 * The wait, shown as what it is: a ring of twelve lights, one more every five seconds, so a full ring is the minute
 * the service has at most. With reduced motion only the words show.
 */
export default function AskWait() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const started = Date.now();
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - started) / 1000)), 500);
    return () => clearInterval(t);
  }, []);
  const lit = Math.min(STEPS, Math.floor(seconds / STEP_SECONDS) + 1);
  return (
    <div className="ask-wait">
      <svg viewBox="0 0 64 64" className="ask-ring" aria-hidden="true">
        {Array.from({ length: STEPS }, (_, i) => {
          const a = (i / STEPS) * 2 * Math.PI - Math.PI / 2;
          return <circle key={i} cx={(32 + 26 * Math.cos(a)).toFixed(2)} cy={(32 + 26 * Math.sin(a)).toFixed(2)} r="3.6" data-lit={i < lit || undefined} />;
        })}
      </svg>
      <p>{seconds < 8 ? askText.reading : askText.readingLong}</p>
    </div>
  );
}
