import Link from "next/link";
import { tv } from "tailwind-variants";

const link = tv({
  base: "text-secondary",
  variants: {
    size: {
      sm: "text-sm",
      lg: "text-2xl font-extrabold",
      bs: "text-base",
    },
    outline: {
      hollow: "border-2 py-4 px-8",
      fill: "bg-secondary py-4 px-8 text-black whitespace-nowrap",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

export default function Navbar() {
  return (
    <nav className="max-w-4xl w-full flex justify-center items-center px-4 gap-12 h-25 bg-primary z-50 mx-auto">
      <Link href="/" className={link({ size: "lg" })}>
        GYMWORKS
      </Link>
      {["PROGRAMS", "EQUIPMENT", "LOCATIONS"].map((item) => (
        <Link key={item} href={`/${item}`} className={link({ size: "sm" })}>
          {item}
        </Link>
      ))}
      <div className="flex gap-4">
        <Link href="/" className={link({ size: "bs", outline: "hollow" })}>
          PROCEED
        </Link>
        <Link href="/" className={link({ size: "bs", outline: "fill" })}>
          JOIN NOW
        </Link>
      </div>
    </nav>
  );
}
