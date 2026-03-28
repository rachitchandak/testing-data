<script>
  import MenuItem from '$lib/components/MenuItem.svelte';
  import CategoryTabs from '$lib/components/CategoryTabs.svelte';
  import ReservationWidget from '$lib/components/ReservationWidget.svelte';

  let activeCategory = $state('All');

  const menuItems = [
    { name: 'Truffle Risotto', description: 'Arborio rice with black truffle shavings, parmigiano, and bone marrow butter.', price: 38, image: 'https://picsum.photos/seed/risotto/400/300', tags: ['Italian', 'Signature'], vegetarian: true, category: 'Mains' },
    { name: 'Pan-Seared Duck Breast', description: 'Cherry gastrique, roasted root vegetables, and pomme purée.', price: 45, image: 'https://picsum.photos/seed/duck/400/300', tags: ['French', 'Chef Special'], spicy: false, category: 'Mains' },
    { name: 'Spicy Tuna Tartare', description: 'Yellowfin tuna, avocado mousse, crispy wonton, and sriracha aioli.', price: 22, image: 'https://picsum.photos/seed/tuna/400/300', tags: ['Japanese', 'Raw'], spicy: true, category: 'Starters' },
    { name: 'Burrata Caprese', description: 'Creamy burrata, heirloom tomatoes, basil oil, and aged balsamic.', price: 18, image: 'https://picsum.photos/seed/burrata/400/300', tags: ['Italian', 'Fresh'], vegetarian: true, category: 'Starters' },
    { name: 'Lobster Thermidor', description: 'Whole Nova Scotia lobster, cognac cream sauce, gruyère gratin.', price: 65, image: 'https://picsum.photos/seed/lobster/400/300', tags: ['French', 'Premium'], category: 'Mains' },
    { name: 'Chocolate Soufflé', description: 'Dark Valrhona chocolate soufflé with crème anglaise.', price: 16, image: 'https://picsum.photos/seed/souffle/400/300', tags: ['French', 'Must Try'], vegetarian: true, category: 'Desserts' },
    { name: 'Wagyu Beef Tataki', description: 'A5 wagyu beef, ponzu gel, micro shiso, and wasabi crème fraîche.', price: 42, image: 'https://picsum.photos/seed/wagyu/400/300', tags: ['Japanese', 'Premium'], spicy: true, category: 'Starters' },
    { name: 'Crème Brûlée', description: 'Madagascar vanilla bean custard with caramelized sugar crust.', price: 14, image: 'https://picsum.photos/seed/creme/400/300', tags: ['Classic', 'French'], vegetarian: true, category: 'Desserts' },
  ];

  const categories = ['All', 'Starters', 'Mains', 'Desserts'];

  let filtered = $derived(
    activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory)
  );
</script>

<svelte:head>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<div class="restaurant">
  <header class="restaurant-header">
    <div class="restaurant-header__inner">
      <a href="/" class="restaurant-header__logo">🍷 La Maison</a>
      <nav class="restaurant-header__nav">
        <a href="/">Menu</a>
        <a href="/">About</a>
        <a href="/">Gallery</a>
        <a href="/">Contact</a>
      </nav>
      <button class="restaurant-header__reserve">Reserve</button>
    </div>
  </header>

  <section class="restaurant-hero">
    <h1>Exquisite Dining,<br/>Unforgettable Moments</h1>
    <p>A culinary journey through French and Japanese inspired cuisine, crafted with passion and precision.</p>
  </section>

  <main class="restaurant-main">
    <div class="restaurant-layout">
      <div class="menu-section">
        <h2>Our Menu</h2>
        <CategoryTabs {categories} active={activeCategory} onSelect={(c) => activeCategory = c} />
        <div class="menu-grid">
          {#each filtered as item (item.name)}
            <MenuItem {...item} />
          {/each}
        </div>
      </div>
      <ReservationWidget />
    </div>
  </main>

  <footer class="restaurant-footer">
    <p>© 2026 La Maison. Fine Dining since 2018.</p>
  </footer>
</div>

<style>
  :global(*) { margin: 0; padding: 0; box-sizing: border-box; }
  :global(body) { font-family: 'Inter', sans-serif; background: #faf7f2; color: #1a1a2e; }

  .restaurant-header { background: rgba(250,247,242,0.9); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(0,0,0,0.06); position: sticky; top: 0; z-index: 100; }
  .restaurant-header__inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; height: 72px; padding: 0 24px; }
  .restaurant-header__logo { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 800; color: #b45309; text-decoration: none; }
  .restaurant-header__nav { display: flex; gap: 28px; }
  .restaurant-header__nav a { text-decoration: none; color: #64748b; font-weight: 500; font-size: 0.9rem; }
  .restaurant-header__nav a:hover { color: #b45309; }
  .restaurant-header__reserve { background: linear-gradient(135deg, #b45309, #d97706); color: #fff; border: none; padding: 8px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; }

  .restaurant-hero { text-align: center; padding: 100px 24px 80px; background: linear-gradient(180deg, #451a03, #78350f, #92400e); color: #fff; }
  .restaurant-hero h1 { font-family: 'Playfair Display', serif; font-size: 3.2rem; margin-bottom: 16px; }
  .restaurant-hero p { color: rgba(255,255,255,0.7); font-size: 1.1rem; max-width: 500px; margin: 0 auto; }

  .restaurant-main { max-width: 1200px; margin: 0 auto; padding: 60px 24px; }
  .restaurant-layout { display: grid; grid-template-columns: 1fr 340px; gap: 48px; align-items: start; }
  .menu-section h2 { font-family: 'Playfair Display', serif; font-size: 2rem; margin-bottom: 28px; color: #451a03; text-align: center; }
  .menu-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; }

  .restaurant-footer { text-align: center; padding: 32px; color: #94a3b8; border-top: 1px solid rgba(0,0,0,0.06); }
</style>
