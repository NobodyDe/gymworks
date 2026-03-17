import { tv } from 'tailwind-variants';

export const linkButton = tv({
  base: 'text-secondary',
  variants: {
    size: {
      sm: 'text-sm',
      lg: 'text-2xl font-extrabold',
      bs: 'text-base',
    },
    outline: {
      hollow: 'border-2 py-4 px-8',
      fill: 'bg-secondary py-4 px-8 text-black whitespace-nowrap',
    },
    responsiveVariants: {
      md: 'hidden md:flex',
      mobile: 'flex md:hidden',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});
