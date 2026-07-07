// components/Hero.js
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      {/* Animated floating shapes */}
      <div className={styles.shapes}>
        <span className={styles.shape1}></span>
        <span className={styles.shape2}></span>
        <span className={styles.shape3}></span>
        <span className={styles.shape4}></span>
        <span className={styles.shape5}></span>
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          {/* <div className={styles.badge}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Trusted Freight Forwarder Since 2022
          </div> */}

          <h1 className={styles.title}>
            Bridging Distance,{' '}
            <span className={styles.titleAccent}>Building Trust</span>
          </h1>

          <p className={styles.subtitle}>
            Quote, book, and track shipments in minutes. By air and sea, we
            efficiently move your cargo while you focus on growing your business.
          </p>

          <div className={styles.buttonGroup}>
            <Link href="/services" className={`btn btn-primary ${styles.btnPrimary}`}>
              Our Services
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </Link>
            <Link href="/calculator" className={`btn btn-secondary ${styles.btnSecondary}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="10" x2="8" y2="10"/><line x1="11" y1="14" x2="8" y2="14"/><line x1="11" y1="18" x2="8" y2="18"/><polyline points="15 14 17 16 21 12"/></svg>
              Calculate Cost
            </Link>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className={styles.statsBar}>
        <div className={styles.statsInner}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>500<span className={styles.statSuffix}>+</span></span>
            <span className={styles.statLabel}>Active Clients</span>
          </div>
          <div className={styles.statDivider}></div>
          {/* <div className={styles.stat}>
            <span className={styles.statNumber}>50<span className={styles.statSuffix}>+</span></span>
            <span className={styles.statLabel}>Countries Served</span>
          </div> */}
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>3K<span className={styles.statSuffix}>+</span></span>
            <span className={styles.statLabel}>Shipments Delivered</span>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>99<span className={styles.statSuffix}>%</span></span>
            <span className={styles.statLabel}>On-Time Delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
