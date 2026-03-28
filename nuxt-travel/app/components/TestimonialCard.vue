<template>
  <div class="testimonial-card">
    <div class="testimonial-card__stars">
      <span v-for="n in 5" :key="n">{{ n <= rating ? '⭐' : '☆' }}</span>
    </div>
    <p class="testimonial-card__text">"{{ text }}"</p>
    <div class="testimonial-card__author">
      <img :src="avatar" :alt="name" class="testimonial-card__avatar" />
      <div>
        <div class="testimonial-card__name">{{ name }}</div>
        <div class="testimonial-card__trip">{{ trip }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['text', 'rating', 'name', 'avatar', 'trip']);
</script>

<style scoped>
.testimonial-card {
  background: #fff;
  border-radius: 16px;
  padding: 28px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.06);
}
.testimonial-card__stars { margin-bottom: 16px; font-size: 1rem; }
.testimonial-card__text { color: #475569; font-size: 0.95rem; line-height: 1.7; margin: 0 0 20px; font-style: italic; }
.testimonial-card__author { display: flex; align-items: center; gap: 12px; }
.testimonial-card__avatar { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
.testimonial-card__name { font-weight: 600; font-size: 0.9rem; color: #0f172a; }
.testimonial-card__trip { color: #94a3b8; font-size: 0.8rem; }
</style>
