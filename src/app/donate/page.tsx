import type { Metadata } from "next";
import GiveWays from "@/components/GiveWays";
import PageTitle from "@/components/PageTitle";
import { give } from "@/data/give";

export const metadata: Metadata = { title: give.title, description: give.lead };

/* The same ways the window at the foot of every page shows, on a page of their own. Nothing here takes anything. */
export default function DonatePage() {
  return (
    <>
      <PageTitle title={give.title} />
      <div className="frame">
        <div className="give-page">
          <GiveWays heading="h2" />
        </div>
      </div>
    </>
  );
}
