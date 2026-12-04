"use client";

import { useState } from "react";
import { Send, Copy, Check, ExternalLink } from "lucide-react";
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
      setTimeout(() => setCopied(false), 2000);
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
      setTimeout(() => setMessageCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="band-dark py-16 md:py-24 bg-bg text-text">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
          06 / Contact
        </p>
        <h2 className="border-t-2 border-text pt-6 text-4xl md:text-6xl font-semibold text-text tracking-tight leading-[1.05] mb-8">
          Have a project in mind?
        </h2>

        {/* Large mono email link + copy button below */}
        <div className="mb-10 flex flex-col items-start gap-3">
          <a
            href={`mailto:${PORTFOLIO_DATA.developer.email}`}
            className="font-mono text-xl md:text-3xl tracking-tight text-text underline underline-offset-4 decoration-[#3A3532] hover:text-accent hover:decoration-accent transition-colors duration-150 break-all focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
          >
            {PORTFOLIO_DATA.developer.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-3 py-1.5 rounded-md text-xs font-mono text-text bg-transparent border border-[#3A3532] hover:border-text hover:text-accent transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="max-w-xl">
          {deliveryResult ? (
            <div className="p-6 rounded-md border border-[#3A3532] bg-surface space-y-4 text-left">
              <div className="w-10 h-10 rounded-md bg-accent-soft border border-border text-accent flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-text">
                {deliveryResult.mode === "email"
                  ? "Message Sent"
                  : "Draft Ready in Your Email App"}
              </h3>
              <p className="text-base text-text leading-relaxed">
                {deliveryResult.mode === "email"
                  ? "Your message has been delivered."
                  : `If your mail app didn't open automatically, open it below to send directly to ${PORTFOLIO_DATA.developer.email} or copy your message.`}
              </p>

              {deliveryResult.mode === "mailto" && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {deliveryResult.mailtoUrl && (
                    <a
                      href={deliveryResult.mailtoUrl}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-mono font-semibold bg-accent hover:bg-accent-hover text-[#0E0F11] transition-colors duration-150 focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <span>Open Email App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-mono text-text bg-transparent border border-[#3A3532] hover:border-text hover:text-accent transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {messageCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-accent" />
                        <span>Message Copied</span>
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
                  className="inline-flex items-center justify-center min-h-[40px] text-xs text-text underline underline-offset-4 hover:text-accent transition-colors duration-150 font-mono cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-md"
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
                  className="p-3 rounded-md border border-[#F87171] bg-[#2B1414] text-xs font-mono text-[#FCA5A5]"
                >
                  {submitError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wide text-muted mb-1.5">
                    Your Name <span>*</span>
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
                    placeholder="Your name"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-transparent border ${
                      fieldErrors.name ? "border-[#F87171]" : "border-[#3A3532]"
                    } focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors duration-150`}
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-mono text-[#FCA5A5]">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wide text-muted mb-1.5">
                    Email Address <span>*</span>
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
                    placeholder="Your email"
                    className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-transparent border ${
                      fieldErrors.email ? "border-[#F87171]" : "border-[#3A3532]"
                    } focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors duration-150`}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-mono text-[#FCA5A5]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-wide text-muted mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  enterKeyHint="next"
                  value={formState.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  placeholder="What are you working on?"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md bg-transparent border border-[#3A3532] focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wide text-muted mb-1.5">
                  Message <span>*</span>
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
                  placeholder="Tell me a bit about the project"
                  className={`w-full px-3.5 py-2.5 rounded-md bg-transparent border ${
                    fieldErrors.message ? "border-[#F87171]" : "border-[#3A3532]"
                  } focus:border-accent focus:ring-2 focus:ring-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent text-text text-base sm:text-sm placeholder:text-muted outline-none transition-colors duration-150 resize-y min-h-[120px]`}
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-mono text-[#FCA5A5]">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-6 rounded-md text-sm font-semibold text-[#0E0F11] bg-accent hover:bg-accent-hover transition-colors duration-150 disabled:opacity-60 font-mono cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4 text-[#0E0F11]" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-8">
            <SocialLinks includeEmail={false} />
          </div>
        </div>
      </div>
    </section>
  );
}
