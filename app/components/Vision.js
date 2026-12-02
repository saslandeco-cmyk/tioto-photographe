import Image from "next/image";
import styles from "./Vision.module.css";

export default function Vision({
  title = "Vision",
  p1 = "C'est l'union de deux âmes, la promesse d'un avenir à deux, mais aussi une explosion de joie à partager avec ceux que vous aimez.",
  p2 = "C'est pourquoi ma vision, « Fiesta Del Amore », se concentre sur ces deux piliers essentiels : l'émotion brute, les larmes de bonheur et les regards échangés qui scellent votre amour. Mais c'est aussi la fête, le lâcher-prise, les rires entre amis, les pas de danse endiablés. Car c'est cette combinaison unique qui fait la magie de votre journée.",
  p3Before = "Mon objectif est de vous offrir un ",
  p3Highlight = "SOUVENIR",
  p3After = " qui ne se contente pas de raconter votre histoire, mais qui vous fasse revivre chaque émotion ! Du « oui » le plus solennel au dernier pas de danse. Préparez-vous à rire, à pleurer, et à vous émerveiller en redécouvrant la parfaite harmonie entre votre amour et la fête que vous avez créée.",
  cardBottom,
}) {
  return (
    <section id="vision" className={styles.vision}>
      <div className={styles.bg}>
        <div className={styles.whitePanel} />
        <div className={styles.photoPanel}>
          <Image
            src="/images/vision.avif"
            alt="Invités et mariés dansant et riant pendant la fête, lunettes en forme de cœur"
            fill
            quality={65}
            sizes="(max-width: 900px) 100vw, 81vw"
            className={styles.photo}
          />
        </div>
      </div>

      <h2 className={styles.title}>{title}</h2>

      <div
        className={styles.card}
        style={cardBottom ? { bottom: cardBottom } : undefined}
      >
        <p>{p1}</p>
        <p>{p2}</p>
        <p>
          {p3Before}<strong>{p3Highlight}</strong>{p3After}
        </p>
      </div>
    </section>
  );
}
