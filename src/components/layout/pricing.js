import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import Link from 'next/link';
import { button } from '../styles/button';
import clsx from 'clsx';
import Image from 'next/image';
import { PRICE_CARDS_IMAGES } from '@/constants/images';

export default async function Pricing() {
  const t = await getTranslations();
  const cards = t.raw('pricing.cards');

  return (
    <section className="min-h-screen h-full flex flex-col items-center px-4">
      <div className="md:pt-36 pt-16 pb-20">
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
      <ul className="flex md:flex-row flex-col justify-center items-center gap-10 max-w-6xl min-h-132 w-full">
        {cards.map((card, index) => (
          <li
            key={card.title}
            className={clsx(
              'bg-primary flex flex-col justify-center relative gap-5 border-2 border-white w-full h-full py-12 items-center',
              index === 1 && 'invert'
            )}
          >
            <div className="relative w-full h-94">
              <Image
                src={PRICE_CARDS_IMAGES[card.image]}
                // width={300}
                // height={150}
                fill
                alt=""
                className="invert object-contain w-full h-full"
              />
            </div>
            <div className="gap-0">
              {card.available.map((desc) => (
                <p
                  key={desc}
                  className={typography({
                    size: 'sm',
                    color: 'third',
                  })}
                >
                  {desc}
                </p>
              ))}
            </div>
            <div className="flex w-full justify-between px-8">
              <h4
                className={typography({
                  size: 'cardTitle',
                  color: 'third',
                })}
              >
                {card.price}
              </h4>
              <h3 className={typography({ size: 'cardTitle', color: 'secondary' })}>
                {card.title}
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
