import { Suspense, type ReactNode } from "react";
import { pageStyles } from "./styles";

// Page frame for routes that read from the database: the content streams in
// behind a short loading line.
export function PageShell({ loading, children }: { loading: string; children: ReactNode }) {
  return (
    <main className={pageStyles}>
      <Suspense fallback={<p className="text-muted">{loading}</p>}>{children}</Suspense>
    </main>
  );
}
