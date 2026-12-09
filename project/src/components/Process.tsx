import { Compass, PenTool, Code2, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';

const steps = [
  {
    icon: Compass,
    step: '01',
    title: 'Discover',
    description:
      'We dig into your goals, users, and constraints. No jargon—just a clear picture of what success looks like and the shortest path to it.',
  },
  {
    icon: PenTool,
    step: '02',
    title: 'Design',
    description:
      'Wireframes become polished flows. You see and shape the product before a line of production code is written, so there are no surprises later.',
  },
  {
    icon: Code2,
    step: '03',
    title: 'Build',
    description:
      'Short development cycles with working software you can click, test, and share every week. Clean architecture keeps the pace from day one.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Launch & Scale',
    description:
      'We ship to production, monitor real usage, and iterate. Your product stays fast and stable as your traffic and ambitions grow.',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative border-y border-navy-border bg-navy-surface/40 py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Process"
          title="From Idea to Launch"
          subtitle="A proven path with no dead ends. Four steps, full transparency, working software at every stage."
        />

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-amber/40 to-transparent lg:block"
            aria-hidden="true"
          />
          {steps.map((step) => (
            <div key={step.step} className="relative">
              <div className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-amber/40 bg-navy text-amber">
                <step.icon className="h-6 w-6" />
              </div>
              <div className="mt-6 font-heading text-xs font-bold uppercase tracking-widest2 text-amber">
                Step {step.step}
              </div>
              <h3 className="mt-2 font-heading text-xl font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slateGrey">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
