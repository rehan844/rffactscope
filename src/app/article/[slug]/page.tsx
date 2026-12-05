import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import NewsImage from "@/components/news-image";
import { articles, getArticle } from "@/lib/articles";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "RF Factscope" };
  return {
    title: `${article.title} | RF Factscope`,
    description: article.summary,
    openGraph: {
      title: `${article.title} | RF Factscope`,
      description: article.summary,
      type: "article",
      siteName: "RF Factscope",
      locale: "ur_PK",
      images: [{ url: article.image }],
      publishedTime: article.dateISO,
    },
  };
}

const categoryLabels: Record<string, string> = {
  Tareekh: "تاریخ",
  Haqaiq: "حقائق",
  Duniya: "دنیا",
  Pakistan: "پاکستان",
};

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    datePublished: article.dateISO,
    dateModified: article.dateISO,
    inLanguage: "ur-PK",
    image: [article.image],
    articleSection: categoryLabels[article.category],
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "RF Factscope",
      sameAs: ["https://www.facebook.com/Raufkipari", "https://rehan844.github.io/lkfactscope/"],
    },
    mainEntityOfPage: `https://rffactscope.com/article/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <nav aria-label="breadcrumb" className="mb-4 font-naskh text-sm text-neutral-600">
          <Link href="/" className="hover:text-[#B80000]">
            ہوم
          </Link>
          <span className="mx-2">›</span>
          <Link href={`/?cat=${article.category}`} className="hover:text-[#B80000]">
            {categoryLabels[article.category]}
          </Link>
        </nav>

        <article className="border-b-2 border-[#B80000] pb-8">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="bg-[#B80000] px-2 py-0.5 font-naskh text-xs font-bold text-white">
              {categoryLabels[article.category]}
            </span>
            <time dateTime={article.dateISO} className="font-naskh text-xs text-neutral-600">
              {article.dateLabel}
            </time>
            <span className="font-naskh text-xs text-neutral-600">• {article.location}</span>
          </div>

          <h2 className="font-nastaliq text-2xl leading-[1.55] font-bold text-black sm:text-4xl">
            {article.title}
          </h2>

          <div className="mt-4 overflow-hidden border border-neutral-200">
            <NewsImage src={article.image} alt={article.title} ratio="16/9" priority />
          </div>

          <p className="mt-5 font-naskh text-lg leading-9 font-semibold text-black">{article.summary}</p>

          <div className="mt-5 space-y-4">
            {article.body.map((para, i) => (
              <p key={i} className="font-naskh text-[17px] leading-9 text-neutral-800">
                {para}
              </p>
            ))}
          </div>

          <p className="mt-6 border-t border-neutral-200 pt-3 font-naskh text-sm text-neutral-600" dir="ltr">
            Source: {article.source}
          </p>
        </article>

        <section className="mt-8">
          <h3 className="mb-4 border-b-2 border-[#B80000] pb-2 font-nastaliq text-xl font-bold text-black">
            مزید خبریں
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((a) => (
              <article key={a.slug} className="flex flex-col">
                <Link href={`/article/${a.slug}`} className="block overflow-hidden">
                  <NewsImage src={a.image} alt={a.title} ratio="16/9" />
                </Link>
                <h2 className="mt-2 font-nastaliq text-lg leading-[1.55] font-bold text-black">
                  <Link href={`/article/${a.slug}`} className="hover:text-[#B80000]">
                    {a.title}
                  </Link>
                </h2>
                <p className="mt-1 font-naskh text-xs text-neutral-500" dir="ltr">
                  Source: {a.source}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
