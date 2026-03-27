import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { CLASSES_SECTION_CARDS } from '@/constants/routes';
import { StaggerReveal } from '../ui/scroll-reveal';

const CLASS_IMAGES = [
  '/images/class-recovery.png',
  '/images/class-hiit.png',
  '/images/class-powerlifting.png',
];

export default async function Classes() {
  const t = await getTranslations();
  return (
    <section
      id="programs"
      className="section-frame relative flex min-h-[42rem] flex-col items-center justify-center gap-10 border-x border-white/10 bg-secondary px-5 py-20 md:gap-14 md:px-10"
    >
      <div className="absolute inset-x-0 top-0 h-8 bg-primary" />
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
        {t('classes.mobileTitle')}
      </h3>
      <StaggerReveal
        as="ul"
        animation="fade-up"
        staggerMs={150}
        className="flex w-full max-w-6xl flex-col items-center justify-center gap-6 md:flex-row md:gap-8"
      >
        {Array.from({ length: CLASSES_SECTION_CARDS }).map((_, index) => (
          <li
            key={t(`classes.cards.${index}.title`)}
            className="card-hover relative flex min-h-56 w-full flex-col justify-end gap-4 overflow-hidden border border-primary/15 bg-primary px-8 py-10 md:min-h-72"
          >
            <Image
              src={CLASS_IMAGES[index]}
              alt={t(`classes.cards.${index}.title`)}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover grayscale opacity-30"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(5,5,5,0.7)_60%,rgba(5,5,5,0.92)_100%)]" />
            <div className="absolute inset-y-0 right-0 w-24 bg-[repeating-linear-gradient(-28deg,transparent_0_11px,rgba(255,255,255,0.08)_11px_13px)] opacity-40" />
            <h4
              className={typography({ size: 'cardTitle', color: 'secondary' })}
              style={{ position: 'relative' }}
            >
              {t(`classes.cards.${index}.title`)}
            </h4>
            <p
              className={typography({ size: 'sm', color: 'third' })}
              style={{ position: 'relative' }}
            >
              {t(`classes.cards.${index}.subtitle`)}
            </p>
          </li>
        ))}
      </StaggerReveal>
    </section>
  );
}
