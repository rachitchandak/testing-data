<script setup>
import TopNav from './components/TopNav.vue'
import FeaturedPost from './components/FeaturedPost.vue'
import BlogCard from './components/BlogCard.vue'
import TagCloud from './components/TagCloud.vue'

const featured = {
  title: 'The Future of AI-Driven Design: How Machine Learning is Reshaping Creative Work',
  excerpt: 'Exploration of how artificial intelligence is becoming an indispensable tool for designers, from generating layouts to predicting user behavior patterns.',
  image: 'https://picsum.photos/seed/featured/800/600',
  category: 'Technology',
  date: 'Mar 28, 2026',
  readTime: 8,
  author: 'Sarah Chen',
  authorAvatar: 'https://i.pravatar.cc/150?img=1'
}

const posts = [
  { id: 1, title: 'Building Sustainable Cities with Smart Architecture', excerpt: 'How modern architects are integrating renewable energy and smart systems into urban planning.', image: 'https://picsum.photos/seed/arch/400/300', category: 'Design', date: 'Mar 27, 2026', readTime: 5, author: 'Alex Rivera', authorAvatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 2, title: 'The Rise of Decentralized Social Networks', excerpt: 'Exploring the movement away from centralized platforms toward user-owned social media.', image: 'https://picsum.photos/seed/social/400/300', category: 'Technology', date: 'Mar 26, 2026', readTime: 7, author: 'Maya Patel', authorAvatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 3, title: 'Culinary Traditions of Southeast Asia', excerpt: 'A deep dive into the flavors, techniques, and cultural significance of Southeast Asian cuisine.', image: 'https://picsum.photos/seed/food/400/300', category: 'Culture', date: 'Mar 25, 2026', readTime: 6, author: 'James Kim', authorAvatar: 'https://i.pravatar.cc/150?img=7' },
  { id: 4, title: 'Remote Work Revolution: Two Years Later', excerpt: 'How companies and employees have adapted to the permanent shift in work culture.', image: 'https://picsum.photos/seed/remote/400/300', category: 'Culture', date: 'Mar 24, 2026', readTime: 4, author: 'Luna Garcia', authorAvatar: 'https://i.pravatar.cc/150?img=9' },
  { id: 5, title: 'Typography Trends Shaping 2026', excerpt: 'From variable fonts to kinetic typography, the latest trends redefining digital type.', image: 'https://picsum.photos/seed/typo/400/300', category: 'Design', date: 'Mar 23, 2026', readTime: 5, author: 'Ollie Brooks', authorAvatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 6, title: 'Quantum Computing for the Curious', excerpt: 'Breaking down quantum computing concepts for non-scientists in plain language.', image: 'https://picsum.photos/seed/quantum/400/300', category: 'Technology', date: 'Mar 22, 2026', readTime: 10, author: 'Dr. Emma Walsh', authorAvatar: 'https://i.pravatar.cc/150?img=13' },
]

const tags = ['javascript', 'design', 'ai', 'culture', 'remote-work', 'architecture', 'typography', 'web3', 'sustainability', 'food', 'quantum', 'ux']
</script>

<template>
  <div class="blog-app">
    <TopNav />
    <main class="blog-main">
      <FeaturedPost :post="featured" />
      <div class="blog-layout">
        <div class="blog-grid">
          <BlogCard v-for="post in posts" :key="post.id" v-bind="post" />
        </div>
        <aside class="blog-sidebar">
          <TagCloud :tags="tags" />
          <div class="newsletter-widget">
            <h3>📬 Newsletter</h3>
            <p>Get the latest articles delivered to your inbox.</p>
            <form @submit.prevent>
              <input type="email" placeholder="your@email.com" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; background: #f8fafc; color: #0f172a; }
.blog-main { max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
.blog-layout { display: grid; grid-template-columns: 1fr 300px; gap: 40px; }
.blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 28px; }
.blog-sidebar { display: flex; flex-direction: column; gap: 24px; }
.newsletter-widget {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}
.newsletter-widget h3 { font-size: 1rem; margin-bottom: 8px; }
.newsletter-widget p { color: #64748b; font-size: 0.85rem; margin-bottom: 16px; }
.newsletter-widget form { display: flex; flex-direction: column; gap: 8px; }
.newsletter-widget input {
  padding: 10px 14px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 0.9rem;
}
.newsletter-widget button {
  background: linear-gradient(135deg, #f97316, #ef4444);
  color: #fff;
  border: none;
  padding: 10px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
</style>
