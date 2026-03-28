import styles from './HeroBanner.module.css';

export default function HeroBanner({ title, subtitle, ctaText }) {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        <button className={styles.cta}>{ctaText}</button>
      </div>
    </section>
  );
}
