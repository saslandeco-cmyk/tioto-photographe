"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import styles from "./Contact.module.css";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  useEffect(() => {
    window.onTurnstileVerified = (token) => setTurnstileToken(token);
    return () => {
      delete window.onTurnstileVerified;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = event.currentTarget;
    const payload = {
      names: form.names.value,
      date: form.date.value,
      place: form.place.value,
      message: form.message.value,
      website: form.website.value, // honeypot
      turnstileToken,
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
      setTurnstileToken("");
      if (window.turnstile) window.turnstile.reset();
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

          {TURNSTILE_SITE_KEY && (
            <>
              <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                async
                defer
              />
              <div
                className="cf-turnstile"
                data-sitekey={TURNSTILE_SITE_KEY}
                data-callback="onTurnstileVerified"
              />
            </>
          )}

          <button type="submit" className="btn btn-red" disabled={status === "sending"}>
            {status === "sending" ? "Envoi..." : "Envoyer la demande"}
          </button>

          {status === "success" && (
            <p className={styles.success}>Merci, votre demande a bien été envoyée !</p>
          )}
          {status === "error" && <p className={styles.error}>{errorMsg}</p>}
        </form>
      </div>
    </section>
  );
}
