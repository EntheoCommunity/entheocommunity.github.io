import Link from "next/link";
import { site } from "@/data/site";

/**
 * The bar that stays at the foot of the window: the cookie (what this site remembers), a few ways on, and the two round
 * buttons that go up and down. The cookie and the buttons are drawn into it by public/cookie/cookie.js and
 * public/nav/nav.js; without JavaScript the links still stand. The words are in src/data/site.ts (`bar`).
 */
export default function FootBar() {
  return (
    <nav className="foot-bar" aria-label={site.bar.label}>
      <span className="foot-cookie" data-cookie />
      <div className="foot-links">
        {site.bar.links.map((link) =>
          link.href.startsWith("/") ? (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ) : (
            <a key={link.href} href={link.href} rel="noopener noreferrer">
              {link.label}
            </a>
          ),
        )}
      </div>
    </nav>
  );
}
