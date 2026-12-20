"use client";

import { useRef, useState, type FormEvent } from "react";
import { Arrow } from "./Icon";
import { EMAIL, FORM_ACCESS_KEY, FORM_ENDPOINT } from "@/data/content";

type Status = { text: string; kind: "" | "ok" | "err" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ text: "", kind: "" });
  const [sending, setSending] = useState(false);
  const [invalid, setInvalid] = useState<Record<string, boolean>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current!;
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot: bots fill this in

    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const email = get("email");
    const subject = get("subject");
    const message = get("message");

    const bad = { name: !name, email: !email || !EMAIL_RE.test(email), message: !message };
    setInvalid(bad);
    if (bad.name || bad.email || bad.message) {
      setStatus({ text: "Please fill in your name, a valid email and a message.", kind: "err" });
      return;
    }

    if (!FORM_ACCESS_KEY) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject || `Portfolio message from ${name}`)}&body=${encodeURIComponent(body)}`;
      setStatus({ text: `Your email app should open with the message ready to send. If it does not, write to ${EMAIL}.`, kind: "ok" });
      return;
    }

    setSending(true);
    setStatus({ text: "Sending...", kind: "" });
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: FORM_ACCESS_KEY, name, email, subject: subject || "Portfolio message", message }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.success === false) throw new Error("rejected");
      form.reset();
      setStatus({ text: "Thank you. Your message was sent.", kind: "ok" });
    } catch {
      setStatus({ text: `Sorry, that did not go through. Please email me directly at ${EMAIL}.`, kind: "err" });
    } finally {
      setSending(false);
    }
  }

  return (
    <form ref={formRef} className="cform reveal" onSubmit={onSubmit} noValidate>
      <div className="fgrid">
        <label className="field">
          <span>Your name</span>
          <input type="text" name="name" autoComplete="name" required maxLength={100} aria-invalid={invalid.name ?? false} />
        </label>
        <label className="field">
          <span>Your email</span>
          <input type="email" name="email" autoComplete="email" required maxLength={150} aria-invalid={invalid.email ?? false} />
        </label>
      </div>
      <label className="field">
        <span>Subject</span>
        <input type="text" name="subject" maxLength={150} />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={6} required maxLength={4000} aria-invalid={invalid.message ?? false} />
      </label>
      <label className="hp" aria-hidden="true">
        Leave this empty
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="factions">
        <button className="btn solid" type="submit" disabled={sending}>
          Send message <Arrow />
        </button>
        <p className={`fstatus ${status.kind}`.trim()} role="status" aria-live="polite">
          {status.text}
        </p>
      </div>
    </form>
  );
}
