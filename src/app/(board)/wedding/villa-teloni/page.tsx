import type { Metadata } from "next";
import WeddingBoard from "@/components/wedding/WeddingBoard";
import type { Lang } from "@/components/wedding/content";

// Pagina privata per l'organizzatrice del matrimonio a Villa Teloni (14 luglio 2027).
// Non indicizzata. Inglese di default, ?lang=it per l'italiano.

const TITLE = "Wedding flowers at Villa Teloni, 14 July 2027";
const DESCRIPTION = "Timeline, deadlines and what we need from you to get the flowers right.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} · Flowerex` },
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["it_IT"],
    url: "/wedding/villa-teloni",
    siteName: "Flowerex",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const lang: Lang = sp.lang === "it" ? "it" : "en";
  return <WeddingBoard initialLang={lang} />;
}
