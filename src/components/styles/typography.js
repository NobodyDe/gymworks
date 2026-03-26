import { tv } from 'tailwind-variants';

export const typography = tv({
  base: 'text-secondary text-center',
  variants: {
    size: {
      sm: 'text-sm ',
      title: 'md:text-9xl text-6xl font-extrabold ',
      subTitle: 'md:text-5xl text-4xl font-extrabold ',
      cardTitle: 'text-2xl ',
      sub: 'text-base',
      hero: 'md:text-9xl text-6xl font-extrabold max-w-[7ch] ',
    },
    color: {
      primary: 'text-primary',
      secondary: 'text-secondary',
      third: 'text-third',
    },
    responsiveVariants: {
      md: 'hidden md:flex justify-center',
      mobile: 'flex md:hidden justify-center',
    },
    align: {
      left: 'text-left',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});
