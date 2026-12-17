import SiteNav from "@/components/SiteNav";
import { navText, rooms } from "@/data/nav";
import { site } from "@/data/site";

/**
 * The top row, on every page: the community's name and mark (to the front page), the room you are in, and the way to
 * the other rooms. It stays at the top while a long page scrolls. The ribbon hangs above it at the page's top edge.
 */
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="frame">
        <div className="beside-ribbon flex min-h-(--header-h) items-center py-2">
          <SiteNav
            rooms={rooms()}
            name={site.name}
            markSrc="/assets/brand/entheo-community-mark-192.png"
            text={{ label: navText.label, open: navText.open, close: navText.close, menu: navText.menu, home: navText.home, front: navText.front }}
          />
        </div>
      </div>
    </header>
  );
}
