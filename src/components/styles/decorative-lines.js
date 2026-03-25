import { tv } from 'tailwind-variants';

const line = tv({
  base: 'h-full rotate-[-25deg] origin-center',
  variants: {
    color: {
      dark: 'bg-third', // Linhas cinzas pra fundo escuro
      light: 'bg-primary/20', // Linhas pretas semi-transparentes pra fundo claro
    },
    thickness: {
      thin: 'w-0.5', // 2px
      md: 'w-1', // 4px
      thick: 'w-2', // 8px
    },
  },
  defaultVariants: {
    color: 'dark',
    thickness: 'thin',
  },
});

export default function DecorativeLines({ color = 'dark', count = 4, gap = 'gap-3', className }) {
  return (
    <div className={`flex items-center ${gap} h-full overflow-hidden ${className ?? ''}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={line({
            color,
            // Opcional: variar a espessura (a primeira e a última mais grossa)
            thickness: i === 0 || i === count - 1 ? 'thick' : 'thin',
          })}
        />
      ))}
    </div>
  );
}
