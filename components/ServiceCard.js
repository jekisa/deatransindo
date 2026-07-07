// components/ServiceCard.js
import styles from './ServiceCard.module.css';

export default function ServiceCard({ image, title, description, icon }) {
  return (
    <div className={styles.card}>
      {image && (
        <div className={styles.imageWrapper}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`${title} - Professional freight forwarding service`}
            className={styles.cardImage}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.imageOverlay}>
            {icon && <div className={styles.overlayIcon}>{icon}</div>}
            <span className={styles.overlayLabel}>{title}</span>
          </div>
        </div>
      )}
      <div className={styles.contentWrapper}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.learnMore}>
          <span>Learn More</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
