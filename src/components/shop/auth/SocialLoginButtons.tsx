"use client";

import { useState } from "react";
import { useLocaleDict } from "@/lib/i18n/useLocaleDict";
import styles from "./SocialLoginButtons.module.css";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5004/api";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path fill="#EA4335" d="M12 10.2v3.6h5.1c-.2 1.2-1.5 3.6-5.1 3.6-3.1 0-5.6-2.5-5.6-5.6S8.9 6.2 12 6.2c1.8 0 3 .7 3.7 1.4l2.5-2.4C16.7 3.7 14.6 2.8 12 2.8 6.9 2.8 2.8 6.9 2.8 12S6.9 21.2 12 21.2c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.7H12z" />
      <path fill="#34A853" d="M3.9 7.4 6.9 9.6C7.7 7.6 9.7 6.2 12 6.2c1.8 0 3 .7 3.7 1.4l2.5-2.4C16.7 3.7 14.6 2.8 12 2.8 8.4 2.8 5.3 4.8 3.9 7.4z" />
      <path fill="#4A90E2" d="M12 21.2c2.5 0 4.6-.8 6.1-2.2l-2.9-2.3c-.8.6-1.9 1-3.2 1-2.5 0-4.6-1.7-5.3-3.9l-3 2.3C5.2 19.1 8.3 21.2 12 21.2z" />
      <path fill="#FBBC05" d="M6.7 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8L3.9 7.4C3.3 8.8 3 10.3 3 12s.3 3.2.9 4.6l2.8-2.8z" />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path
        fill="#1877F2"
        d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07C2 17.1 5.66 21.24 10.44 22v-7.03H7.9v-2.9h2.54V9.84c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22C18.34 21.24 22 17.1 22 12.07z"
      />
    </svg>
  );
}

export default function SocialLoginButtons({ nextPath }: { nextPath: string }) {
  const { locale, dict } = useLocaleDict();
  const [busy, setBusy] = useState<"google" | "facebook" | null>(null);

  const start = (provider: "google" | "facebook") => {
    setBusy(provider);
    const params = new URLSearchParams({
      locale,
      next: nextPath,
    });
    window.location.assign(`${API_BASE}/auth/${provider}?${params.toString()}`);
  };

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        className={styles.btn}
        disabled={Boolean(busy)}
        onClick={() => start("google")}
      >
        <GoogleMark />
        {busy === "google" ? dict.auth.socialRedirecting : dict.auth.continueGoogle}
      </button>
      <button
        type="button"
        className={styles.btn}
        disabled={Boolean(busy)}
        onClick={() => start("facebook")}
      >
        <FacebookMark />
        {busy === "facebook" ? dict.auth.socialRedirecting : dict.auth.continueFacebook}
      </button>
    </div>
  );
}
