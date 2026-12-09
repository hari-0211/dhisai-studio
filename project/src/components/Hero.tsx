import { ArrowRight, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 lg:pt-20">
      <div
        className="absolute inset-0 bg-grid-pattern"
        style={{ backgroundSize: '48px 48px' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rotate-45 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(247,147,30,0.18) 0%, rgba(247,147,30,0.05) 45%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent"
        aria-hidden="true"
      />

      <div className="container-site relative flex min-h-[calc(100svh-5rem)] flex-col justify-center py-20 lg:py-28">
        <div className="max-w-3xl animate-fade-up">
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Software &amp; AI Engineering Studio
          </span>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Clear direction.
            <br />
            <span className="text-amber">Solid software.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slateGrey sm:text-lg">
            Web apps, mobile platforms, or custom AI—we guide your ideas from raw
            concept to fast, scalable products built to last.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Start Your Build
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#work" className="btn-secondary">
              See Our Work
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-navy-border pt-8 sm:gap-10">
          {[
            ['40+', 'Products shipped'],
            ['12+', 'AI systems in production'],
            ['98%', 'Client retention'],
          ].map(([value, label]) => (
            <div key={label}>
              <div className="font-heading text-2xl font-bold text-white sm:text-3xl">
                {value}
              </div>
              <div className="mt-1 text-xs text-slateGrey sm:text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
