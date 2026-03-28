<template>
  <div class="destination-card">
    <div class="destination-card__image-wrapper">
      <img :src="image" :alt="name" class="destination-card__image" />
      <div class="destination-card__overlay">
        <span class="destination-card__price">From ${{ price }}</span>
      </div>
    </div>
    <div class="destination-card__content">
      <div class="destination-card__location">
        <span>📍</span>
        <span>{{ location }}</span>
      </div>
      <h3 class="destination-card__name">{{ name }}</h3>
      <p class="destination-card__description">{{ description }}</p>
      <div class="destination-card__footer">
        <div class="destination-card__rating">
          <span class="destination-card__stars">⭐ {{ rating }}</span>
          <span class="destination-card__reviews">({{ reviews }} reviews)</span>
        </div>
        <button class="destination-card__book">Book Now</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['name', 'location', 'image', 'price', 'rating', 'reviews', 'description']);
</script>

<style scoped>
.destination-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}
.destination-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.12);
}
.destination-card__image-wrapper { position: relative; height: 240px; overflow: hidden; }
.destination-card__image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
.destination-card:hover .destination-card__image { transform: scale(1.06); }
.destination-card__overlay {
  position: absolute;
  bottom: 16px;
  right: 16px;
}
.destination-card__price {
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(8px);
  color: #fff;
  padding: 8px 16px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.1rem;
}
.destination-card__content { padding: 24px; }
.destination-card__location {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-size: 0.85rem;
  margin-bottom: 8px;
}
.destination-card__name { font-size: 1.2rem; font-weight: 700; margin: 0 0 10px; color: #0f172a; }
.destination-card__description { color: #64748b; font-size: 0.9rem; line-height: 1.5; margin: 0 0 16px; }
.destination-card__footer { display: flex; align-items: center; justify-content: space-between; }
.destination-card__rating { display: flex; align-items: center; gap: 6px; }
.destination-card__stars { font-weight: 600; color: #0f172a; }
.destination-card__reviews { color: #94a3b8; font-size: 0.8rem; }
.destination-card__book {
  background: linear-gradient(135deg, #0ea5e9, #06b6d4);
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: opacity 0.2s;
}
.destination-card__book:hover { opacity: 0.9; }
</style>
