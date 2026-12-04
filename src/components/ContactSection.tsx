"use client";

import { useState } from "react";
import { Send, Copy, Check, MapPin, Clock, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";
import SocialLinks from "./SocialLinks";

type FormFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [messageCopied, setMessageCopied] = useState(false);
  const [formState, setFormState] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveryResult, setDeliveryResult] = useState<{
    mode: "email" | "mailto";
    mailtoUrl?: string;
    draftSummary?: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PORTFOLIO_DATA.developer.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const validate = (fields: FormFields): FieldErrors => {
    const errors: FieldErrors = {};
    if (fields.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(fields.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (fields.message.trim().length < 10) {
      errors.message = "Please enter a short message (at least 10 characters).";
    }
    return errors;
  };

  const handleFieldChange = (field: keyof FormFields, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate(formState);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        delivery?: "email" | "mailto";
        mailtoUrl?: string;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error || "Unable to submit right now. Please try emailing directly."
        );
        return;
      }

      const draftSummary = `Subject: ${formState.subject.trim() || "Portfolio Inquiry"}\nFrom: ${formState.name.trim()} (${formState.email.trim()})\n\n${formState.message.trim()}`;

      setDeliveryResult({
        mode: data.delivery ?? "mailto",
        mailtoUrl: data.mailtoUrl,
        draftSummary,
      });

      if (data.delivery === "mailto" && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }

      setFormState({ name: "", email: "", subject: "", message: "" });
      setFieldErrors({});
    } catch {
      setSubmitError(
        "Network error while sending your message. Please email directly instead."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!deliveryResult?.draftSummary) return;
    const ok = await copyToClipboard(deliveryResult.draftSummary);
    if (ok) {
      setMessageCopied(true);
      setTimeout(() => setMessageCopied(false), 2500);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 md:py-24 border-t border-border bg-bg relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div>
              <span className="text-xs font-medium text-muted uppercase tracking-wide block mb-2 font-mono">
                Get In Touch
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-text tracking-tight">
                Let&apos;s build something great together.
              </h2>
              <p className="text-sm text-muted mt-3 leading-relaxed">
                Have a project idea, an open engineering role, or just want to discuss how I can help your team? Send a note and I&apos;ll be in touch.
              </p>
            </div>

            {/* Email Copy Card */}
            <div className="p-4 sm:p-5 rounded-lg border border-border bg-surface transition-colors">
              <span className="text-xs text-muted uppercase tracking-wide block mb-1.5 font-mono">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-3 font-mono">
                <a
                  href={`mailto:${PORTFOLIO_DATA.developer.email}`}
                  className="text-sm sm:text-base text-text font-medium truncate underline-offset-4 hover:underline hover:text-accent transition-colors min-w-0 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                >
                  {PORTFOLIO_DATA.developer.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex-shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-3.5 py-2 sm:py-1.5 rounded-md text-xs font-medium text-text bg-surface border border-border hover:border-text hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Details */}
            <div className="space-y-3 font-mono">
              <div className="flex items-center gap-3 p-3.5 rounded-lg bg-surface border border-border">
                <MapPin className="w-4 h-4 text-muted flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-text">Location</div>
                  <div className="text-xs text-muted leading-snug">{PORTFOLIO_DATA.developer.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-lg bg-surface border border-border">
                <Clock className="w-4 h-4 text-muted flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-text">Response Time</div>
                  <div className="text-xs text-muted leading-snug">Typically within 24 hours</div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <span className="text-xs text-muted uppercase tracking-wide block mb-3 font-mono">
                Connect On
              </span>
              <SocialLinks includeEmail={false} />
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7">
            <div className="p-4 sm:p-6 lg:p-8 rounded-lg border border-border bg-surface">
              {deliveryResult ? (
                <div className="text-center py-8 sm:py-10 space-y-4">
                  <div className="w-12 h-12 rounded-md bg-accent-soft border border-border text-accent mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-text">
                    {deliveryResult.mode === "email"
                      ? "Message Sent!"
                      : "Draft Ready in Your Email App"}
                  </h3>
                  <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                    {deliveryResult.mode === "email"
                      ? "Your message has been delivered. I'll get back to you within 24 hours."
                      : `If your mail app didn't open automatically, tap below to send directly to ${PORTFOLIO_DATA.developer.email} or copy your message.`}
                  </p>

                  {deliveryResult.mode === "mailto" && (
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {deliveryResult.mailtoUrl && (
                        <a
                          href={deliveryResult.mailtoUrl}
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-mono font-medium bg-accent hover:bg-accent-hover text-surface transition-colors focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <span>Open Email App</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-mono text-text bg-surface border border-border hover:border-text hover:text-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {messageCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-accent" />
                            <span>Message Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryResult(null)}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 text-xs text-text underline underline-offset-4 hover:text-accent font-mono cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3 rounded-md border border-[#991B1B] bg-[#FEF2F2] text-xs font-mono text-[#991B1B]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-text mb-1.5">
                        Your Name <span className="text-muted">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        enterKeyHint="next"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                        value={formState.name}
                        onChange={(e) => handleFieldChange("name", e.target.value)}
                        placeholder="John Smith"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-surface border ${
                          fieldErrors.name ? "border-[#991B1B]" : "border-border"
                        } focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors`}
                      />
                      {fieldErrors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-mono text-[#991B1B]">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-text mb-1.5">
                        Email Address <span className="text-muted">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                        value={formState.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        placeholder="john@example.com"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-surface border ${
                          fieldErrors.email ? "border-[#991B1B]" : "border-border"
                        } focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors`}
                      />
                      {fieldErrors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-mono text-[#991B1B]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-text mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      enterKeyHint="next"
                      value={formState.subject}
                      onChange={(e) => handleFieldChange("subject", e.target.value)}
                      placeholder="e.g. Website Redesign / Full-Time Role"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-surface border border-border focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-text mb-1.5">
                      Message <span className="text-muted">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      enterKeyHint="send"
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                      value={formState.message}
                      onChange={(e) => handleFieldChange("message", e.target.value)}
                      placeholder="Tell me a bit about what you need or what you are looking for..."
                      className={`w-full px-3.5 py-2.5 rounded-md bg-surface border ${
                        fieldErrors.message ? "border-[#991B1B]" : "border-border"
                      } focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors resize-y min-h-[120px]`}
                    />
                    {fieldErrors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-mono text-[#991B1B]">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-6 rounded-md text-sm font-medium text-surface bg-accent hover:bg-accent-hover transition-colors disabled:opacity-60 font-mono cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 text-surface" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
