import { tv } from 'tailwind-variants';

export const button = tv({
  base: 'text-secondary inline-flex items-center justify-center cursor-pointer transition-all duration-300 ease-out w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary',
  variants: {
    size: {
      sm: 'text-sm',
      bs: 'text-sm md:text-base h-12 md:h-14 px-6 md:px-8',
      lg: 'text-2xl font-extrabold',
      xg: 'text-4xl font-extrabold',
    },
    variant: {
      ghost: 'hover:opacity-70',
      hollow:
        'border border-secondary/60 hover:border-secondary hover:bg-secondary hover:text-primary active:scale-95',
      fill: 'bg-secondary text-primary whitespace-nowrap hover:bg-transparent hover:text-secondary border border-secondary active:scale-95',
    },
    responsive: {
      md: 'hidden md:inline-flex',
      mobile: 'inline-flex md:hidden',
    },
  },
  defaultVariants: {
    size: 'sm',
    variant: 'ghost',
  },
});
