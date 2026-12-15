import { PageShell } from "@/app/ui/page-shell";
import { StudyContent } from "./study-content";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <PageShell loading="Loading session…">
      <StudyContent params={params} />
    </PageShell>
  );
}
