import { getTranslations } from 'next-intl/server';
import { typography } from '../styles/typography';

export default async function Faq() {
  const t = await getTranslations();
  const questions = t.raw('faq.questions');
  return (
    <section className="w-full min-h-[60vh] flex flex-col items-center">
      <div className="py-20 flex flex-col items-start max-w-5xl w-full gap-4">
        <h3 className={typography({ size: 'subTitle', color: 'secondary' })}>{t('faq.title')}</h3>
        <ul className="flex flex-col gap-4 w-full">
          {questions.map((quest) => (
            <li
              key={quest.question}
              className="border-2 border-white h-25 flex flex-col items-start justify-center px-4 w-full"
            >
              <h2 className={typography({ size: 'cardTitle', color: 'secondary' })}>
                {quest.question}
              </h2>
              <p className={typography({ size: 'sm', color: 'third' })}>{quest.answer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
