import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { button } from '../styles/button';
import clsx from 'clsx';
import DiagonalBanner from './diagonal-banner';

export default async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="w-full flex flex-col justify-center bg-secondary">
      <DiagonalBanner color="dark" />
      <div className="bg-secondary flex flex-col items-center gap-8 px-4 py-16 md:px-8">
        <h3 className={typography({ size: 'subTitle', color: 'primary' })}>{t('footer.title')}</h3>
        <form className="flex w-full max-w-3xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder={t('footer.placeholder')}
            aria-label={t('footer.placeholder')}
            className="min-h-14 flex-1 border border-primary bg-primary px-6 text-sm text-secondary outline-none placeholder:text-secondary/60 focus-visible:border-primary"
          />
          <button
            type="submit"
            className={clsx(button({ size: 'bs', variant: 'fill' }), 'invert w-full sm:w-auto')}
          >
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
