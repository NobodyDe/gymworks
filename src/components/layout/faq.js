import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';
import { StaggerReveal } from '../ui/scroll-reveal';

export default async function Faq() {
  const t = await getTranslations();
  const questions = t.raw('faq.questions');
  return (
    <section className="flex w-full min-h-[44rem] flex-col items-center border-x border-white/10 px-4 py-18 md:px-8 md:py-20">
      <div className="flex w-full max-w-5xl flex-col items-start gap-4">
        <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>{t('faq.title')}</h3>
        <StaggerReveal
          as="ul"
          animation="fade-up"
          staggerMs={100}
          className="flex flex-col gap-4 w-full"
        >
          {questions.map((quest) => (
            <li
              key={quest.question}
              className="card-hover section-frame flex min-h-24 w-full flex-col items-start justify-center border border-white/18 bg-surface px-5 py-5"
            >
              <h2 className={typography({ size: 'cardTitle', color: 'secondary', align: 'left' })}>
                {quest.question}
              </h2>
              <p className={typography({ size: 'sm', color: 'third', align: 'left' })}>
                {quest.answer}
              </p>
            </li>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
