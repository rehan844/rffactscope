"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Article } from "@/lib/articles";
import NewsImage from "@/components/news-image";

const filters = ["All", "Tareekh", "Haqaiq", "Duniya", "Pakistan"] as const;

const filterLabels: Record<string, string> = {
  All: "تمام",
  Tareekh: "تاریخ",
  Haqaiq: "حقائق",
  Duniya: "دنیا",
  Pakistan: "پاکستان",
};

function Card({ article, compact = false }: { article: Article; compact?: boolean }) {
  return (
    <article className="group flex h-full flex-col border border-neutral-200 bg-white">
      <Link href={`/article/${article.slug}`} className="block overflow-hidden">
        <NewsImage
          src={article.image}
          alt={article.title}
          ratio={compact ? "16/10" : "16/9"}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="bg-[#B80000] px-2 py-0.5 font-naskh text-xs font-bold text-white">
            {filterLabels[article.category]}
          </span>
          <span className="font-naskh text-xs text-neutral-500">{article.dateLabel}</span>
        </div>
        <h2 className="font-nastaliq text-xl leading-[1.6] font-bold text-black group-hover:text-[#B80000]">
          <Link href={`/article/${article.slug}`}>{article.title}</Link>
        </h2>
        <p className="mt-2 font-naskh text-[15px] leading-7 text-neutral-700">{article.summary}</p>
        <p className="mt-3 font-naskh text-xs text-neutral-500" dir="ltr">
          Source: {article.source}
        </p>
      </div>
    </article>
  );
}

export default function NewsFeed({ articles }: { articles: Article[] }) {
  const params = useSearchParams();
  const qParam = (params.get("q") ?? "").trim();
  const catParam = params.get("cat") ?? "";
  const [query, setQuery] = useState(qParam);
  const [active, setActive] = useState<string>(
    filters.includes(catParam as (typeof filters)[number]) ? catParam : "All",
  );

  useEffect(() => {
    setQuery(qParam);
    setActive(filters.includes(catParam as (typeof filters)[number]) ? catParam : "All");
  }, [qParam, catParam]);

  const filtered = useMemo(() => {
    let list = articles;
    if (active !== "All") list = list.filter((a) => a.category === active);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((a) =>
        [a.title, a.summary, a.body.join(" "), a.category, a.location, a.source]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
    }
    return list;
  }, [articles, active, query]);

  const [lead, ...rest] = filtered;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-y border-neutral-200 py-3">
        <span className="font-naskh text-sm font-bold text-black">سیکشن:</span>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`rounded-none border px-4 py-1.5 font-naskh text-sm font-semibold transition-colors ${
              active === f
                ? "border-[#B80000] bg-[#B80000] text-white"
                : "border-neutral-300 bg-white text-black hover:border-[#B80000] hover:text-[#B80000]"
            }`}
          >
            {filterLabels[f]}
          </button>
        ))}
        <div className="mr-auto flex items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="خبر تلاش کریں…"
            aria-label="خبر تلاش کریں"
            className="w-44 rounded-none border border-neutral-300 px-3 py-1.5 font-naskh text-sm text-black outline-none focus:border-[#B80000] md:w-64"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center font-naskh text-lg text-neutral-600">
          کوئی خبر نہیں ملی۔ دوسرے الفاظ سے تلاش کریں۔
        </p>
      ) : (
        <>
          <section className="mt-6 grid gap-6 border-b-2 border-[#B80000] pb-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="overflow-hidden border border-neutral-200">
                <NewsImage src={lead.image} alt={lead.title} ratio="16/9" priority />
              </div>
              <div className="mt-4">
                <div className="mb-2 flex items-center gap-2">
                  <span className="bg-[#B80000] px-2 py-0.5 font-naskh text-xs font-bold text-white">
                    {filterLabels[lead.category]}
                  </span>
                  <span className="font-naskh text-xs text-neutral-500">{lead.dateLabel}</span>
                  <span className="font-naskh text-xs text-neutral-500">• {lead.location}</span>
                </div>
                <h2 className="font-nastaliq text-2xl leading-[1.6] font-bold text-black sm:text-3xl">
                  <Link href={`/article/${lead.slug}`} className="hover:text-[#B80000]">
                    {lead.title}
                  </Link>
                </h2>
                <p className="mt-3 font-naskh text-base leading-8 text-neutral-700">{lead.summary}</p>
                <p className="mt-3 font-naskh text-xs text-neutral-500" dir="ltr">
                  Source: {lead.source}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              {rest.slice(0, 3).map((a) => (
                <div key={a.slug} className="grid grid-cols-3 gap-3 border-b border-neutral-200 pb-4 last:border-0">
                  <Link href={`/article/${a.slug}`} className="block overflow-hidden">
                    <NewsImage src={a.image} alt={a.title} ratio="1/1" />
                  </Link>
                  <div className="col-span-2">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="bg-[#B80000] px-1.5 py-0.5 font-naskh text-[11px] font-bold text-white">
                        {filterLabels[a.category]}
                      </span>
                      <span className="font-naskh text-[11px] text-neutral-500">{a.dateLabel}</span>
                    </div>
                    <h2 className="font-nastaliq text-lg leading-[1.55] font-bold text-black">
                      <Link href={`/article/${a.slug}`} className="hover:text-[#B80000]">
                        {a.title}
                      </Link>
                    </h2>
                    <p className="mt-1 font-naskh text-xs text-neutral-500" dir="ltr">
                      Source: {a.source}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {rest.length > 3 && (
            <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.slice(3).map((a) => (
                <Card key={a.slug} article={a} />
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
