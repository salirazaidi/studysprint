import { Suspense } from "react";
import { pageStyles } from "@/app/ui/styles";
import { StudyContent } from "./study-content";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className={pageStyles}>
      <Suspense fallback={<p className="text-muted">Loading session…</p>}>
        <StudyContent params={params} />
      </Suspense>
    </main>
  );
}
