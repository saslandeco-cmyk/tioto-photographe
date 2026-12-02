import Image from "next/image";
import styles from "./Pricing.module.css";

export default function Pricing({
  title = "Un photographe de mariage ça coûte combien ?",
  p1 = "Avant tout, derrière chaque photo se cache un parcours. J'ai ainsi suivi une formation au Canada, complétée par plusieurs formations en ligne spécialisées en photographie de mariage. C'est cet investissement personnel et ma personnalité qui font toute la différence dans la qualité du rendu final.",
  p2 = "Il y a ensuite le matériel. Boîtiers professionnels, objectifs, flash, stockage sécurisé. L'équipement représente plusieurs milliers d'euros, régulièrement renouvelé pour vous garantir le meilleur résultat.",
  p3 = "Enfin, votre journée ne se résume pas au jour J. En effet, chaque mariage représente en moyenne 12 à 14 heures sur place, auxquelles s'ajoutent de longues heures de post-production : sélection, retouche et livraison soignée de chaque image. C'est pourquoi le tarif d'un photographe professionnel reflète bien plus qu'une simple présence ! Il reflète une expertise, une passion et un engagement total envers votre histoire.",
}) {
  return (
    <section id="tarifs" className={styles.section}>
      <div className="wrap">
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.grid}>
          <div className={styles.photo}>
            <Image
              src="/images/prix-left.avif"
              alt="La mariée souriante, voile porté par le vent, sur une terrasse"
              fill
              quality={65}
              sizes="(max-width: 900px) 100vw, 26vw"
              className={styles.img}
            />
          </div>

          <div className={styles.text}>
            <p>{p1}</p>
            <p>{p2}</p>
            <p>{p3}</p>
          </div>

          <div className={styles.photo}>
            <Image
              src="/images/prix-right.avif"
              alt="Les mariés front contre front, souriants, le jour du mariage"
              fill
              quality={65}
              sizes="(max-width: 900px) 100vw, 26vw"
              className={styles.img}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
