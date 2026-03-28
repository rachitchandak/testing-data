<template>
  <header class="top-nav">
    <div class="top-nav__inner">
      <a href="/" class="top-nav__logo">
        <span class="top-nav__logo-icon">📝</span>
        <span class="top-nav__logo-text">InkFlow</span>
      </a>
      <nav class="top-nav__links">
        <a href="/" class="top-nav__link top-nav__link--active">Home</a>
        <a href="/" class="top-nav__link">Technology</a>
        <a href="/" class="top-nav__link">Design</a>
        <a href="/" class="top-nav__link">Culture</a>
        <a href="/" class="top-nav__link">About</a>
      </nav>
      <div class="top-nav__actions">
        <button class="top-nav__search" aria-label="Search">🔍</button>
        <button class="top-nav__subscribe">Subscribe</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.top-nav {
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid #e2e8f0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.top-nav__inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
  padding: 0 24px;
}
.top-nav__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}
.top-nav__logo-icon { font-size: 1.4rem; }
.top-nav__logo-text {
  font-size: 1.3rem;
  font-weight: 800;
  background: linear-gradient(135deg, #f97316, #ef4444);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.top-nav__links {
  display: flex;
  gap: 28px;
}
.top-nav__link {
  color: #64748b;
  font-weight: 500;
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 0.2s;
}
.top-nav__link:hover,
.top-nav__link--active { color: #0f172a; }
.top-nav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.top-nav__search {
  background: none;
  border: none;
  font-size: 1.1rem;
  cursor: pointer;
  padding: 8px;
}
.top-nav__subscribe {
  background: linear-gradient(135deg, #f97316, #ef4444);
  color: #fff;
  border: none;
  padding: 8px 20px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: opacity 0.2s;
}
.top-nav__subscribe:hover { opacity: 0.9; }
</style>
