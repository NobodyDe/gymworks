import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { button } from '../styles/button';
import { LANDING_PAGE_SECTIONS } from '@/constants/routes';

export default async function Navbar() {
  const t = await getTranslations();
  const t_nav = await getTranslations('nav');

  return (
    <nav className="max-w-4xl w-full flex  items-center px-6 gap-12 h-25 bg-primary z-50 mx-auto justify-between">
      <Link href="/" className={button({ size: 'lg', responsive: 'md' })}>
        {t('navbar.brand')}
      </Link>
      <Link href="/" className={button({ size: 'lg', responsive: 'mobile' })}>
        {t('navbar.brand_short')}
      </Link>
      <ul className="md:flex gap-6 hidden">
        {LANDING_PAGE_SECTIONS.map(({ id, label_key }) => (
          <li key={id}>
            <Link href={['#', id].join('')} className={button({ size: 'sm' })}>
              {t_nav(label_key)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <Link
          href="/"
          className={button({ size: 'bs', variant: 'hollow', responsive: 'md' })}
        >
          {t('navbar.proceed')}
        </Link>
        <Link href="/" className={button({ size: 'bs', variant: 'fill' })}>
          {t('navbar.join_now')}
        </Link>
      </div>
    </nav>
  );
}
