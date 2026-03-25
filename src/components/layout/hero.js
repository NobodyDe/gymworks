import { tv } from 'tailwind-variants';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { button } from '../styles/button';
import DiagonalBanner from './diagonal-banner';
import DecorativeLines from '../styles/decorative-lines';

const typography = tv({
  base: 'text-secondary',
  variants: {
    size: {
      sm: 'text-sm',
      title: 'md:text-9xl text-6xl font-extrabold max-w-[7ch] text-center',
      sub: 'text-base',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});

export default async function Hero() {
  const t = await getTranslations();

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center items-center content-center overflow-hidden"
    >
      <span className="absolute block top-0 right-[calc(50%-14rem)] rotate-45 opacity-40 w-md h-112 border border-secondary z-10" />

      <div className="h-[calc(100vh-6.25rem)] pb-12 gap-10 flex flex-col md:justify-end items-center justify-center relative z-10">
        <h1 className={typography({ size: 'title' })}>{t('hero.title')}</h1>
        <h3 className={typography({ size: 'sub' })}>{t('hero.subtitle')}</h3>
        <Link href="/" className={button({ size: 'bs', variant: 'hollow' })}>
          {t('hero.cta')}
        </Link>
      </div>
      <div className="absolute top-[55%] left-0 w-full z-20 mix-blend-difference pointer-events-none">
        <DiagonalBanner color="light" />
      </div>
    </section>
  );
}
