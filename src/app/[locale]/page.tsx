import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import Image from "next/image";
import { Printer, Sparkles, ArrowRight } from "lucide-react";
import { projects, projectPath } from "@/data/projects";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomeContent locale={locale} />;
}

const FOUNDER = {
  en: { badge: "Founded by Mahdi Ebrahimzadeh", text: "Chemical engineer (Sharif University of Technology), ex-petrochemical process engineer and founder of a certified flow-control hardware company. Technolog is where I now build smart farm sensor and control systems.", link: "About the founder" },
  tr: { badge: "Kurucu: Mahdi Ebrahimzadeh", text: "Kimya mühendisi (Sharif Teknoloji Üniversitesi), eski petrokimya proses mühendisi ve devlet onaylı bir akış kontrol donanımı şirketinin kurucusu. Technolog’da artık akıllı tarım sensör ve kontrol sistemleri geliştiriyorum.", link: "Kurucu hakkında" },
  fa: { badge: "بنیان‌گذار: مهدی ابراهیم‌زاده", text: "مهندس شیمی (دانشگاه صنعتی شریف)، مهندس فرایند پیشین پتروشیمی و بنیان‌گذار یک شرکت دانش‌بنیان سخت‌افزار کنترل جریان. اکنون در تکنولاگ سامانه‌های حسگر و کنترل مزرعه هوشمند می‌سازم.", link: "درباره بنیان‌گذار" },
};

function HomeContent({ locale }: { locale: string }) {
  const tHero = useTranslations("Hero");
  const tHome = useTranslations("Home");

  const isRtl = locale === "fa";
  const loc = (locale === "fa" || locale === "tr" ? locale : "en") as "en" | "fa" | "tr";

  return (
    <div className="flex min-h-screen flex-col">

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-24 flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 text-cyan-400 text-xs font-mono mb-8 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{tHero("badge")}</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 leading-tight">
          {tHero("title")}
        </h1>

        <p className="mt-6 text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed">
          {tHero("subtitle")}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 text-zinc-950 font-semibold hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.25)]"
          >
            <span>{tHero("exploreBtn")}</span>
            <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
          </Link>
          
          <Link
            href={`/${locale}/lab`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300 font-medium transition-all"
          >
            <Printer className="h-4 w-4 text-zinc-400" />
            <span>{tHero("labBtn")}</span>
          </Link>
        </div>
      </main>

      {/* Founder strip */}
      <section className="w-full border-t border-zinc-900">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 py-14 text-center sm:flex-row sm:text-start" dir={isRtl ? "rtl" : "ltr"}>
          <Image src="/mahdi.jpg" alt="Mahdi Ebrahimzadeh" width={96} height={96} className="h-24 w-24 shrink-0 rounded-2xl border border-zinc-800 object-cover" />
          <div className="space-y-2">
            <p className="font-mono text-xs text-cyan-400">{FOUNDER[loc].badge}</p>
            <p className="text-zinc-300 leading-relaxed">{FOUNDER[loc].text}</p>
            <Link href={`/${locale}/about`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
              {FOUNDER[loc].link} <ArrowRight className={`h-4 w-4 ${isRtl ? "rotate-180" : ""}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 w-full border-t border-zinc-900">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              {tHome("featuredTitle")}
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              {tHome("featuredSubtitle")}
            </p>
          </div>
          <Link
            href={`/${locale}/projects`}
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            {tHome("viewAll")}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((item) => (
            <Link
              key={item.slug}
              href={`/${locale}${projectPath(item)}`}
              className="block cursor-pointer p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-cyan-500/50 hover:bg-zinc-900/80 transition-all group"
            >
              <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {item.categories?.map((cat) => (
                  <span
                    key={cat}
                    className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400/80 bg-cyan-950/40 border border-cyan-800/30 px-2.5 py-1 rounded"
                  >
                    {cat.replace(/_/g, ' ')}
                  </span>
                ))}
              </div>
                <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-cyan-300 transition-colors">
                  {item.title[locale as 'en'|'fa'|'tr'] || item.title.en}
                </h3>
                <p className="text-sm text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                  {item.summary[locale as 'en'|'fa'|'tr'] || item.summary.en}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/50 flex flex-wrap gap-1.5 "dir="ltr">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800/60 text-zinc-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-600 font-mono">
        © 2026 TECHnolog. Built with Next.js, Tailwind & TypeScript.
      </footer>
    </div>
  );
}
