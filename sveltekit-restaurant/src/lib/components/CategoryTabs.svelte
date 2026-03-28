<script>
  let { categories = [], active = 'All', onSelect } = $props();
</script>

<div class="category-tabs">
  {#each categories as cat}
    <button
      class="category-tab"
      class:active={active === cat}
      onclick={() => onSelect(cat)}
    >
      {cat}
    </button>
  {/each}
</div>

<style>
  .category-tabs { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-bottom: 40px; }
  .category-tab {
    padding: 10px 24px; border-radius: 50px; border: 2px solid #e5e7eb;
    background: #fff; color: #64748b; font-weight: 600; font-size: 0.9rem;
    cursor: pointer; transition: all 0.2s;
  }
  .category-tab:hover { border-color: #b45309; color: #b45309; }
  .active {
    background: linear-gradient(135deg, #b45309, #d97706);
    color: #fff; border-color: transparent;
  }
</style>
