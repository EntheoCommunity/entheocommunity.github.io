/* The resting corner as plain HTML: what a page of another site carries. The drawing itself is a file, /lexi/bud.svg, so
   the markup a site copies is short and holds no numbers (the calendar's privacy check reads long ones as phone numbers). */
import { renderToStaticMarkup } from "react-dom/server";
import LexiBud from "@/components/LexiBud";
import { companionText as t } from "@/data/ask";

export const drawing = renderToStaticMarkup(<LexiBud open={false} />);

export const corner = renderToStaticMarkup(
  <div id="lexi" hidden>
    <div className="lexi">
      <a href="/ask/" className="lexi-bud" data-small="resting" aria-label={t.label}>
        <svg viewBox="0 0 64 64" className="bud" aria-hidden="true">
          <use href="/lexi/bud.svg#bud" />
        </svg>
        <span className="lexi-words">
          <span className="lexi-label">{t.label}</span>
        </span>
      </a>
    </div>
  </div>,
).replace('hidden=""', "hidden");
