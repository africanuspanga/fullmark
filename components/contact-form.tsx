"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Field, inputClasses } from "@/components/ui/field";
import { services } from "@/lib/services";
import { waLink } from "@/lib/site";

export function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "*NEW ENQUIRY — Fullmark Solutions Website*",
      "",
      `Name: ${form.fullName}`,
      form.company && `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.service && `Service required: ${form.service}`,
      "",
      "*Message*",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-leaf-light text-leaf-dark">
          <CheckCircle2 className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-xl font-bold text-ink">Message prepared</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
          Your enquiry has been prepared in WhatsApp — press send in the chat and our team will get
          back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border-2 border-line px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-line bg-white p-7 sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="c-name" required>
          <input
            id="c-name"
            required
            value={form.fullName}
            onChange={set("fullName")}
            placeholder="Your full name"
            autoComplete="name"
            className={inputClasses}
          />
        </Field>
        <Field label="Company" htmlFor="c-company">
          <input
            id="c-company"
            value={form.company}
            onChange={set("company")}
            placeholder="Company name"
            autoComplete="organization"
            className={inputClasses}
          />
        </Field>
        <Field label="Phone" htmlFor="c-phone" required>
          <input
            id="c-phone"
            required
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+255 ..."
            autoComplete="tel"
            className={inputClasses}
          />
        </Field>
        <Field label="Email" htmlFor="c-email">
          <input
            id="c-email"
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@company.co.tz"
            autoComplete="email"
            className={inputClasses}
          />
        </Field>
      </div>
      <Field label="Service required" htmlFor="c-service">
        <select id="c-service" value={form.service} onChange={set("service")} className={inputClasses}>
          <option value="">Select a service (optional)</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other</option>
        </select>
      </Field>
      <Field label="Message" htmlFor="c-message" required>
        <textarea
          id="c-message"
          required
          rows={5}
          value={form.message}
          onChange={set("message")}
          placeholder="How can we help?"
          className={inputClasses}
        />
      </Field>
      <p className="rounded-xl bg-mist px-4 py-3 text-sm text-ink-soft">
        Files such as logos or artwork can be attached directly in the WhatsApp chat after sending.
      </p>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand px-8 py-4 font-semibold text-white transition-all hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/25"
      >
        <Image src="/whatsapp.png" alt="" width={20} height={20} className="size-5" />
        Send Message via WhatsApp
      </button>
    </form>
  );
}
