import Image from "next/image";
import styles from "./WhyPhotographer.module.css";

export default function WhyPhotographer({
  titleLine1 = "Pourquoi investir",
  titleLine2 = "dans un",
  titleLine3 = "photographe ?",
  p1Before = "Votre mariage est une journée unique, magique, qui va filer à toute allure. Une fois la fête finie, que vous restera-t-il ? Les ",
  p1Highlight = "souvenirs s'estompent, mais vos photos, elles, restent pour toujours !",
  p2 = "C'est là que j'interviens. Choisir un bon photographe, c'est s'offrir la garantie de revivre chaque éclat de rire, chaque larme de joie et chaque regard complice avec la même intensité.",
  p3 = "Mon rôle est de capturer la spontanéité et la magie de votre amour sans que vous n'ayez à vous soucier de rien. Ensemble, créons le premier trésor de votre nouvelle vie de mariés ! !",
  quoteLine1 = "La photo de mariage c'est plus",
  quoteLine2 = "qu'un simple clic !",
}) {
  return (
    <section id="pourquoi" className={styles.section}>
      <div className={styles.photoCol}>
        <Image
          src="/images/why-couple.avif"
          alt="Les mariés main dans la main, bras levés, au coucher du soleil"
          fill
          quality={65}
          sizes="(max-width: 900px) 100vw, 42vw"
          className={styles.photo}
        />
        <h2 className={styles.title}>
          {titleLine1}
          <br />
          {titleLine2}
          <br />
          {titleLine3}
        </h2>
      </div>

      <div className={styles.contentCol}>
        <div className={styles.topRow}>
          <div className={styles.bridePhoto}>
            <Image
              src="/images/why-bride.avif"
              alt="Portrait de la mariée sous son voile, lumière de fin de journée"
              fill
              quality={65}
              sizes="(max-width: 900px) 60vw, 260px"
              className={styles.photo}
            />
          </div>

          <div className={styles.paragraph}>
            <p>
              {p1Before}
              <mark className={styles.highlight}>{p1Highlight}</mark>
            </p>
            <p>{p2}</p>
            <p>{p3}</p>
          </div>
        </div>

        <h3 className={styles.quote}>
          {quoteLine1}
          <br />
          {quoteLine2}
        </h3>
      </div>
    </section>
  );
}
