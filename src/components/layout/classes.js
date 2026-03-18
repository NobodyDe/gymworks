import { typography } from '../styles/typography';

const classesText = [
  { title: 'RECOVERY', subTitle: 'REBUILD. REGENERATE. RETURN' },
  { title: 'HIIT', subTitle: 'INTENSE METABOLOC FIRE' },
  { title: 'POWERLIFTING', subTitle: 'STRENTH. FOCUS. PURE IRON.' },
];

export default function Classes() {
  return (
    <section className="h-screen w-screen md:bg-secondary flex flex-col">
      <div className="md:pt-36 pt-16 pb-15">
        <h3
          className={typography({ size: 'subTitle', color: 'primary', responsiveVariants: 'md' })}
        >
          CHOSE YOUR WEAPON
        </h3>
        <h3
          className={typography({
            size: 'subTitle',
            color: 'secondary',
            responsiveVariants: 'mobile',
          })}
        >
          WEAPON
        </h3>
      </div>
      <div className="flex md:flex-row flex-col justify-center items-center gap-10">
        {classesText.map((card) => (
          <div
            key={card.title}
            className="bg-primary md:min-h-75 md:max-w-93 w-full min-h-50 max-w-84 flex flex-col justify-center gap-5 border-2 border-white md:border-none"
          >
            <h3 className={typography({ size: 'cardTitle', color: 'secondary' })}>{card.title}</h3>
            <p className={typography({ size: 'sm', color: 'third', responsiveVariants: 'md' })}>
              {card.subTitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
