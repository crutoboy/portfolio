const storageKey = 'crutoboy_portfolio_dark_mode';
const themeSwitch = document.getElementById('darkModeSwitch');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function setTheme(isDark, save = true) {
  document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');

  if (themeSwitch) {
    themeSwitch.checked = isDark;
  }

  if (save) {
    try {
      localStorage.setItem(storageKey, String(isDark));
    } catch (_) {
      // Тема продолжит работать и без доступа к localStorage.
    }
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(storageKey);
} catch (_) {
  // Используем системную тему, если localStorage недоступен.
}

const initialIsDark = savedTheme === null
  ? systemTheme.matches
  : savedTheme === 'true';

setTheme(initialIsDark, false);

if (themeSwitch) {
  themeSwitch.addEventListener('change', () => {
    setTheme(themeSwitch.checked);
  });
}

// Пока пользователь не выбрал тему вручную, следуем за настройками системы.
systemTheme.addEventListener?.('change', (event) => {
  let userHasChoice = false;
  try {
    userHasChoice = localStorage.getItem(storageKey) !== null;
  } catch (_) {
    // При недоступном хранилище продолжаем следовать системной теме.
  }

  if (!userHasChoice) {
    setTheme(event.matches, false);
  }
});

document.getElementById('currentYear').textContent = new Date().getFullYear();
