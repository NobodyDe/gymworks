import { button } from '@/components/styles/button';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function SideBar() {
  const t = await getTranslations();
  const nav = t.raw('dashboard.nav');
  return (
    <aside className="max-w-2xs w-full h-screen bg-primary border-r border-secondary/10">
      <div className="py-12 px-8 flex flex-col gap-8">
        <Link href="/dashboard" className={button({ size: 'xg' })}>
          {t('navbar.brandshort')}
        </Link>
        <ul className="flex flex-col gap-4">
          {nav.map((item) => (
            <li key={item.option}>
              <Link href={`/${item.option}`} className={button({ size: 'sm' })}>
                {item.option}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
