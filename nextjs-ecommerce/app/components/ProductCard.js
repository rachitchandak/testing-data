import styles from './ProductCard.module.css';

export default function ProductCard({ name, price, image, rating, category, onAddToCart }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.floor(rating) ? styles.starFilled : styles.starEmpty}>★</span>
  ));

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} />
        <span className={styles.badge}>{category}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.rating}>{stars} <span className={styles.ratingText}>({rating})</span></div>
        <div className={styles.priceRow}>
          <span className={styles.price}>${price.toFixed(2)}</span>
          <button className={styles.addBtn} onClick={onAddToCart}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}
