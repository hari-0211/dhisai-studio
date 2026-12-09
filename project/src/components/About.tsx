import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const points = [
  'Senior engineers only—no handoffs to juniors after the contract signs.',
  'Weekly demos of working software, so progress is always visible.',
  'Pragmatic AI adoption: we automate what pays for itself, nothing else.',
  'Code you own outright, documented and handed over cleanly.',
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-navy-border bg-navy-surface/40 py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 -rotate-45 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(247,147,30,0.15) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="About"
            title="Direction is everything"
            align="left"
          />
          <p className="mt-6 text-base leading-relaxed text-slateGrey sm:text-lg">
            "Dhisai" means direction—and direction is what most software projects
            are missing. Great code in the wrong direction is still a failure.
            We're a compact studio of senior engineers who obsess over pointing
            effort at the things that actually move your business forward.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-white sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-xl border border-navy-border">
            <img
              src="https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Developers working together in a modern studio"
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-xl border border-amber/40 bg-navy p-6 sm:block lg:-right-8">
            <div className="font-heading text-3xl font-bold text-amber">9+</div>
            <div className="mt-1 text-xs text-slateGrey">
              Years shipping software
              <br />
              across 4 continents
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
