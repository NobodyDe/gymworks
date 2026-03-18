import { tv } from 'tailwind-variants';

export const typography = tv({
  base: 'text-secondary',
  variants: {
    size: {
      sm: 'text-sm text-center',
      title: 'md:text-9xl text-6xl font-extrabold text-center',
      subTitle: 'md:text-5xl text-4xl font-extrabold text-center',
      cardTitle: 'text-2xl text-center',
      sub: 'text-base',
      hero: 'md:text-9xl text-6xl font-extrabold max-w-[7ch] text-center',
    },
    color: {
      primary: 'text-primary',
      seconday: 'text-secondary',
      third: 'text-third',
    },
    responsiveVariants: {
      md: 'hidden md:flex justify-center',
      mobile: 'flex md:hidden justify-center',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});
