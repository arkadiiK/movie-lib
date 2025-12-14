# Movie Library App

Застосунок для пошуку та відстеження фільмів на базі **The Movie Database (TMDB)**.
Розроблено як крос-платформний додаток (Android) з використанням **Ionic**, **Capacitor** та **Vanilla JS**.

## Функціонал
* **Розумний пошук:** Підтримка пошуку за назвою фільму, іменем актора або жанром.
* **Детальна інформація:** Перегляд постерів, рейтингу, сюжету та акторського складу.
* **Локальне збереження:** Список "Бажане" зберігається у пам'яті пристрою (Native Preferences).
* **Dark UI:** Сучасний темний інтерфейс у стилі кінотеатрів.

## 🛠 Технологічний стек
* **Core:** HTML5, CSS3, Modern JavaScript (ES6+ Modules)
* **UI Framework:** Ionic Core (Web Components)
* **Native Bridge:** Capacitor JS
* **Build Tool:** Vite
* **API:** TMDB API v3

## Як запустити проект

### 1. Встановлення залежностей
```bash
npm install
```

### 2. Запуск у браузері (Development)
```bash
npx vite
```

### 3. Збірка для Android
```bash
npx vite build
npx cap sync
npx cap open android
```

