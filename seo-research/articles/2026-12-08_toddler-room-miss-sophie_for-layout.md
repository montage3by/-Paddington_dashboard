# Вёрстка статьи: Meet Miss Sophie · paddingtonparkdubai.com

Задание для вёрстки в Tilda. Текст статьи переносится как есть. Служебные пометки в квадратных скобках и блоки «Настройки» не публикуются.

Исходник с расшифровкой рилса и источниками: `seo-research/articles/2026-12-08_toddler-room-ms-sophie_en.md`.

---

## 1. Как собрать страницу

1. В Tilda продублировать страницу `blog/nursery-arjan-al-barsha-south`. Шапка (`blog/1-header.html`), форма «COME AND SEE PADDINGTON PARK» и подвал (`blog/3-footer.html`) остаются.
2. В HTML-блоке статьи (T123) заменить содержимое, сохранив классы `ppb-*`: стили, шрифты и цвета подтянутся сами. Порядок блоков — раздел 3.
3. Заполнить настройки страницы — раздел 2.
4. Вставить разметку JSON-LD в конец HTML-блока статьи, как в статье об Arjan (раздел 4).
5. Добавить карточку на `/blog` (раздел 5).
6. Опубликовать и пройти чек-лист (раздел 6).

---

## 2. Настройки страницы (SEO)

| Поле в Tilda | Значение |
|---|---|
| Адрес страницы | `blog/toddler-room-2-3-years` |
| Title (58 знаков) | `Meet Miss Sophie: Our Toddler Room for 2–3 Year Olds` |
| Description (150 знаков) | `What changes between two and three, how toddlers settle in and when to step back. Miss Sophie from our Arjan toddler room shares her approach.` |
| Canonical | `https://paddingtonparkdubai.com/blog/toddler-room-2-3-years` |
| Индексация | разрешена (без noindex) |
| Язык страницы | `en` |
| og:title | `Meet Miss Sophie: Life in Our Toddler Room for 2–3 Year Olds` |
| og:description | `How toddlers grow, settle in and find their confidence. Miss Sophie from the 2–3 room at Paddington Park, Arjan, shares her approach.` |
| og:image | карточка 1200×630 в цветах блога (#f4f1e3, #1c4130, #c4a362; Cormorant Garamond и Montserrat): «Meet Miss Sophie», подзаголовок, Paddington Park · Arjan и фото Miss Sophie с малышом. Файл `miss-sophie-toddler-room-paddington-park-og.jpg` |
| og:type | `article` |

**Ключевые запросы.** Высокочастотные запросы из исследования вписаны естественно, по 1–2 раза: british nursery · nursery in Dubai · EYFS · nursery near me (не дословно, через «close to home»). Средне- и низкочастотные: nursery for 2 year olds · toddler room · settling in nursery · child-led learning · nursery in Arjan · british nursery Al Barsha South.
Главный ВЧ-кластер «nursery dubai / british nursery / nursery near me» закреплён за главной страницей. В статье он поддерживает главную, а не конкурирует с ней.

**Фото** (присланы 08.12, обрезаны под блог; в паре оба фото одного формата 3:4):

| Файл | Размер | Где |
|---|---|---|
| `miss-sophie-teacher-2-3-room-paddington-park.jpg` | 800×1200 | Первый экран |
| `miss-sophie-toddler-walking-paddington-park.jpg` | 900×1200 | Пара 1, слева («What changes between two and three») |
| `toddler-picture-book-paddington-park.jpg` | 900×1200 | Пара 1, справа |
| `miss-sophie-reading-with-toddlers.jpg` | 900×1200 | Пара 2, слева («Settling in») |
| `family-settling-in-paddington-park-nursery.jpg` | 900×1200 | Пара 2, справа |
| `miss-sophie-toddler-room-paddington-park-og.jpg` | 1200×630 | Вкладка «Социальные сети» |

В коде пары ставить `width="900" height="1200"`, у первого экрана — `width="800" height="1200"`.

---

## 3. Блоки страницы (сверху вниз)

### 3.1. Хлебные крошки `ppb-crumbs`

Home / Parent guides / Meet Miss Sophie

Ссылки: Home → `https://paddingtonparkdubai.com/`, Parent guides → `/blog`.

### 3.2. Первый экран `ppb-hero`

**Метка:** Parent guide

**H1:** Meet Miss Sophie: Life in Our Toddler Room for 2–3 Year Olds

**Лид (`ppb-lead`):**
Between two and three, children change quickly. One week they need help with their shoes, and the next they want to do it all by themselves. Miss Sophie, one of the teachers in our 2–3 room at Paddington Park, shares how she helps toddlers feel at home, find their confidence and settle into nursery life.

**Строка `ppb-meta`:** `<time datetime="ГГГГ-ММ-ДД">[дата публикации]</time>` · 4 min read · Paddington Park, Arjan

**Фото `ppb-hero__photo`:** `miss-sophie-teacher-2-3-room-paddington-park.jpg`, портрет Miss Sophie.
alt: `Miss Sophie, teacher in the 2–3 room at Paddington Park, Arjan`

### 3.3. Оглавление `ppb-toc` — «In this guide»

1. Meet Miss Sophie → `#meet-miss-sophie`
2. What changes between two and three → `#two-to-three`
3. Following each child's lead → `#child-led`
4. When to help, and when to let them try → `#when-to-help`
5. Settling in: a little piece of home → `#settling-in`
6. Choosing a nursery for your two-year-old → `#choosing`
7. Frequently asked questions → `#faq`

### 3.4. Текст статьи `ppb-body`

## Meet Miss Sophie
[id="meet-miss-sophie"]

[Блок-цитата: компонент `ppb-answer`, как «Short answer» в статье о KHDA. Метка `ppb-answer__label`: In her words. Крупная строка `ppb-answer__big`: первая фраза.]

> **In her words**
> **"I believe every child should feel safe, comfortable, cared for and valued."**
> Miss Sophie, 2–3 room teacher

"I'm a bubbly, outgoing person who loves to bring fun and positive energy," says Miss Sophie. "I love to laugh, sing and dance with the children, creating a happy and engaging environment where they can feel comfortable being themselves."

For her, everything starts with how a child feels when they come into the nursery. A warm room helps children feel confident, build friendships and enjoy learning.

[Рилс: встроить Instagram-пост https://www.instagram.com/paddington_park/reel/DfzDbwzGTJc/ блоком Tilda «Instagram» или ссылкой-кнопкой `ppb-btn ppb-btn_line` с текстом «Watch Miss Sophie's introduction».]

## What changes between two and three
[id="two-to-three"]

At this age, every day brings something new: a little more independence, new friends and a lot of questions.

[Список `ppb-list`]
- **Doing things for themselves.** Children start to dress, feed themselves and tidy up, and they begin to make simple choices.
- **Words and questions.** Sentences get longer, and "why?" comes many times a day.
- **Friends.** Play becomes shared and imaginative. Toddlers learn to take turns, share and notice how others feel.
- **Moving and making.** Climbing, running and drawing build big muscles and the fine motor skills needed later to hold a pencil.

[Фото-пара `ppb-fig ppb-fig_pair`]
- Слева: `miss-sophie-toddler-walking-paddington-park.jpg`. alt: `Miss Sophie encouraging a toddler to walk across the classroom at Paddington Park`
- Справа: `toddler-picture-book-paddington-park.jpg`. alt: `Toddler exploring a picture book about animals at Paddington Park nursery`
- Подпись `figcaption`: Moving, talking, exploring: every day brings something new at two.

## Following each child's lead
[id="child-led"]

"Here at Paddington Park we are passionate about encouraging children to lead their own learning," Miss Sophie explains. Teachers watch how each child plays and talk with them during the day. "We are able to discover each individual child's interests, recognise their strengths and understand how we can best support their needs and development."

This fits the EYFS, the British framework for children from birth to five, where learning starts from the child's own interests.

## When to help, and when to let them try
[id="when-to-help"]

Children often surprise themselves with what they can do. For that to happen, they need an adult nearby who knows when to help and when to let them try on their own. A few habits that work at nursery and at home:

[Список `ppb-list`]
- Wait a moment before you help. Many children finish the job themselves.
- Help with the first step, then let your child do the rest.
- Name the feeling: "That zip is tricky, isn't it?"
- Notice the effort as well as the result.

## Settling in: a little piece of home
[id="settling-in"]

Starting nursery is a big step for a two-year-old. Miss Sophie believes that a good relationship between nursery and family helps children "feel secure and settled". Families in her room bring in family photographs, which give children "a lovely connection to home" and support them emotionally through this new and exciting change.

[Фото-пара `ppb-fig ppb-fig_pair`]
- Слева: `miss-sophie-reading-with-toddlers.jpg`. alt: `Miss Sophie reading a picture book with a smiling toddler at Paddington Park`
- Справа: `family-settling-in-paddington-park-nursery.jpg`. alt: `A family with their son at the Welcome to Paddington Park sign in Arjan`
- Подпись `figcaption`: A warm welcome: stories with Miss Sophie and family time at the door.

## Choosing a nursery for your two-year-old
[id="choosing"]

If you're comparing nurseries in Dubai for a toddler, ask about the room your child will join:

[Список `ppb-list`]
- Who are the teachers, and how long have they worked with this age group?
- How do they support eating, dressing and toilet training?
- How do they help new children settle in?
- Where do children run and climb in the summer months?
- How will you hear about your child's day?

For more on comparing nurseries close to home, read our [local guide to choosing a nursery in Arjan and Al Barsha South](/blog/nursery-arjan-al-barsha-south).

## Frequently asked questions
[id="faq"; компонент `ppb-faq`: каждый вопрос — `<details>`, первый открыт (`open`)]

**What do 2–3 year olds learn at nursery?**
In a British nursery following the EYFS, two-year-olds focus on communication and language, personal, social and emotional development, and physical development. Most learning happens through play, songs, stories and everyday routines.

**Is it normal for my two-year-old to insist on doing everything alone?**
Yes. Wanting to do things "by myself" is a normal part of growing independence. Give a little extra time, and step in only when frustration takes over.

**How can I help my toddler settle in at nursery?**
Talk to the teachers about your child's routines and favourite things, and ask if you can bring in a family photo. Familiar faces and a calm goodbye help children feel secure.

### 3.5. Финальный блок `ppb-cta`

## The toddler room at Paddington Park
[id="ppb-visit"]

Paddington Park is a [British nursery in Arjan](https://paddingtonparkdubai.com/), Al Barsha South, following the EYFS for children from 45 days to FS2. Our 2–3 room is taught by Miss Sophie and Ms Jelena. Children climb, run and play in our indoor gym and outdoor park, and we're open daily from 8 AM to 7 PM.

Book a tour to see the toddler room and meet the team.

[Плитки `ppb-facts`]
- **2–3 years** · Toddler room
- **45 days–FS2** · British EYFS
- **8 AM–7 PM** · Open daily
- **Indoor gym** · Park and theatre

[Кнопки `ppb-btns`]
- `ppb-btn ppb-btn_fill` **Book a tour** → `#pp-form`
- `ppb-btn ppb-btn_line` **WhatsApp us** → `https://wa.me/971521290607?text=Hello%21%20I%27d%20like%20to%20book%20a%20tour%20of%20Paddington%20Park.` (`target="_blank" rel="noopener"`)

### 3.6. Микроразметка внутри статьи

Как в статье об Arjan: у `<article class="ppb-art">` — `itemscope itemtype="https://schema.org/Article"`; у H1 — `itemprop="headline"`; у `<time>` — `itemprop="datePublished"`; у фото первого экрана — `itemprop="image"`; у текста — `itemprop="articleBody"`; перед `</article>` — `<meta itemprop="author" content="Paddington Park">`.

---

## 4. Разметка JSON-LD

Вставить в конец HTML-блока статьи. Перед публикацией заменить `ГГГГ-ММ-ДД` на дату и `[ссылка на фото]` на адрес обложки из Tilda.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Meet Miss Sophie: Life in Our Toddler Room for 2–3 Year Olds",
      "description": "What changes between two and three, how toddlers settle in and when to step back. Miss Sophie from our Arjan toddler room shares her approach.",
      "inLanguage": "en-GB",
      "datePublished": "ГГГГ-ММ-ДД",
      "dateModified": "ГГГГ-ММ-ДД",
      "image": "[ссылка на фото]",
      "author": { "@type": "Organization", "name": "Paddington Park", "url": "https://paddingtonparkdubai.com/" },
      "publisher": { "@type": "Organization", "name": "Paddington Park", "url": "https://paddingtonparkdubai.com/" },
      "mainEntityOfPage": "https://paddingtonparkdubai.com/blog/toddler-room-2-3-years",
      "about": [
        { "@type": "Thing", "name": "Nursery for 2–3 year olds" },
        { "@type": "Thing", "name": "Early Years Foundation Stage" }
      ],
      "mentions": {
        "@type": "Person",
        "name": "Miss Sophie",
        "jobTitle": "Toddler Class Teacher (Ages 2–3)",
        "worksFor": { "@type": "ChildCare", "name": "Paddington Park", "url": "https://paddingtonparkdubai.com/" }
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What do 2–3 year olds learn at nursery?",
          "acceptedAnswer": { "@type": "Answer", "text": "In a British nursery following the EYFS, two-year-olds focus on communication and language, personal, social and emotional development, and physical development. Most learning happens through play, songs, stories and everyday routines." }
        },
        {
          "@type": "Question",
          "name": "Is it normal for my two-year-old to insist on doing everything alone?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Wanting to do things \"by myself\" is a normal part of growing independence. Give a little extra time, and step in only when frustration takes over." }
        },
        {
          "@type": "Question",
          "name": "How can I help my toddler settle in at nursery?",
          "acceptedAnswer": { "@type": "Answer", "text": "Talk to the teachers about your child's routines and favourite things, and ask if you can bring in a family photo. Familiar faces and a calm goodbye help children feel secure." }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://paddingtonparkdubai.com/" },
        { "@type": "ListItem", "position": 2, "name": "Parent guides", "item": "https://paddingtonparkdubai.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Meet Miss Sophie", "item": "https://paddingtonparkdubai.com/blog/toddler-room-2-3-years" }
      ]
    }
  ]
}
</script>
```

Разметку VideoObject для рилса не добавляем: для неё нужны дата загрузки и прямая ссылка на видео, а рилс живёт на Instagram.

---

## 5. Карточка на `/blog`

| Поле | Значение |
|---|---|
| Тема (фильтр) | Toddlers (если фильтра нет — Choosing) |
| Заголовок | Meet Miss Sophie: Life in Our Toddler Room |
| Анонс | How two-year-olds grow, settle in and find their confidence, from one of our 2–3 room teachers. |
| Время чтения | 4 min read |
| Ссылка | `/blog/toddler-room-2-3-years` |
| Фото | обложка статьи, тот же alt |

**Перелинковка из других статей** (добавить после публикации):
- в статье `/blog/nursery-arjan-al-barsha-south`, раздел «Questions to ask on a tour», после списка: `See how settling in works in our toddler room.` → `/blog/toddler-room-2-3-years`;
- на главной, в блоке группы 2–3 лет «Growing confidence»: ссылка `Meet Miss Sophie` → `/blog/toddler-room-2-3-years`.

---

## 6. Чек-лист после публикации

- [ ] Страница отдаёт 200, один H1, H2 совпадают с оглавлением, якоря оглавления работают.
- [ ] Title и Description — из раздела 2, canonical на свой адрес.
- [ ] og:image показывается при отправке ссылки в WhatsApp.
- [ ] У всех фото есть alt, фото в webp, у фото кроме первого — `loading="lazy"`.
- [ ] JSON-LD проходит проверку Rich Results Test (https://search.google.com/test/rich-results) без ошибок.
- [ ] Кнопка «Book a tour» ведёт к форме, «WhatsApp us» открывает чат.
- [ ] Карточка на `/blog` ведёт на статью, адрес появился в `sitemap.xml`.
- [ ] Индексация запрошена в Search Console.
- [ ] Строка в `seo-research/articles/PUBLISHING-LOG.md` обновлена.

**До публикации подтвердить у клиента:** цитаты согласованы с Miss Sophie; родители согласны на фото детей и семьи на сайте.
