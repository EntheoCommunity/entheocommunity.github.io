import type { Metadata } from "next";
import AskBox from "@/components/AskBox";
import WhereYouAre from "@/components/WhereYouAre";
import { askText } from "@/data/ask";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${askText.title} · ${site.name}`,
  description: askText.lead,
};

export default function AskPage() {
  return (
    <div className="frame below-ribbon flex flex-1 flex-col pb-20">
      <WhereYouAre room={askText.title} />
      <h1 className="text-[clamp(2.4rem,7vw,4.25rem)] leading-[1.05] tracking-[-0.02em]">{askText.title}</h1>
      <p className="prose-serif mt-5 text-ink-soft">{askText.lead}</p>
      <p className="review-line">{askText.review}</p>
      <AskBox />
    </div>
  );
}
