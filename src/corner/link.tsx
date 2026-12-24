import type { AnchorHTMLAttributes } from "react";

/** next/link, outside Next.js: an ordinary link. */
export default function Link({ prefetch, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { prefetch?: boolean }) {
  void prefetch;
  return <a {...rest} />;
}
