'use client';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import CategoryPill from './components/CategoryPill';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import styles from './page.module.css';
import { useState } from 'react';

const products = [
  { id: 1, name: 'Wireless Noise-Cancelling Headphones', price: 299.99, image: 'https://picsum.photos/seed/headphones/400/300', rating: 4.8, category: 'Electronics' },
  { id: 2, name: 'Premium Leather Backpack', price: 149.99, image: 'https://picsum.photos/seed/backpack/400/300', rating: 4.5, category: 'Accessories' },
  { id: 3, name: 'Smart Fitness Watch Pro', price: 399.99, image: 'https://picsum.photos/seed/watch/400/300', rating: 4.9, category: 'Electronics' },
  { id: 4, name: 'Organic Cotton Hoodie', price: 79.99, image: 'https://picsum.photos/seed/hoodie/400/300', rating: 4.3, category: 'Clothing' },
  { id: 5, name: 'Minimalist Desk Lamp', price: 64.99, image: 'https://picsum.photos/seed/lamp/400/300', rating: 4.6, category: 'Home' },
  { id: 6, name: 'Ceramic Pour-Over Set', price: 44.99, image: 'https://picsum.photos/seed/coffee/400/300', rating: 4.7, category: 'Home' },
  { id: 7, name: 'Running Shoes Ultra', price: 189.99, image: 'https://picsum.photos/seed/shoes/400/300', rating: 4.4, category: 'Clothing' },
  { id: 8, name: 'Portable Bluetooth Speaker', price: 89.99, image: 'https://picsum.photos/seed/speaker/400/300', rating: 4.2, category: 'Electronics' },
];

const categories = [
  { icon: '🔥', label: 'All' },
  { icon: '💻', label: 'Electronics' },
  { icon: '👕', label: 'Clothing' },
  { icon: '🏠', label: 'Home' },
  { icon: '👜', label: 'Accessories' },
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <>
      <Navbar cartCount={cartCount} />
      <main>
        <HeroBanner
          title="Discover What's Next"
          subtitle="Curated collections of premium products for the modern lifestyle."
          ctaText="Shop Now →"
        />
        <section className={styles.shop}>
          <div className={styles.categories}>
            {categories.map(c => (
              <div key={c.label} onClick={() => setActiveCategory(c.label)}>
                <CategoryPill icon={c.icon} label={c.label} active={activeCategory === c.label} />
              </div>
            ))}
          </div>
          <div className={styles.grid}>
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={() => setCartCount(prev => prev + 1)}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
