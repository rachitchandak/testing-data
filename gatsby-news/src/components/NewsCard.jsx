import React from 'react';

const cardStyles = {
  card: { background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'transform 0.3s', cursor: 'pointer' },
  imageWrapper: { position: 'relative', height: '200px', overflow: 'hidden' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  badge: { position: 'absolute', top: '12px', left: '12px', background: '#dc2626', color: '#fff', padding: '4px 12px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' },
  content: { padding: '20px' },
  meta: { display: 'flex', gap: '12px', color: '#94a3b8', fontSize: '0.8rem', marginBottom: '8px' },
  title: { fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: '0 0 8px', lineHeight: 1.4 },
  excerpt: { color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 },
};

export default function NewsCard({ title, excerpt, image, category, time, source }) {
  return (
    <article style={cardStyles.card}>
      <div style={cardStyles.imageWrapper}>
        <img src={image} alt={title} style={cardStyles.image} />
        <span style={cardStyles.badge}>{category}</span>
      </div>
      <div style={cardStyles.content}>
        <div style={cardStyles.meta}>
          <span>{source}</span>
          <span>•</span>
          <span>{time}</span>
        </div>
        <h3 style={cardStyles.title}>{title}</h3>
        <p style={cardStyles.excerpt}>{excerpt}</p>
      </div>
    </article>
  );
}
