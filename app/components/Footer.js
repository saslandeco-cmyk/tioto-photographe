"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Footer.module.css";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <Image
          src="/images/tioto-logo_1.svg"
          alt="L'Instant J"
          width={42}
          height={40}
          className={styles.logo}
        />
        <p className={styles.meta}>
          Photographe de mariage &mdash; Gironde, Landes &amp; Pays Basque
        </p>
        <nav className={styles.pageLinks} aria-label="Autres pages">
          {pathname !== "/" && (
            <Link href="/">Photographe mariage Bordeaux &amp; Gironde</Link>
          )}
          {pathname !== "/photographe-mariage-landes" && (
            <Link href="/photographe-mariage-landes">Photographe mariage Landes</Link>
          )}
        </nav>
        <p className={styles.copy}>© {new Date().getFullYear()} Tioto-photographe-mariage.fr Tous droits réservés.</p>
        <button
          type="button"
          className={styles.cookieLink}
          onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
        >
          Gérer les cookies
        </button>
      </div>
    </footer>
  );
}
