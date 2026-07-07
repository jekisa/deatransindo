// components/Feature.js
import styles from './Feature.module.css';

export default function Feature({ icon, image, title, description }) {
  return (
    <div className={styles.feature}>
      <div className={styles.iconWrap}>
        {icon ? (
          <div className={styles.iconInner}>{icon}</div>
        ) : image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={image}
            alt={`${title} - Deatransindo logistics advantage`}
            className={styles.featureImage}
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>
      <div className={styles.content}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}
