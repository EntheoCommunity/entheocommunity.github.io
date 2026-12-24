import { ExternalLink } from "lucide-react";
import { give, plainAddress } from "@/data/give";

/**
 * What the Donate page and the Donate window both show: the ways in src/data/give.ts and nothing else, or its kept words
 * when there are none. `heading` is the level that fits under the title above it.
 */
export default function GiveWays({ heading: Heading }: { heading: "h2" | "h3" }) {
  const kept = give.ways.length === 0;
  return (
    <>
      <p>{kept ? give.kept : give.lead}</p>
      {kept ? null : (
        <ul className="give-ways">
          {give.ways.map((way) => (
            <li key={way.href}>
              <Heading className="give-name">{way.name}</Heading>
              {way.quote ? <blockquote>“{way.quote}”</blockquote> : null}
              <p className="give-small">
                {way.where} Read {way.read}.
              </p>
              <a href={way.href} rel="noopener noreferrer" className="give-link">
                {way.open}
                <ExternalLink aria-hidden="true" />
              </a>
              <p className="give-small give-address">{plainAddress(way.href)}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="give-foot">{give.foot}</p>
    </>
  );
}
