import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.col}>
          <h4 className={styles.heading}>ShopVibe</h4>
          <p className={styles.desc}>Premium shopping experience with curated collections.</p>
        </div>
        <div className={styles.col}>
          <h4 className={styles.heading}>Shop</h4>
          <ul className={styles.list}>
            <li><a href="/">New Arrivals</a></li>
            <li><a href="/">Best Sellers</a></li>
            <li><a href="/">Sale</a></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4 className={styles.heading}>Support</h4>
          <ul className={styles.list}>
            <li><a href="/">Contact Us</a></li>
            <li><a href="/">FAQ</a></li>
            <li><a href="/">Returns</a></li>
          </ul>
        </div>
        <div className={styles.col}>
          <h4 className={styles.heading}>Newsletter</h4>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="your@email.com" className={styles.input} />
            <button type="submit" className={styles.subBtn}>Subscribe</button>
          </form>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 ShopVibe. All rights reserved.</p>
      </div>
    </footer>
  );
}
