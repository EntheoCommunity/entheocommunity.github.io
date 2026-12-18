import { site } from "@/data/site";

/**
 * The foot of every page, worded like the foot of the community's own site ("Contact Us - Privacy Policy & Terms of
 * Service"), with this home's own ways around: the AstroLog, its map, and the home on GitHub. Its links to the
 * community's own pages go to those pages; nothing is copied here.
 */
const OWN = "https://www.entheo.community";
const LOG = "/changelog-astro-public";

export default function SiteFooter() {
  return (
    <footer className="frame site-foot">
      <div className="site-foot-inner">
        <nav aria-label="The foot of the page" className="site-foot-links">
          <a href={`${OWN}/contact`} rel="noopener noreferrer">
            Contact Us, on entheo.community
          </a>
          <a href={`${OWN}/about/privacy-terms`} rel="noopener noreferrer">
            Privacy Policy &amp; Terms of Service, on entheo.community
          </a>
          <a href={`${LOG}/`}>AstroLog</a>
          <a href={`${LOG}/map/`}>Map</a>
          <a
            href="https://github.com/EntheoCommunity"
            rel="noopener noreferrer"
          >
            EntheoCommunity on GitHub
          </a>
        </nav>
        {site.ready ? <p className="site-foot-note">{site.footer}</p> : null}
      </div>
    </footer>
  );
}
