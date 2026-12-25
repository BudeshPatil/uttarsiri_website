"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import { safeNext } from "@/lib/format";
import { sendRegistrationOtp } from "@/services/auth.service";
import BrandLogo from "@/components/brand/BrandLogo";
import { Alert, Field } from "@/components/shop/account/FormField";
import SocialLoginButtons from "@/components/shop/auth/SocialLoginButtons";
import PolicyNotice from "@/components/shop/PolicyNotice";
import { isValidIndianMobile, normalizeIndianPhone } from "@/lib/phone";
import type { PreferredLanguage } from "@/types/customer";
import styles from "./register.module.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OTP_RE = /^\d{6}$/;
const ALREADY_RE = /already registered|already exists|already exist/i;

type Errors = Partial<Record<"name" | "email" | "phone" | "password" | "confirm" | "otp", string>>;
type Step = "details" | "otp";

function RegisterForm() {
  const { locale, dict } = useLocaleDict();
  const router = useRouter();
  const search = useSearchParams();
  const { register, isAuthenticated, authLoading } = useAuth();
  const next = safeNext(search.get("next"), `/${locale}/account`);

  const [step, setStep] = useState<Step>("details");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
    language: locale as PreferredLanguage,
    otp: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const loginHref = `/${locale}/login${search.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`;

  useEffect(() => {
    if (!authLoading && isAuthenticated && !submitting) router.replace(next);
  }, [authLoading, isAuthenticated, submitting, next, router]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = window.setTimeout(() => setResendIn((v) => v - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendIn]);

  const set = (key: keyof typeof form) => (value: string) => {
    if (key === "phone") {
      setForm((prev) => ({ ...prev, phone: normalizeIndianPhone(value) }));
      setAlreadyRegistered(false);
      return;
    }
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key === "email") setAlreadyRegistered(false);
  };

  const validateDetails = () => {
    const nextErrors: Errors = {};
    const phone = normalizeIndianPhone(form.phone);
    if (!form.name.trim()) nextErrors.name = dict.auth.required;
    if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = dict.auth.invalidEmail;
    if (!isValidIndianMobile(phone)) nextErrors.phone = dict.auth.invalidPhone;
    if (form.password.length < 8) nextErrors.password = dict.auth.passwordMin;
    if (form.confirm !== form.password) nextErrors.confirm = dict.auth.passwordMismatch;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const requestOtp = async () => {
    setFormError("");
    setAlreadyRegistered(false);
    if (!validateDetails()) return;
    setSubmitting(true);
    try {
      await sendRegistrationOtp({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: normalizeIndianPhone(form.phone),
      });
      setForm((prev) => ({ ...prev, otp: "" }));
      setStep("otp");
      setResendIn(45);
    } catch (error) {
      const message = error instanceof Error ? error.message : dict.common.error;
      setFormError(message);
      if (ALREADY_RE.test(message)) setAlreadyRegistered(true);
    } finally {
      setSubmitting(false);
    }
  };

  const onSubmitDetails = async (event: FormEvent) => {
    event.preventDefault();
    await requestOtp();
  };

  const onSubmitOtp = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Errors = {};
    if (!OTP_RE.test(form.otp.trim())) nextErrors.otp = dict.auth.invalidOtp;
    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: normalizeIndianPhone(form.phone),
        password: form.password,
        preferred_language: form.language,
        otp: form.otp.trim(),
      });
      router.replace(next);
    } catch (error) {
      const message = error instanceof Error ? error.message : dict.common.error;
      setFormError(message);
      if (ALREADY_RE.test(message)) {
        setAlreadyRegistered(true);
        setStep("details");
      }
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.art} aria-hidden />
      <div className={styles.shell}>
        <div className={styles.panel}>
          <div className={styles.brand}>
            <BrandLogo href={`/${locale}`} tone="dark" height={40} />
          </div>

          <div className={styles.steps} aria-label="Registration steps">
            <span className={styles.step} data-active={step === "details"} data-done={step === "otp"}>
              <span className={styles.stepIndex}>1</span>
              {dict.auth.registerStepDetails}
            </span>
            <span className={styles.stepRail} data-active={step === "otp"} />
            <span className={styles.step} data-active={step === "otp"}>
              <span className={styles.stepIndex}>2</span>
              {dict.auth.registerStepVerify}
            </span>
          </div>

          {step === "details" ? (
            <>
              <h1 className={styles.title}>{dict.auth.registerTitle}</h1>
              <p className={styles.subtitle}>{dict.auth.registerSubtitle}</p>

              <form onSubmit={onSubmitDetails} noValidate className={styles.form}>
                {formError ? <Alert>{formError}</Alert> : null}
                {alreadyRegistered ? (
                  <div className={styles.alreadyBox}>
                    <p className={styles.alreadyTitle}>{dict.auth.alreadyRegisteredTitle}</p>
                    <p className={styles.alreadyBody}>{dict.auth.alreadyRegisteredBody}</p>
                    <Link href={loginHref} className={styles.primaryBtn}>
                      {dict.auth.goToLogin}
                    </Link>
                  </div>
                ) : null}
                <Field
                  label={dict.auth.name}
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => set("name")(e.target.value)}
                  error={errors.name}
                />
                <Field
                  label={dict.auth.email}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => set("email")(e.target.value)}
                  error={errors.email}
                />
                <div className={styles.field}>
                  <label htmlFor="field-phone" className={styles.label}>
                    {dict.auth.phone}
                  </label>
                  <div className={`${styles.phoneField} ${errors.phone ? styles.phoneFieldError : ""}`}>
                    <span className={styles.phonePrefix}>+91</span>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      value={form.phone}
                      onChange={(e) => set("phone")(e.target.value)}
                      aria-invalid={errors.phone ? true : undefined}
                      className={styles.phoneInput}
                    />
                  </div>
                  <p className={styles.hintText}>{dict.auth.phoneHint}</p>
                  {errors.phone ? <p className={styles.error}>{errors.phone}</p> : null}
                </div>
                <div className={styles.field}>
                  <label htmlFor="field-language" className={styles.label}>
                    {dict.auth.preferredLanguage}
                  </label>
                  <div className={styles.selectWrap}>
                    <select
                      id="field-language"
                      value={form.language}
                      onChange={(e) => set("language")(e.target.value)}
                      className={styles.select}
                    >
                      <option value="en">{dict.auth.langEn}</option>
                      <option value="kn">{dict.auth.langKn}</option>
                      <option value="hi">{dict.auth.langHi}</option>
                    </select>
                    <span className={styles.selectChevron} aria-hidden />
                  </div>
                </div>
                <Field
                  label={dict.auth.password}
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => set("password")(e.target.value)}
                  error={errors.password}
                />
                <Field
                  label={dict.auth.confirmPassword}
                  name="confirm"
                  type="password"
                  autoComplete="new-password"
                  value={form.confirm}
                  onChange={(e) => set("confirm")(e.target.value)}
                  error={errors.confirm}
                />
                <button type="submit" disabled={submitting} className={styles.primaryBtn}>
                  {submitting ? dict.auth.sendingOtp : dict.auth.continueToOtp}
                </button>
              </form>
              <SocialLoginButtons nextPath={next} />
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.backBtn}
                onClick={() => {
                  setStep("details");
                  setFormError("");
                  setErrors({});
                }}
              >
                <ArrowLeft className="h-4 w-4" />
                {dict.auth.changeEmail}
              </button>

              <div className={styles.otpHero}>
                <span className={styles.otpIcon}>
                  <Mail className="h-5 w-5" />
                </span>
                <h1 className={styles.title}>{dict.auth.otpTitle}</h1>
                <p className={styles.subtitle}>
                  {dict.auth.otpSubtitle}{" "}
                  <strong className={styles.emailStrong}>{form.email.trim()}</strong>
                </p>
              </div>

              <form onSubmit={onSubmitOtp} noValidate className={styles.form}>
                {formError ? <Alert>{formError}</Alert> : null}
                <div className={styles.field}>
                  <label htmlFor="field-otp" className={styles.label}>
                    {dict.auth.otpLabel}
                  </label>
                  <input
                    id="field-otp"
                    name="otp"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={form.otp}
                    onChange={(e) => set("otp")(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className={`${styles.otpInput} ${errors.otp ? styles.otpInputError : ""}`}
                    placeholder="••••••"
                    aria-invalid={errors.otp ? true : undefined}
                  />
                  {errors.otp ? <p className={styles.error}>{errors.otp}</p> : null}
                  <p className={styles.hint}>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {dict.auth.otpHint}
                  </p>
                </div>

                <button type="submit" disabled={submitting} className={styles.primaryBtn}>
                  {submitting ? dict.auth.creating : dict.auth.verifyAndCreate}
                </button>

                <div className={styles.resendRow}>
                  {resendIn > 0 ? (
                    <span>
                      {dict.auth.resendIn} {resendIn}s
                    </span>
                  ) : (
                    <button type="button" className={styles.linkBtn} disabled={submitting} onClick={requestOtp}>
                      {dict.auth.resendOtp}
                    </button>
                  )}
                </div>
              </form>
            </>
          )}

          <PolicyNotice
            locale={locale}
            lead={dict.auth.agreeLead}
            andLabel={dict.auth.agreeAnd}
            termsLabel={dict.footer.terms}
            privacyLabel={dict.footer.privacy}
            className={styles.policyNote}
            linkClassName={styles.inlineLink}
          />

          <p className={styles.footerNote}>
            {dict.auth.haveAccount}{" "}
            <Link href={loginHref} className={styles.inlineLink}>
              {dict.auth.login}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
