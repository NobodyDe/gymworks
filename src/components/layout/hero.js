import { tv } from 'tailwind-variants';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { button } from '../styles/button';
import DiagonalBanner from './diagonal-banner';
import clsx from 'clsx';

const typography = tv({
  base: 'text-secondary',
  variants: {
    size: {
      sm: 'text-sm',
      title:
        'md:text-9xl text-6xl font-extrabold max-w-[7ch] text-center leading-[0.9] tracking-tight',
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
      className="section-frame relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center overflow-hidden border-x border-white/10"
    >
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)]" />
      <div className="absolute -right-10 top-24 h-80 w-80 rotate-45 border border-white/20 opacity-60 animate-fade-in delay-700" />
      <div className="absolute left-[-8%] top-28 h-[34rem] w-56 -rotate-[28deg] bg-[repeating-linear-gradient(-28deg,transparent_0_11px,rgba(255,255,255,0.08)_11px_13px)] opacity-40" />
      <div className="absolute bottom-16 right-[-4%] h-72 w-56 -rotate-[28deg] bg-[repeating-linear-gradient(-28deg,transparent_0_11px,rgba(255,255,255,0.08)_11px_13px)] opacity-25" />

      <div className="relative z-10 flex min-h-[calc(100dvh-5rem)] w-full flex-col items-center justify-center gap-8 px-6 py-24 text-center md:justify-end md:pb-20">
        <div className="w-full max-w-[56rem] animate-fade-in-up">
          <div className="mx-auto mb-10 h-28 w-28 rotate-45 border border-white/35 md:h-40 md:w-40" />
        </div>
        <h1 className={clsx(typography({ size: 'title' }), 'animate-fade-in-up')}>
          {t('hero.title')}
        </h1>
        <p className={clsx(typography({ size: 'sub' }), 'animate-fade-in-up delay-200')}>
          {t('hero.subtitle')}
        </p>
        <Link
          href="#programs"
          className={clsx(
            button({ size: 'bs', variant: 'hollow' }),
            'animate-fade-in-up delay-500 tracking-[0.14em]'
          )}
        >
          {t('hero.cta')}
        </Link>
      </div>
      <div className="pointer-events-none absolute left-0 top-[56%] z-20 w-full opacity-15">
        <DiagonalBanner color="light" />
      </div>
    </section>
  );
}
