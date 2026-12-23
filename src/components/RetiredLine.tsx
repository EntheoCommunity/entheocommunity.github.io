import { askText } from "@/data/ask";

/** The quiet line about a retired model: a free model can be withdrawn by its provider, and then every question fails.
    `alone`: no other line beside it says that the search still works. */
export default function RetiredLine({ alone = false }: { alone?: boolean }) {
  return (
    <p className="ask-small">
      {askText.retired} {alone ? `${askText.retiredSearch} ` : null}
      <a href={askText.retiredLink.href} rel="noopener noreferrer" className="text-link">
        {askText.retiredLink.label}
      </a>{" "}
      {askText.retiredAfter}
    </p>
  );
}
