import React from 'react';

const styles = {
  widget: { background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  title: { fontSize: '1rem', fontWeight: 700, color: '#0f172a', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' },
  list: { listStyle: 'none', margin: 0, padding: 0 },
  item: { display: 'flex', gap: '12px', padding: '12px 0', borderBottom: '1px solid #f1f5f9', alignItems: 'flex-start' },
  rank: { width: '28px', height: '28px', background: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.8rem', color: '#64748b', flexShrink: 0 },
  topRank: { background: '#dc2626', color: '#fff' },
  text: { fontSize: '0.9rem', fontWeight: 600, color: '#0f172a', lineHeight: 1.4 },
};

export default function TopStoriesWidget({ stories }) {
  return (
    <div style={styles.widget}>
      <h3 style={styles.title}>📰 Most Read</h3>
      <ol style={styles.list}>
        {stories.map((story, i) => (
          <li key={i} style={styles.item}>
            <span style={{ ...styles.rank, ...(i < 3 ? styles.topRank : {}) }}>{i + 1}</span>
            <span style={styles.text}>{story}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
