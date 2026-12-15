import { PageShell } from "@/app/ui/page-shell";
import { DeckContent } from "./deck-content";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <PageShell loading="Loading deck…">
      <DeckContent params={params} />
    </PageShell>
  );
}
