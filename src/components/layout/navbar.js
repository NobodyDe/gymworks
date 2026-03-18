import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { linkButton } from '../styles/button';
import { LANDING_PAGE_SECTIONS } from '@/constants/routes';

export default async function Navbar() {
  const t = await getTranslations();
  const t_nav = await getTranslations('nav');

  return (
    <nav className="max-w-4xl w-full flex  items-center px-6 gap-12 h-25 bg-primary z-50 mx-auto justify-between">
      <Link href="/" className={linkButton({ size: 'lg', responsiveVariants: 'md' })}>
        {t('navbar.brand')}
      </Link>
      <Link href="/" className={linkButton({ size: 'lg', responsiveVariants: 'mobile' })}>
        {t('navbar.brand_short')}
      </Link>
      <ul className="md:flex gap-6 hidden">
        {LANDING_PAGE_SECTIONS.map(({ id, label_key }) => (
          <li key={id}>
            <Link href={['#', id].join('')} className={linkButton({ size: 'sm' })}>
              {t_nav(label_key)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <Link
          href="/"
          className={linkButton({ size: 'bs', outline: 'hollow', responsiveVariants: 'md' })}
        >
          {t('navbar.proceed')}
        </Link>
        <Link href="/" className={linkButton({ size: 'bs', outline: 'fill' })}>
          {t('navbar.join_now')}
        </Link>
      </div>
    </nav>
  );
}
