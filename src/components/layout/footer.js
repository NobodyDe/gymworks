import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { button } from '../styles/button';
import clsx from 'clsx';
import DiagonalBanner from './diagonal-banner';

export default async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="max-h-[60vh] w-full flex flex-col justify-center bg-secondary">
      <DiagonalBanner color="dark" />
      <div className="bg-secondary flex flex-col items-center gap-8 py-16 px-4">
        <h3 className={typography({ size: 'subTitle', color: 'primary' })}>{t('footer.title')}</h3>
        <form className="flex w-full px-50">
          <input
            type="email"
            placeholder={t('footer.placeholder')}
            className="flex-1 bg-primary text-secondary px-6 py-4 text-sm border-2 border-primary outline-none placeholder:text-secondary"
          />
          <button type="submit" className={clsx(button({ size: 'bs', variant: 'fill' }), 'invert')}>
            {t('footer.subscribe')}
          </button>
        </form>
      </div>
      <div className="bg-primary flex justify-center py-6">
        <p className={typography({ size: 'sm', color: 'third' })}>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
