import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { StaggerReveal } from '../ui/scroll-reveal';
import clsx from 'clsx';

const TEAM_IMAGES = [
  '/images/coach-alex.png',
  '/images/coach-sarah.png',
  '/images/coach-marcus.png',
  '/images/coach-jonas.png',
];

export default async function Team() {
  const t = await getTranslations();
  const cards = t.raw('team.architects');

  return (
    <section className="relative flex min-h-[56rem] flex-col items-center gap-10 border-x border-white/10 px-4 py-18 md:px-8">
      <div className="w-full max-w-6xl">
        <div className="mb-5 h-4 w-full bg-[linear-gradient(96deg,transparent_0%,#f5f5f5_12%,#f5f5f5_88%,transparent_100%)]" />
        <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>{t('team.title')}</h3>
      </div>
      <StaggerReveal
        as="ul"
        animation="fade-up"
        staggerMs={150}
        className="grid w-full max-w-6xl gap-6 md:grid-cols-2"
      >
        {cards.map((card, index) => (
          <li
            key={card.name}
            className="card-hover section-frame relative flex min-h-80 flex-col overflow-hidden border border-white/20 bg-surface md:flex-row"
          >
            <div className="relative min-h-64 w-full overflow-hidden md:min-h-full md:w-[44%]">
              <Image
                src={TEAM_IMAGES[index]}
                alt={card.name}
                fill
                sizes="(min-width: 768px) 22vw, 100vw"
                className="object-cover object-top grayscale"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(5,5,5,0.15)_48%,rgba(5,5,5,0.85)_100%)]" />
              <div className="absolute inset-y-0 left-0 w-16 bg-[repeating-linear-gradient(0deg,transparent_0_6px,rgba(255,255,255,0.08)_6px_8px)] opacity-40" />
            </div>

            <div className="flex flex-1 flex-col justify-end gap-3 px-6 py-8 md:px-8 md:py-10">
              <span className="text-[0.68rem] tracking-[0.34em] text-third">VOID</span>
              <h3
                className={clsx(
                  typography({ size: 'cardTitle', color: 'secondary', align: 'left' }),
                  'font-extrabold'
                )}
              >
                {card.name}
              </h3>
              <h4 className={typography({ size: 'sm', color: 'third', align: 'left' })}>
                {card.role}
              </h4>
            </div>
          </li>
        ))}
      </StaggerReveal>
    </section>
  );
}
