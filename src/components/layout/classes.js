import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { CLASSES_SECTION_CARDS } from '@/constants/routes';

export default async function Classes() {
  const t = await getTranslations();
  return (
    <section className="h-screen md:bg-secondary flex flex-col justify-center items-center gap-12 px-4">
      <h3 className={typography({ size: 'subTitle', color: 'primary', responsiveVariants: 'md' })}>
        {t('classes.desktopTitle')}
      </h3>
      <h3
        className={typography({
          size: 'subTitle',
          color: 'secondary',
          responsiveVariants: 'mobile',
        })}
      >
        {t('classes.desktopTitle')}
      </h3>
      <ul className="flex md:flex-row flex-col justify-center items-center gap-8 max-w-6xl w-full">
        {Array.from({ length: CLASSES_SECTION_CARDS }).map((_, index) => (
          <li
            key={t(`classes.cards.${index}.title`)}
            className="bg-primary md:min-h-75 w-full min-h-50 flex flex-col justify-center gap-5 border-2 border-white md:border-none"
          >
            <h4 className={typography({ size: 'cardTitle', color: 'secondary' })}>
              {t(`classes.cards.${index}.title`)}
            </h4>
            <p className={typography({ size: 'sm', color: 'third', responsiveVariants: 'md' })}>
              {t(`classes.cards.${index}.subtitle`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
