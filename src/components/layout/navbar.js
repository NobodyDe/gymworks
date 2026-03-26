import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { button } from '../styles/button';
import { LANDING_PAGE_SECTIONS } from '@/constants/routes';

export default async function Navbar() {
  const t = await getTranslations();
  const nav = t.raw('navbar.nav');

  return (
    <nav className="sticky top-0 max-w-4xl w-full flex items-center px-6 gap-12 h-25 bg-primary/80 backdrop-blur-md z-50 mx-auto justify-between border-b border-secondary/10 animate-fade-in">
      <Link href="/" className={button({ size: 'lg', responsive: 'md' })}>
        {t('navbar.brand')}
      </Link>
      <Link href="/" className={button({ size: 'lg', responsive: 'mobile' })}>
        {t('navbar.brandshort')}
      </Link>
      <ul className="md:flex gap-6 hidden">
        {nav.map((item) => (
          <li key={item.option}>
            <Link href={`#${item.option}`} className={button({ size: 'sm' })}>
              {item.option}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <Link href="/" className={button({ size: 'bs', variant: 'hollow', responsive: 'md' })}>
          {t('navbar.proceed')}
        </Link>
        <Link href="/" className={button({ size: 'bs', variant: 'fill' })}>
          {t('navbar.joinnow')}
        </Link>
      </div>
    </nav>
  );
}
