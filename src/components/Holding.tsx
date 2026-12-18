import Link from "next/link";
import { site } from "@/data/site";

/**
 * The holding page: what every address shows while `ready` is false in
 * src/data/site.ts. It shows the name, the owner's own mark and own words when
 * they are given (each exactly as the owner's own site has them), one way on
 * to the owner's own site, and who set the place up. Nothing on it speaks for
 * the community it is offered to. It asks for nothing.
 */
export default function Holding() {
  const { title, lines, quote, door, ways, mark, gift, welcome } = site.holding;
  const [before, after = ""] = gift.line.split("{name}");

  return (
    <div className="frame below-ribbon flex flex-1 flex-col pb-20">
      {welcome ? (
        <figure className="welcome-band">
          {/* eslint-disable-next-line @next/next/no-img-element -- a static export: no image server */}
          <img src={welcome.src} alt={welcome.alt} width={welcome.width} height={welcome.height} />
          <p className="welcome-words" lang="en">
            {welcome.words}
          </p>
          <figcaption>{welcome.note}</figcaption>
        </figure>
      ) : null}
      {mark ? (
        // A plain picture: the site is a static export, so there is no image server to resize it.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={mark.src} alt={mark.alt} width={mark.size} height={mark.size} className="mb-8 h-auto w-[clamp(6.5rem,22vw,10.5rem)]" />
      ) : null}
      <h1 className="max-w-[16ch] text-[clamp(2.6rem,8.2vw,5.25rem)] leading-[1.02] tracking-[-0.02em]">{title}</h1>
      {quote ? (
        <figure className="mt-8 max-w-[38rem] border-l-4 border-accent pl-5">
          <blockquote className="prose-serif">
            <p>&ldquo;{quote.text}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-2 text-sm text-ink-soft">
            From{" "}
            <a href={quote.href} rel="noopener noreferrer" className="text-link">
              {quote.source}
            </a>
          </figcaption>
        </figure>
      ) : null}
      <div className="prose-serif mt-8 text-ink-soft">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {door ? (
        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={door.href}
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-accent px-6 py-3 font-semibold text-ground no-underline hover:underline focus-visible:underline"
          >
            {door.label}
          </a>
          {ways && ways.length > 0 ? (
            <span className="ways" aria-label="This site's rooms">
              {ways.map((w) => (
                <Link key={w.href} href={w.href} className="text-link">
                  {w.label}
                </Link>
              ))}
            </span>
          ) : null}
        </p>
      ) : null}
      <p className="mt-10 max-w-[34rem] border-t border-rule pt-5 text-sm leading-relaxed text-ink-soft">
        {before}
        <a href={gift.by.href} rel="noopener noreferrer" className="text-link">
          {gift.by.name}
        </a>
        {after}
      </p>
    </div>
  );
}
