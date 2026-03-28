<template>
  <div class="travel-app">
    <header class="travel-header">
      <div class="travel-header__inner">
        <a href="/" class="travel-header__logo">✈️ <span>Wanderlust</span></a>
        <nav class="travel-header__nav">
          <a href="/">Destinations</a>
          <a href="/">Packages</a>
          <a href="/">Deals</a>
          <a href="/">About</a>
        </nav>
        <button class="travel-header__cta">Sign In</button>
      </div>
    </header>

    <section class="travel-hero">
      <h1>Explore the World's<br />Most Beautiful Places</h1>
      <p>Discover unique destinations, handpicked experiences, and unforgettable adventures.</p>
    </section>

    <SearchBar />

    <main class="travel-main">
      <section class="destinations-section">
        <h2>🌍 Popular Destinations</h2>
        <div class="destinations-grid">
          <DestinationCard
            v-for="dest in destinations"
            :key="dest.name"
            v-bind="dest"
          />
        </div>
      </section>

      <section class="testimonials-section">
        <h2>💬 What Travelers Say</h2>
        <div class="testimonials-grid">
          <TestimonialCard
            v-for="test in testimonials"
            :key="test.name"
            v-bind="test"
          />
        </div>
      </section>
    </main>

    <footer class="travel-footer">
      <p>© 2026 Wanderlust Travel. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
const destinations = [
  { name: 'Santorini, Greece', location: 'Cyclades, Greece', image: 'https://picsum.photos/seed/santorini/500/400', price: 1299, rating: 4.9, reviews: 2847, description: 'White-washed villages perched on volcanic cliffs above the azure Aegean Sea.' },
  { name: 'Kyoto, Japan', location: 'Kansai, Japan', image: 'https://picsum.photos/seed/kyoto/500/400', price: 1599, rating: 4.8, reviews: 3102, description: 'Ancient temples, bamboo forests, and traditional geisha districts await.' },
  { name: 'Machu Picchu, Peru', location: 'Cusco Region, Peru', image: 'https://picsum.photos/seed/machu/500/400', price: 1899, rating: 4.9, reviews: 4521, description: 'The legendary Incan citadel set high in the Andes Mountains.' },
  { name: 'Amalfi Coast, Italy', location: 'Campania, Italy', image: 'https://picsum.photos/seed/amalfi/500/400', price: 1449, rating: 4.7, reviews: 1893, description: 'Dramatic coastline with colorful villages clinging to steep cliffs.' },
  { name: 'Bali, Indonesia', location: 'Lesser Sunda, Indonesia', image: 'https://picsum.photos/seed/bali/500/400', price: 899, rating: 4.6, reviews: 5210, description: 'Lush rice terraces, sacred temples, and world-class surf breaks.' },
  { name: 'Swiss Alps', location: 'Valais, Switzerland', image: 'https://picsum.photos/seed/alps/500/400', price: 2199, rating: 4.8, reviews: 1567, description: 'Breathtaking mountain scenery with pristine hiking and ski resorts.' },
]

const testimonials = [
  { text: 'The Kyoto trip was life-changing. Every detail was perfectly arranged, from the ryokan stay to the private temple tours.', rating: 5, name: 'Emily Rodriguez', avatar: 'https://i.pravatar.cc/150?img=20', trip: 'Kyoto, Japan • Oct 2025' },
  { text: 'Wanderlust made our honeymoon in Santorini absolutely magical. Could not recommend more highly!', rating: 5, name: 'Thomas & Sarah Nielsen', avatar: 'https://i.pravatar.cc/150?img=22', trip: 'Santorini, Greece • Sep 2025' },
  { text: 'The Swiss Alps package exceeded all expectations. The chalet was stunning and the guided hikes were incredible.', rating: 4, name: 'Marco Bellini', avatar: 'https://i.pravatar.cc/150?img=24', trip: 'Swiss Alps • Dec 2025' },
]
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; background: #f0f9ff; }
.travel-header { background: #fff; border-bottom: 1px solid #e0f2fe; }
.travel-header__inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; height: 68px; padding: 0 24px; }
.travel-header__logo { text-decoration: none; font-size: 1.3rem; font-weight: 800; color: #0369a1; display: flex; align-items: center; gap: 8px; }
.travel-header__nav { display: flex; gap: 28px; }
.travel-header__nav a { text-decoration: none; color: #475569; font-weight: 500; font-size: 0.9rem; }
.travel-header__nav a:hover { color: #0ea5e9; }
.travel-header__cta { background: linear-gradient(135deg, #0ea5e9, #06b6d4); color: #fff; border: none; padding: 8px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; }
.travel-hero { text-align: center; padding: 80px 24px 60px; background: linear-gradient(180deg, #0c4a6e, #075985, #0369a1); color: #fff; }
.travel-hero h1 { font-size: 3rem; font-weight: 800; margin-bottom: 16px; }
.travel-hero p { color: rgba(255,255,255,0.7); font-size: 1.1rem; max-width: 500px; margin: 0 auto; }
.travel-main { max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
.destinations-section h2, .testimonials-section h2 { font-size: 1.6rem; font-weight: 800; margin-bottom: 28px; color: #0c4a6e; }
.destinations-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 28px; margin-bottom: 60px; }
.testimonials-section { margin-bottom: 60px; }
.testimonials-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
.travel-footer { text-align: center; padding: 32px; color: #64748b; border-top: 1px solid #e0f2fe; background: #fff; }
</style>
