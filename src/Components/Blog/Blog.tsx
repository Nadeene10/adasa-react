import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Bloghero from './../Bloghero/Bloghero';
import { articles } from "../Interfaces/Articles";


const categories = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];

const ITEMS_PER_PAGE = 6;

export default function Blog() {
  const [category, setCategory] = useState("جميع المقالات");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const listTop = useRef<HTMLDivElement>(null);

  const filtered = articles.filter((a) => {
    const matchCategory = category === "جميع المقالات" || a.category === category;
    const matchSearch = a.title.includes(search.trim()) || a.excerpt.includes(search.trim());
    return matchCategory && matchSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const visible = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const goToPage = (n: number) => {
    setPage(n);
    listTop.current?.scrollIntoView({ behavior: "smooth" });
  };

  const changeCategory = (c: string) => {
    setCategory(c);
    setPage(1);
  };

  const changeSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Bloghero />

      <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative w-full md:w-80">
              <input
                placeholder="ابحث في المقالات..."
                className="input-dark w-full px-5 py-3 pr-12"
                type="text"
                value={search}
                onChange={(e) => changeSearch(e.target.value)}
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => changeCategory(c)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${category === c
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                      : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={listTop} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-[146px]">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-neutral-400">
            عرض <span className="font-bold text-white">{filtered.length}</span> مقالات
          </p>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
              <button
                onClick={() => setView("grid")}
                className={`p-2 rounded-lg transition-all duration-300 ${view === "grid" ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"
                  }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-lg transition-all duration-300 ${view === "list" ? "bg-orange-500 text-white" : "text-neutral-400 hover:text-white"
                  }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="text-center text-neutral-500 py-20">لا توجد مقالات مطابقة</p>
        ) : (
          <div
  className={
    view === "grid"
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      : "grid grid-cols-1 gap-4"
  }
>
  {visible.map((a, i) => (
    <article
      key={a.slug}
      className={`group card overflow-hidden ${
        view === "list" ? "min-h-[180px]" : ""
      }`}
      style={{ animationDelay: `${i * 100}ms` }}
    >
      <Link
        to={`/blog/${a.slug}`}
        className={
          view === "grid"
            ? "block"
            : "flex flex-row h-full"
        }
      >
        {/* Image */}
        <div
          className={`relative overflow-hidden ${
            view === "grid"
              ? "h-52"
              : "w-1/4 min-h-[180px] shrink-0"
          }`}
        >
          <img
            alt={a.title}
            src={a.image}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
              {a.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          className={
            view === "grid"
              ? "p-6"
              : "flex-1 min-w-0 p-5 flex flex-col justify-center"
          }
        >
          <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
            <span>{a.readTime}</span>
            <span className="w-1 h-1 bg-neutral-600 rounded-full"></span>
            <span>{a.date}</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
            {a.title}
          </h3>

          <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
            {a.excerpt}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
            <div className="flex items-center gap-3">
              <img
                alt={a.author.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                src={a.author.avatar}
              />

              <div>
                <p className="text-sm font-medium text-white">
                  {a.author.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {a.author.role}
                </p>
              </div>
            </div>

            <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
              <svg
                className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </article>
  ))}
</div>
        )}

        {visible.length > 0 && (
          <>
            <div className="flex justify-center items-center gap-2 mt-12">
              <button
                disabled={page === 1}
                onClick={() => goToPage(page - 1)}
                className={`p-3 rounded-xl border transition-all duration-300 ${page === 1
                    ? "bg-[#0a0a0a] border-[#262626] text-neutral-600 cursor-not-allowed"
                    : "bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a]"
                  }`}
              >
                <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => goToPage(n)}
                    className={`min-w-[44px] h-11 rounded-xl text-sm font-medium transition-all duration-300 ${page === n
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                        : "bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"
                      }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                disabled={page === totalPages}
                onClick={() => goToPage(page + 1)}
                className={`p-3 rounded-xl border transition-all duration-300 ${page === totalPages
                    ? "bg-[#0a0a0a] border-[#262626] text-neutral-600 cursor-not-allowed"
                    : "bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a]"
                  }`}
              >
                <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <p className="text-center text-neutral-500 mt-4 text-sm">
              صفحة {page} من {totalPages}
            </p>
          </>
        )}
      </div>
    </div>
  );
}