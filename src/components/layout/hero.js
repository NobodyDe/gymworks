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
      title: 'md:text-9xl text-6xl font-extrabold max-w-[7ch] text-center leading-[0.9] tracking-tight',
      sub: 'text-sm md:text-base tracking-[0.3em] uppercase text-secondary-muted',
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
      {/* Decorative lines */}
      <span className="absolute block top-0 right-[calc(50%-14rem)] rotate-45 opacity-20 w-md h-112 border border-secondary animate-fade-in delay-700 z-10" />
      <span className="absolute block bottom-24 left-[calc(50%-18rem)] -rotate-[30deg] opacity-10 w-64 h-96 border border-secondary animate-fade-in delay-700" />

      <div className="h-[calc(100dvh-6.25rem)] pb-12 gap-8 md:gap-10 flex flex-col md:justify-end items-center justify-center px-6 relative z-10">
        <h1 className={`${typography({ size: 'title' })} animate-fade-in-up`}>
          {t('hero.title')}
        </h1>
        <p className={`${typography({ size: 'sub' })} animate-fade-in-up delay-200`}>
          {t('hero.subtitle')}
        </p>
        <Link
          href="/"
          className={`${button({ size: 'bs', variant: 'hollow' })} animate-fade-in-up delay-500`}
        >
          {t('hero.cta')}
        </Link>
      </div>
      <div className="absolute top-[55%] left-0 w-full z-20 mix-blend-difference pointer-events-none">
        <DiagonalBanner color="light" />
      </div>
    </section>
  );
}
