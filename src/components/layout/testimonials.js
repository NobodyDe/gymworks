import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';

export default async function Testimonials() {
  const t = await getTranslations();
  const reviews = t.raw('testimonials.reviews');
  return (
    <section className="md:h-[60vh] flex flex-col items-center gap-15 justify-center">
      <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>
        {t('testimonials.title')}
      </h3>
      <ul className="flex md:flex-row flex-col justify-center items-center gap-10 max-w-7xl min-h-68 w-full">
        {reviews.map((review, index) => (
          <li
            key={review.quote}
            className={
              'bg-primary flex flex-col justify-center gap-5 border-2 border-white w-full h-full py-12 items-center invert md:invert-0'
            }
          >
            <h3 className={typography({ size: 'cardTitle', color: 'secondary' })}>
              {review.quote}
            </h3>
            <h4
              className={typography({
                size: 'cardTitle',
                color: 'third',
              })}
            >
              {review.author}
            </h4>
          </li>
        ))}
      </ul>
    </section>
  );
}
