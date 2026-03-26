import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';

export default async function Location() {
  const t = await getTranslations();

  return (
    <section
      id="locations"
      className="flex min-h-[34rem] flex-col border-x border-white/10 border-b border-white/10 md:flex-row"
    >
      <div className="flex w-full flex-col justify-center border-b border-white/10 px-8 py-12 md:w-[47%] md:border-b-0 md:border-r md:px-12">
        <span className="mb-4 text-[0.7rem] tracking-[0.36em] text-third">GROUND ZERO</span>
        <h3 className={typography({ size: 'subTitle', color: 'secondary', align: 'left' })}>
          {t('location.name')}
        </h3>
        <div className="mt-6 space-y-2">
          <p className={typography({ size: 'cardTitle', color: 'secondary', align: 'left' })}>
            {t('location.address.street')}
          </p>
          <p className={typography({ size: 'cardTitle', color: 'third', align: 'left' })}>
            {t('location.address.city')}
          </p>
        </div>
      </div>
      <div className="grid-map relative flex min-h-80 flex-1 items-center justify-center overflow-hidden bg-surface-strong">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_58%)]" />
        <div className="relative z-10 flex flex-col items-center gap-4 text-center">
          <span className="text-[0.7rem] tracking-[0.34em] text-secondary-muted">
            MAP / DESTINATION
          </span>
          <div className="relative h-14 w-px bg-white/50">
            <span className="absolute -left-[0.42rem] top-[-0.1rem] h-3.5 w-3.5 rounded-full border border-white bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}
