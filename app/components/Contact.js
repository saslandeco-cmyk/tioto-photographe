"use client";

import { useState } from "react";
import Script from "next/script";
import styles from "./Contact.module.css";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

function getRecaptchaToken() {
  return new Promise((resolve, reject) => {
    if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) {
      resolve("");
      return;
    }
    window.grecaptcha.ready(() => {
      window.grecaptcha
        .execute(RECAPTCHA_SITE_KEY, { action: "contact" })
        .then(resolve)
        .catch(reject);
    });
  });
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = event.currentTarget;

    let recaptchaToken = "";
    try {
      recaptchaToken = await getRecaptchaToken();
    } catch {
      setStatus("error");
      setErrorMsg("Vérification anti-robot indisponible. Réessayez.");
      return;
    }

    const payload = {
      names: form.names.value,
      date: form.date.value,
      place: form.place.value,
      message: form.message.value,
      website: form.website.value, // honeypot
      recaptchaToken,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error ?? "Une erreur est survenue.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Impossible d'envoyer la demande. Vérifiez votre connexion.");
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        <div>
          <span className="eyebrow" style={{ color: "var(--cream)" }}>
            Contact
          </span>
          <p className={styles.p}>
            Dites-m&rsquo;en un peu plus sur votre mariage &mdash; date, lieu, ambiance
            envisagée &mdash; et je reviens vers vous sous 48h avec les disponibilités
            et un devis.
          </p>

          <dl className={styles.infos}>
            <div>
              <dt>Email</dt>
              <dd>contact@tioto.fr</dd>
            </div>
            <div>
              <dt>Téléphone</dt>
              <dd>07.83.87.36.25</dd>
            </div>
            <div>
              <dt>Zone</dt>
              <dd>Gironde · Landes · Pays Basque</dd>
            </div>
          </dl>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <label>
              <span>Prénoms</span>
              <input type="text" name="names" placeholder="Manon &amp; Thibault" required />
            </label>
            <label>
              <span>Date du mariage</span>
              <input type="date" name="date" />
            </label>
          </div>
          <label>
            <span>Lieu envisagé</span>
            <input type="text" name="place" placeholder="Château, plage, mairie..." />
          </label>
          <label>
            <span>Votre message</span>
            <textarea name="message" rows={4} placeholder="Parlez-moi de vous, de votre journée, de son ambiance..." />
          </label>

          {/* Honeypot : invisible pour un humain, souvent rempli par les robots. */}
          <input
            type="text"
            name="website"
            autoComplete="off"
            tabIndex={-1}
            aria-hidden="true"
            className={styles.honeypot}
          />

          {RECAPTCHA_SITE_KEY && (
            <Script
              src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
              strategy="afterInteractive"
            />
          )}

          <button type="submit" className="btn btn-red" disabled={status === "sending"}>
            {status === "sending" ? "Envoi..." : "Envoyer la demande"}
          </button>

          {status === "success" && (
            <p className={styles.success}>
              Merci, votre demande a bien été envoyée ! Je vais vous contacter rapidement.
            </p>
          )}
          {status === "error" && <p className={styles.error}>{errorMsg}</p>}

          <p className={styles.recaptchaNotice}>
            Ce site est protégé par reCAPTCHA et les{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
              règles de confidentialité
            </a>{" "}
            et{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">
              conditions d&rsquo;utilisation
            </a>{" "}
            de Google s&rsquo;appliquent.
          </p>
        </form>
      </div>
    </section>
  );
}
