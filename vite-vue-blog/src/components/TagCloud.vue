<template>
  <aside class="tag-cloud">
    <h3 class="tag-cloud__title">Popular Tags</h3>
    <div class="tag-cloud__tags">
      <span v-for="tag in tags" :key="tag" class="tag-cloud__tag" @click="$emit('tagClick', tag)">
        #{{ tag }}
      </span>
    </div>
  </aside>
</template>

<script setup>
defineProps({ tags: { type: Array, default: () => [] } });
defineEmits(['tagClick']);
</script>

<style scoped>
.tag-cloud {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}
.tag-cloud__title {
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 16px;
}
.tag-cloud__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag-cloud__tag {
  background: #f1f5f9;
  color: #475569;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}
.tag-cloud__tag:hover {
  background: linear-gradient(135deg, #f97316, #ef4444);
  color: #fff;
}
</style>
