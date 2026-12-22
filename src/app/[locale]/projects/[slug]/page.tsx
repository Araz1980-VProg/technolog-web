import { notFound, redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { projects, PROJECT_CATEGORIES } from '@/data/projects';
import MediaCarousel from './MediaCarousel';
import { ArrowLeft, ArrowRight, Tag, Layers, Cpu, Activity, ShoppingCart, ExternalLink, Send } from 'lucide-react';
import { PHASE_CONFIG } from '@/components/phase-config';
import { BottlenecksSection } from '../BottlenecksSection'; // مسیر اصلاح شده

export async function generateStaticParams() {
  const locales = ['en', 'fa', 'tr'];
  return locales.flatMap((locale) =>
    projects.filter((project) => !project.path).map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

interface ProjectDetailPageProps {
  params: Promise<{
    locale: 'en' | 'fa' | 'tr';
    slug: string;
  }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // پیدا کردن پروژه بر اساس اسلاگ
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    notFound();
  }
  if (project.path) redirect(`/${locale}${project.path}`);

  const isRtl = locale === 'fa';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const backText = {
    fa: 'بازگشت به پروژه‌ها',
    en: 'Back to Projects',
    tr: 'Projelere Dön'
  }[locale];

  return (
    <div className="min-h-screen bg-black text-zinc-100 py-16 px-6">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* دکمه بازگشت */}
        <Link
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <BackArrow className="w-4 h-4" />
          <span>{backText}</span>
        </Link>

        {/* سربرگ پروژه */}
        <div className="space-y-4 border-b border-zinc-800 pb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            {project.categories
              .map((c) => PROJECT_CATEGORIES.find((pc) => pc.id === c)?.label[locale] ?? c.replace(/_/g, ' '))
              .join(' · ')}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-100">
            {project.title[locale] || project.title.en}
          </h1>

          <p className="text-lg text-zinc-400 leading-relaxed">
            {project.summary[locale] || project.summary.en}
          </p>

          {project.buyLinks && project.buyLinks.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.buyLinks.map((b) => (
                <a
                  key={b.url}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-cyan-300 transition-colors hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-200"
                >
                  <ShoppingCart className="h-5 w-5 shrink-0" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-base font-semibold">{b.label[locale] || b.label.en}</span>
                    <span className="text-xs text-zinc-400 group-hover:text-zinc-300" dir="ltr">{b.platform} · MQL5 Market</span>
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 opacity-60" />
                </a>
              ))}
              {project.relatedPage && (
                <Link
                  href={`/${locale}${project.relatedPage.path}`}
                  className="group inline-flex items-center gap-3 rounded-xl border border-zinc-700 px-5 py-3 text-zinc-200 transition-colors hover:border-cyan-400 hover:text-cyan-200"
                >
                  <Send className="h-5 w-5 shrink-0" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-base font-semibold">{project.relatedPage.label[locale] || project.relatedPage.label.en}</span>
                    <span className="text-xs text-zinc-400 group-hover:text-zinc-300">{project.relatedPage.note[locale] || project.relatedPage.note.en}</span>
                  </span>
                </Link>
              )}
            </div>
          )}
        </div>

        
        {/* بخش برچسب‌های فنی (Tech Stack & Tags) */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Tag className="w-4 h-4 text-cyan-400" />
            <span>
              {locale === 'fa' ? 'فناوری‌ها و تگ‌ها' : locale === 'tr' ? 'Teknolojiler' : 'Technologies & Tags'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2" dir="ltr">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-mono bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {project.details && project.details.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-zinc-100">
              {locale === 'fa' ? 'مراحل طراحی و بهینه‌سازی' : locale === 'tr' ? 'Tasarım ve optimizasyon adımları' : 'Design & optimization steps'}
            </h2>
            {project.details.map((d) => (
              <div key={d.title.en} className="space-y-2 border-s-2 border-cyan-500/40 ps-4">
                <h3 className="font-semibold text-cyan-300">{d.title[locale] || d.title.en}</h3>
                <p className="text-sm leading-relaxed text-zinc-300">{d.body[locale] || d.body.en}</p>
              </div>
            ))}
          </section>
        )}

        {/* Progress by phase — compact segments with labels */}
        {project.phases && project.phases.length > 0 && (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>{locale === 'fa' ? 'وضعیت پروژه' : locale === 'tr' ? 'Proje durumu' : 'Project status'}</span>
            </div>
            <div className="flex gap-1.5">
              {project.phases.map((phase) => {
                const cfg = PHASE_CONFIG[phase.key];
                if (!cfg) return null;
                return (
                  <div key={phase.key} className="min-w-0 flex-1 space-y-1">
                    <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                      <div className={`h-full ${cfg.color}`} style={{ width: `${phase.progress}%` }} />
                    </div>
                    <div className="text-[10px] leading-tight text-zinc-400">
                      {cfg.label[locale]} <span className="font-mono text-zinc-500" dir="ltr">{Math.round(phase.progress)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {project.bottlenecks && project.bottlenecks.length > 0 && (
          <BottlenecksSection bottlenecks={project.bottlenecks} locale={locale} />
        )}

        {/* Media (images) or placeholder */}
        {project.media?.some((m) => m.type === 'image' || m.type === 'video') ? (
          <MediaCarousel
            items={project.media
              .filter((m): m is Extract<typeof m, { type: 'image' | 'video' }> => m.type === 'image' || m.type === 'video')
              .map((m) => ({ type: m.type, url: m.url, alt: m.alt, caption: m.caption ? m.caption[locale] || m.caption.en : undefined }))}
          />
        ) : (
          <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-xl p-8 space-y-4 text-center">
            <Layers className="w-10 h-10 text-zinc-600 mx-auto" />
            <h2 className="text-lg font-medium text-zinc-300">
              {locale === 'fa'
                ? 'مستندات فنی، فایل‌های CAD و دیاگرام‌ها'
                : locale === 'tr'
                ? 'Teknik Dokümantasyon ve CAD Dosyaları'
                : 'Technical Documentation & CAD Schematics'}
            </h2>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">
              {locale === 'fa'
                ? 'تصاویر و نقشه‌های این پروژه به‌زودی اضافه می‌شود.'
                : locale === 'tr'
                ? 'Bu projeye ait çizimler ve görseller yakında eklenecektir.'
                : 'Drawings and photos of this project will be added soon.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
