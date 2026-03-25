import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';

export default async function Location() {
  const t = await getTranslations();
  return (
    <section className="min-h-screen flex md:flex-row flex-col">
      <div className="md:max-w-1/2 w-full flex flex-col justify-center md:items-start items-center md:px-30 px-10 min-h-86 border-2 border-white md:border-none">
        <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>
          {t('location.name')}
        </h3>
        <p className={typography({ size: 'cardTitle', color: 'secondary', align: 'left' })}>
          {t('location.address.street')}
        </p>
        <p className={typography({ size: 'cardTitle', color: 'secondary', align: 'left' })}>
          {t('location.address.city')}
        </p>
      </div>
      <div className="md:max-w-1/2 w-full min-h-86 invert md:invert-0">Map</div>
    </section>
  );
}
