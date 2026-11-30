import Image from "next/image";
import styles from "./Gallery.module.css";

const SHOTS = [
  {
    src: "/images/photographe-mariage-bordeaux.jpg",
    label: "Saint-Émilion, 33",
    alt: "Photographe de mariage en Gironde — jeunes mariés sur un pont à Saint-Émilion",
    tall: true,
  },
  {
    src: "/images/photographe-mariage-landes.jpg",
    label: "Hossegor, 40",
    alt: "Photographe de mariage dans les Landes — mariés au coucher du soleil à Hossegor",
    tall: false,
  },
  {
    src: "/images/photographe-mariage-landes-bordeaux-pays-basque.jpg",
    label: "Biarritz, 64",
    alt: "Photographe de mariage au Pays Basque — moment complice des mariés à Biarritz",
    tall: false,
  },
  {
    src: "/images/photographe-mariage-bordeaux2.jpg",
    label: "Arcachon, 33",
    alt: "Photographe de mariage en Gironde — mariée au voile envolé sur le bassin d'Arcachon",
    tall: false,
  },
  {
    src: "/images/photographe-mariage-landes1.jpg",
    label: "Mimizan, 40",
    alt: "Photographe de mariage dans les Landes — mariés complices à Mimizan",
    tall: true,
  },
  {
    src: "/images/photographe-mariage1.jpg",
    label: "Espelette, 64",
    alt: "Photographe de mariage au Pays Basque — soirée entre amies à Espelette",
    tall: false,
  },
];

export default function Gallery() {
  return (
    <section id="galerie" className={styles.section}>
      <div className="wrap">
        <div className={styles.head}>
          <div>
            <span className="eyebrow">Galerie</span>
            <h2 className="section-heading">
              Des vrais mariages, <em>pas des poses.</em>
            </h2>
          </div>
          <p className={styles.note}>
            Extraits de reportages récents. Galerie complète et albums envoyés
            sur demande.
          </p>
        </div>

        <div className={styles.grid}>
          {SHOTS.map((s, i) => (
            <figure
              key={s.label}
              className={`${styles.tile} ${s.tall ? styles.tall : ""}`}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 800px) 50vw, 320px"
                className={styles.img}
              />
              <figcaption>{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
