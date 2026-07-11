"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Send } from "lucide-react";
import { Field, inputClasses } from "@/components/ui/field";
import { services } from "@/lib/services";
import { waLink } from "@/lib/site";

type FormState = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  serviceCategory: string;
  productRequired: string;
  quantity: string;
  dimensions: string;
  material: string;
  designRequired: string;
  installationRequired: string;
  deliveryLocation: string;
  requiredDate: string;
  budget: string;
  description: string;
  contactMethod: string;
};

const initialState: FormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  location: "",
  serviceCategory: "",
  productRequired: "",
  quantity: "",
  dimensions: "",
  material: "",
  designRequired: "",
  installationRequired: "",
  deliveryLocation: "",
  requiredDate: "",
  budget: "",
  description: "",
  contactMethod: "WhatsApp",
};

function buildMessage(f: FormState) {
  const section = (lines: Array<string | false>) => lines.filter(Boolean).join("\n");
  return [
    "*NEW QUOTE REQUEST — Fullmark Solutions Website*",
    section([
      "*Client Information*",
      `Name: ${f.fullName}`,
      Boolean(f.company) && `Company: ${f.company}`,
      `Phone: ${f.phone}`,
      Boolean(f.email) && `Email: ${f.email}`,
      Boolean(f.location) && `Location: ${f.location}`,
    ]),
    section([
      "*Service Information*",
      `Service category: ${f.serviceCategory}`,
      `Product/service required: ${f.productRequired}`,
      Boolean(f.quantity) && `Quantity: ${f.quantity}`,
      Boolean(f.dimensions) && `Dimensions: ${f.dimensions}`,
      Boolean(f.material) && `Material preference: ${f.material}`,
      Boolean(f.designRequired) && `Design required: ${f.designRequired}`,
      Boolean(f.installationRequired) && `Installation required: ${f.installationRequired}`,
      Boolean(f.deliveryLocation) && `Delivery location: ${f.deliveryLocation}`,
      Boolean(f.requiredDate) && `Required completion date: ${f.requiredDate}`,
      Boolean(f.budget) && `Estimated budget: ${f.budget}`,
    ]),
    Boolean(f.description) && section(["*Project Details*", f.description]),
    `Preferred contact method: ${f.contactMethod}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(waLink(buildMessage(form)), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center sm:p-14">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-leaf-light text-leaf-dark">
          <CheckCircle2 className="size-8" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-bold text-ink">
          Your request is on its way
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-soft">
          Thank you for contacting Fullmark Solutions. Your request has been prepared in WhatsApp —
          simply press send in the chat, and our team will contact you after reviewing the project
          details.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="mt-8 rounded-full border-2 border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* Client information */}
      <fieldset className="rounded-3xl border border-line bg-white p-7 sm:p-9">
        <legend className="px-3 font-display text-lg font-bold text-ink">
          Client Information
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="fullName" required>
            <input
              id="fullName"
              required
              value={form.fullName}
              onChange={set("fullName")}
              placeholder="Your full name"
              autoComplete="name"
              className={inputClasses}
            />
          </Field>
          <Field label="Company or organization" htmlFor="company">
            <input
              id="company"
              value={form.company}
              onChange={set("company")}
              placeholder="Company name"
              autoComplete="organization"
              className={inputClasses}
            />
          </Field>
          <Field label="Phone / WhatsApp number" htmlFor="phone" required>
            <input
              id="phone"
              required
              type="tel"
              value={form.phone}
              onChange={set("phone")}
              placeholder="+255 ..."
              autoComplete="tel"
              className={inputClasses}
            />
          </Field>
          <Field label="Email address" htmlFor="email">
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={set("email")}
              placeholder="you@company.co.tz"
              autoComplete="email"
              className={inputClasses}
            />
          </Field>
          <Field label="Your location" htmlFor="location" className="sm:col-span-2">
            <input
              id="location"
              value={form.location}
              onChange={set("location")}
              placeholder="City / region"
              className={inputClasses}
            />
          </Field>
        </div>
      </fieldset>

      {/* Service information */}
      <fieldset className="rounded-3xl border border-line bg-white p-7 sm:p-9">
        <legend className="px-3 font-display text-lg font-bold text-ink">
          Service Information
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Service category" htmlFor="serviceCategory" required>
            <select
              id="serviceCategory"
              required
              value={form.serviceCategory}
              onChange={set("serviceCategory")}
              className={inputClasses}
            >
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </Field>
          <Field label="Product or service required" htmlFor="productRequired" required>
            <input
              id="productRequired"
              required
              value={form.productRequired}
              onChange={set("productRequired")}
              placeholder="e.g. 500 branded T-shirts"
              className={inputClasses}
            />
          </Field>
          <Field label="Required quantity" htmlFor="quantity">
            <input
              id="quantity"
              value={form.quantity}
              onChange={set("quantity")}
              placeholder="e.g. 500 pieces"
              className={inputClasses}
            />
          </Field>
          <Field label="Estimated dimensions" htmlFor="dimensions">
            <input
              id="dimensions"
              value={form.dimensions}
              onChange={set("dimensions")}
              placeholder="e.g. 3m × 6m, A4"
              className={inputClasses}
            />
          </Field>
          <Field label="Material preference" htmlFor="material">
            <input
              id="material"
              value={form.material}
              onChange={set("material")}
              placeholder="e.g. vinyl, cotton, PVC"
              className={inputClasses}
            />
          </Field>
          <Field label="Delivery location" htmlFor="deliveryLocation">
            <input
              id="deliveryLocation"
              value={form.deliveryLocation}
              onChange={set("deliveryLocation")}
              placeholder="Where should we deliver or install?"
              className={inputClasses}
            />
          </Field>
          <Field label="Design required?" htmlFor="designRequired">
            <select
              id="designRequired"
              value={form.designRequired}
              onChange={set("designRequired")}
              className={inputClasses}
            >
              <option value="">Select an option</option>
              <option>Yes — design the artwork for me</option>
              <option>No — I have print-ready artwork</option>
            </select>
          </Field>
          <Field label="Installation required?" htmlFor="installationRequired">
            <select
              id="installationRequired"
              value={form.installationRequired}
              onChange={set("installationRequired")}
              className={inputClasses}
            >
              <option value="">Select an option</option>
              <option>Yes</option>
              <option>No</option>
              <option>Not sure yet</option>
            </select>
          </Field>
          <Field label="Required completion date" htmlFor="requiredDate">
            <input
              id="requiredDate"
              type="date"
              value={form.requiredDate}
              onChange={set("requiredDate")}
              className={inputClasses}
            />
          </Field>
          <Field label="Estimated budget (TZS)" htmlFor="budget">
            <input
              id="budget"
              value={form.budget}
              onChange={set("budget")}
              placeholder="Optional"
              className={inputClasses}
            />
          </Field>
        </div>
      </fieldset>

      {/* Project details */}
      <fieldset className="rounded-3xl border border-line bg-white p-7 sm:p-9">
        <legend className="px-3 font-display text-lg font-bold text-ink">Project Details</legend>
        <Field label="Project description" htmlFor="description">
          <textarea
            id="description"
            rows={5}
            value={form.description}
            onChange={set("description")}
            placeholder="Tell us about your project — goals, branding assets you already have, and anything else that will help us prepare an accurate quotation."
            className={inputClasses}
          />
        </Field>
        <p className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm text-ink-soft">
          Have a logo, artwork or reference images? You can attach them directly in the WhatsApp
          chat after submitting this form.
        </p>
        <div className="mt-6">
          <p className="text-sm font-semibold text-ink">Preferred contact method</p>
          <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label="Preferred contact method">
            {["WhatsApp", "Phone", "Email"].map((method) => (
              <label
                key={method}
                className={`cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                  form.contactMethod === method
                    ? "border-brand bg-brand text-white"
                    : "border-line bg-white text-ink-soft hover:border-brand/50"
                }`}
              >
                <input
                  type="radio"
                  name="contactMethod"
                  value={method}
                  checked={form.contactMethod === method}
                  onChange={set("contactMethod")}
                  className="sr-only"
                />
                {method}
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      {/* Consent + submit */}
      <div className="space-y-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
          <input type="checkbox" required className="mt-1 size-4 accent-[#0dbac1]" />
          I agree that Fullmark Solutions may contact me regarding this quotation request.
        </label>
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand px-8 py-4 font-semibold text-white transition-all hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/25 sm:w-auto"
        >
          <Image src="/whatsapp.png" alt="" width={20} height={20} className="size-5" />
          Submit Quote Request via WhatsApp
          <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className="text-xs text-ink-soft">
          Submitting opens WhatsApp with your request pre-filled — press send in the chat to
          deliver it to our team.
        </p>
      </div>
    </form>
  );
}
