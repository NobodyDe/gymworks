import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { StaggerReveal } from '../ui/scroll-reveal';

export default async function Testimonials() {
  const t = await getTranslations();
  const reviews = t.raw('testimonials.reviews');
  return (
    <section className="flex min-h-[32rem] flex-col items-center justify-center gap-10 border-x border-white/10 px-4 py-16 md:px-8 md:py-20">
      <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>
        {t('testimonials.title')}
      </h3>
      <StaggerReveal
        as="ul"
        animation="fade-up"
        staggerMs={140}
        className="flex w-full max-w-7xl flex-col items-stretch justify-center gap-5 md:flex-row md:gap-6"
      >
        {reviews.map((review) => (
          <li
            key={review.quote}
            className="card-hover section-frame flex min-h-52 w-full flex-col justify-between gap-6 border border-white/18 bg-primary px-6 py-8 md:min-h-64"
          >
            <h3 className={typography({ size: 'cardTitle', color: 'secondary' })}>
              {review.quote}
            </h3>
            {review.author ? (
              <h4
                className={typography({
                  size: 'sm',
                  color: 'third',
                })}
              >
                {review.author}
              </h4>
            ) : null}
          </li>
        ))}
      </StaggerReveal>
    </section>
  );
}
