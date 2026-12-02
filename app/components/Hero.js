import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero({
  topTitle = "Le jour de votre vie",
  line1 = "Photographe de mariage",
  line2 = "à Bordeaux et en Gironde",
  imageAlt = "Un couple de mariés se tient la main et se regarde devant un mur enduit, en Gironde",
}) {
  return (
    <section id="top" className={styles.hero}>
      <Image
        src="/images/hero.avif"
        alt={imageAlt}
        fill
        priority
        quality={65}
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.scrim} />

      <p className={styles.topTitle}>{topTitle}</p>

      <div className={`wrap ${styles.content}`}>
        <div className={styles.bottomRow}>
          <h1 className={styles.tagline}>
            {line1}
            <br className={styles.br} /> {line2}
          </h1>
        </div>
      </div>

      <a href="#histoire" className={styles.scroll} aria-label="Défiler vers le contenu">
        <span />
      </a>
    </section>
  );
}
