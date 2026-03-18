import Image from 'next/image';
import { tv } from 'tailwind-variants';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { linkButton } from '../styles/button';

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
    <section id="hero" className="flex flex-col justify-center items-center content-center">
      <Image
        src="/abstract-decoration.svg"
        alt={t('hero.decoration_alt')}
        width={500}
        height={500}
        className="absolute -top-11 right-[calc(50%-200px)] opacity-40"
      />
      <div className="h-[calc(100vh-6.25rem)] pb-12 gap-10 flex flex-col md:justify-end items-center justify-center ">
        <h1 className={typography({ size: 'title' })}>{t('hero.title')}</h1>
        <h3 className={typography({ size: 'sub' })}>{t('hero.subtitle')}</h3>
        <Link href="/" className={linkButton({ size: 'bs', outline: 'hollow' })}>
          {t('hero.cta')}
        </Link>
      </div>
    </section>
  );
}
