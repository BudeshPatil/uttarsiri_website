"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { submitContactForm } from "@/services/public.service";
import type { ContactFormData } from "@/types";
import styles from "@/app/(site)/contact/ContactPage.module.css";

// Keep these lists together so the contact options are straightforward to update.
export const SERVICE_OPTIONS = [
  "Website Development",
  "eCommerce Website",
  "UI/UX Design",
  "Web Application",
  "Website Redesign",
  "Website Maintenance",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Not decided yet",
  "Under ₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "Above ₹1,00,000",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within one month",
  "Within two to three months",
  "Flexible timeline",
] as const;

type FormValues = ContactFormData & {
  company: string;
  budget: string;
  timeline: string;
  website: string;
};

type Props = { initialService?: string };

function mapInitialService(service?: string) {
  if (!service) return "";
  const normalized = service.toLowerCase();
  if (normalized.includes("e-commerce") || normalized.includes("ecommerce")) return "eCommerce Website";
  if (normalized.includes("ui/ux")) return "UI/UX Design";
  if (normalized.includes("maintenance")) return "Website Maintenance";
  if (normalized.includes("website") || normalized.includes("web design")) return "Website Development";
  if (normalized.includes("application")) return "Web Application";
  return SERVICE_OPTIONS.includes(service as (typeof SERVICE_OPTIONS)[number]) ? service : "Other";
}

export default function ContactInquiryForm({ initialService }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    defaultValues: { service_interest: mapInitialService(initialService) },
    mode: "onBlur",
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitError("");
    // Bots tend to fill every field; people never see this one.
    if (values.website) {
      setSubmitted(true);
      return;
    }
    const optionalDetails = [
      values.company.trim() && `Company: ${values.company.trim()}`,
      values.budget && `Estimated budget: ${values.budget}`,
      values.timeline && `Project timeline: ${values.timeline}`,
    ].filter(Boolean);
    const message = [
      values.message?.trim() || "",
      optionalDetails.length ? `\n\nAdditional project details\n${optionalDetails.join("\n")}` : "",
    ].join("");
    const submission: ContactFormData = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone?.trim() || "",
      service_interest: values.service_interest,
      message,
      source: "contact-page",
    };

    try {
      await submitContactForm(submission);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not submit your enquiry. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className={styles.successMessage} role="status" aria-live="polite">
        <CheckCircle2 size={34} strokeWidth={1.4} aria-hidden="true" />
        <h3>Thank you for reaching out.</h3>
        <p>Your project enquiry has been received. We&apos;ll be in touch using the details you provided.</p>
        <button type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {submitError && <p className={styles.formError} role="alert">{submitError} Your answers are still here so you can try again.</p>}

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="contact-name">Full name <span aria-hidden="true">*</span></label>
          <input id="contact-name" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} {...register("name", { required: "Please enter your name.", minLength: { value: 2, message: "Please enter at least two characters." } })} />
          {errors.name && <p className={styles.fieldError} id="contact-name-error">{errors.name.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
          <input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} {...register("email", { required: "Please enter your email address.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." } })} />
          {errors.email && <p className={styles.fieldError} id="contact-email-error">{errors.email.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-phone">Phone number <span className={styles.optional}>(optional)</span></label>
          <input id="contact-phone" type="tel" autoComplete="tel" placeholder="Your phone number" aria-invalid={Boolean(errors.phone)} {...register("phone", { maxLength: { value: 30, message: "Please enter a shorter phone number." } })} />
          {errors.phone && <p className={styles.fieldError}>{errors.phone.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-company">Company name <span className={styles.optional}>(optional)</span></label>
          <input id="contact-company" autoComplete="organization" placeholder="Your company" {...register("company")} />
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-service">Service required <span aria-hidden="true">*</span></label>
          <select id="contact-service" defaultValue={mapInitialService(initialService)} aria-invalid={Boolean(errors.service_interest)} aria-describedby={errors.service_interest ? "contact-service-error" : undefined} {...register("service_interest", { required: "Please choose a service." })}>
            <option value="" disabled>Select a service</option>
            {SERVICE_OPTIONS.map((option) => <option value={option} key={option}>{option}</option>)}
          </select>
          {errors.service_interest && <p className={styles.fieldError} id="contact-service-error">{errors.service_interest.message}</p>}
        </div>
        <div className={styles.field}>
          <label htmlFor="contact-budget">Estimated budget <span className={styles.optional}>(optional)</span></label>
          <select id="contact-budget" defaultValue="" {...register("budget")}>
            <option value="">Choose a range</option>
            {BUDGET_OPTIONS.map((option) => <option value={option} key={option}>{option}</option>)}
          </select>
        </div>
        <div className={`${styles.field} ${styles.fullField}`}>
          <label htmlFor="contact-timeline">Project timeline <span className={styles.optional}>(optional)</span></label>
          <select id="contact-timeline" defaultValue="" {...register("timeline")}>
            <option value="">Choose a timeline</option>
            {TIMELINE_OPTIONS.map((option) => <option value={option} key={option}>{option}</option>)}
          </select>
        </div>
        <div className={`${styles.field} ${styles.fullField}`}>
          <label htmlFor="contact-message">Project details <span aria-hidden="true">*</span></label>
          <textarea id="contact-message" rows={5} placeholder="What are you hoping to create? Tell us about your goals, features, or any questions you have." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} {...register("message", { required: "Please share a few details about your project.", minLength: { value: 10, message: "Please add a little more detail (at least 10 characters)." } })} />
          {errors.message && <p className={styles.fieldError} id="contact-message-error">{errors.message.message}</p>}
        </div>
      </div>

      <div className={styles.formSubmit}>
        <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
        <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
          {isSubmitting ? <><LoaderCircle className={styles.spinner} size={16} aria-hidden="true" /> Sending enquiry…</> : <>Send project enquiry <ArrowUpRight size={16} aria-hidden="true" /></>}
        </button>
      </div>
    </form>
  );
}
