<script>
  let { time = '', date = '', guests = 2 } = $props();
</script>

<aside class="reservation-widget">
  <h3 class="reservation-widget__title">🍽️ Make a Reservation</h3>
  <form class="reservation-widget__form" onsubmit={(e) => e.preventDefault()}>
    <label class="form-field">
      <span>Date</span>
      <input type="date" value={date} />
    </label>
    <label class="form-field">
      <span>Time</span>
      <select>
        <option>6:00 PM</option>
        <option>7:00 PM</option>
        <option>8:00 PM</option>
        <option>9:00 PM</option>
      </select>
    </label>
    <label class="form-field">
      <span>Guests</span>
      <select>
        <option>1 Guest</option>
        <option selected>2 Guests</option>
        <option>3 Guests</option>
        <option>4 Guests</option>
        <option>5+ Guests</option>
      </select>
    </label>
    <button type="submit" class="reservation-widget__btn">Reserve Table</button>
  </form>
</aside>

<style>
  .reservation-widget {
    background: #fff; border-radius: 20px; padding: 28px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.08); position: sticky; top: 100px;
  }
  .reservation-widget__title { font-size: 1.2rem; font-weight: 700; margin: 0 0 24px; color: #1a1a2e; }
  .reservation-widget__form { display: flex; flex-direction: column; gap: 16px; }
  .form-field { display: flex; flex-direction: column; gap: 6px; }
  .form-field span { font-size: 0.8rem; font-weight: 600; color: #475569; text-transform: uppercase; }
  .form-field input, .form-field select {
    padding: 12px 16px; border: 2px solid #e5e7eb; border-radius: 12px;
    font-size: 0.9rem; font-family: inherit; background: #fff;
  }
  .form-field input:focus, .form-field select:focus { border-color: #b45309; outline: none; }
  .reservation-widget__btn {
    background: linear-gradient(135deg, #b45309, #d97706);
    color: #fff; border: none; padding: 14px; border-radius: 12px;
    font-weight: 700; font-size: 1rem; cursor: pointer; margin-top: 8px;
  }
</style>
