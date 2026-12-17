import Link from "next/link";
import { navText } from "@/data/nav";
import { site } from "@/data/site";

/** The trail at the top of a room: the front page, then the room you are in. */
export default function WhereYouAre({ room }: { room: string }) {
  return (
    <nav aria-label={navText.where} className="where-you-are">
      <ol>
        <li>
          <Link href="/">{site.name}</Link>
        </li>
        <li aria-current="page">{room}</li>
      </ol>
    </nav>
  );
}
