import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import {
  type ContactFormInput,
  validateContactSubmission,
} from '../utils/portfolioLogic';

const CONTACT_EMAIL = 'sherzod.xakimov.95@gmail.com';

const SCOPE_OPTIONS = [
  'Design System Architecture',
  'Product Design & Prototyping',
  'Frontend Engineering (React / TS)',
  'Design Engineering Advisory',
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    scope: SCOPE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [submittedData, setSubmittedData] = useState<ContactFormInput | null>(
    null
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactSubmission(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm({
      name: '',
      email: '',
      scope: SCOPE_OPTIONS[0],
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl border-t border-[#E4E3DF] px-5 py-14 sm:px-8 sm:py-20 dark:border-[#27272D]"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Info & Direct Email */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <h2
              id="contact-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl dark:text-[#F4F4F6]"
            >
              04. Start a Conversation
            </h2>

            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#57575E] sm:text-base dark:text-[#A1A1AA]">
              Open to staff-level product design, design systems architecture,
              and frontend engineering collaborations for Q1–Q2 2027.
            </p>

            {/* Direct Email Block */}
            <div className="mt-8 border-t border-b border-[#E4E3DF] py-5 dark:border-[#27272D]">
              <p className="text-xs font-medium text-[#57575E] dark:text-[#A1A1AA]">
                Direct email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-display text-base font-semibold text-[#141416] hover:text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:text-[#F4F4F6] dark:hover:text-[#60A5FA]"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E4E3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:bg-[#131316] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-[#141416] dark:text-[#F4F4F6]">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:hover:text-[#60A5FA]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:hover:text-[#60A5FA]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Portfolio%20Inquiry`}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:hover:text-[#60A5FA]"
            >
              <span>Mail Client</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Inquiry Form */}
        <div className="rounded-2xl border border-[#E4E3DF] bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#27272D] dark:bg-[#131316]">
          {submittedData ? (
            <div
              data-testid="contact-confirmation"
              role="status"
              className="space-y-5 py-4"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#3B82F6]/20 dark:text-[#60A5FA]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-[#141416] dark:text-[#F4F4F6]">
                  Inquiry received, {submittedData.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
                  Thank you for reaching out regarding{' '}
                  <strong className="font-medium text-[#141416] dark:text-[#F4F4F6]">
                    {submittedData.scope}
                  </strong>
                  . I typically respond to{' '}
                  <span className="font-mono text-xs">{submittedData.email}</span>{' '}
                  within two business days.
                </p>
              </div>

              <blockquote className="border-t border-b border-[#E4E3DF] py-3.5 text-xs leading-relaxed text-[#57575E] dark:border-[#27272D] dark:text-[#A1A1AA]">
                “{submittedData.message}”
              </blockquote>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#E4E3DF] px-4 py-2 text-xs font-semibold text-[#141416] transition-colors hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#141416] dark:text-[#F4F4F6]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Maya Lin"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#E4E3DF] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#141416] placeholder:text-[#57575E]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:placeholder:text-[#A1A1AA]/50 dark:focus:border-[#60A5FA]"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#141416] dark:text-[#F4F4F6]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="maya@company.com"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#E4E3DF] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#141416] placeholder:text-[#57575E]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:placeholder:text-[#A1A1AA]/50 dark:focus:border-[#60A5FA]"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-scope"
                  className="block text-xs font-semibold text-[#141416] dark:text-[#F4F4F6]"
                >
                  Engagement Scope
                </label>
                <select
                  id="contact-scope"
                  name="scope"
                  value={form.scope}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, scope: e.target.value }))
                  }
                  className="mt-1.5 min-h-[42px] w-full rounded-lg border border-[#E4E3DF] bg-[#FAF9F7] px-3.5 py-2 text-sm text-[#141416] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:focus:border-[#60A5FA]"
                >
                  {SCOPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#141416] dark:text-[#F4F4F6]"
                >
                  Project Brief
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  placeholder="Share context on your product, timeline, and engineering or design goals..."
                  className="mt-1.5 w-full rounded-lg border border-[#E4E3DF] bg-[#FAF9F7] px-3.5 py-2.5 text-sm text-[#141416] placeholder:text-[#57575E]/60 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:placeholder:text-[#A1A1AA]/50 dark:focus:border-[#60A5FA]"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="text-xs text-[#57575E] dark:text-[#A1A1AA]">
                  All fields validated locally before dispatch.
                </span>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] dark:focus-visible:ring-offset-[#131316]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
