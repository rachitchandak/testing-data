import styles from './Navbar.module.css';

export default function Navbar({ cartCount = 0 }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🛍️</span>
          <span className={styles.logoText}>ShopVibe</span>
        </a>
        <ul className={styles.links}>
          <li><a href="/" className={styles.link}>Home</a></li>
          <li><a href="/" className={styles.link}>Products</a></li>
          <li><a href="/" className={styles.link}>Categories</a></li>
          <li><a href="/" className={styles.link}>Deals</a></li>
        </ul>
        <div className={styles.actions}>
          <button className={styles.searchBtn} aria-label="Search">🔍</button>
          <button className={styles.cartBtn} aria-label="Cart">
            🛒 <span className={styles.cartBadge}>{cartCount}</span>
          </button>
          <button className={styles.avatarBtn} aria-label="Account">👤</button>
        </div>
      </div>
    </nav>
  );
}
