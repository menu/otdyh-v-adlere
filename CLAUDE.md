# Отдых в Адлере — SEO-сайт-путеводитель

## Обзор проекта

Многостраничный статический SEO-сайт-путеводитель по курорту Адлер (Сочи).
Цель — информационный контент для продвижения в поиске по гео-запросам ("отдых в Адлере", "пляжи Адлера" и т.д.).

Стек: **Eleventy (11ty)** + Nunjucks-шаблоны + JSON-данные → статический HTML + CSS + vanilla JS.

## Архитектура (11ty)

```
src/
  _includes/
    base.njk                  # Базовый layout: <html>, <head>, </body>
    header.njk                # Шапка сайта (общая)
    footer.njk                # Подвал (принимает данные для ссылок)
    components/
      hero.njk                # Hero-секция
      sticky-nav.njk          # Липкая навигация
      section-wrapper.njk     # Обёртка секции с title/intro
      faq-item.njk            # <details>/<summary> FAQ
      crosslink-card.njk      # Карточка "Читайте также"
      feature-card.njk        # icon + title + text
      district-card.njk       # Карточка района
      attraction-card.njk     # Карточка достопримечательности
      beach-card.njk          # Карточка пляжа (для хаб-страницы)
      bp-card.njk             # Полная карточка пляжа (для страницы пляжей)
      bp-overview-card.njk    # Обзорная карточка (icon + title + text)
      bp-kids-card.njk        # Рейтинг пляжей для детей
      bp-tip-card.njk         # Совет (icon + title + text)
      bp-temp-bar.njk         # Столбик температуры воды
      kid-card.njk            # Карточка "с детьми"
      excursion-card.njk      # Карточка экскурсии
      food-card.njk           # Карточка еды
      ... (по мере необходимости)
  _data/
    site.json                 # Глобальные данные: название, год, домен
  index.njk                   # Хабовая страница
  index.json                  # Данные для хаба (секции, карточки)
  plyazhi/
    index.njk                 # Страница пляжей
    index.json                # Данные о 22 пляжах
  css/
    styles.css                # Общие стили (BEM)
    plyazhi.css               # Стили страницы пляжей (bp-* блоки)
  js/
    script.js                 # Общий JS (burger, sticky nav, intersection observer)
    plyazhi.js                # JS страницы пляжей (фильтры таблицы)
  images/                     # (будущее) Изображения
_site/                        # Выход сборки — готовый статический HTML
```

## Процесс работы с контентом

### Создание новой страницы

1. Создать `src/<slug>/index.njk` — шаблон страницы (вызывает компоненты через `{% include %}` / макросы)
2. Создать `src/<slug>/index.json` — структурированные данные (текст, карточки, FAQ)
3. При необходимости — `css/<slug>.css` для уникальных стилей страницы
4. Запустить `npx @11ty/eleventy` → файлы появляются в `_site/`

### Принцип экономии токенов

- **Контент хранится в JSON**, не в HTML. Claude генерирует только данные.
- **Компоненты описаны 1 раз** в `_includes/components/`. Не дублировать разметку.
- **Layouts** покрывают header, footer, head — их НЕ нужно генерировать заново.
- Новая страница = ~100 строк шаблона + JSON с данными (вместо 1200 строк чистого HTML).

## Соглашения по коду

### CSS — BEM

- Блок: `feature-card`, `beach-card`, `sticky-nav` (слова через дефис)
- Элемент: `feature-card__title`, `hero__fact-value` (двойное подчёркивание)
- Модификатор: `section--alt`, `bp-card--featured`, `bp-card__badge--free` (двойной дефис)
- Страничный неймспейс: блоки уникальные для страницы пляжей используют префикс `bp-` (Beach Page)
- CSS-переменные определены в `:root` в `styles.css` — использовать их, не хардкодить значения
- Утилитарный класс `.container` — ограничитель ширины (`max-width: 1200px`)

### CSS-переменные (`:root`)

```css
--color-primary: #1a73e8;
--color-primary-dark: #1557b0;
--color-accent: #ff6b35;
--color-text: #1a1a2e;
--color-text-secondary: #555;
--color-text-light: #777;
--color-bg: #fff;
--color-bg-alt: #f5f7fa;
--color-bg-dark: #1a1a2e;
--color-border: #e0e4e8;
--color-success: #27ae60;
--color-danger: #e74c3c;
--font-main: 'Segoe UI', system-ui, -apple-system, sans-serif;
--container: 1200px;
--radius: 12px;
--radius-sm: 8px;
--shadow / --shadow-md / --shadow-lg;
--transition: 0.25s ease;
```

### HTML/Nunjucks

- Каждая секция: `<section class="section [section--alt]" id="anchor-id">`
- Чередование фона: каждая вторая секция получает `section--alt`
- Все секции внутри `<main>`
- Hero: `<section class="hero [hero--modifier]" id="hero">`
- FAQ: нативный `<details class="faq-item">` / `<summary class="faq-item__question">`
- Карточки-ссылки: `<a class="crosslink-card" href="...">`

### JavaScript

- Vanilla JS, без фреймворков и зависимостей
- Весь код обёрнут в `DOMContentLoaded`
- IntersectionObserver для: sticky nav active state, fade-in анимации карточек
- Фильтрация карточек через `data-*` атрибуты и toggle класса `hidden`
- Табы: `data-tab` / `data-season` → toggle класса `active`
- Каждая страница имеет свой JS-файл (общая логика дублируется — TODO: вынести в shared)

### Структура секции (паттерн)

```html
<section class="section [section--alt]" id="anchor">
  <div class="container">
    <h2 class="section__title">Заголовок</h2>
    <p class="section__intro">Вводный текст</p>
    <!-- grid с карточками -->
    <div class="section__more">
      <a href="#" class="btn btn--outline">Подробнее</a>
    </div>
  </div>
</section>
```

## Ключевые компоненты (шаблоны карточек)

### Универсальные (обе страницы)
| Компонент | Поля | Где используется |
|-----------|------|-----------------|
| `hero` | modifier, breadcrumbs[], title, subtitle, facts[{value, label}] | все страницы |
| `faq-item` | question, answer (HTML) | все страницы |
| `crosslink-card` | href, title, desc | все страницы |

### Хаб-страница (index)
| Компонент | Поля |
|-----------|------|
| `feature-card` | icon (emoji), title, text |
| `district-card` | slug, title, tag, tagMod, text, meta[{label, value}], pros[], cons[] |
| `attraction-card` | slug, category, title, text |
| `beach-card` | slug, tags, title, type, infra, text |
| `kid-card` | icon, title, text, age |
| `excursion-card` | slug, title, distance, text |
| `food-card` | title, price, text, highlight? |
| `health-card` | title, text |

### Страница пляжей (plyazhi)
| Компонент | Поля |
|-----------|------|
| `bp-card` | slug, zone, type, audience, paid, title, badge, badgeMod, tags[], attrs[{icon, text}], text, pros[], cons[], featured? |
| `bp-overview-card` | icon, title, text |
| `bp-kids-card` | rank, medal (gold/silver/bronze), slug, title, why |
| `bp-price-card` | title, items[{text, price}] |
| `bp-tip-card` | icon, title, text |
| `bp-temp-bar` | month, value, barHeight, peak? |
| `bp-sand-card` | modifier (free/paid), title, items[{slug, name, desc}] |

## Данные для фильтрации (data-атрибуты)

Карточки `bp-card` используют:
- `data-zone`: center | kurortny | imeretinka | wild
- `data-type`: galka | pesok | galka-pesok
- `data-audience`: all | kids | quiet
- `data-paid`: free | paid

## Команды

```bash
npm run build        # Собрать сайт в _site/
npm run dev          # Dev-сервер с hot reload
```

## Research

Папка `research/` содержит markdown-файлы с анализом конкурентов и поисковых интентов.
Использовать их как источник данных при создании новых страниц.

## Важно

- Сайт на русском языке. Весь контент — на русском.
- Год в контенте: **2026** (обновлять ежегодно).
- Домен: `otdyh-v-adlere.ru`
- Изображения пока через CSS-градиенты (заглушки). В будущем — реальные фото.
- SEO: каждая страница имеет уникальный `<title>` и `<meta description>`.
