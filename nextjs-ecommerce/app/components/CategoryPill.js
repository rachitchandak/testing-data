import styles from './CategoryPill.module.css';

export default function CategoryPill({ icon, label, active = false }) {
  return (
    <button className={`${styles.pill} ${active ? styles.active : ''}`}>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
