"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import styles from "./CookieConsent.module.css";

const STORAGE_KEY = "cookie-consent";

export default function CookieConsent({ gaId }) {
  const [consent, setConsent] = useState(null); // null = pas encore vérifié (évite tout flash)

  useEffect(() => {
    setConsent(localStorage.getItem(STORAGE_KEY) ?? "pending");

    const reopen = () => setConsent("pending");
    window.addEventListener("open-cookie-settings", reopen);
    return () => window.removeEventListener("open-cookie-settings", reopen);
  }, []);

  function choose(value) {
    localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  }

  return (
    <>
      {consent === "accepted" && <GoogleAnalytics gaId={gaId} />}

      {consent === "pending" && (
        <div className={styles.banner} role="dialog" aria-label="Gestion des cookies">
          <p className={styles.text}>
            Ce site utilise des cookies de mesure d&rsquo;audience (Google Analytics) pour
            comprendre comment il est utilisé. Vous pouvez les accepter ou les refuser
            librement&nbsp;: votre choix n&rsquo;affecte en rien votre navigation.
          </p>
          <div className={styles.actions}>
            <button type="button" className="btn btn-light" onClick={() => choose("refused")}>
              Refuser
            </button>
            <button type="button" className="btn btn-red" onClick={() => choose("accepted")}>
              Accepter
            </button>
          </div>
        </div>
      )}
    </>
  );
}
