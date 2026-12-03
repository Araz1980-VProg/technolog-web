import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { projects, PROJECT_CATEGORIES } from '@/data/projects';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Tag, Layers, Cpu, Activity } from 'lucide-react';
import { PHASE_CONFIG } from '@/components/ProjectProgressBar';
import { BottlenecksSection } from '../BottlenecksSection'; // مسیر اصلاح شده

export async function generateStaticParams() {
  const locales = ['en', 'fa', 'tr'];
  return locales.flatMap((locale) =>
    projects.map((project) => ({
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

        {/* Progress by phase */}
        {project.phases && project.phases.length > 0 && (
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>{locale === 'fa' ? 'وضعیت پروژه' : locale === 'tr' ? 'Proje durumu' : 'Project status'}</span>
            </div>
            <ul className="space-y-3">
              {project.phases.map((phase) => {
                const cfg = PHASE_CONFIG[phase.key];
                if (!cfg) return null;
                return (
                  <li key={phase.key} className="space-y-1">
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>{cfg.label[locale]}</span>
                      <span className="font-mono" dir="ltr">{Math.round(phase.progress)}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden" dir="ltr">
                      <div className={`h-full ${cfg.color}`} style={{ width: `${phase.progress}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {project.bottlenecks && project.bottlenecks.length > 0 && (
          <BottlenecksSection bottlenecks={project.bottlenecks} locale={locale} />
        )}

        {/* Media (images) or placeholder */}
        {project.media?.some((m) => m.type === 'image' || m.type === 'video') ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {project.media
              .filter((m): m is Extract<typeof m, { type: 'image' | 'video' }> => m.type === 'image' || m.type === 'video')
              .map((m) => (
                <figure key={m.url} className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                  {m.type === 'video' ? (
                    <video src={m.url} controls playsInline preload="metadata" className="max-h-[640px] w-full bg-black object-contain" aria-label={m.alt ?? ''} />
                  ) : (
                    <Image src={m.url} alt={m.alt ?? ''} width={800} height={800} className="h-auto w-full object-cover" />
                  )}
                  {m.caption && <figcaption className="p-3 text-xs text-zinc-400">{m.caption[locale] || m.caption.en}</figcaption>}
                </figure>
              ))}
          </div>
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
