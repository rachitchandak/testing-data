<template>
  <section class="featured-post">
    <div class="featured-post__image-wrapper">
      <img :src="post.image" :alt="post.title" class="featured-post__image" />
    </div>
    <div class="featured-post__content">
      <span class="featured-post__badge">Featured</span>
      <h2 class="featured-post__title">{{ post.title }}</h2>
      <p class="featured-post__excerpt">{{ post.excerpt }}</p>
      <div class="featured-post__meta">
        <AuthorChip :name="post.author" :avatar="post.authorAvatar" />
        <span class="featured-post__date">{{ post.date }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import AuthorChip from './AuthorChip.vue';
defineProps(['post']);
</script>

<style scoped>
.featured-post {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  background: #fff;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 40px rgba(0,0,0,0.08);
  margin-bottom: 48px;
}
.featured-post__image-wrapper { height: 400px; overflow: hidden; }
.featured-post__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.featured-post:hover .featured-post__image { transform: scale(1.04); }
.featured-post__content {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.featured-post__badge {
  display: inline-block;
  background: linear-gradient(135deg, #f97316, #ef4444);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 6px 16px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  width: fit-content;
  margin-bottom: 20px;
}
.featured-post__title {
  font-size: 2rem;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 16px;
  line-height: 1.3;
}
.featured-post__excerpt {
  color: #64748b;
  font-size: 1rem;
  line-height: 1.7;
  margin: 0 0 24px;
}
.featured-post__meta {
  display: flex;
  align-items: center;
  gap: 16px;
}
.featured-post__date {
  color: #94a3b8;
  font-size: 0.85rem;
}
</style>
