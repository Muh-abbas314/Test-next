type HeroProps = {
  title: string;
  subtitle: string;
 
};

export default function Hero({
  title,
  subtitle,
 
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-500 px-6 py-16 text-white shadow-xl">
      <div className="mx-auto max-w-4xl space-y-6 text-center">
        <p className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
          Trending products curated for you
        </p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="text-lg text-white/85 sm:text-xl">{subtitle}</p>
        
      </div>
    </section>
  );
}

