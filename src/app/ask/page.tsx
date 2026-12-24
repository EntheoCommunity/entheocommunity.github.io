import type { Metadata } from "next";
import AskRoom from "@/components/AskRoom";
import LexiBud from "@/components/LexiBud";
import LexiName from "@/components/LexiName";
import RetiredLine from "@/components/RetiredLine";
import WhereYouAre from "@/components/WhereYouAre";
import { askFacts, askText, lexiName } from "@/data/ask";
import { site } from "@/data/site";
import { ENDPOINT } from "@/lib/ask";

export const metadata: Metadata = {
  title: `${askText.title} · ${site.name}`,
  description: askText.description,
};

export default function AskPage() {
  return (
    <div className="frame ask-page flex flex-1 flex-col pb-20">
      <div className="beside-ribbon">
        <WhereYouAre room={askText.title} />
      </div>
      <AskRoom>
        <div className="ask-head">
          <LexiBud open />
          <div>
            <h1>{askText.title}</h1>
            <p>{askText.lead}</p>
            <p>
              {askText.never}{" "}
              <a href="#how" className="text-link">
                {askText.how}
              </a>
            </p>
          </div>
        </div>
      </AskRoom>
      <section id="how" className="ask-how" aria-labelledby="ask-how">
        <h2 id="ask-how">{askText.how}</h2>
        <dl>
          {askFacts.map((f) => (
            <div key={f.title}>
              <dt>{f.title}</dt>
              {f.lines.map((l) => (
                <dd key={l}>{l}</dd>
              ))}
            </div>
          ))}
          <div>
            <dt>{lexiName.title}</dt>
            <dd>
              <LexiName />
            </dd>
          </div>
        </dl>
        {ENDPOINT ? <RetiredLine alone /> : null}
        <p className="ask-links">
          <a href={askText.theirFaqs.href} rel="noopener noreferrer" className="text-link">
            {askText.theirFaqs.label}
          </a>
          <a href={askText.theirContact.href} rel="noopener noreferrer" className="text-link">
            {askText.theirContact.label}
          </a>
        </p>
      </section>
    </div>
  );
}
