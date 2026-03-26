import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { button } from '../styles/button';
import { LANDING_PAGE_SECTIONS } from '@/constants/routes';
import clsx from 'clsx';

export default async function Navbar() {
  const t = await getTranslations();

  return (
    <nav className="sticky top-0 z-50 mx-auto flex h-20 w-full max-w-[1120px] items-center justify-between gap-6 border-b border-white/10 bg-primary/82 px-4 backdrop-blur-xl sm:px-6 lg:px-8 animate-fade-in">
      <Link
        href="/"
        className={clsx(button({ size: 'lg', responsive: 'md' }), 'tracking-[0.22em]')}
      >
        {t('navbar.brand')}
      </Link>
      <Link
        href="/"
        className={clsx(button({ size: 'lg', responsive: 'mobile' }), 'tracking-[0.22em]')}
      >
        {t('navbar.brandshort')}
      </Link>
      <ul className="hidden items-center gap-6 md:flex">
        {LANDING_PAGE_SECTIONS.map((item) => (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              className={clsx(button({ size: 'sm' }), 'tracking-[0.18em]')}
            >
              {t(`navbar.${item.label_key}`)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3 sm:gap-4">
        <Link
          href="#programs"
          className={clsx(
            button({ size: 'bs', variant: 'hollow', responsive: 'md' }),
            'tracking-[0.14em]'
          )}
        >
          {t('navbar.proceed')}
        </Link>
        <Link
          href="#locations"
          className={clsx(button({ size: 'bs', variant: 'fill' }), 'tracking-[0.14em]')}
        >
          {t('navbar.joinnow')}
        </Link>
      </div>
    </nav>
  );
}
