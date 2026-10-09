"use client";

import { useState, type ComponentType, type FormEvent } from "react";
import { contact, site } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button, Pill, Section } from "@/components/ui/kit";
import { Reveal } from "@/components/ui/reveal";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "@/components/ui/icons";

const channelIcons: Record<string, ComponentType<{ className?: string }>> = {
  phone: Phone,
  whatsapp: MessageCircle,
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  pin: MapPin,
};

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  async function copyValue(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setStatus("");
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setStatus("Copy failed — please copy manually.");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name.trim() || "website visitor"}`,
    );
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    );
    setStatus("Opening your email client…");
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "w-full rounded-xl border border-border bg-surface-2/50 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent/60";

  return (
    <Section
      id="contact"
      label="Contact"
      title={contact.title}
      description={contact.description}
      aside={
        <Pill tone="accent">
          <span className="dot-pulse size-1.5 rounded-full bg-accent text-accent" />
          Available now
        </Pill>
      }
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-surface/50 p-6 sm:p-8">
            <div>
              <p className="text-[15px] leading-relaxed text-muted">{contact.note}</p>

              <ul className="mt-6 space-y-3">
                {contact.channels.map((channel) => {
                  const Icon = channelIcons[channel.type] ?? Mail;
                  const copyable = channel.type === "phone" || channel.type === "email";
                  const isExternal =
                    channel.type === "whatsapp" ||
                    channel.type === "linkedin" ||
                    channel.type === "github";

                  return (
                    <li key={channel.label}>
                      <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/60 p-3.5 transition-colors duration-300 hover:border-accent/40">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2/70 text-accent">
                          <Icon className="size-4.5" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                            {channel.label}
                          </p>
                          {channel.href ? (
                            <a
                              href={channel.href}
                              {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                              className="block truncate text-sm font-medium tracking-tight transition-colors hover:text-accent"
                            >
                              {channel.value}
                            </a>
                          ) : (
                            <p className="block truncate text-sm font-medium tracking-tight">
                              {channel.value}
                            </p>
                          )}
                        </div>

                        {copyable ? (
                          <button
                            type="button"
                            onClick={() =>
                              copyValue(
                                channel.type,
                                channel.type === "email" ? site.email : site.phoneDisplay,
                              )
                            }
                            aria-label={`Copy ${channel.label.toLowerCase()}`}
                            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                          >
                            {copied === channel.type ? (
                              <Check className="size-4 text-accent" />
                            ) : (
                              <Copy className="size-4" />
                            )}
                          </button>
                        ) : null}

                        {isExternal ? (
                          <ArrowUpRight className="size-4 shrink-0 text-muted" />
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {site.phoneDisplay} · {site.location}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="h-full">
          <form
            onSubmit={handleSubmit}
            className="flex h-full flex-col gap-5 rounded-3xl border border-border bg-surface/50 p-6 sm:p-8"
            noValidate={false}
          >
            <div>
              <h3 className="text-lg font-medium tracking-tight">Send a message</h3>
              <p className="mt-1.5 text-sm text-muted">
                Fill this in and it will open in your email client, ready to send.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block" htmlFor="contact-name">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Name
                </span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={fieldClass}
                />
              </label>

              <label className="block" htmlFor="contact-email">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Email
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={fieldClass}
                />
              </label>
            </div>

            <label className="block grow" htmlFor="contact-message">
              <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Message
              </span>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={6}
                placeholder="Tell me about the role, project, or problem you're solving…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={cn(fieldClass, "min-h-[150px] resize-y")}
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button type="submit" size="lg">
                Send message
                <Send className="size-4" />
              </Button>
              <p role="status" aria-live="polite" className="text-xs text-accent">
                {status}
              </p>
            </div>

            <p className="border-t border-border pt-4 text-xs text-muted">
              Prefer direct contact? Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent"
              >
                {site.email}
              </a>{" "}
              — I typically respond within 24 hours.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

