import { typography } from '../styles/typography';

const plans = [
  {
    plan: 'STARTER',
    price: '$49',
    description: ['24/7 ACCESS', 'BASIC GEAR', 'COMMUNITY'],
  },
  {
    plan: 'PREMIUM',
    price: '$89',
    description: ['24/7 ACCESS', 'PRO GEAR', 'SAUNA', '1 PT SESSION'],
  },
  {
    plan: 'ELITE',
    price: '$149',
    description: ['ALL ACCESS', 'UNLIMITED PT', 'RECOVERY', 'MEAL PLAN'],
  },
];

export default function Pricing() {
  return (
    <section className="h-screen w-screen bg-primary flex flex-col">
      <div className="md:pt-36 pt-16 pb-20">
        <h3
          className={typography({ size: 'subTitle', color: 'secondary', responsiveVariants: 'md' })}
        >
          PRICING PLANS
        </h3>
        <h3
          className={typography({
            size: 'subTitle',
            color: 'secondary',
            responsiveVariants: 'mobile',
          })}
        >
          PRICING
        </h3>
      </div>
      <div className="flex md:flex-row flex-col justify-center items-center gap-10">
        {plans.map((card) => (
          <div
            key={card.plan}
            className="bg-primary md:min-h-131 md:max-w-93 w-full min-h-131 max-w-84 flex flex-col justify-center gap-5 border-2 border-white"
          >
            <h3 className={typography({ size: 'cardTitle', color: 'secondary' })}>{card.plan}</h3>
            <h4
              className={typography({
                size: 'cardTitle',
                color: 'third',
                responsiveVariants: 'md',
              })}
            >
              {card.price}
            </h4>
            <div className="gap-0">
              {card.description.map((desc) => (
                <p
                  key={desc}
                  className={typography({
                    size: 'cardTitle',
                    color: 'third',
                    responsiveVariants: 'md',
                  })}
                >
                  {desc}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
