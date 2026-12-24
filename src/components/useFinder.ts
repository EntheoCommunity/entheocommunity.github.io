"use client";

import { useRef, useState } from "react";
import { askText } from "@/data/ask";
import type { SearchRecord } from "@/lib/records";
import { lookUp, search } from "@/lib/search";

export const PAUSE_MS = 90;

/** Search as a visitor types, for the Ask page and for the corner. `few` results show until all are asked for. */
export function useFinder(few: number, say: (words: string) => void) {
  /** What the results on the page were found for. */
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<SearchRecord[]>([]);
  const [all, setAll] = useState(false);
  const [chosen, setChosen] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const turn = useRef(0);

  /** Find `q` after a short pause, and let only the newest search write to the page. */
  function find(q: string, pause: number, tell: boolean) {
    clearTimeout(timer.current);
    const mine = ++turn.current;
    timer.current = setTimeout(async () => {
      const show = (list: SearchRecord[]) => {
        if (mine !== turn.current) return;
        setQuery(q.trim());
        setFound(list);
        setAll(false);
        setChosen(-1);
      };
      if (!q.trim()) {
        if (tell) say("");
        return show([]);
      }
      show(lookUp(q));
      const list = await search(q);
      show(list);
      if (tell && mine === turn.current) say(list.length ? askText.said.found.replace("{n}", String(list.length)) : askText.said.none);
    }, pause);
  }

  /** The next result up or down, for the arrow keys. One step past either end lets go. */
  function step(down: boolean) {
    const n = shown.length + 1;
    const next = ((chosen + 1 + (down ? 1 : -1) + n) % n) - 1;
    setChosen(next);
    document.getElementById(`ask-option-${next}`)?.scrollIntoView({ block: "nearest" });
  }

  const shown = all ? found : found.slice(0, few);
  return { query, found, shown, chosen, setChosen, setAll, find, step };
}
