import type { Metadata } from "next";
import { Suspense } from "react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import NewsFeed from "@/components/news-feed";
import { sortedArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "RF Factscope — Tareekh, Haqaiq aur Duniya Bhar Ki Khabrein",
  description:
    "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
  openGraph: {
    title: "RF Factscope",
    description:
      "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
    type: "website",
    siteName: "RF Factscope",
    locale: "ur_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "RF Factscope",
    description:
      "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://rffactscope.com/#website",
      name: "RF Factscope",
      url: "https://rffactscope.com/",
      inLanguage: "ur-PK",
      description:
        "RF Factscope — Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein. Pakistan aur duniya ki taza khabrein, tareekh aur haqaiq.",
      publisher: { "@id": "https://rffactscope.com/#organization" },
    },
    {
      "@type": "NewsMediaOrganization",
      "@id": "https://rffactscope.com/#organization",
      name: "RF Factscope",
      url: "https://rffactscope.com/",
      inLanguage: "ur-PK",
      slogan: "Tareekh, haqaiq aur duniya bhar ke waqiat, asaan Urdu mein.",
      sameAs: ["https://www.facebook.com/Raufkipari", "https://rehan844.github.io/lkfactscope/"],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <Suspense fallback={<p className="py-10 text-center font-naskh text-neutral-600">لوڈ ہو رہا ہے…</p>}>
          <NewsFeed articles={sortedArticles} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
