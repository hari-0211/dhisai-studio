import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';

const projectTypes = [
  { value: 'web', label: 'Web Application' },
  { value: 'mobile', label: 'Mobile App' },
  { value: 'ai', label: 'AI & Automation' },
  { value: 'other', label: 'Something Else' },
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

const apiUrl = import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:3001' : '');

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      company: String(data.get('company') ?? '').trim() || null,
      project_type: String(data.get('project_type') ?? 'web'),
      message: String(data.get('message') ?? '').trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and a short project description.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      if (!apiUrl) {
        throw new Error('The contact form is not connected yet. Please email hariharanav7@gmail.com directly.');
      }

      const response = await fetch(
        `${apiUrl}/api/leads`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );

      let result: { error?: string; message?: string } = {};
      try {
        result = await response.json();
      } catch {
        if (!response.ok) {
          throw new Error('The server could not process your request. Please try again.');
        }
      }

      if (!response.ok) {
        throw new Error(result.error || 'Something went wrong sending your message.');
      }

      form.reset();
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong sending your message. Please try again.'
      );
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact"
          title="Start Your Build"
          subtitle="Tell us what you're building. We'll reply within one business day with honest next steps—or a straight answer that you don't need us yet."
        />

        <div className="mx-auto mt-14 max-w-2xl">
          <div className="rounded-xl border border-navy-border bg-navy-surface p-8 sm:p-10">
            {status === 'success' ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-amber/40 bg-amber/10">
                  <CheckCircle2 className="h-7 w-7 text-amber" />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-bold text-white">
                  Message received
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-slateGrey">
                  Thanks for reaching out. We'll get back to you within one
                  business day to set up a first conversation.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="btn-secondary mt-8"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-widest2 text-slateGrey">
                      Name *
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Cooper"
                      className="w-full rounded-md border border-navy-border bg-navy px-4 py-3 text-sm text-white placeholder:text-slateGrey/50 outline-none transition-colors focus:border-amber"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-widest2 text-slateGrey">
                      Email *
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@company.com"
                      className="w-full rounded-md border border-navy-border bg-navy px-4 py-3 text-sm text-white placeholder:text-slateGrey/50 outline-none transition-colors focus:border-amber"
                    />
                  </label>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-widest2 text-slateGrey">
                      Company
                    </span>
                    <input
                      type="text"
                      name="company"
                      placeholder="Acme Inc."
                      className="w-full rounded-md border border-navy-border bg-navy px-4 py-3 text-sm text-white placeholder:text-slateGrey/50 outline-none transition-colors focus:border-amber"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-widest2 text-slateGrey">
                      Project Type
                    </span>
                    <select
                      name="project_type"
                      defaultValue="web"
                      className="w-full appearance-none rounded-md border border-navy-border bg-navy px-4 py-3 text-sm text-white outline-none transition-colors focus:border-amber"
                    >
                      {projectTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-widest2 text-slateGrey">
                    What are you building? *
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="A short description of your product, problem, or idea..."
                    className="w-full resize-none rounded-md border border-navy-border bg-navy px-4 py-3 text-sm leading-relaxed text-white placeholder:text-slateGrey/50 outline-none transition-colors focus:border-amber"
                  />
                </label>

                {status === 'error' && (
                  <div className="flex items-start gap-2 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
