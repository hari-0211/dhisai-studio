import { ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
];

export default function Footer() {
  return (
    <footer className="border-t border-navy-border">
      <div className="container-site flex flex-col items-center justify-between gap-8 py-12 md:flex-row">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo className="h-7 w-7" />
          <span className="font-heading text-base font-bold uppercase tracking-widest2 text-white">
            Dhisai
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slateGrey transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-amber">
          Start Your Build
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <div className="border-t border-navy-border py-6">
        <p className="container-site text-center text-xs text-slateGrey/60 md:text-left">
          © {new Date().getFullYear()} Dhisai. Clear direction. Solid software.
        </p>
      </div>
    </footer>
  );
}
