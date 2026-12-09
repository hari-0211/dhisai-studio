import { Globe, Smartphone, BrainCircuit, ShieldCheck, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const services = [
  {
    icon: Globe,
    title: 'Web Applications',
    description:
      'Fast, responsive web platforms built to handle real-world scale. From customer-facing SaaS products to internal admin dashboards, we write clean code that loads fast and stays easy to maintain.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Smooth, intuitive iOS and Android apps designed for everyday users. Whether you need a cross-platform launch or a native build, we focus on performance, reliability, and effortless UX.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Automation',
    description:
      'Practical AI that solves real problems—chatbots that actually help, document pipelines that run themselves, and intelligent features woven into the tools your team already uses.',
  },
  {
    icon: ShieldCheck,
    title: 'Consulting & Audits',
    description:
      'A second pair of expert eyes on your stack. We review architecture, security, and performance, then hand you a clear, prioritized roadmap—no fluff, just direction.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title="What We Build"
          subtitle="Clean architecture and modern design, tailored to move your business forward."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-xl border border-navy-border bg-navy-surface p-8 transition-all duration-300 hover:border-amber/60"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rotate-45 bg-amber/0 transition-colors duration-500 group-hover:bg-amber/5"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-navy-border bg-navy text-amber transition-colors duration-300 group-hover:border-amber/40">
                  <service.icon className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-navy-borderLight transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-amber" />
              </div>
              <h3 className="mt-6 font-heading text-xl font-bold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slateGrey">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
