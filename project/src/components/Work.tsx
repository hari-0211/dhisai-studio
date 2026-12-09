import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'Pulseboard',
    tag: 'Web Application',
    description:
      'Real-time analytics platform processing millions of events a day for a logistics scale-up—with sub-second dashboards.',
    image:
      'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Analytics dashboard with graphs in low light',
  },
  {
    title: 'FieldKit',
    tag: 'Mobile App',
    description:
      'Cross-platform field-operations app used by 10,000+ technicians daily, offline-first and blazing fast.',
    image:
      'https://images.pexels.com/photos/15092/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Hand holding a smartphone with apps on screen',
  },
  {
    title: 'Cortex Docs',
    tag: 'AI & Automation',
    description:
      'Document-intelligence pipeline that reads, classifies, and extracts data from 50k PDFs a month—no human touch required.',
    image:
      'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Robotic hand reaching into a digital network',
  },
  {
    title: 'Atlas CRM',
    tag: 'Web Platform',
    description:
      'Custom CRM rebuilt from legacy spaghetti into a modular platform—page loads cut from 8s to under 1s.',
    image:
      'https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Laptop displaying an analytics dashboard',
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Work"
          title="Selected Projects"
          subtitle="A few things we've shipped. Every one of them started as a conversation like the one we could have with you."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href="#contact"
              className="group overflow-hidden rounded-xl border border-navy-border bg-navy-surface transition-all duration-300 hover:border-amber/60"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-surface via-navy-surface/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-navy/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest2 text-amber backdrop-blur-sm">
                  {project.tag}
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 text-navy-borderLight transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-amber" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slateGrey">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
