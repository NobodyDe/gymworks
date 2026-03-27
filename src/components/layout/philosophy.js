import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';

export default async function Philosophy() {
  const t = await getTranslations();
  return (
    <section className="relative flex min-h-[44rem] flex-col items-center justify-center overflow-hidden border-x border-white/10">
      <div className="absolute left-0 top-16 h-48 w-48 -translate-x-1/2 rotate-[28deg] bg-[repeating-linear-gradient(-28deg,transparent_0_11px,rgba(255,255,255,0.08)_11px_13px)] opacity-25" />
      <div className="section-frame animate-scale-in bg-secondary px-8 py-14 md:px-20 md:py-18">
        <h2 className={typography({ size: 'title', color: 'primary' })}>{t('philosophy.title')}</h2>
        <h4 className={typography({ size: 'sub', color: 'primary' })}>
          {t('philosophy.subtitle')}
        </h4>
      </div>
      <div className="mt-8 hidden h-28 w-px bg-white/80 md:flex" />
    </section>
  );
}
