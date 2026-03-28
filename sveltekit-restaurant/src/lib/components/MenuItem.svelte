<script>
  let { name, description, price, image, tags = [], spicy = false, vegetarian = false } = $props();
</script>

<article class="menu-item">
  <div class="menu-item__image-wrapper">
    <img src={image} alt={name} class="menu-item__image" />
    <div class="menu-item__badges">
      {#if vegetarian}
        <span class="badge badge--veg">🌱 Veg</span>
      {/if}
      {#if spicy}
        <span class="badge badge--spicy">🌶️ Spicy</span>
      {/if}
    </div>
  </div>
  <div class="menu-item__content">
    <div class="menu-item__header">
      <h3 class="menu-item__name">{name}</h3>
      <span class="menu-item__price">${price}</span>
    </div>
    <p class="menu-item__desc">{description}</p>
    <div class="menu-item__tags">
      {#each tags as tag}
        <span class="menu-item__tag">{tag}</span>
      {/each}
    </div>
    <button class="menu-item__order">Add to Order</button>
  </div>
</article>

<style>
  .menu-item {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 4px 24px rgba(0,0,0,0.06);
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .menu-item:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.12);
  }
  .menu-item__image-wrapper { position: relative; height: 200px; overflow: hidden; }
  .menu-item__image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
  .menu-item:hover .menu-item__image { transform: scale(1.06); }
  .menu-item__badges { position: absolute; top: 12px; right: 12px; display: flex; gap: 6px; }
  .badge { padding: 4px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 600; backdrop-filter: blur(8px); }
  .badge--veg { background: rgba(34,197,94,0.9); color: #fff; }
  .badge--spicy { background: rgba(239,68,68,0.9); color: #fff; }
  .menu-item__content { padding: 20px; }
  .menu-item__header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
  .menu-item__name { margin: 0; font-size: 1.1rem; font-weight: 700; color: #1a1a2e; }
  .menu-item__price { font-size: 1.2rem; font-weight: 700; color: #b45309; }
  .menu-item__desc { color: #64748b; font-size: 0.85rem; line-height: 1.5; margin: 0 0 12px; }
  .menu-item__tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }
  .menu-item__tag { background: #fef3c7; color: #92400e; padding: 3px 10px; border-radius: 12px; font-size: 0.7rem; font-weight: 500; }
  .menu-item__order {
    width: 100%;
    background: linear-gradient(135deg, #b45309, #d97706);
    color: #fff; border: none; padding: 12px; border-radius: 12px;
    font-weight: 600; cursor: pointer; transition: opacity 0.2s;
  }
  .menu-item__order:hover { opacity: 0.9; }
</style>
