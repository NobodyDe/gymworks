import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { StaggerReveal } from '../ui/scroll-reveal';
import clsx from 'clsx';

const PLAN_ORDER = [
  { dataIndex: 1, asset: '/images/premium.svg' },
  { dataIndex: 2, asset: '/images/elite.svg' },
  { dataIndex: 0, asset: '/images/starter.svg' },
];

export default async function Pricing() {
  const t = await getTranslations();
  const cards = t.raw('pricing.cards');

  return (
    <section
      id="equipment"
      className="relative flex min-h-[56rem] flex-col items-center border-x border-white/10 px-4 py-18 md:px-8 md:py-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)]" />
      <div className="pb-14 md:pb-18">
        <h3
          className={typography({ size: 'subTitle', color: 'secondary', responsiveVariants: 'md' })}
        >
          {t('pricing.desktopTitle')}
        </h3>
        <h3
          className={typography({
            size: 'subTitle',
            color: 'secondary',
            responsiveVariants: 'mobile',
          })}
        >
          {t('pricing.mobileTitle')}
        </h3>
      </div>
      <StaggerReveal
        as="ul"
        animation="fade-up"
        staggerMs={180}
        className="flex w-full max-w-6xl flex-col items-stretch justify-center gap-8 md:flex-row"
      >
        {PLAN_ORDER.map(({ dataIndex, asset }, orderIndex) => {
          const card = cards[dataIndex];
          const inverted = orderIndex === 1;

          return (
            <li
              key={card.title}
              className={clsx(
                'card-hover section-frame flex w-full flex-col overflow-hidden border px-5 py-5 md:min-h-128',
                inverted
                  ? 'border-white bg-secondary text-primary'
                  : 'border-white/25 bg-primary text-secondary'
              )}
            >
              <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                <Image
                  src={asset}
                  alt={card.title}
                  width={360}
                  height={520}
                  sizes="(min-width: 768px) 30vw, 80vw"
                  className={clsx(
                    'h-auto max-h-88 w-full max-w-48 object-contain md:max-w-56',
                    !inverted && 'invert'
                  )}
                />
              </div>
              <div
                className={clsx(
                  'mt-3 flex items-end justify-between gap-4 border-t pt-4',
                  inverted ? 'border-primary/18' : 'border-white/15'
                )}
              >
                <div className="space-y-1">
                  <p
                    className={clsx(
                      typography({ size: 'sm', align: 'left', color: inverted && 'primary' })
                    )}
                  >
                    {card.price}
                  </p>
                  <h3
                    className={clsx(
                      typography({ size: 'cardTitle', align: 'left', color: inverted && 'primary' })
                    )}
                  >
                    {card.title}
                  </h3>
                </div>
                <div className="text-right">
                  {card.available.slice(0, 2).map((desc) => (
                    <p
                      key={desc}
                      className={clsx(
                        typography({ size: 'sm', color: inverted && 'primary' }),
                        'text-right'
                      )}
                    >
                      {desc}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </StaggerReveal>
    </section>
  );
}
