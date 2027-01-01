import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { CREATOR_CONTACT, CREATOR_PROFILE, SERVICES } from '../data/studioData';
import { Reveal } from './Reveal';
import { GitHubIcon, ThreadsIcon } from './SocialIcons';

interface ContactSectionProps {
  preselectedService: string;
  prefilledNote?: string;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

/**
 * High-contrast deep charcoal closing band featuring Sovana Pal's GitHub profile,
 * clickable mailto email address & action button, Threads placeholder, and a
 * beginner-friendly client-side message form.
 */
export function ContactSection({
  preselectedService,
  prefilledNote = '',
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasThreads = CREATOR_CONTACT.threadsUrl.trim().length > 0;

  useEffect(() => {
    if (preselectedService || prefilledNote) {
      setForm((prev) => ({
        ...prev,
        service: preselectedService || prev.service,
        message: prefilledNote || prev.message,
      }));
      setSubmitted(false);
    }
  }, [preselectedService, prefilledNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and a short message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      service: SERVICES[0].title,
      message: '',
    });
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="bg-[#373B2C] text-[#F7F5E8] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Creator Contact & Social Links */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#DDE2C8]">Get in touch</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-[#F7F5E8] leading-[1.08] md:text-[3rem]">
                Let’s build something{' '}
                <span className="italic font-normal text-[#DDE2C8]">
                  thoughtful.
                </span>
              </h2>
              <p className="mt-6 max-w-[44ch] text-base leading-[1.7] text-[#DDE2C8]/90">
                Interested in collaborating on a web or app project, creative
                coding idea, or open-source work? Connect with{' '}
                {CREATOR_PROFILE.name} directly below.
              </p>

              {/* Displayed Email + Stylish Contact Button */}
              <div className="mt-9">
                <span className="block text-xs font-medium text-[#DDE2C8]">
                  Email
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={CREATOR_CONTACT.emailHref}
                    className="studio-link-underline inline-flex items-center gap-2 font-display text-lg text-[#F7F5E8] sm:text-xl break-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DDE2C8]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#DDE2C8]" aria-hidden="true" />
                    <span>{CREATOR_CONTACT.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#F7F5E8]/30 px-3 py-1 text-xs font-medium text-[#F7F5E8] hover:bg-[#F7F5E8]/10 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={CREATOR_CONTACT.emailHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#F7F5E8] px-6 py-2.5 text-sm font-medium text-[#373B2C] transition-all duration-200 hover:bg-[#DDE2C8] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DDE2C8]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send an email
                  </a>

                  <a
                    href={CREATOR_CONTACT.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#F7F5E8]/35 px-6 py-2.5 text-sm font-medium text-[#F7F5E8] transition-all duration-200 hover:border-[#F7F5E8] hover:bg-[#F7F5E8]/10 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DDE2C8]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    {CREATOR_CONTACT.githubLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Profiles Index */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#F7F5E8]/20 pt-8 sm:grid-cols-2 lg:mt-16">
              <div>
                <h3 className="text-xs font-medium text-[#DDE2C8]">
                  {CREATOR_CONTACT.githubLabel}
                </h3>
                <a
                  href={CREATOR_CONTACT.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-2 text-sm text-[#F7F5E8] transition-colors hover:text-[#DDE2C8] group"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span className="studio-link-underline">
                    {CREATOR_CONTACT.githubLabel}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-1 text-xs text-[#DDE2C8]/70">
                  @{CREATOR_CONTACT.githubUsername}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-medium text-[#DDE2C8]">
                  {CREATOR_CONTACT.threadsLabel}
                </h3>
                {hasThreads ? (
                  <>
                    <a
                      href={CREATOR_CONTACT.threadsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2.5 inline-flex items-center gap-2 text-sm text-[#F7F5E8] transition-colors hover:text-[#DDE2C8] group"
                    >
                      <ThreadsIcon className="h-4 w-4 shrink-0" />
                      <span className="studio-link-underline">
                        {CREATOR_CONTACT.threadsLabel}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <p className="mt-1 text-xs text-[#DDE2C8]/70">
                      @{CREATOR_CONTACT.threadsHandle}
                    </p>
                  </>
                ) : (
                  <div className="mt-2.5">
                    <span className="inline-flex items-center gap-2 text-sm text-[#DDE2C8]/75">
                      <ThreadsIcon className="h-4 w-4 shrink-0 opacity-75" />
                      <span>{CREATOR_CONTACT.threadsLabel} — coming soon</span>
                    </span>
                    <p className="mt-1 text-xs text-[#DDE2C8]/60">
                      Add URL in{' '}
                      <span className="font-mono text-[#F7F5E8]/80">
                        studioData.ts
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clean Message Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#F7F5E8]/15 bg-[#2F3325] p-6 md:p-10">
              {submitted ? (
                <div className="py-10 text-left animate-aura-fade-up">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#858B58] text-[#F7F5E8]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-medium text-[#F7F5E8]">
                    Thank you, {form.name}.
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-base leading-[1.65] text-[#DDE2C8]">
                    Your note about{' '}
                    <span className="text-[#F7F5E8]">{form.service}</span> is
                    ready in this preview form. You can also email me directly at{' '}
                    <a
                      href={CREATOR_CONTACT.emailHref}
                      className="underline text-[#F7F5E8] hover:text-[#DDE2C8]"
                    >
                      {CREATOR_CONTACT.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F7F5E8]/35 px-6 py-2.5 text-sm font-medium text-[#F7F5E8] hover:bg-[#F7F5E8]/10 transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#DDE2C8]"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="mt-2 w-full border-b border-[#F7F5E8]/30 bg-transparent py-3 text-base text-[#F7F5E8] placeholder:text-[#F7F5E8]/35 focus:border-[#DDE2C8] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#DDE2C8]"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="mt-2 w-full border-b border-[#F7F5E8]/30 bg-transparent py-3 text-base text-[#F7F5E8] placeholder:text-[#F7F5E8]/35 focus:border-[#DDE2C8] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#DDE2C8]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, service: e.target.value }))
                      }
                      className="mt-2 w-full border-b border-[#F7F5E8]/30 bg-[#2F3325] py-3 text-base text-[#F7F5E8] focus:border-[#DDE2C8] focus:outline-none transition-colors cursor-pointer"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.number} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="General Inquiry">General inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#DDE2C8]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Share an idea, question, or collaboration note..."
                      className="mt-2 w-full resize-none border-b border-[#F7F5E8]/30 bg-transparent py-3 text-base text-[#F7F5E8] placeholder:text-[#F7F5E8]/35 focus:border-[#DDE2C8] focus:outline-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-[#F2D0A4]">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center rounded-full bg-[#F7F5E8] px-8 py-3 text-sm font-medium text-[#373B2C] transition-all duration-200 hover:bg-[#DDE2C8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DDE2C8]"
                    >
                      Send message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
