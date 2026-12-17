"use client";

import { useEffect, useState } from "react";

/**
 * The scroll legend: one dot per category, fixed at the side on a wide screen and a row of links above the questions
 * on a narrow one. The dot of the category being read lights up. It is a list of ordinary links, so it works with a
 * keyboard and without this script; the script only lights the dot.
 */
export default function FaqLegend({ label, items }: { label: string; items: { id: string; title: string; accent: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    const update = () => {
      let current = sections[0]?.id ?? "";
      for (const el of sections) if (el.getBoundingClientRect().top <= 120) current = el.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label={label} className="faq-legend">
      <p className="faq-legend-title">{label}</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined} data-accent={item.accent}>
              <span className="faq-dot" aria-hidden="true" />
              <span className="faq-legend-label">{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
