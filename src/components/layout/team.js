import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import clsx from 'clsx';

export default async function Team() {
  const t = await getTranslations();
  const cards = t.raw('team.architects');
  return (
    <section className="w-full min-h-screen flex flex-col items-center gap-14 py-14">
      <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>{t('team.title')}</h3>
      <ul className="max-w-7xl w-full flex flex-row flex-wrap gap-10 items-center justify-center">
        {cards.map((card, index) => (
          <li
            key={card.name}
            className="max-w-xl w-full h-88 border-2 border-white flex md:flex-row flex-col"
          >
            <div className="bg-third md:w-3xs h-full">photo</div>

            <div className="flex flex-col gap-4 w-xs md:pt-18 p-8">
              <h3
                className={clsx(
                  typography({ size: 'cardTitle', color: 'secondary', align: 'left' }),
                  'font-extrabold'
                )}
              >
                {card.name}
              </h3>
              <h4 className={typography({ size: 'sm', color: 'secondary', align: 'left' })}>
                {card.role}
              </h4>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
