import { lexiName } from "@/data/ask";

/** The four letters, each with the line it stands for. The line begins with its letter, so it reads as plain text too. */
export default function LexiName({ small = false }: { small?: boolean }) {
  return (
    <div className="lexi-name" data-small={small || undefined}>
      <ul aria-label={lexiName.label}>
        {lexiName.lines.map((l) => (
          <li key={l}>
            <span className="lexi-letter">{l[0]}</span>
            {l.slice(1)}
          </li>
        ))}
      </ul>
      <p className="ask-small">{lexiName.note}</p>
    </div>
  );
}
