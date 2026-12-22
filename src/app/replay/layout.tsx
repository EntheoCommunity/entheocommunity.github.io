import type { ReactNode } from "react";
import WhereYouAre from "@/components/WhereYouAre";
import { replay } from "./scenes";

/** This site's frame around the replay page. The other files in this folder are written by a script; this one is not. */
export default function ReplayRoom({ children }: { children: ReactNode }) {
  return (
    <div className="frame below-ribbon replay-room">
      <WhereYouAre room={replay.langs.en.title} />
      {children}
    </div>
  );
}
