const API_URL = 'http://localhost:3001';
const REFRESH_MS = 5 * 60 * 1000; // 5 минут

const grid = document.querySelector('#menu-grid');
const loader = document.querySelector('#menu-loader');

function renderDishes(dishes) {
  grid.innerHTML = dishes.map((d) => `
    <article class="dish">
      <img class="dish__image" src="${d.image}" alt="${d.name}">
      <div class="dish__body">
        <div class="dish__top">
          <h3>${d.name}</h3>
          <span class="dish__price">${d.price} ₽</span>
        </div>
        <p>${d.description}</p>
      </div>
    </article>
  `).join('');
}

async function loadDishes() {
  loader.textContent = 'Обновление меню...';
  loader.classList.remove('is-error');
  try {
    const response = await fetch(`${API_URL}/dishes`);
    if (!response.ok) throw new Error(`Ошибка ${response.status}`);
    const dishes = await response.json();
    renderDishes(dishes);
    loader.textContent = `Обновлено: ${new Date().toLocaleTimeString('ru-RU')}`;
  } catch (error) {
    console.error('Не удалось загрузить меню:', error);
    loader.textContent = 'Не удалось загрузить меню. Повторим через 5 минут.';
    loader.classList.add('is-error');
    // при ошибке оставляем старый контент, не затираем
  }
}

// Первая загрузка + периодическое обновление
loadDishes();
setInterval(loadDishes, REFRESH_MS);