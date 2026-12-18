# TOSHKENT — premium restoran sayti

React + Vite asosidagi restoran sayti (o'zbek, rus, ingliz tillarida).

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ papkaga yig'ish
```

---

## 1. Saytni bo'laklash

### Sahifalar ro'yxati

| # | Sahifa | Vazifasi |
|---|--------|----------|
| 1 | **Bosh sahifa** (`home`) | Restoran bilan tanishtirish, menyu, banket, yangiliklar, galereya |
| 2 | **Menyu sahifasi** (`menu`) | Tanlangan kategoriya bo'yicha taomlar, og'irligi va narxi |
| 3 | **Bron qilish** (modal oyna) | Stol bron qilish formasi — har ikki sahifadan ochiladi |

### Bosh sahifaning bo'limlari

1. **Navbar + Hero** — logotip, menyu havolalari, til almashtirgich, fon video, "Bron qilish" tugmasi
2. **Menyu** — menyu kategoriyalari kartochkalari (Nonushta, Biznes-lanch, Asosiy menyu, Desertlar, Bar...) ✅ *qurildi*
3. **Restoranimiz haqida** — matn, rasm va bron tugmasi
4. **Banketlar** — banket zallari va sig'imi
5. **Yangiliklar va Tadbirlar** — tadbir kartochkalari, karusel (oldinga/orqaga) ✅ *qurildi*
6. **Galereya** — rasmlar, bosilganda kattalashadi (lightbox)
7. **Footer** — manzil, telefon, ish vaqti, ijtimoiy tarmoqlar

---

## 2. Ikki bo'lim uchun promptlar

Har bir prompt 3 qismdan iborat: **Kontekst** → **Vazifa** → **Talablar (natija formati)**.

### Prompt 1 — "Menyu" bo'limi

> **Kontekst:** Men React + Vite'da "TOSHKENT" premium restoran saytini qilyapman. Sayt 3 tilda (`uz`, `ru`, `en`), joriy til `lang` prop orqali keladi. Ma'lumotlar `src/data/restaurantData.js` dagi `MENU_CATEGORIES` massivida: har bir elementda `id`, `image`, `titles: { uz, ru, en }` bor.
>
> **Vazifa:** Bosh sahifa uchun "Menyu" bo'limini (`MenuGridSection.jsx`) yoz. Tepada sarlavha va o'ng tomonda "To'liq menyu" tugmasi, pastda kategoriyalar to'ri (grid) bo'lsin. Har bir kategoriya — rasm va nomdan iborat kartochka.
>
> **Talablar:**
> - Kartochka **alohida komponent** bo'lsin: `MenuCategoryCard.jsx`, props: `image`, `title`, `onClick`.
> - Kartochkalar `MENU_CATEGORIES.map()` orqali chiqarilsin, `key={cat.id}`.
> - Kartochka bosilganda `onSelectCategory(cat.id)` chaqirilsin (menyu sahifasiga o'tadi); klaviaturada `Enter` ham ishlasin.
> - Rasmlarda `alt` va `loading="lazy"` bo'lsin.
> - Faqat mavjud CSS klasslaridan foydalan: `menu-tiles-grid`, `menu-tile`, `menu-tile-media`, `menu-tile-title`. Yangi kutubxona qo'shma.
> - Natija: ikkala faylning to'liq kodi.

### Prompt 2 — "Yangiliklar va Tadbirlar" bo'limi

> **Kontekst:** Shu "TOSHKENT" restoran sayti (React + Vite, 3 til, `lang` va `t` tarjimalar obyekti prop orqali keladi). Ma'lumotlar `NEWS_ITEMS` massivida: `id`, `date`, `image`, `title: { uz, ru, en }`, `summary: { uz, ru, en }`. Ikonkalar uchun `lucide-react` o'rnatilgan.
>
> **Vazifa:** Bosh sahifa uchun "Yangiliklar va Tadbirlar" bo'limini (`NewsSection.jsx`) yoz: sarlavha, o'ngda ‹ › tugmalari, bir vaqtda 2 ta yangilik kartochkasi, pastda sahifa nuqtalari (dots).
>
> **Talablar:**
> - Kartochka **alohida komponent**: `NewsCard.jsx`, props: `image`, `date`, `title`, `summary`.
> - Ko'rinadigan elementlar `visibleItems.map()` bilan chiqarilsin, `key={item.id}`.
> - Karusel `useState` bilan: oxiridan keyin boshiga qaytsin (aylanma), nuqta bosilganda o'sha sahifaga o'tsin.
> - Tugmalarda `aria-label` bo'lsin.
> - CSS klasslari: `news-grid`, `news-card`, `news-card-img`, `news-card-body`, `news-date`, `news-title`, `news-summary`, `carousel-dots`, `carousel-dot`, `is-active`.
> - Natija: ikkala faylning to'liq kodi.

---

## 3. Qurilgan bo'limlar

| Bo'lim | Bo'lim fayli | Kartochka komponenti | Props |
|--------|--------------|----------------------|-------|
| Menyu | `src/components/MenuGridSection.jsx` | `src/components/MenuCategoryCard.jsx` | `image`, `title`, `onClick` |
| Yangiliklar | `src/components/NewsSection.jsx` | `src/components/NewsCard.jsx` | `image`, `date`, `title`, `summary` |

Ikkalasida ham kartochkalar `.map()` orqali ma'lumotlar massividan chiqariladi.

---

## 4. Tuzatuvchi prompt

AI birinchi variantda kartochkani bo'lim faylining ichida yozib qo'ydi (alohida komponent emas) va `key` hamda klaviatura bilan boshqaruvni unutdi. Shuning uchun quyidagi prompt yozildi:

> Sen kartochkani `MenuGridSection.jsx` ichida to'g'ridan-to'g'ri yozib qo'yding — men uni **alohida komponent** qilishni so'ragandim. Tuzat:
> 1. Kartochkani `src/components/MenuCategoryCard.jsx` fayliga chiqar, props: `image`, `title`, `onClick`.
> 2. `MenuGridSection` da `MENU_CATEGORIES.map((cat) => <MenuCategoryCard key={cat.id} ... />)` ishlat — `key` unutilgan edi.
> 3. Kartochkaga `role="button"`, `tabIndex={0}` va `Enter` bosilganda `onClick` ishlashini qo'sh.
> 4. Rasmga `alt={title}` qo'y.
> Boshqa joyini o'zgartirma, faqat shu ikki faylning yangi kodini ber.

Xuddi shu tuzatish "Yangiliklar" bo'limiga ham qo'llandi (`NewsCard.jsx`).
