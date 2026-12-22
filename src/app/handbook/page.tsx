import type { Metadata } from "next";
import Link from "next/link";
import { Archive, Flame, HeartHandshake, Languages, Scale, ShieldCheck, Sprout, UserRound, type LucideIcon } from "lucide-react";
import FaqLegend from "@/components/FaqLegend";
import OpenFromLink from "@/components/OpenFromLink";
import WhereYouAre from "@/components/WhereYouAre";
import { handbookData, handbookIntro, handbookSource } from "@/data/handbook";
import { faqIntro } from "@/data/faq";
import { site } from "@/data/site";

/* The deeper dives. Shown whether or not the site is `ready`, like the questions page; it follows `indexable`. */
export const metadata: Metadata = {
  title: `${handbookIntro.title} · ${site.name}`,
  description: handbookIntro.lead,
};

const icons: Record<string, LucideIcon> = {
  role: UserRound,
  ceremony: Flame,
  safety: ShieldCheck,
  consent: HeartHandshake,
  storage: Archive,
  words: Languages,
  rights: Scale,
  sacraments: Sprout,
};

function day(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default function HandbookPage() {
  return (
    <div className="frame below-ribbon flex flex-1 flex-col pb-20">
      <OpenFromLink />
      <WhereYouAre room={handbookIntro.title} />
      <h1 className="text-[clamp(2.2rem,6.5vw,4rem)] leading-[1.05] tracking-[-0.02em]">{handbookIntro.title}</h1>
      <p className="prose-serif mt-5 text-ink-soft">{handbookIntro.lead}</p>
      <p className="review-line">{faqIntro.review}</p>
      <p className="review-line">
        Entheo Community publishes the handbook itself:{" "}
        <a href={handbookSource.href} rel="noopener noreferrer" className="text-link">
          {handbookSource.title}
        </a>
        , linked as &ldquo;{handbookSource.linkedFrom.as}&rdquo; from its page{" "}
        <a href={handbookSource.linkedFrom.href} rel="noopener noreferrer" className="text-link">
          {handbookSource.linkedFrom.label}
        </a>
        , read {day(handbookSource.read)}. Nothing here is legal or medical advice.
      </p>

      <FaqLegend label={handbookIntro.legend} items={handbookData.map((c) => ({ id: c.id, title: c.title, accent: c.accent }))} />

      <div className="faq-body">
        {handbookData.map((category) => {
          const Icon = icons[category.icon] ?? Sprout;
          return (
            <section key={category.id} id={category.id} className="faq-category" data-accent={category.accent} aria-labelledby={`${category.id}-title`}>
              <h2 id={`${category.id}-title`} className="faq-category-title">
                <Icon aria-hidden="true" className="faq-icon" strokeWidth={1.75} />
                {category.title}
              </h2>
              <p className="faq-category-lead">{category.lead}</p>
              <div className="faq-items">
                {category.items.map((item) => (
                  <details key={item.id} id={item.id} className="faq-item">
                    <summary>{item.question}</summary>
                    <div className="faq-answer">
                      <blockquote>
                        {item.quotes.map((q) => (
                          <p key={q}>&ldquo;{q}&rdquo;</p>
                        ))}
                      </blockquote>
                      <p className="faq-source">
                        {handbookIntro.fromWord}, &ldquo;{item.section}&rdquo;, {handbookIntro.pageWord} {item.page}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
              {category.note ? <p className="handbook-note">{category.note}</p> : null}
            </section>
          );
        })}
      </div>

      <p className="mt-12 text-sm">
        <Link href="/faq/" className="text-link">
          Questions about this site, and Entheo Community in its own public words
        </Link>
      </p>
    </div>
  );
}
