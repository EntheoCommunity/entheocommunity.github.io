/*
 * L.E.X.I.'s corner for this home's other sites (the calendar, the record, the reading room), which share this site's
 * address and are not built by Next.js. It is the same companion, from the same files: scripts/build-corner.mjs swaps the
 * three Next.js helpers for the small stand-ins beside this file and writes out/lexi/lexi.js and lexi.css.
 *
 * A page carries <div id="lexi" hidden> with the bud inside as a plain link to the Ask page, and the two files. The
 * stylesheet is what shows it, so a page whose stylesheet did not arrive shows nothing rather than a bare drawing.
 */
import { createRoot } from "react-dom/client";
import Companion from "@/components/Companion";

const place = document.getElementById("lexi");
if (place && getComputedStyle(place).display !== "none") createRoot(place).render(<Companion />);
