<template>
  <div class="author-chip">
    <img :src="avatar" :alt="name" class="author-chip__avatar" />
    <span class="author-chip__name">{{ name }}</span>
  </div>
</template>

<script setup>
defineProps(['name', 'avatar']);
</script>

<style scoped>
.author-chip {
  display: flex;
  align-items: center;
  gap: 10px;
}
.author-chip__avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}
.author-chip__name {
  font-weight: 600;
  font-size: 0.85rem;
  color: #334155;
}
</style>
