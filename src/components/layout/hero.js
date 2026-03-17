import Image from "next/image";
import { tv } from "tailwind-variants";

const typography = tv({
  base: "text-secondary",
  variants: {
    size: {
      sm: "text-sm",
      title: "text-9xl font-extrabold max-w-[7ch] text-center",
      sub: "text-base",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col justify-center items-center content-center"
    >
      <Image
        src="/abstract-decoration.svg"
        alt="Decoração"
        width={500}
        height={500}
        className="absolute -top-11 right-[calc(50%-200px)] opacity-40"
      />
      <div className="h-[calc(100vh-6.25rem)] pb-12 gap-10 flex flex-col justify-end items-center ">
        <h1 className={typography({ size: "title" })}>UNLEASH THE VOID</h1>
        <h3 className={typography({ size: "sub" })}>UNCOMPROMISING STRENGTH</h3>
      </div>
    </section>
  );
}
