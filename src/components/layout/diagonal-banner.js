import { tv } from 'tailwind-variants';
import clsx from 'clsx';

const banner = tv({
  slots: {
    wrapper: 'w-full relative h-24 md:h-32 lg:h-40 overflow-hidden',
    band: 'absolute left-0 w-full',
    stripes: 'absolute top-0 left-0 w-3/4 md:w-1/2 h-full opacity-80',
  },
  variants: {
    color: {
      dark: {
        band: 'bg-primary',
        stripes:
          '[background:repeating-linear-gradient(-25deg,#151515_0px,#151515_10px,#000_10px,#000_20px)]',
      },
      light: {
        band: 'bg-secondary',
        stripes:
          '[background:repeating-linear-gradient(-25deg,#f5f5f5_0px,#f5f5f5_10px,#fff_10px,#fff_20px)]',
      },
    },
  },
  defaultVariants: {
    color: 'dark',
  },
});

export default function DiagonalBanner({ color = 'dark', className }) {
  const { wrapper, band, stripes } = banner({ color });

  return (
    <div className={wrapper({ class: className })}>
      {/* Faixa Principal (Mais grossa) */}
      <div
        className={clsx(band(), 'top-0 h-[75%]')} // O h-[75%] define a espessura da faixa
        style={{ clipPath: 'polygon(0 15%, 100% 0, 100% 80%, 0 95%)' }}
      >
        {/* Listras sumindo no lado direito */}
        <div
          className={stripes()}
          style={{
            maskImage: 'linear-gradient(to right, black 20%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, black 20%, transparent 100%)',
          }}
        />
      </div>

      {/* Faixa Fina */}
      <div
        className={clsx(band(), 'top-0 h-[8%]')}
        style={{ clipPath: 'polygon(0 97%, 100% 82%, 100% 100%, 0 115%)' }}
      />
    </div>
  );
}
