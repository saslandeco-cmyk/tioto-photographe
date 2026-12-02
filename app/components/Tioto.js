import Image from "next/image";
import styles from "./Tioto.module.css";

export default function Tioto({
  title = "Tioto, c'est qui ?",
  leftP1 = "Je m'appelle Thomas, je suis le papa de la petite Nina née en 2021.",
  leftP2 = "Il a été important pour moi de recentrer ma vie sur les personnes qui me sont chères après sa naissance difficile.",
  leftP3 = "J'ai donc décidé de mettre ma carrière d'artisan photographe / vidéaste en avant afin de pouvoir concilier travail et vie personnelle.",
  leftP4 = "En 2022, nous avons déménagé au Pays Basque. Ce changement nous a permis de travailler et d'élever notre fille dans une région que nous affectionnons tous les deux.",
  rightP1 = "Doté d'un humour « de papa » selon ma femme, vous pourrez compter sur moi pour vous mettre à l'aise pendant les préparatifs ainsi que la séance couple.",
  rightP2 = "Je souhaite mettre à l'honneur votre amour, votre histoire avant tout !",
  rightP3 = "Je veux de l'authentique et du spontané, mais ne vous inquiétez pas, je serai là pour vous guider.",
}) {
  return (
    <section id="tioto" className={styles.section}>
      <Image
        src="/images/tioto.avif"
        alt="Le photographe, verre à la main, dans une baignoire vintage en marbre"
        fill
        quality={65}
        sizes="100vw"
        className={styles.photo}
      />
      <div className={styles.scrim} />

      <div className={`wrap ${styles.content}`}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.columns}>
          <div className={styles.left}>
            <p>{leftP1}</p>
            <p>{leftP2}</p>
            <p>{leftP3}</p>
            <p>{leftP4}</p>
          </div>

          <div className={styles.right}>
            <p>{rightP1}</p>
            <p>{rightP2}</p>
            <p>{rightP3}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
