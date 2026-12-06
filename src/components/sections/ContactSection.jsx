import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionShell } from "@/components/site/SectionShell";
import { portfolio } from "@/data/portfolio";

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function ContactSection() {
  const [state, setState] = useState({ title: "", name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: "idle", message: "" });
  const [showErrors, setShowErrors] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const errors = useMemo(() => {
    const e = {};
    if (!state.title.trim()) e.title = "Please enter a subject.";
    if (!state.name.trim()) e.name = "Please enter your name.";
    if (!state.email.trim()) e.email = "Please enter your email.";
    else if (!isEmail(state.email)) e.email = "Please enter a valid email.";
    if (state.message.trim().length < 10) e.message = "Please write at least 10 characters.";
    return e;
  }, [state.email, state.message, state.name, state.title]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains available
    }
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setShowErrors(true);

    if (Object.keys(errors).length > 0) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "service_fxhnj2f";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "template_icw98yp";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "20i-DdLGLcY1Hdhe0";

    setIsSending(true);
    setSubmitStatus({ type: "idle", message: "" });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          title: state.title,
          name: state.name,
          user_name: state.name,
          user_email: state.email,
          message: state.message,
        },
        { publicKey },
      );

      setSubmitStatus({
        type: "success",
        message: "Message sent successfully. I’ll get back to you soon.",
      });
      setState({ title: "", name: "", email: "", message: "" });
      setShowErrors(false);
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Message not sent. Please try again or email me directly.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SectionShell
      id="contact"
      index="05"
      title={`Contact ${portfolio.name}`}
      eyebrow="Get in touch"
      subtitle={`${portfolio.title} in ${portfolio.location}. Send a message or connect via Email or GitHub.`}
    >
      <div className="grid gap-8 lg:grid-cols-12">
        <MotionReveal className="lg:col-span-5">
          <div className="arch-card p-6 sm:p-8">
            <div className="font-mono text-xs uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--accent))]">
              Direct Channels
            </div>
            <h2 className="mt-1 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
              Let’s build something
            </h2>
            <p className="mt-2.5 text-sm leading-[1.6] text-[hsl(var(--text-muted))]">
              Send a message using the form, copy my email address directly, or reach out via my
              verified profiles.
            </p>

            {/* Quick Copy Email Box */}
            <div
              className="mt-6 flex items-center justify-between gap-2 rounded-xl border p-3"
              style={{
                borderColor: "hsl(var(--border))",
                backgroundColor: "hsl(var(--surface-subtle))",
              }}
            >
              <a
                href={`mailto:${portfolio.email}`}
                className="truncate font-mono text-xs font-medium text-[hsl(var(--text))] hover:text-[hsl(var(--accent))]"
              >
                {portfolio.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="btn btn-secondary shrink-0 px-2.5 py-1.5 font-mono text-xs"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5"
                      style={{ color: "hsl(var(--status-ok))" }}
                      aria-hidden="true"
                    />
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

            <div className="mt-4 space-y-2.5">
              {portfolio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : (s.rel ?? "noreferrer")}
                  className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition hover:border-[hsl(var(--accent)/0.45)]"
                  style={{
                    borderColor: "hsl(var(--border))",
                    backgroundColor: "hsl(var(--bg))",
                  }}
                >
                  <span className="inline-flex items-center gap-2.5 font-medium text-[hsl(var(--text))]">
                    <s.Icon className="h-4 w-4 text-[hsl(var(--accent))]" aria-hidden="true" />
                    {s.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[hsl(var(--text-muted))]" aria-hidden="true" />
                </a>
              ))}
            </div>

            <div
              className="mt-6 flex flex-wrap gap-2.5 border-t pt-5"
              style={{ borderColor: "hsl(var(--border))" }}
            >
              <Link to="/projects" className="btn btn-secondary text-xs">
                View Projects
              </Link>
              <Link to="/about" className="btn btn-secondary text-xs">
                About {portfolio.name}
              </Link>
            </div>

            {submitStatus.type === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border px-4 py-3 text-sm text-[hsl(var(--text))]"
                style={{
                  borderColor: "hsl(var(--status-ok))",
                  backgroundColor: "hsl(var(--surface-subtle))",
                }}
              >
                {submitStatus.message}
              </div>
            ) : submitStatus.type === "error" ? (
              <div
                role="alert"
                className="mt-6 rounded-xl border px-4 py-3 text-sm text-[hsl(var(--text-muted))]"
                style={{
                  borderColor: "hsl(var(--status-error) / 0.55)",
                  backgroundColor: "hsl(var(--surface-subtle))",
                }}
              >
                {submitStatus.message} Email:{" "}
                <a
                  className="font-medium text-[hsl(var(--accent))] hover:underline"
                  href={`mailto:${portfolio.email}`}
                >
                  {portfolio.email}
                </a>
                .
              </div>
            ) : null}
          </div>
        </MotionReveal>

        <MotionReveal delay={0.05} className="lg:col-span-7">
          <form className="arch-card p-6 sm:p-8" onSubmit={onSubmit} noValidate>
            <div className="mb-6">
              <div className="font-mono text-xs uppercase leading-[1.4] tracking-[0.06em] text-[hsl(var(--accent))]">
                Message Form
              </div>
              <h2 className="mt-1 text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-[hsl(var(--text))] sm:text-xl">
                Send an inquiry
              </h2>
            </div>

            <div className="grid gap-4">
              <div>
                <label className="text-sm font-medium text-[hsl(var(--text))]" htmlFor="title">
                  Subject
                </label>
                <input
                  id="title"
                  value={state.title}
                  onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))}
                  aria-invalid={Boolean(showErrors && errors.title)}
                  aria-describedby={showErrors && errors.title ? "title-error" : undefined}
                  className="arch-input"
                  placeholder="Hiring / Project / Question..."
                />
                {showErrors && errors.title ? (
                  <div
                    id="title-error"
                    className="mt-1.5 text-xs"
                    style={{ color: "hsl(var(--status-error))" }}
                  >
                    {errors.title}
                  </div>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-[hsl(var(--text))]" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    value={state.name}
                    onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
                    aria-invalid={Boolean(showErrors && errors.name)}
                    aria-describedby={showErrors && errors.name ? "name-error" : undefined}
                    className="arch-input"
                    placeholder="Jane Doe"
                  />
                  {showErrors && errors.name ? (
                    <div
                      id="name-error"
                      className="mt-1.5 text-xs"
                      style={{ color: "hsl(var(--status-error))" }}
                    >
                      {errors.name}
                    </div>
                  ) : null}
                </div>
                <div>
                  <label className="text-sm font-medium text-[hsl(var(--text))]" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={state.email}
                    onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))}
                    aria-invalid={Boolean(showErrors && errors.email)}
                    aria-describedby={showErrors && errors.email ? "email-error" : undefined}
                    className="arch-input"
                    placeholder="jane@example.com"
                  />
                  {showErrors && errors.email ? (
                    <div
                      id="email-error"
                      className="mt-1.5 text-xs"
                      style={{ color: "hsl(var(--status-error))" }}
                    >
                      {errors.email}
                    </div>
                  ) : null}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[hsl(var(--text))]" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  value={state.message}
                  onChange={(e) => setState((s) => ({ ...s, message: e.target.value }))}
                  aria-invalid={Boolean(showErrors && errors.message)}
                  aria-describedby={showErrors && errors.message ? "message-error" : undefined}
                  rows={5}
                  className="arch-input resize-none"
                  placeholder="Tell me about your project..."
                />
                {showErrors && errors.message ? (
                  <div
                    id="message-error"
                    className="mt-1.5 text-xs"
                    style={{ color: "hsl(var(--status-error))" }}
                  >
                    {errors.message}
                  </div>
                ) : null}
              </div>

              <button type="submit" className="btn btn-primary mt-2" disabled={isSending}>
                <Send className="h-4 w-4" aria-hidden="true" />
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </MotionReveal>
      </div>
    </SectionShell>
  );
}
