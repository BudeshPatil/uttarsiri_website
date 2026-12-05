"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENT_DISMISS_KEY, HEADER_ANNOUNCEMENTS } from "@/constants/header";
import styles from "./ShopHeader.module.css";

export default function AnnouncementBar() {
  const announcement = HEADER_ANNOUNCEMENTS[0];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!announcement) return;
    try {
      const dismissed = localStorage.getItem(ANNOUNCEMENT_DISMISS_KEY);
      setVisible(dismissed !== announcement.id);
    } catch {
      setVisible(true);
    }
  }, [announcement]);

  if (!announcement || !visible) return null;

  return (
    <div className={styles.announceBar}>
      <div className={`new-container ${styles.announceInner}`}>
        <p className={styles.announceText}>{announcement.message}</p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          className={styles.announceClose}
          onClick={() => {
            try {
              localStorage.setItem(ANNOUNCEMENT_DISMISS_KEY, announcement.id);
            } catch {
              /* ignore */
            }
            setVisible(false);
          }}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
