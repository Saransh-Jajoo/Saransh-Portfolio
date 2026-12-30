"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { brand } from "@/lib/data";
import { AsciiScenePanel } from "@/graphics/components/AsciiScenePanel";

function LinkedInIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19A1.38 1.38 0 1 0 7.15 6.43A1.38 1.38 0 0 0 7.15 9.19M18.04 17.34V13.4C18.04 11.29 16.91 10.31 15.41 10.31C14.19 10.31 13.65 10.98 13.35 11.45V10.17H10.97C11 10.84 10.97 17.34 10.97 17.34H13.35V13.33C13.35 13.11 13.37 12.9 13.43 12.74C13.6 12.31 13.99 11.87 14.65 11.87C15.5 11.87 15.84 12.52 15.84 13.47V17.34H18.04Z" />
    </svg>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [dispatched, setDispatched] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const mailSubject = encodeURIComponent(
    subject.trim() || `Portfolio Inquiry — ${name.trim() || "Hello"}`,
  );
  const mailBody = encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
  );
  const gmailWebHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(brand.contact.email)}&su=${mailSubject}&body=${mailBody}`;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(brand.contact.email);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      setDispatched(false);
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      setDispatched(false);
      return;
    }
    setError("");
    setDispatched(true);
    window.location.href = `mailto:${brand.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  }

  return (
    <main className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Header */}
      <section className="glass-panel rounded-2xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">
          {"// 06 • DIRECT COMMUNICATION NODE"}
        </p>
        <h1 className="pixel-title mt-2 text-2xl font-bold text-ink sm:text-4xl">
          LET&apos;S BUILD SOMETHING INTELLIGENT
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
          Open to internships, AI/ML engineering roles, and technical
          collaborations across computer vision, applied machine learning,
          MLOps, and embedded IoT systems.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: Verified Contact Channels + Distributed Network Scene */}
        <div className="space-y-6">
          <div className="glass-panel grid gap-4 rounded-2xl p-6 sm:grid-cols-2">
            {/* Email Card with direct mailto + Copy button */}
            <div className="rounded-xl border border-white/12 bg-[#070B18]/80 p-4 transition hover:border-cyan">
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-cyan">
                <span className="inline-flex items-center gap-2">
                  <Mail size={15} />
                  <span>EMAIL</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] text-ink transition hover:border-cyan hover:text-cyan"
                >
                  {copied ? (
                    <Check size={11} className="text-emerald-400" />
                  ) : (
                    <Copy size={11} />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <a
                href={`mailto:${brand.contact.email}`}
                className="mt-2 block break-all font-mono text-xs font-semibold text-ink hover:text-cyan"
              >
                {brand.contact.email}
              </a>
            </div>

            {/* Phone Card */}
            <a
              href={brand.contact.phoneHref}
              className="rounded-xl border border-white/12 bg-[#070B18]/80 p-4 transition hover:border-yellow"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-yellow">
                <Phone size={15} />
                <span>PHONE</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-ink">
                {brand.contact.phone}
              </p>
            </a>

            {/* LinkedIn Card */}
            <a
              href={brand.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/12 bg-[#070B18]/80 p-4 transition hover:border-cyan"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-cyan">
                <LinkedInIcon />
                <span>LINKEDIN</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-ink">
                linkedin.com/in/saransh-jajoo ↗
              </p>
            </a>

            {/* GitHub Card */}
            <a
              href={brand.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/12 bg-[#070B18]/80 p-4 transition hover:border-cyan"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-cyan">
                <Code2 size={15} />
                <span>GITHUB</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-ink">
                github.com/Saransh-Jajoo ↗
              </p>
            </a>

            {/* Final Resume PDF Card */}
            <a
              href={brand.contact.resumePdf}
              download="Saransh_Jajoo_Resume.pdf"
              className="rounded-xl border border-yellow/35 bg-yellow/10 p-4 transition hover:border-yellow"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-yellow">
                <Download size={15} />
                <span>FINAL RESUME PDF</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-ink">
                Download Saransh_Jajoo_Resume.pdf
              </p>
            </a>

            {/* Location & Structured Resume View */}
            <Link
              href="/resume"
              className="rounded-xl border border-white/12 bg-[#070B18]/80 p-4 transition hover:border-cyan"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 text-cyan">
                  <FileText size={14} />
                  <span>WEB RESUME</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px]">
                  <MapPin size={11} />
                  {brand.contact.location}
                </span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-ink">
                Inspect Structured Resume →
              </p>
            </Link>
          </div>

          <AsciiScenePanel
            sceneId="software-arch"
            showSourceToggle
            subtitle="COMMUNICATION & DISTRIBUTED NETWORK TOPOLOGY"
          />
        </div>

        {/* Right: Verified Mail Client + Gmail Web Fallback Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">
                DIRECT EMAIL DISPATCH
              </p>
              <h2 className="mt-1 text-xl font-semibold text-ink">
                Compose an Engineering Inquiry
              </h2>
              <p className="mt-1 text-xs text-muted">
                Opens your default mail app addressed to{" "}
                <span className="text-ink">{brand.contact.email}</span> (or use
                Gmail Web below if no local mail client is set up).
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Your Name *
                </span>
                <input
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Ada Lovelace"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070B18]/85 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
                />
              </label>

              <label className="block">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Your Email *
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070B18]/85 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Subject
              </span>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="AI / Computer Vision / Embedded Systems Collaboration"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070B18]/85 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
              />
            </label>

            <label className="block">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Message *
              </span>
              <textarea
                required
                rows={6}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Tell me about the system or role you are building..."
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070B18]/85 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-cyan"
              />
            </label>

            {error ? (
              <p role="alert" className="font-mono text-xs text-red">
                {error}
              </p>
            ) : null}

            {dispatched ? (
              <div
                role="status"
                className="rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-3.5 font-mono text-xs text-ink"
              >
                <p className="font-semibold text-emerald-300">
                  Mail draft prepared for {brand.contact.email}
                </p>
                <p className="mt-1 text-muted">
                  If your OS mail client did not open automatically, send via{" "}
                  <a
                    href={gmailWebHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan underline underline-offset-4 hover:text-yellow"
                  >
                    Gmail Web ↗
                  </a>{" "}
                  or copy the email address.
                </p>
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-yellow px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#05060B] transition hover:bg-cyan"
              >
                <Send size={14} />
                <span>Open in Email Client</span>
              </button>

              <a
                href={gmailWebHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition hover:border-cyan hover:text-cyan"
              >
                <span>Gmail Web</span>
                <ExternalLink size={13} />
              </a>
            </div>
            <span className="font-mono text-[11px] text-muted">
              Opens default mail app or Gmail Web
            </span>
          </div>
        </form>
      </div>
    </main>
  );
}
