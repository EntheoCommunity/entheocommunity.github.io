import type { Metadata } from "next";
import AskBox from "@/components/AskBox";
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
      <div className="ask-head">
        {/* The community's own mark, whole and as it is: brand-assets/BRAND-GUIDELINES.md. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- a static export: no image server */}
        <img src="/assets/brand/entheo-community-mark-512.png" alt="Entheo Community's mark" width={128} height={128} />
        <div>
          <h1>{askText.title}</h1>
          <p>{askText.lead}</p>
        </div>
      </div>
      <AskBox />
      <section className="ask-name" aria-labelledby="ask-name">
        <h2 id="ask-name">{lexiName.title}</h2>
        <LexiName />
      </section>
      <section className="ask-facts" aria-label="About this page">
        {askFacts.map((f) => (
          <div key={f.title}>
            <h2>{f.title}</h2>
            {f.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        ))}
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
