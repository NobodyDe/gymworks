import Link from 'next/link';
import { linkButton } from '../styles/button';

export default function Navbar() {
  return (
    <nav className="max-w-4xl w-full flex  items-center px-6 gap-12 h-25 bg-primary z-50 mx-auto justify-between">
      <Link href="/" className={linkButton({ size: 'lg', responsiveVariants: 'md' })}>
        GYMWORKS
      </Link>
      <Link href="/" className={linkButton({ size: 'lg', responsiveVariants: 'mobile' })}>
        GW
      </Link>
      <ul className="md:flex gap-6 hidden">
        {['PROGRAMS', 'EQUIPMENT', 'LOCATIONS'].map((item) => (
          <li key={item}>
            <Link href={`/${item}`} className={linkButton({ size: 'sm' })}>
              {item}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex gap-4">
        <Link
          href="/"
          className={linkButton({ size: 'bs', outline: 'hollow', responsiveVariants: 'md' })}
        >
          PROCEED
        </Link>
        <Link href="/" className={linkButton({ size: 'bs', outline: 'fill' })}>
          JOIN NOW
        </Link>
      </div>
    </nav>
  );
}
