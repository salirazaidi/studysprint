import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Sans, Literata } from "next/font/google";
import "./globals.css";

const sans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const serif = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <header className="mx-auto w-full max-w-xl px-5 pt-6">
          <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
            StudySprint
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
