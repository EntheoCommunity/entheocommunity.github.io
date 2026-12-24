"use client";

import { useEffect, useState } from "react";
import LexiBud from "@/components/LexiBud";
import { askText } from "@/data/ask";

const LONG = 8;

/** The wait: L.E.X.I.'s own bud, half open, breathing slowly. With reduced motion it rests, and the words say it all. */
export default function AskWait() {
  const [long, setLong] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLong(true), LONG * 1000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="ask-wait">
      <LexiBud open={false} />
      <p>{long ? askText.readingLong : askText.reading}</p>
    </div>
  );
}
