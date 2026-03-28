import React from 'react';
import NewsCard from '../components/NewsCard';
import BreakingTicker from '../components/BreakingTicker';
import TopStoriesWidget from '../components/TopStoriesWidget';

const headlines = [
  'Global summit reaches historic climate agreement',
  'Tech stocks surge as AI adoption accelerates',
  'New space telescope discovers potentially habitable exoplanets',
  'Central banks signal interest rate cuts in 2026',
];

const featuredArticle = {
  title: 'Historic Climate Agreement Signed by 195 Nations at Global Summit',
  excerpt: 'World leaders have unanimously agreed to the most ambitious carbon reduction targets ever set, pledging net-zero emissions by 2045.',
  image: 'https://picsum.photos/seed/climate/1200/600',
  category: 'World',
  time: '1 hour ago',
  source: 'Global Dispatch',
};

const articles = [
  { title: 'AI-Powered Drug Discovery Breaks Speed Records', excerpt: 'New machine learning approaches cut drug development timelines from years to months.', image: 'https://picsum.photos/seed/ai-drug/400/300', category: 'Science', time: '2h ago', source: 'TechWire' },
  { title: 'Electric Aviation Takes Off: First Commercial Route Announced', excerpt: 'A major airline confirms the first fully electric short-haul route starting Q3 2026.', image: 'https://picsum.photos/seed/eplane/400/300', category: 'Business', time: '3h ago', source: 'Aviation Today' },
  { title: 'The Rise of Digital Nomad Cities', excerpt: 'Purpose-built communities for remote workers are reshaping urban planning globally.', image: 'https://picsum.photos/seed/nomad/400/300', category: 'Lifestyle', time: '4h ago', source: 'Urban Review' },
  { title: 'Breakthrough in Quantum Computing Error Correction', excerpt: 'Researchers achieve 99.9% error correction rate, a major milestone for practical quantum computing.', image: 'https://picsum.photos/seed/quantum2/400/300', category: 'Tech', time: '5h ago', source: 'ScienceDaily' },
  { title: 'Global Food Security: Vertical Farming Revolution', excerpt: 'New mega-farms in urban centers could solve food supply challenges for growing populations.', image: 'https://picsum.photos/seed/farm/400/300', category: 'World', time: '6h ago', source: 'AgriNews' },
  { title: 'Olympic Committee Announces 2036 Host City', excerpt: 'The selection of the next mega-event host signals a shift in how global events are organized.', image: 'https://picsum.photos/seed/olympics/400/300', category: 'Sports', time: '7h ago', source: 'Sports Central' },
];

const topStories = [
  'Climate summit reaches landmark 195-nation agreement',
  'AI drug discovery cuts development time by 80%',
  'First commercial electric flight route announced',
  'Quantum computing achieves 99.9% error correction',
  'Olympic 2036 host city revealed',
];

const pageStyles = {
  body: { fontFamily: "'Inter', sans-serif", background: '#f1f5f9', margin: 0, padding: 0, color: '#0f172a' },
  header: { background: '#fff', borderBottom: '1px solid #e2e8f0' },
  headerInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px', padding: '0 24px' },
  logo: { fontSize: '1.4rem', fontWeight: 800, color: '#dc2626' },
  nav: { display: 'flex', gap: '24px' },
  navLink: { textDecoration: 'none', color: '#64748b', fontWeight: 500, fontSize: '0.9rem' },
  main: { maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' },
  featured: { position: 'relative', borderRadius: '20px', overflow: 'hidden', marginBottom: '40px', height: '420px' },
  featuredImg: { width: '100%', height: '100%', objectFit: 'cover' },
  featuredOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: '40px', background: 'linear-gradient(transparent, rgba(0,0,0,0.85))', color: '#fff' },
  featuredCategory: { background: '#dc2626', padding: '4px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '12px', display: 'inline-block' },
  featuredTitle: { fontSize: '2rem', fontWeight: 800, margin: '0 0 8px', lineHeight: 1.3 },
  featuredExcerpt: { color: 'rgba(255,255,255,0.8)', fontSize: '1rem', margin: 0 },
  layout: { display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px', alignItems: 'start' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' },
  footer: { textAlign: 'center', padding: '32px', color: '#94a3b8', borderTop: '1px solid #e2e8f0', marginTop: '60px' },
};

export default function IndexPage() {
  return (
    <div style={pageStyles.body}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`@keyframes ticker-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>

      <header style={pageStyles.header}>
        <div style={pageStyles.headerInner}>
          <span style={pageStyles.logo}>📰 Global Dispatch</span>
          <nav style={pageStyles.nav}>
            <a href="/" style={pageStyles.navLink}>World</a>
            <a href="/" style={pageStyles.navLink}>Business</a>
            <a href="/" style={pageStyles.navLink}>Tech</a>
            <a href="/" style={pageStyles.navLink}>Science</a>
            <a href="/" style={pageStyles.navLink}>Sports</a>
          </nav>
        </div>
      </header>

      <BreakingTicker headlines={headlines} />

      <main style={pageStyles.main}>
        <div style={pageStyles.featured}>
          <img src={featuredArticle.image} alt={featuredArticle.title} style={pageStyles.featuredImg} />
          <div style={pageStyles.featuredOverlay}>
            <span style={pageStyles.featuredCategory}>{featuredArticle.category}</span>
            <h1 style={pageStyles.featuredTitle}>{featuredArticle.title}</h1>
            <p style={pageStyles.featuredExcerpt}>{featuredArticle.excerpt}</p>
          </div>
        </div>

        <div style={pageStyles.layout}>
          <div style={pageStyles.grid}>
            {articles.map((article, i) => (
              <NewsCard key={i} {...article} />
            ))}
          </div>
          <aside>
            <TopStoriesWidget stories={topStories} />
          </aside>
        </div>
      </main>

      <footer style={pageStyles.footer}>
        <p>© 2026 Global Dispatch. All rights reserved.</p>
      </footer>
    </div>
  );
}

export const Head = () => <title>Global Dispatch — News & Media</title>;
