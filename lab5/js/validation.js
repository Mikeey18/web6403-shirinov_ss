// Правила валидации: каждая функция возвращает текст ошибки или '' если всё ок.
const RULES = {
  name: (v) => {
    if (!v.trim()) return 'Введите имя';
    if (v.trim().length < 2) return 'Минимум 2 символа';
    if (!/^[А-Яа-яЁёA-Za-z\s-]+$/.test(v)) return 'Только буквы, пробел и дефис';
    return '';
  },
  phone: (v) => {
    if (!v.trim()) return 'Введите телефон';
    if (!/^\+?[\d\s()-]{10,18}$/.test(v)) return 'Формат: +7 (999) 123-45-67';
    return '';
  },
  date: (v) => {
    if (!v) return 'Выберите дату';
    const today = new Date().toISOString().slice(0, 10);
    if (v < today) return 'Дата не может быть в прошлом';
    return '';
  },
  time: (v) => {
    if (!v) return 'Выберите время';
    const [h, m] = v.split(':').map(Number);
    const total = h * 60 + m;
    if (total < 10 * 60 || total > 23 * 60) return 'Работаем с 10:00 до 23:00';
    return '';
  },
  guests: (v) => (!v ? 'Выберите количество гостей' : ''),
  consent: (v, el) => (el.checked ? '' : 'Необходимо согласие'),
};

export function initValidation(form) {
  const fields = form.querySelectorAll('input[name], select[name], textarea[name]');

  const validateField = (el) => {
    const rule = RULES[el.name];
    if (!rule) return true;
    const hint = form.querySelector(`.field-hint[data-for="${el.name}"]`);
    const error = rule(el.value, el);
    if (hint) {
      hint.textContent = error;
      hint.classList.toggle('is-error', !!error);
      hint.classList.toggle('is-ok', !error && el.value.trim() !== '');
    }
    el.classList.toggle('is-invalid', !!error);
    el.classList.toggle('is-valid', !error && el.value.trim() !== '');
    return !error;
  };

  fields.forEach((el) => {
    // В процессе ввода — «мягкая» проверка (не ругаемся на пустое поле)
    el.addEventListener('input', () => {
      if (el.value.trim() !== '' || el.type === 'checkbox') validateField(el);
    });
    // При потере фокуса — жёсткая проверка
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('change', () => validateField(el));
  });

  return {
    validateAll() {
      let ok = true;
      fields.forEach((el) => { if (!validateField(el)) ok = false; });
      return ok;
    },
  };
}