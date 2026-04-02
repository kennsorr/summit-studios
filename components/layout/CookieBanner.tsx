"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setVisible(true), 1500);
        return () => clearTimeout(t);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  function manage() {
    try {
      localStorage.setItem(STORAGE_KEY, "managed");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  return (
    <div className={`cookie-banner${visible ? " active" : ""}`} id="cookieBanner">
      <div className="cookie-banner__inner">
        <p className="cookie-banner__text">
          We use cookies to enhance your experience. By continuing to visit this site
          you agree to our use of cookies.{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>
        </p>
        <div className="cookie-banner__actions">
          <button
            type="button"
            className="btn btn--primary btn--sm"
            id="acceptCookies"
            onClick={accept}
          >
            Accept All
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            id="manageCookies"
            onClick={manage}
          >
            Manage Preferences
          </button>
        </div>
      </div>
    </div>
  );
}
