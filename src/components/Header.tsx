'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { FlaskConical, Menu, X } from 'lucide-react';
import LanguageSwitcher, { type locale } from './LanguageSwitcher';

export default function Header() {
  const currentLocale = useLocale() as locale;
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isRtl = currentLocale === 'fa';

  const isHome = pathname === `/${currentLocale}` || pathname === `/${currentLocale}/`;
  const isProjects = pathname.startsWith(`/${currentLocale}/projects`);
  const isFarmBuilder = pathname.startsWith(`/${currentLocale}/farm-builder`);
  const isAbout = pathname.startsWith(`/${currentLocale}/about`);
  const isLab = pathname.startsWith(`/${currentLocale}/lab`);

  const activeClass = 'text-cyan-400 font-semibold';
  const inactiveClass = 'text-zinc-400 hover:text-cyan-400 transition-colors';

  const items = [
    { id: 'home', href: `/${currentLocale}`, label: t('home'), active: isHome, lab: false },
    { id: 'projects', href: `/${currentLocale}/projects`, label: t('projects'), active: isProjects, lab: false },
    { id: 'lab', href: `/${currentLocale}/lab`, label: t('lab'), active: isLab, lab: true },
    { id: 'farmBuilder', href: `/${currentLocale}/farm-builder`, label: t('farmBuilder'), active: isFarmBuilder, lab: false },
    { id: 'about', href: `/${currentLocale}/about`, label: t('about'), active: isAbout, lab: false },
  ];

  const renderLink = (item: (typeof items)[number], extraClass = '', onClick?: () => void) => (
    <Link
      key={item.id}
      href={item.href}
      onClick={onClick}
      aria-current={item.active ? 'page' : undefined}
      className={`flex items-center gap-1.5 whitespace-nowrap ${item.active ? activeClass : inactiveClass} ${extraClass}`}
    >
      {item.lab && <FlaskConical className="h-4 w-4 shrink-0 text-emerald-400" />}
      <span>{item.label}</span>
    </Link>
  );

  return (
    <header
      className="sticky top-0 z-50 border-b border-zinc-900 bg-black/80 backdrop-blur"
      dir="ltr"
    >
      <div className="flex items-center justify-between gap-2 px-4 py-4 md:px-6 md:py-6 lg:px-8">
        <Link
          href={`/${currentLocale}`}
          className="flex shrink-0 items-center gap-2 md:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/Technolog_Logo.png"
            alt="Technolog Logo"
            width={36}
            height={36}
            className="object-contain"
            priority
          />
          <span
            className="whitespace-nowrap text-xl font-bold tracking-wider lg:text-2xl"
            style={{ fontFamily: 'var(--font-tech-logo)' }}
          >
            <span className="text-white">T</span>
            <span className="text-cyan-400">echnolog</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex lg:gap-8">
          {items.map((item) => renderLink(item))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher currentLocale={currentLocale} />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/90 text-zinc-300 transition-colors hover:text-cyan-400 md:hidden"
            aria-label={t('menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          dir={isRtl ? 'rtl' : 'ltr'}
          className="flex flex-col border-t border-zinc-900 px-4 py-2 text-base md:hidden"
        >
          {items.map((item) =>
            renderLink(item, 'py-3', () => setMenuOpen(false))
          )}
        </nav>
      )}
    </header>
  );
}
