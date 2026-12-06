import { initValidation } from './validation.js';

const API_URL = 'http://localhost:3001';

class BookingRequest {
  constructor({ name, phone, date, time, guests, occasion, comment }) {
    this.name = name;
    this.phone = phone;
    this.date = date;
    this.time = time;
    this.guests = Number(guests);
    this.occasion = occasion;
    this.comment = comment || 'Не указаны';
    this.createdAt = new Date().toISOString();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#booking-form');
  const status = document.querySelector('#form-status');
  const dateInput = document.querySelector('#booking-date');
  dateInput.min = new Date().toISOString().slice(0, 10);

  const validator = initValidation(form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validator.validateAll()) {
      status.textContent = 'Проверьте выделенные поля';
      status.style.color = '#e07a5f';
      return;
    }

    const values = Object.fromEntries(new FormData(form).entries());
    const request = new BookingRequest(values);

    status.textContent = 'Отправляем...';
    status.style.color = '';

    try {
      const response = await fetch(`${API_URL}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(request),
      });
      if (!response.ok) throw new Error(`Сервер вернул ${response.status}`);

      status.textContent = 'Заявка успешно отправлена! Мы скоро свяжемся.';
      status.style.color = 'var(--color-success)';
      form.reset();
      form.querySelectorAll('.field-hint').forEach(h => { h.textContent = ''; h.className = 'field-hint'; });
      form.querySelectorAll('.is-valid, .is-invalid').forEach(el => el.classList.remove('is-valid', 'is-invalid'));
    } catch (error) {
      console.error('Ошибка отправки:', error);
      status.textContent = 'Не удалось связаться с сервером. Проверьте, что mock-json-server запущен (npm run api).';
      status.style.color = '#e07a5f';
    }
  });
});