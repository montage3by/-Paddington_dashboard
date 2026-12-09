# Задачи по индексации, 9 декабря 2026: инструкции и код

Основа — аудит `seo/SEO-AUDIT-INDEXING-2026-12-09.md`. Здесь для каждой задачи есть шаги в Tilda и готовый код.

**Как вставлять виджет.** В Tilda: «Все блоки → Другое → T123 (HTML-код)» → «Контент» → вставить код целиком → «Сохранить и закрыть». После правок страницу нужно опубликовать заново.

**Приоритет:** 🔴 мешает индексации · 🟡 заметно влияет · ⚪ доделать.

**После каждой задачи** открыть страницу в браузере в режиме инкогнито и проверить результат: ссылка ведёт куда нужно, на странице нет пустых блоков.

---

## Оглавление

| № | Задача | Сайт | Виджет |
|---|---|---|---|
| 1 | Старые страницы: снять конфликт robots.txt и noindex | оба | — |
| 2 | Удалить ошибочный hreflang на `/blog` | Arjan | — |
| 3 | Карточка статьи «Meet Miss Sophie» в блоге | Arjan | W1 |
| 4 | Блок «Read next» в статьях Arjan | Arjan | W2 |
| 5 | Блок «Parent guides» на главной | Arjan | W3 |
| 6 | Карточка статьи «Let Me Try!» в блоге | JLT | W4 |
| 7 | Блок «Read next» в статьях JLT | JLT | W5 |
| 8 | Блок ссылок над подвалом главной | JLT | W6 |
| 9 | Русская версия `/ru`: H1, Description, язык, hreflang | JLT | W7, W8 |
| 10 | `/russians_saturdays` и `/confettiwednesdays` | JLT | — |
| 11 | Арабская страница: язык и разметка | Arjan | W9 |
| 12 | og:image у статьи о зимнем лагере | Arjan | — |
| 13 | Privacy Policy и Terms of Use | Arjan | — |
| 14 | Короткие Title у двух статей | JLT | — |
| 15 | Редирект с www | оба | — |
| 16 | Search Console | оба | — |
| 17 | Через 2–4 недели: снять старые страницы с публикации | оба | — |

Поправка к аудиту. На главных обоих сайтов разметка ChildCare/Preschool уже есть: мой скрипт не распознал её, потому что тип указан списком. Задача про разметку главной JLT снята.

---

## 1. 🔴 Старые страницы: снять конфликт robots.txt и noindex (оба сайта)

**Проблема.** Около 40 старых страниц на каждом сайте закрыты в robots.txt и одновременно помечены noindex. Google не заходит на них, поэтому не видит noindex, и уже проиндексированные страницы остаются в выдаче.

**Что нужно в итоге.** Google должен зайти на эти страницы и увидеть либо noindex, либо код 404.

Tilda сама добавляет в robots.txt строку `Disallow` для страниц, у которых в настройках включён запрет индексации. Поэтому есть два варианта. Выбор зависит от того, нужна ли страница кому-то.

### Вариант А, основной: снять страницу с публикации
Подходит для прошедших событий, вебинаров и опросов, на которые никто не ссылается. Страница начинает отдавать 404, Google убирает её из индекса, строка `Disallow` пропадает из robots.txt сама.

Как: в списке страниц проекта → «Настройки страницы» → «Снять с публикации». Удалять страницу не нужно.

**Arjan (paddingtonparkdubai.com) — кандидаты на снятие:**
`/main_old`, `/old_arabic`, `/ppproject`, `/survey-for-campaign`, `/parent-survey`, `/survey`, `/parenting-mk`, `/mildanair_webinar`, `/pm24may`, `/parentingmorning-31-may`, `/webinar-4june`, `/sleep`, `/bechcentre`, `/british-early-childhood-centre`, `/lp-eng-thank-you`, `/sally_albeer`, `/webinar5thdec`, `/qudrability1may`, `/schedule`, `/summer_camp26`, `/popup`, `/beme`, `/join`. Плюс страницы с техническими адресами `/pageNNN.html` из robots.txt — это те же страницы или их старые копии.

**JLT (paddingtonelc.com) — кандидаты на снятие:**
`/parentingmk`, `/spainish_classes_eng`, `/spanish_classes_sp`, `/spanish_trial_eng`, `/japanese_classes_jap`, `/japanese_classes_eng`, `/trial_lesson_jap_eng`, `/trial_lesson_jap_jp`, `/meet_the_jap_teacher`, `/meet_the_jap_teacher_jp`, `/2`, `/diwali`, `/camp-old`, `/camp`, `/backintime`, `/back-in-time-rus`, `/autumn_camp_ru`, `/harvest_camp_eng`, `/9feb` и технические `/pageNNN.html`.

⚠️ **Перед снятием спросить у клиента**, не стоят ли эти ссылки в рекламе, Instagram, QR-кодах и рассылках. В первую очередь это касается `/join`, `/survey`, `/parent-survey`, `/schedule` и `/camp`.

### Вариант Б: страница нужна, но не должна быть в поиске
Подходит для опросов и форм, на которые ведут ссылки из рассылок.
1. «Настройки страницы → SEO» → выключить запрет индексации. Строка `Disallow` уйдёт из robots.txt.
2. В той же вкладке, в поле «Код для вставки в HEAD» (или в «Дополнительно → HTML-код для вставки в HEAD»), вставить:
   ```html
   <meta name="robots" content="noindex, follow">
   ```
3. Опубликовать страницу заново.

**Особый случай:** у `/page69065499.html` на Arjan noindex нет совсем. Снять эту страницу с публикации или сделать с ней шаги варианта Б.

**Проверка:** через день открыть `https://paddingtonparkdubai.com/robots.txt` и `https://paddingtonelc.com/robots.txt`. В них должны остаться только строки `/tilda/...` и строки для страниц варианта Б, если таких не осталось ни одной — вообще ничего, кроме `/tilda/...`.

---

## 2. 🔴 Удалить ошибочный hreflang на `/blog` (Arjan)

**Проблема.** В HEAD страницы `/blog` стоят три строки от главной страницы:
```html
<link rel="alternate" hreflang="en" href="https://paddingtonparkdubai.com/" />
<link rel="alternate" hreflang="ar" href="https://paddingtonparkdubai.com/arabic" />
<link rel="alternate" hreflang="x-default" href="https://paddingtonparkdubai.com/" />
```
Для Google это значит, что `/blog` — копия главной.

**Как:**
1. Открыть страницу `/blog` → «Настройки страницы» → поле кода для HEAD. Если там пусто, искать в блоках T123 на самой странице, обычно в первом.
2. Удалить эти три строки. Всё остальное оставить.
3. Опубликовать страницу.
4. Проверить так же «Настройки сайта → Ещё → HTML-код для вставки внутрь HEAD». Если эти строки стоят там, они попадают на все страницы сайта. Тогда их нужно убрать из настроек сайта и вставить только в HEAD страниц `/` и `/arabic`.

**Проверка:** открыть `view-source:https://paddingtonparkdubai.com/blog`, найти поиском (Ctrl+F) `hreflang` — совпадений быть не должно. На `/` и `/arabic` эти строки должны остаться.

---

## 3. 🔴 Карточка статьи «Meet Miss Sophie» в блоге (Arjan) — виджет W1

Страница `/blog` → блок со списком статей (T123, внутри `<ul>` с карточками `ppl-card`) → «Контент». Найти последнюю карточку, ту что заканчивается на `nursery-arjan-al-barsha-south` … `</li>`, и **сразу после её `</li>`** вставить:

### W1
```html
<li class="ppl-card" data-topic="curriculum" data-publish="2026-12-08" data-href="https://paddingtonparkdubai.com/blog/toddler-room-2-3-years"> <div class="ppl-card__link"> <div class="ppl-card__photo"><span class="ppl-card__tag">Our nursery</span><img src="https://static.tildacdn.com/tila3135-3762-4235-b038-313661343264/miss-sophie-toddler-.jpg" alt="Miss Sophie with toddlers in the 2–3 years room at Paddington Park, Arjan" loading="lazy" width="800" height="600"></div> <div class="ppl-card__meta"><time datetime="2026-12-08">8 December 2026</time><i></i><span>4 min read</span></div> <h2>Meet Miss Sophie: Life in Our Toddler Room for 2–3 Year Olds</h2> <p>What changes between two and three, how toddlers settle in and when to step back. Miss Sophie from our Arjan toddler room shares her approach.</p> <span class="ppl-card__more">Read the guide</span> </div> </li>
```
Сохранить и опубликовать. Проверить, что карточка видна, открывается по клику и показывается в фильтре «Curriculum».

---

## 4. 🔴 Блок «Read next» в статьях Arjan — виджет W2

Добавить блок T123 **перед блоком с кнопкой «Book a tour»** в двух статьях:
- `/blog/winter-camp-toddlers-dubai` — код W2a;
- `/blog/nursery-arjan-al-barsha-south` — код W2b.

### W2a — для статьи о зимнем лагере
```html
<section class="pp-next" aria-labelledby="pp-next-h">
<style>
.pp-next{background:#f4f1e3;padding:48px 20px;font-family:'Montserrat',Arial,sans-serif}
.pp-next__in{max-width:960px;margin:0 auto}
.pp-next h2{font-family:'Cormorant Garamond',Georgia,serif;font-size:32px;line-height:1.15;color:#1c4130;margin:0 0 20px}
.pp-next ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.pp-next a{display:block;padding:16px 20px;background:#fffbf1;border:1px solid #d9d3bb;border-radius:12px;color:#1c4130;text-decoration:none;font-size:17px;line-height:1.4}
.pp-next a:hover{border-color:#c4a362}
.pp-next small{display:block;color:#5e6a62;font-size:14px;margin-top:4px}
@media(min-width:720px){.pp-next ul{grid-template-columns:1fr 1fr}}
</style>
<div class="pp-next__in">
<h2 id="pp-next-h">Read next</h2>
<ul>
<li><a href="https://paddingtonparkdubai.com/blog/toddler-room-2-3-years">Meet Miss Sophie: life in our toddler room for 2–3 year olds<small>How toddlers settle in and what a day looks like</small></a></li>
<li><a href="https://paddingtonparkdubai.com/blog/nursery-arjan-al-barsha-south">Choosing a nursery in Arjan and Al Barsha South<small>What to compare locally and what to ask on a tour</small></a></li>
</ul>
</div>
</section>
```

### W2b — для статьи про Arjan
```html
<section class="pp-next" aria-labelledby="pp-next-h">
<style>
.pp-next{background:#f4f1e3;padding:48px 20px;font-family:'Montserrat',Arial,sans-serif}
.pp-next__in{max-width:960px;margin:0 auto}
.pp-next h2{font-family:'Cormorant Garamond',Georgia,serif;font-size:32px;line-height:1.15;color:#1c4130;margin:0 0 20px}
.pp-next ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.pp-next a{display:block;padding:16px 20px;background:#fffbf1;border:1px solid #d9d3bb;border-radius:12px;color:#1c4130;text-decoration:none;font-size:17px;line-height:1.4}
.pp-next a:hover{border-color:#c4a362}
.pp-next small{display:block;color:#5e6a62;font-size:14px;margin-top:4px}
@media(min-width:720px){.pp-next ul{grid-template-columns:1fr 1fr}}
</style>
<div class="pp-next__in">
<h2 id="pp-next-h">Read next</h2>
<ul>
<li><a href="https://paddingtonparkdubai.com/blog/toddler-room-2-3-years">Meet Miss Sophie: life in our toddler room for 2–3 year olds<small>How toddlers settle in and what a day looks like</small></a></li>
<li><a href="https://paddingtonparkdubai.com/blog/khda-nursery-licence-ratings">KHDA and nurseries in Dubai<small>Licences, ratings and what to check</small></a></li>
</ul>
</div>
</section>
```

---

## 5. 🟡 Блок «Parent guides» на главной (Arjan) — виджет W3

Сейчас главная не ссылается ни на одну статью. Добавить блок T123 **на главную `/` перед подвалом** (перед блоком с адресом и телефоном).

### W3
```html
<section class="pp-guides" aria-labelledby="pp-guides-h">
<style>
.pp-guides{background:#fffbf1;padding:64px 20px;font-family:'Montserrat',Arial,sans-serif}
.pp-guides__in{max-width:1160px;margin:0 auto}
.pp-guides__eye{font-size:13px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:#7a5f27;margin:0 0 10px}
.pp-guides h2{font-family:'Cormorant Garamond',Georgia,serif;font-size:40px;line-height:1.1;color:#1c4130;margin:0 0 28px}
.pp-guides ul{list-style:none;margin:0;padding:0;display:grid;gap:16px}
.pp-guides a{display:flex;flex-direction:column;height:100%;box-sizing:border-box;padding:22px;background:#f4f1e3;border-radius:14px;color:#1c4130;text-decoration:none;border:1px solid transparent}
.pp-guides a:hover{border-color:#c4a362}
.pp-guides b{font-family:'Cormorant Garamond',Georgia,serif;font-size:22px;line-height:1.2;font-weight:700}
.pp-guides span{font-size:15px;line-height:1.5;color:#3d4a42;margin-top:8px}
.pp-guides__all{display:inline-block;margin-top:24px;color:#1c4130;font-weight:600;font-size:16px}
@media(min-width:720px){.pp-guides ul{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1100px){.pp-guides ul{grid-template-columns:repeat(4,1fr)}}
</style>
<div class="pp-guides__in">
<p class="pp-guides__eye">Parent guides</p>
<h2 id="pp-guides-h">Helpful reads for parents in Dubai</h2>
<ul>
<li><a href="https://paddingtonparkdubai.com/blog/nursery-arjan-al-barsha-south"><b>Choosing a nursery in Arjan and Al Barsha South</b><span>What to compare close to home and what to ask on a tour.</span></a></li>
<li><a href="https://paddingtonparkdubai.com/blog/khda-nursery-licence-ratings"><b>KHDA and nurseries in Dubai</b><span>Licences, ratings and what to check before you enrol.</span></a></li>
<li><a href="https://paddingtonparkdubai.com/blog/toddler-room-2-3-years"><b>Life in our toddler room</b><span>Miss Sophie on how 2–3 year olds settle in.</span></a></li>
<li><a href="https://paddingtonparkdubai.com/blog/winter-camp-toddlers-dubai"><b>Winter camp for toddlers</b><span>How to choose a winter camp for little ones.</span></a></li>
</ul>
<a class="pp-guides__all" href="https://paddingtonparkdubai.com/blog">All parent guides →</a>
</div>
</section>
```
После 4 января ссылку на статью о зимнем лагере можно заменить на новую статью.

---

## 6. 🔴 Карточка статьи «Let Me Try!» в блоге (JLT) — виджет W4

Страница `/blog` → блок с сеткой статей (`pd-grid`) → «Контент». Найти карточку, которая заканчивается на `is-my-child-ready-for-school` … `</a>`, и **сразу после неё**, перед `<div class="pd-soon">`, вставить:

### W4
```html
<a class="pd-post" href="/blog/toddler-independence-age-2"> <div class="pd-img"><img src="https://static.tildacdn.com/tila3339-6163-4433-b661-633431356235/toddler-independence.jpg" alt="Two-year-old practising independence at Paddington Nursery in JLT" loading="lazy" width="1200" height="640"><div class="pd-tags"><span>Toddlers</span><span>Development</span></div></div> <div class="pd-body"><small>Parent's guide · 8 December 2026 · 5 min read</small> <h2>"Let Me Try!": What Independence Looks Like at Age 2</h2> <p>What independence looks like at age two, why "let me try" comes with frustration, and simple ways to help at home.</p> <span class="pd-read">Read →</span></div> </a>
```
Время чтения «5 min read» указано примерно. Если в статье стоит другое, поставить его.

---

## 7. 🟡 Блок «Read next» в статьях JLT — виджет W5

Вставить блок T123 **перед блоком с кнопкой «Book a tour»** в двух статьях: `/blog/eyfs-curriculum-dubai` и `/blog/baby-nursery-dubai`.

### W5
```html
<section class="pd-next" aria-labelledby="pd-next-h">
<style>
.pd-next{padding:48px 20px;background:#f6f3ec;font-family:inherit}
.pd-next__in{max-width:960px;margin:0 auto}
.pd-next h2{font-size:30px;line-height:1.2;margin:0 0 20px}
.pd-next ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.pd-next a{display:block;padding:16px 20px;background:#fff;border:1px solid #e2dccd;border-radius:12px;color:inherit;text-decoration:none;font-size:17px;line-height:1.4}
.pd-next a:hover{border-color:#999}
.pd-next small{display:block;opacity:.7;font-size:14px;margin-top:4px}
@media(min-width:720px){.pd-next ul{grid-template-columns:1fr 1fr}}
</style>
<div class="pd-next__in">
<h2 id="pd-next-h">Read next</h2>
<ul>
<li><a href="/blog/toddler-independence-age-2">"Let me try!": independence at age 2<small>Why toddlers want to do it themselves and how to help at home</small></a></li>
<li><a href="/blog/is-my-child-ready-for-school">Is my child ready for school?<small>FS2, Year 1 and a simple readiness checklist</small></a></li>
</ul>
</div>
</section>
```
В статье `is-my-child-ready-for-school` ссылка на саму себя не нужна. Если ставить блок и туда, заменить вторую ссылку на `/blog/eyfs-curriculum-dubai`.

---

## 8. 🔴 Блок ссылок над подвалом главной (JLT) — виджет W6

Меню главной JLT состоит из якорей, вглубь сайта ведёт только ссылка на `/blog`. Добавить блок T123 **на главную `/` прямо перед подвалом**.

### W6
```html
<nav class="pd-links" aria-label="Guides and programmes">
<style>
.pd-links{padding:40px 20px;background:#f6f3ec;font-family:inherit}
.pd-links__in{max-width:1160px;margin:0 auto;display:grid;gap:24px}
.pd-links h3{font-size:14px;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px;opacity:.75}
.pd-links ul{list-style:none;margin:0;padding:0}
.pd-links li{margin:0 0 8px}
.pd-links a{color:inherit;text-decoration:none;font-size:16px;line-height:1.5;border-bottom:1px solid rgba(0,0,0,.2)}
.pd-links a:hover{border-bottom-color:currentColor}
@media(min-width:720px){.pd-links__in{grid-template-columns:2fr 1fr}}
</style>
<div class="pd-links__in">
<div>
<h3>Parent guides</h3>
<ul>
<li><a href="/blog/baby-nursery-dubai">Baby nursery in Dubai from 45 days</a></li>
<li><a href="/blog/eyfs-curriculum-dubai">EYFS curriculum explained by age</a></li>
<li><a href="/blog/toddler-independence-age-2">"Let me try!": independence at age 2</a></li>
<li><a href="/blog/is-my-child-ready-for-school">Is my child ready for school?</a></li>
<li><a href="/blog">All guides →</a></li>
</ul>
</div>
<div>
<h3>На русском</h3>
<ul>
<li><a href="/ru">Детский сад на русском языке</a></li>
<li><a href="/russians_saturdays">Русская группа по субботам</a></li>
</ul>
</div>
</div>
</nav>
```
Если `/confettiwednesdays` останется (см. задачу 10), добавить в правую колонку пункт `<li><a href="/confettiwednesdays">Cafe Confetti Wednesdays</a></li>` под заголовком «Programmes».

---

## 9. 🟡 Русская версия `/ru` (JLT) — виджеты W7 и W8

1. **Description.** «Настройки страницы → SEO → Описание»:
   `Программы на русском языке в британском детском саду Paddington в JLT, Дубай: группы после 14:00, по субботам и на каникулах для детей 3–6 лет.` (около 140 знаков)
2. **H1.** На странице нет заголовка H1. В первом экране выделить заголовок «ПРОГРАММЫ НА РУССКОМ» → в настройках блока «Тег заголовка» выбрать H1. Если такой настройки нет, сделать то же для текста «Детский сад на русском языке в Дубае».
3. **Язык и hreflang.** В HEAD страницы `/ru` вставить W7, в HEAD главной `/` — W8.

### W7 — HEAD страницы `/ru`
```html
<link rel="alternate" hreflang="en" href="https://paddingtonelc.com/" />
<link rel="alternate" hreflang="ru" href="https://paddingtonelc.com/ru" />
<link rel="alternate" hreflang="x-default" href="https://paddingtonelc.com/" />
<script>document.documentElement.lang='ru';</script>
```

### W8 — HEAD главной `/`
```html
<link rel="alternate" hreflang="en" href="https://paddingtonelc.com/" />
<link rel="alternate" hreflang="ru" href="https://paddingtonelc.com/ru" />
<link rel="alternate" hreflang="x-default" href="https://paddingtonelc.com/" />
```
Скрипт меняет язык уже в браузере, поэтому Google увидит его только после отрисовки страницы. Если в «Настройках страницы» есть поле языка, выбрать в нём «Русский» и скрипт не ставить.

4. **Alt.** У всех 10 фото нет alt. Каждому фото: «Контент» → поле Alt, например «Занятие на русском языке в детском саду Paddington, JLT».
5. ⚠️ На странице висит **летний лагерь 30 июня – 22 августа**, он уже прошёл. Обновить блок или скрыть его, уточнив у клиента.

---

## 10. 🟡 `/russians_saturdays` и `/confettiwednesdays` (JLT)

**`/russians_saturdays`:**
- Description:
  `Русская группа по субботам в детском саду Paddington в JLT, Дубай: stay and play для детей 3–5 лет и подготовка к школе для 5–6 лет, с 9:00 до 13:00.`
- Язык страницы — русский: если поля нет, вставить в HEAD `<script>document.documentElement.lang='ru';</script>`.
- Alt у фото: у всех 31 фото его нет. Начать с первых 10, например «Субботнее занятие для детей 3–5 лет в Paddington, JLT».

**`/confettiwednesdays`** — ⚠️ сначала уточнить у клиента, идут ли ещё занятия Cafe Confetti по средам.
- **Если идут:**
  - заголовок «Cafe Confetti» сделать H1;
  - Description: `Cafe Confetti at Paddington Nursery in JLT, Dubai: a relaxed Wednesday playgroup for babies and toddlers with their parents, 3–5 pm. Register online.`
  - добавить ссылку на страницу в W6.

  Проверить текст описания с клиентом: формат playgroup я предполагаю, на странице его нет.
- **Если не идут:** снять страницу с публикации (вариант А из задачи 1).

---

## 11. 🟡 Арабская страница `/arabic`: язык и разметка (Arjan) — виджет W9

Сейчас у страницы стоит `<html lang="en">`, а разметки Schema нет. Вставить в HEAD страницы `/arabic` код W9. Строки hreflang, которые там уже есть, не трогать.

### W9
```html
<script>document.documentElement.lang='ar';document.documentElement.dir='rtl';</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": ["ChildCare", "Preschool"],
  "name": "Paddington Park Early Childhood Centre",
  "alternateName": "بادينغتون بارك",
  "url": "https://paddingtonparkdubai.com/arabic",
  "inLanguage": "ar",
  "logo": "https://static.tildacdn.com/tild6234-6230-4937-a264-643761353635/Logo_green_svg.svg",
  "image": "https://static.tildacdn.com/tild3163-3733-4536-b238-623766316337/og-image__paddington.png",
  "description": "حضانة بريطانية تتبع منهج EYFS في أرجان، البرشاء جنوب، دبي، للأطفال من عمر 45 يومًا حتى FS2، في حرم مصمم خصيصًا مع حديقة ومسرح وصالة رياضية.",
  "telephone": "+971521290607",
  "email": "info@paddingtonparkdubai.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "54 Street, Arjan",
    "addressLocality": "Al Barsha South 3, Dubai",
    "addressCountry": "AE"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "08:00",
    "closes": "19:00"
  }],
  "sameAs": ["https://www.instagram.com/paddington_park"]
}
</script>
```
Адрес, телефон и часы взяты из разметки английской главной. Арабское описание — мой перевод с английского, его стоит показать носителю языка.

Если блоки страницы после этого стали отображаться справа налево и вёрстка поехала, удалить из первой строки `document.documentElement.dir='rtl';`.

---

## 12. 🟡 og:image у статьи о зимнем лагере (Arjan)

`/blog/winter-camp-toddlers-dubai` → «Настройки страницы → Социальные сети → Изображение» → загрузить фото лагеря или площадки, 1200×630. Опубликовать страницу.

**Проверка:** в коде страницы должна появиться строка `og:image`.

---

## 13. ⚪ Privacy Policy и Terms of Use (Arjan)

Для `/privacypolicy` и `/termsofuse`:
1. Заголовок страницы («Privacy Policy» / «Terms of Use») сделать H1 через настройку тега заголовка в блоке.
2. Подвал: заменить старый блок подвала на T123 с кодом из `seo-research/layout/blog/3-footer.html`. В нём нет ссылок на старые лендинги.
3. У 3 картинок без alt (логотип и иконки в шапке и подвале) прописать alt: «Paddington Park logo» и т. п.

---

## 14. ⚪ Короткие Title у двух статей (JLT)

«Настройки страницы → SEO → Заголовок (title)»:
- `/blog/is-my-child-ready-for-school` → `Is My Child Ready for School? FS2 to Year 1 | Paddington JLT`
- `/blog/eyfs-curriculum-dubai` → `EYFS Curriculum Explained by Age | Paddington JLT`

Description статьи `is-my-child-ready-for-school` сократить до 155 знаков:
`What school readiness really means in Dubai: FS1 and FS2 age rules, the Early Learning Goals, a simple checklist and ways to help at home.`

---

## 15. 🟡 Редирект с www (оба сайта)

Сейчас `https://www.paddingtonparkdubai.com/` и `https://www.paddingtonelc.com/` отдают копию сайта с кодом 200. Canonical указывает на основной домен, но лучше сделать 301.

1. В Tilda: «Настройки сайта → Домен». Проверить, есть ли настройка перенаправления с www на основной домен. Если есть — включить для обоих сайтов.
2. Если такой настройки нет, сделать перенаправление у регистратора домена, где управляются DNS. Нужен 301-редирект с `www.` на домен без www, с сохранением пути. Для этого нужен доступ к аккаунту регистратора — его даёт клиент.

**Проверка:** открыть `https://www.paddingtonparkdubai.com/blog` — адрес в браузере должен смениться на `https://paddingtonparkdubai.com/blog`.

---

## 16. 🔴 Search Console (оба сайта) — после задач 1–8

Нужен доступ к Search Console обоих сайтов.
1. Проверить, что оба сайта подтверждены. Лучше подтвердить как «Доменный ресурс»: тогда www и основной домен будут в одном отчёте.
2. «Файлы Sitemap»: заново отправить `https://paddingtonparkdubai.com/sitemap.xml` и `https://paddingtonelc.com/sitemap.xml`.
3. «Проверка URL» → «Запросить индексирование» для каждого адреса:
   - Arjan:
     - `/`
     - `/blog`
     - `/blog/toddler-room-2-3-years`
     - `/blog/nursery-arjan-al-barsha-south`
     - `/blog/winter-camp-toddlers-dubai`
     - `/arabic`
   - JLT:
     - `/`
     - `/blog`
     - `/blog/toddler-independence-age-2`
     - `/blog/is-my-child-ready-for-school`
     - `/ru`
4. «Индексирование → Страницы»: выгрузить список «Почему страницы не проиндексированы» и прислать, чтобы разобрать по пунктам.
5. «Эффективность» → фильтр по запросу «paddington park arjan» → вкладка «Страницы»: прислать, какой адрес сейчас показывается по этому запросу.

---

## 17. ⚪ Через 2–4 недели после задачи 1

1. В Search Console посмотреть, выпали ли старые адреса из индекса: «Индексирование → Страницы» → «Исключено тегом noindex».
2. Страницы из варианта Б, которые больше не нужны, тоже снять с публикации.
3. Проверить robots.txt и sitemap обоих сайтов ещё раз.
