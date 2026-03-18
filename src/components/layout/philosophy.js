import { typography } from '../styles/typography';

export default function Philosophy() {
  return (
    <section className="min-h-[50vh] flex flex-col justify-center items-center content-center text-center">
      <div className="py-16 px-16 bg-secondary flex flex-col gap-8">
        <h2 className={typography({ size: 'title', color: 'primary' })}>0% EXCUSES</h2>
        <h4 className={typography({ size: 'sub', color: 'primary' })}>TRANSFORM YOURSELF</h4>
      </div>
      <div className="h-[30vh] bg-secondary w-0.75 md:flex hidden"></div>
    </section>
  );
}
