"use client";

import { useState } from "react";
import Script from "next/script";
import styles from "./Contact.module.css";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const RECAPTCHA_SRC = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;

let recaptchaLoadPromise = null;

// Charge le script reCAPTCHA à la demande (il est normalement déjà en cours
// de chargement en arrière-plan via <Script strategy="lazyOnload">) : si
// l'utilisateur soumet le formulaire avant que ce chargement différé soit
// terminé, on l'injecte immédiatement pour ne jamais bloquer l'envoi.
function loadRecaptchaScript() {
  if (window.grecaptcha) return Promise.resolve();
  if (recaptchaLoadPromise) return recaptchaLoadPromise;

  recaptchaLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${RECAPTCHA_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", resolve);
      existing.addEventListener("error", reject);
      return;
    }
    const script = document.createElement("script");
    script.src = RECAPTCHA_SRC;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return recaptchaLoadPromise;
}

async function getRecaptchaToken() {
  if (!RECAPTCHA_SITE_KEY) return "";
  await loadRecaptchaScript();

  return new Promise((resolve, reject) => {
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

          {/* lazyOnload : le script Google n'est chargé qu'une fois la page
              posée (idle), pour ne pas concurrencer le premier rendu sur
              mobile. getRecaptchaToken() l'injecte immédiatement à la place
              si l'utilisateur soumet avant la fin de ce chargement différé. */}
          {RECAPTCHA_SITE_KEY && <Script src={RECAPTCHA_SRC} strategy="lazyOnload" />}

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
