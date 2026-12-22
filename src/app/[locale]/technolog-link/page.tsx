import type { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale } from 'next-intl/server';
import { BookOpen, Download, ShieldCheck, ShoppingCart } from 'lucide-react';
import { content, type LinkLocale } from './content';
import { ALL_UTILITY_LINKS } from '@/data/projects';

// Replace these together with the files in public/downloads.
const APP = {
  file: '/downloads/TechnologLink.exe',
  guide: '/downloads/Technolog_Link_Guide.pdf',
  version: '1.0',
  size: '22 MB',
  sha256: 'ce735d1179420adce3f12b42af3475e0f5fc9eab16f05a1eb6955eaa3c89ec9e',
};

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = content[locale as LinkLocale] ?? content.en;
  return { title: `Technolog Link | ${t.metaTitle}`, description: t.intro };
}

export default async function TechnologLinkPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = content[locale as LinkLocale] ?? content.en;

  return (
    <div className="min-h-screen bg-black px-6 py-16 text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-16">
        <section className="grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
          <div className="space-y-6">
            <p className="text-sm font-semibold text-cyan-400">Technolog Link</p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl sm:leading-tight">{t.title}</h1>
            <p className="text-lg leading-relaxed text-zinc-400">{t.intro}</p>

            <div className="flex flex-wrap gap-3">
              <a
                href={APP.file}
                download
                className="inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-black transition-colors hover:bg-cyan-300"
              >
                <Download className="h-5 w-5 shrink-0" />
                {t.download}
              </a>
              <a
                href={APP.guide}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-3 rounded-xl border border-zinc-700 px-5 py-3 font-semibold text-zinc-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                <BookOpen className="h-5 w-5 shrink-0" />
                {t.guide}
              </a>
            </div>
            <p className="text-sm text-zinc-500">
              {t.version} <bdi>{APP.version}</bdi> · <bdi>{APP.size}</bdi> · {t.system}
            </p>
            <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-relaxed text-amber-100">{t.needs}</p>
            <div className="flex flex-wrap gap-3">
              {ALL_UTILITY_LINKS.map((b) => (
                <a
                  key={b.url}
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 px-4 py-2 text-sm font-semibold text-cyan-300 transition-colors hover:border-cyan-400 hover:text-cyan-200"
                >
                  <ShoppingCart className="h-4 w-4 shrink-0" />
                  {b.label[locale as LinkLocale] ?? b.label.en}
                </a>
              ))}
            </div>
          </div>

          <Image
            src="/images/technolog-link/main.png"
            alt={t.shotMain}
            width={920}
            height={1143}
            sizes="(min-width: 768px) 420px, 100vw"
            className="mx-auto w-full max-w-sm rounded-xl border border-zinc-800"
            priority
          />
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">{t.startTitle}</h2>
          <ol className="grid gap-6 md:grid-cols-2">
            {t.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-sm font-bold text-cyan-300">{i + 1}</span>
                <div className="space-y-1">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid items-center gap-10 md:grid-cols-[1fr_1.15fr]">
          <Image
            src="/images/technolog-link/chats.png"
            alt={t.shotChats}
            width={920}
            height={1143}
            sizes="(min-width: 768px) 420px, 100vw"
            className="mx-auto w-full max-w-sm rounded-xl border border-zinc-800"
          />
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">{t.doesTitle}</h2>
            <ul className="list-disc space-y-3 ps-5 leading-relaxed text-zinc-300 marker:text-cyan-400">
              {t.does.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <ShieldCheck className="h-5 w-5 shrink-0 text-cyan-400" />
            {t.safeTitle}
          </h2>
          <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed text-zinc-300 marker:text-cyan-400">
            {t.safe.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="space-y-1 text-sm text-zinc-400">
            <p>{t.checksum}</p>
            <code dir="ltr" className="block break-all font-mono text-xs text-zinc-300">
              {APP.sha256}
            </code>
          </div>
        </section>

        <p className="text-sm leading-relaxed text-zinc-500">{t.risk}</p>
      </div>
    </div>
  );
}
