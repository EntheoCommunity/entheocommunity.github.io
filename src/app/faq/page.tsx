import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, CalendarDays, Info, Quote, Users, type LucideIcon } from "lucide-react";
import FaqLegend from "@/components/FaqLegend";
import OpenFromLink from "@/components/OpenFromLink";
import WhereYouAre from "@/components/WhereYouAre";
import { faqData, faqIntro } from "@/data/faq";
import { site } from "@/data/site";

/* The questions page shows whether or not the site is `ready`: it is about this site, and it quotes the community's
   own public pages only. It follows the site's `indexable` switch like every other page. */
export const metadata: Metadata = {
  title: `${faqIntro.title} · ${site.name}`,
  description: faqIntro.lead,
};

const icons: Record<string, LucideIcon> = { info: Info, quote: Quote, calendar: CalendarDays, users: Users, book: BookOpen };

function day(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default function FaqPage() {
  return (
    <div className="frame below-ribbon flex flex-1 flex-col pb-20">
      <OpenFromLink />
      <WhereYouAre room={faqIntro.title} />
      <h1 className="text-[clamp(2.4rem,7vw,4.25rem)] leading-[1.05] tracking-[-0.02em]">{faqIntro.title}</h1>
      <p className="prose-serif mt-5 text-ink-soft">{faqIntro.lead}</p>
      <p className="review-line">{faqIntro.review}</p>

      <FaqLegend label={faqIntro.legend} items={faqData.map((c) => ({ id: c.id, title: c.title, accent: c.accent }))} />

      <div className="faq-body">
        {faqData.map((category) => {
          const Icon = icons[category.icon] ?? Info;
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
                      {item.quoted ? (
                        <blockquote>
                          <p>&ldquo;{item.answer}&rdquo;</p>
                        </blockquote>
                      ) : (
                        <p>{item.answer}</p>
                      )}
                      {item.source ? (
                        <p className="faq-source">
                          {faqIntro.sourceWord}{" "}
                          <a href={item.source.href} rel="noopener noreferrer" className="text-link">
                            {item.source.label}
                          </a>
                          , {faqIntro.readWord} {day(item.source.read)}
                        </p>
                      ) : null}
                      {item.more ? (
                        <p className="faq-more">
                          <a href={item.more.href} rel="noopener noreferrer" className="text-link">
                            {item.more.label}
                          </a>
                        </p>
                      ) : null}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-12 text-sm">
        <Link href="/" className="text-link">
          {faqIntro.back}
        </Link>
      </p>
    </div>
  );
}
