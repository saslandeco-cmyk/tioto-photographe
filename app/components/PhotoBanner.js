import Image from "next/image";
import styles from "./PhotoBanner.module.css";

export default function PhotoBanner({ caption = "" }) {
  return (
    <section className={styles.section}>
      <Image
        src="/images/couloir.avif"
        alt="Les mariés se tiennent la main en souriant, dans un couloir de cinéma vintage"
        fill
        quality={65}
        sizes="100vw"
        className={styles.photo}
      />
      {caption && <span className={styles.caption}>{caption}</span>}
    </section>
  );
}
