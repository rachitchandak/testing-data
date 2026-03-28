<template>
  <form class="search-bar" @submit.prevent>
    <div class="search-bar__field">
      <span class="search-bar__icon">📍</span>
      <input type="text" placeholder="Where to?" class="search-bar__input" />
    </div>
    <div class="search-bar__field">
      <span class="search-bar__icon">📅</span>
      <input type="date" class="search-bar__input" />
    </div>
    <div class="search-bar__field">
      <span class="search-bar__icon">👥</span>
      <select class="search-bar__input">
        <option>1 Guest</option>
        <option>2 Guests</option>
        <option>3 Guests</option>
        <option>4+ Guests</option>
      </select>
    </div>
    <button type="submit" class="search-bar__btn">Search</button>
  </form>
</template>

<style scoped>
.search-bar {
  display: flex;
  gap: 12px;
  background: #fff;
  padding: 12px;
  border-radius: 16px;
  box-shadow: 0 8px 40px rgba(0,0,0,0.1);
  max-width: 900px;
  margin: -40px auto 48px;
  position: relative;
  z-index: 10;
}
.search-bar__field {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
}
.search-bar__icon { font-size: 1.1rem; }
.search-bar__input {
  border: none;
  outline: none;
  font-size: 0.9rem;
  width: 100%;
  font-family: inherit;
  background: transparent;
}
.search-bar__btn {
  background: linear-gradient(135deg, #0ea5e9, #06b6d4);
  color: #fff;
  border: none;
  padding: 12px 32px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  white-space: nowrap;
}
</style>
