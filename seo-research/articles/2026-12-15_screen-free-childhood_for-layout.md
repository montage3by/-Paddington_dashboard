# Вёрстка статьи: Screen-Free Childhood · paddingtonparkdubai.com

Задание для вёрстки в Tilda. Текст статьи переносится как есть. Пометки в квадратных скобках и служебные разделы не публикуются.

Фото прикладываются отдельными файлами (5 шт.). В этом файле указано, куда ставить каждое, с alt и подписью. Исходник с брифом и источниками: `seo-research/articles/2026-12-15_screen-free-childhood_en.md`.

---

## 1. Как собрать страницу

1. В Tilda продублировать страницу `blog/nursery-arjan-al-barsha-south`. Шапка (`blog/1-header.html`), форма «COME AND SEE PADDINGTON PARK» и подвал (`blog/3-footer.html`) остаются.
2. В HTML-блоке статьи (T123) заменить содержимое, сохранив классы `ppb-*`: стили, шрифты и цвета подтянутся сами. Порядок блоков — раздел 4.
3. Загрузить 5 фото в Tilda (раздел 3) и вставить их ссылки в `src`.
4. Заполнить настройки страницы (раздел 2), обложку загрузить на вкладке «Социальные сети».
5. Вставить JSON-LD в конец HTML-блока статьи (раздел 5).
6. Добавить карточку на `/blog` (раздел 6), опубликовать и пройти чек-лист (раздел 7).

---

## 2. Настройки страницы (SEO)

| Поле в Tilda | Значение |
|---|---|
| Адрес страницы | `blog/screen-free-childhood` |
| Title (59) | `Screen-Free Childhood: Why We Choose Play \| Paddington Park` |
| Description (151) | `Why our British nursery in Arjan is screen-free: more conversation, learning through play and real experiences. Plus simple screen time ideas for home.` |
| Canonical | `https://paddingtonparkdubai.com/blog/screen-free-childhood` |
| Индексация | разрешена (без noindex) |
| Язык страницы | `en` |
| og:title | `Why We Choose a Screen-Free Childhood` |
| og:description | `Screen-free isn't about taking something away. It's about what we make room for: conversation, play and real experiences.` |
| og:image | `screen-free-childhood-paddington-park-og.jpg` (1200×630) |
| og:type | `article` |

**Ключевые запросы** (уже вписаны в текст, по 1–2 раза): british nursery · nursery in Dubai · EYFS · screen-free nursery · screen time for toddlers · screen-free childhood · learning through play · play-based learning.

---

## 3. Фото

| № | Файл | Размер | Где | alt | Подпись (`figcaption`) |
|---|---|---|---|---|---|
| 1 | `screen-free-swing-teacher-paddington-park.jpg` | 800×1200 | Первый экран (`ppb-hero__photo`, `itemprop="image"`) | `Teacher and toddler laughing together on a swing at Paddington Park, Arjan` | — |
| 2 | `toddler-sand-play-paddington-park.jpg` | 900×1200 | Пара в «Learning through doing», слева | `Toddler exploring sand with his hands in the outdoor park at Paddington Park` | Подпись одна на пару: Sand, hoops and open space: learning happens through hands and feet. |
| 3 | `toddler-hoops-indoor-play-paddington-park.jpg` | 900×1200 | Та же пара, справа | `Toddler stepping through hoops in the indoor play space at Paddington Park` | |
| 4 | `child-slide-outdoor-park-paddington-park.jpg` | 900×1200 | «Everyday moments that teach», одиночное | `Child sliding down a wooden slide in the park at Paddington Park nursery` | Every climb, slide and try builds confidence. |
| og | `screen-free-childhood-paddington-park-og.jpg` | 1200×630 | Вкладка «Социальные сети» | — | — |

Код пары, как в статье об Arjan:
```html
<figure class="ppb-fig ppb-fig_pair"><img src="[ссылка на фото 2]" alt="[alt 2]" loading="lazy" width="900" height="1200"><img src="[ссылка на фото 3]" alt="[alt 3]" loading="lazy" width="900" height="1200"><figcaption>Sand, hoops and open space: learning happens through hands and feet.</figcaption></figure>
```

Одиночное фото (в блоге Arjan раньше не встречалось, поэтому ширину ограничиваем, чтобы вертикальный кадр не растянулся на всю колонку):
```html
<figure class="ppb-fig" style="max-width:480px;margin-left:auto;margin-right:auto"><img src="[ссылка на фото 4]" alt="[alt 4]" loading="lazy" width="900" height="1200"><figcaption>Every climb, slide and try builds confidence.</figcaption></figure>
```

---

## 4. Блоки страницы (сверху вниз)

### 4.1. Хлебные крошки `ppb-crumbs`

Home / Parent guides / Screen-free childhood

Ссылки: Home → `https://paddingtonparkdubai.com/`, Parent guides → `/blog`.

### 4.2. Первый экран `ppb-hero`

**Метка:** Parent guide

**H1:** Why We Choose a Screen-Free Childhood at Paddington Park

**Лид (`ppb-lead`):**
Screens are part of family life in Dubai, and there's no need to feel guilty about that. At our nursery, though, we've chosen to be screen-free. Not because we want to take something away from children, but because of what we make room for instead: conversation, play and real experiences they can touch, try and share.

**Строка `ppb-meta`:** `<time datetime="ГГГГ-ММ-ДД">[дата публикации]</time>` · 4 min read · Paddington Park, Arjan

**Фото `ppb-hero__photo`:** фото 1 (качели).

### 4.3. Оглавление `ppb-toc` — «In this guide»

1. What screen-free really means → `#screen-free`
2. More moments of connection → `#connection`
3. Learning through doing → `#doing`
4. Everyday moments that teach → `#everyday`
5. Screen time at home: simple ideas → `#at-home`
6. Frequently asked questions → `#faq`

### 4.4. Текст статьи `ppb-body`

## What screen-free really means
[id="screen-free"]

[Блок `ppb-answer`, как «Short answer» в статье о KHDA]
- `ppb-answer__label`: Short answer
- `ppb-answer__big`: It's about what we make room for.

Being screen-free isn't a ban, and it isn't a judgement of families. It simply means that, during the day at nursery, children have something else to do. There's so much to discover around them already: sand to dig, friends to chase, stories to tell and questions to ask. A screen would only get in the way.

## More moments of connection
[id="connection"]

Young children learn to talk by talking. Every conversation at drop-off, every shared story and every "Look what I found!" helps them build language, make friends and understand others.

These small moments add up:

[Список `ppb-list`]
- talking about what they see and do;
- listening to stories and making up their own;
- taking turns, sharing and solving small disagreements;
- reading faces and learning how others feel.

A screen can show a child a story. A person can tell it with them, answer their questions and laugh at the funny parts together.

## Learning through doing
[id="doing"]

Children understand the world through their hands and bodies. They touch, move, build, pour, climb and try again. When they make their own choices, they also learn to explore, imagine and discover.

The EYFS, the British framework for children from birth to five, describes this as the way young children learn best: playing and exploring, being active and creating their own ideas. In a British nursery, play isn't a break from learning. It is the learning.

[ФОТО-ПАРА · фото 2 + фото 3]

At Paddington Park, our campus gives children room to do exactly that. There's an outdoor park for the cooler months, an indoor gym for the summer and a theatre for stories, music and make-believe.

## Everyday moments that teach
[id="everyday"]

Some of the most important learning doesn't look like a lesson at all. A chat on the swings. A game children invent together, with rules that change every five minutes. A slide that feels a little too high until, one day, it doesn't.

These everyday experiences help children explore, connect with others and make sense of the world. Childhood is meant to be experienced, not just watched.

[ФОТО 4 · одиночное]

## Screen time at home: simple ideas
[id="at-home"]

Every family finds its own balance. If you'd like a reference point, the World Health Organization advises no screen time for babies under one, and no more than one hour a day for children aged two to four, with less being better.

A few ideas that many families find easy:

[Список `ppb-list`]
- keep meals and the drive to nursery screen-free and use them for a chat;
- offer a box of simple things to explore: cups, spoons, fabric, boxes;
- read a short story together before bed;
- when you do use a screen, watch together and talk about it.

## Frequently asked questions
[id="faq"; компонент `ppb-faq`: каждый вопрос — `<details><summary>…</summary><p>…</p></details>`, первый с `open`]

**What does screen-free mean at nursery?**
It means children don't use tablets, phones or TV during their day at nursery. Instead, they play, talk, explore and learn through hands-on activities.

**How much screen time is OK for a toddler?**
The World Health Organization advises no screen time for babies under one and no more than one hour a day for children aged two to four. Less is better.

**How do children learn in a British nursery?**
A British nursery following the EYFS helps children learn through play, conversation and hands-on experiences, guided by teachers who know each child.

### 4.5. Финальный блок `ppb-cta`

## Childhood is meant to be experienced
[id="ppb-visit"]

Paddington Park is a [British nursery in Arjan](https://paddingtonparkdubai.com/), Al Barsha South, following the EYFS for children from 45 days to FS2. Our purpose-built 29,000 sq ft campus has a large outdoor park, an indoor gym and a theatre, so children have space to play, connect and discover the world for themselves. We're open daily from 8 AM to 7 PM.

Book a tour and see a screen-free day in action.

[Плитки `ppb-facts`]
- **Screen-free** · Play-based days
- **45 days–FS2** · British EYFS
- **Park & gym** · Indoors and out
- **8 AM–7 PM** · Open daily

[Кнопки `ppb-btns`]
- `ppb-btn ppb-btn_fill` **Book a tour** → `#pp-form`
- `ppb-btn ppb-btn_line` **WhatsApp us** → `https://wa.me/971521290607?text=Hello%21%20I%27d%20like%20to%20book%20a%20tour%20of%20Paddington%20Park.` (`target="_blank" rel="noopener"`)

### 4.6. Микроразметка внутри статьи

Как в статье об Arjan: у `<article class="ppb-art">` — `itemscope itemtype="https://schema.org/Article"`; у H1 — `itemprop="headline"`; у `<time>` — `itemprop="datePublished"`; у фото первого экрана — `itemprop="image"`; у текста — `itemprop="articleBody"`; перед `</article>` — `<meta itemprop="author" content="Paddington Park">`.

---

## 5. Разметка JSON-LD

Вставить в конец HTML-блока статьи. Заменить `ГГГГ-ММ-ДД` на дату публикации и `[ссылка на обложку]` на адрес обложки из Tilda.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Why We Choose a Screen-Free Childhood at Paddington Park",
      "description": "Why our British nursery in Arjan is screen-free: more conversation, learning through play and real experiences. Plus simple screen time ideas for home.",
      "inLanguage": "en-GB",
      "datePublished": "ГГГГ-ММ-ДД",
      "dateModified": "ГГГГ-ММ-ДД",
      "image": "[ссылка на обложку]",
      "author": { "@type": "Organization", "name": "Paddington Park", "url": "https://paddingtonparkdubai.com/" },
      "publisher": { "@type": "Organization", "name": "Paddington Park", "url": "https://paddingtonparkdubai.com/" },
      "mainEntityOfPage": "https://paddingtonparkdubai.com/blog/screen-free-childhood"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "What does screen-free mean at nursery?", "acceptedAnswer": { "@type": "Answer", "text": "It means children don't use tablets, phones or TV during their day at nursery. Instead, they play, talk, explore and learn through hands-on activities." } },
        { "@type": "Question", "name": "How much screen time is OK for a toddler?", "acceptedAnswer": { "@type": "Answer", "text": "The World Health Organization advises no screen time for babies under one and no more than one hour a day for children aged two to four. Less is better." } },
        { "@type": "Question", "name": "How do children learn in a British nursery?", "acceptedAnswer": { "@type": "Answer", "text": "A British nursery following the EYFS helps children learn through play, conversation and hands-on experiences, guided by teachers who know each child." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://paddingtonparkdubai.com/" },
        { "@type": "ListItem", "position": 2, "name": "Parent guides", "item": "https://paddingtonparkdubai.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Screen-free childhood", "item": "https://paddingtonparkdubai.com/blog/screen-free-childhood" }
      ]
    }
  ]
}
</script>
```

---

## 6. Карточка на `/blog`

| Поле | Значение |
|---|---|
| Тема (фильтр) | Play (если фильтра нет — EYFS) |
| Заголовок | Why We Choose a Screen-Free Childhood |
| Анонс | Screen-free isn't about taking something away. It's about what we make room for: conversation, play and real experiences. |
| Время чтения | 4 min read |
| Ссылка | `/blog/screen-free-childhood` |
| Фото | фото 1 (качели), тот же alt |

**Перелинковка** (после публикации): в статье `/blog/nursery-arjan-al-barsha-south`, раздел «Space to play, indoors and out», добавить в конце: `Read why our days are screen-free.` со ссылкой на эту статью.

---

## 7. Чек-лист после публикации

- [ ] Код 200, один H1, H2 совпадают с оглавлением, якоря работают.
- [ ] Title, Description и canonical — из раздела 2; обложка видна при отправке ссылки в WhatsApp.
- [ ] Все 4 фото на своих местах, с alt и подписями; у фото кроме первого — `loading="lazy"`.
- [ ] JSON-LD без ошибок в Rich Results Test (https://search.google.com/test/rich-results).
- [ ] «Book a tour» ведёт к форме, «WhatsApp us» открывает чат.
- [ ] Карточка на `/blog` ведёт на статью, адрес есть в `sitemap.xml`.
- [ ] Индексация запрошена в Search Console.

**До публикации подтвердить у клиента:** screen-free действует во всех группах; можно ссылаться на рекомендации ВОЗ; родители согласны на фото детей на сайте.
