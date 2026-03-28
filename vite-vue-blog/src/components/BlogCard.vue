<template>
  <article class="blog-card" @click="$emit('click')">
    <div class="blog-card__image-wrapper">
      <img :src="image" :alt="title" class="blog-card__image" />
      <span class="blog-card__category">{{ category }}</span>
    </div>
    <div class="blog-card__content">
      <div class="blog-card__meta">
        <span class="blog-card__date">{{ date }}</span>
        <span class="blog-card__read-time">{{ readTime }} min read</span>
      </div>
      <h3 class="blog-card__title">{{ title }}</h3>
      <p class="blog-card__excerpt">{{ excerpt }}</p>
      <AuthorChip :name="author" :avatar="authorAvatar" />
    </div>
  </article>
</template>

<script setup>
import AuthorChip from './AuthorChip.vue';
defineProps(['title', 'excerpt', 'image', 'category', 'date', 'readTime', 'author', 'authorAvatar']);
defineEmits(['click']);
</script>

<style scoped>
.blog-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}
.blog-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.12);
}
.blog-card__image-wrapper {
  position: relative;
  height: 220px;
  overflow: hidden;
}
.blog-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.blog-card:hover .blog-card__image { transform: scale(1.06); }
.blog-card__category {
  position: absolute;
  top: 16px;
  left: 16px;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(8px);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.blog-card__content { padding: 24px; }
.blog-card__meta {
  display: flex;
  gap: 16px;
  color: #94a3b8;
  font-size: 0.8rem;
  margin-bottom: 12px;
}
.blog-card__title {
  font-size: 1.2rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 10px;
  line-height: 1.4;
}
.blog-card__excerpt {
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0 0 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
