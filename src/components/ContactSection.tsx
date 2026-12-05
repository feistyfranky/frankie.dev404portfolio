"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
    <section id="contact" className="py-14 sm:py-20 md:py-24 border-t border-white/[0.06] bg-band relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(56,189,248,0.06),transparent)]"
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-5 sm:space-y-6"
          >
            <div>
              <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider block mb-2 font-mono">
                Get In Touch
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-ink tracking-tight">
                Let&apos;s build something great together.
              </h2>
              <p className="text-sm text-ink-muted mt-3 leading-relaxed">
                Have a project idea, an open engineering role, or just want to discuss how I can help your team? Send a note and I&apos;ll be in touch.
              </p>
            </div>

            {/* Email Copy Card */}
            <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-surface/90 hover:bg-surface-elevated/90 hover:border-sky-400/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-300">
              <span className="text-xs text-ink-muted uppercase tracking-wider block mb-1.5 font-mono">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.developer.email}`}
                  className="text-sm sm:text-base text-ink font-medium truncate hover:text-sky-300 transition-colors min-w-0"
                >
                  {PORTFOLIO_DATA.developer.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`flex-shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[34px] px-4 py-2 sm:py-1.5 rounded-full text-xs font-medium border active:scale-95 transition-all duration-200 cursor-pointer ${
                    copied
                      ? "text-mint bg-mint/10 border-mint/40"
                      : "text-sky-300 bg-sky-400/10 hover:bg-sky-400/20 hover:border-sky-300 border-sky-400/30"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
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
            <div className="rounded-2xl bg-surface/90 border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] divide-y divide-white/[0.07]">
              <div className="flex items-center gap-3.5 p-4 sm:p-5">
                <div className="w-9 h-9 rounded-full bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">Location</div>
                  <div className="text-xs sm:text-[13px] font-medium text-ink leading-snug mt-0.5">{PORTFOLIO_DATA.developer.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-4 sm:p-5">
                <div className="w-9 h-9 rounded-full bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-300 flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted">Response Time</div>
                  <div className="text-xs sm:text-[13px] font-medium text-ink leading-snug mt-0.5">Typically within 24 hours</div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div>
              <span className="text-xs text-ink-muted uppercase tracking-wider block mb-3 font-mono">
                Connect On
              </span>
              <SocialLinks size="md" includeEmail={false} />
            </div>
          </motion.div>

          {/* Right Column: Clean Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-5 sm:p-7 lg:p-8 rounded-2xl border border-white/[0.08] hover:border-white/[0.14] bg-surface/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-colors duration-300">
              <AnimatePresence mode="wait">
                {deliveryResult ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center py-8 sm:py-10 space-y-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-mint/10 border border-mint/30 text-mint mx-auto flex items-center justify-center">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-ink">
                      {deliveryResult.mode === "email"
                        ? "Message Sent!"
                        : "Draft Ready in Your Email App"}
                    </h3>
                    <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                      {deliveryResult.mode === "email"
                        ? "Your message has been delivered. I'll get back to you within 24 hours."
                        : `If your mail app didn't open automatically, tap below to send directly to ${PORTFOLIO_DATA.developer.email} or copy your message.`}
                    </p>

                    {deliveryResult.mode === "mailto" && (
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        {deliveryResult.mailtoUrl && (
                          <a
                            href={deliveryResult.mailtoUrl}
                            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold bg-ink hover:bg-white text-canvas shadow-[0_1px_14px_rgba(244,247,251,0.12)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                          >
                            <span>Open Email App</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium text-ink bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 hover:border-sky-400/50 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                        >
                          {messageCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-mint" />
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
                        className="inline-flex items-center justify-center min-h-[44px] px-4 text-xs sm:text-[13px] font-medium text-sky-300 hover:text-sky-200 transition-colors cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl border border-red-400/40 bg-red-500/10 text-xs text-red-200"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-ink mb-1.5">
                        Your Name <span className="text-sky-300">*</span>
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
                        className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-surface-nested/90 border ${
                          fieldErrors.name ? "border-red-400/70" : "border-white/12 hover:border-white/20"
                        } focus:border-sky-400/65 focus:ring-2 focus:ring-sky-400/15 text-ink text-base sm:text-sm placeholder:text-ink-muted outline-none transition-all duration-200`}
                      />
                      {fieldErrors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-300">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-ink mb-1.5">
                        Email Address <span className="text-sky-300">*</span>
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
                        className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-surface-nested/90 border ${
                          fieldErrors.email ? "border-red-400/70" : "border-white/12 hover:border-white/20"
                        } focus:border-sky-400/65 focus:ring-2 focus:ring-sky-400/15 text-ink text-base sm:text-sm placeholder:text-ink-muted outline-none transition-all duration-200`}
                      />
                      {fieldErrors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-300">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-ink mb-1.5">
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
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-surface-nested/90 border border-white/12 hover:border-white/20 focus:border-sky-400/65 focus:ring-2 focus:ring-sky-400/15 text-ink text-base sm:text-sm placeholder:text-ink-muted outline-none transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-ink mb-1.5">
                      Message <span className="text-sky-300">*</span>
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
                      className={`w-full px-4 py-3 rounded-xl bg-surface-nested/90 border ${
                        fieldErrors.message ? "border-red-400/70" : "border-white/12 hover:border-white/20"
                      } focus:border-sky-400/65 focus:ring-2 focus:ring-sky-400/15 text-ink text-base sm:text-sm placeholder:text-ink-muted outline-none transition-all duration-200 resize-y min-h-[120px]`}
                    />
                    {fieldErrors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-300">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-sm font-semibold text-canvas bg-ink hover:bg-white shadow-[0_1px_16px_rgba(244,247,251,0.12)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:translate-y-0 cursor-pointer group/send"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4 text-canvas transition-transform duration-200 group-hover/send:translate-x-0.5 group-hover/send:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
