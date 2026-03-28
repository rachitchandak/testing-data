import React from 'react';

const styles = {
  ticker: { background: '#dc2626', color: '#fff', padding: '10px 0', overflow: 'hidden', whiteSpace: 'nowrap' },
  inner: { display: 'inline-flex', gap: '60px', animation: 'ticker-scroll 30s linear infinite' },
  label: { fontWeight: 800, marginRight: '24px', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.05em' },
  item: { fontSize: '0.85rem', fontWeight: 500 },
};

export default function BreakingTicker({ headlines }) {
  return (
    <div style={styles.ticker}>
      <div style={styles.inner}>
        <span style={styles.label}>🔴 BREAKING</span>
        {headlines.map((h, i) => (
          <span key={i} style={styles.item}>{h}</span>
        ))}
        <span style={styles.label}>🔴 BREAKING</span>
        {headlines.map((h, i) => (
          <span key={`dup-${i}`} style={styles.item}>{h}</span>
        ))}
      </div>
    </div>
  );
}
