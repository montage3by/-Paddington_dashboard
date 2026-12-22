# Сделать главную Paddington Park такой же, как согласованная /home-test

Задание для браузерного агента (Claude in Chrome) в Tilda. Дата: 22.12.2026.

## Задача

1. Найти в Tilda тестовую страницу `/home-test`.
2. Скопировать с неё три новых блока.
3. Вставить их на главную на те же места.
4. Опубликовать главную.

Остальное на /home-test и на главной одинаковое, переносить больше ничего не нужно.

- Сайт: paddingtonparkdubai.com, проект Tilda «Paddington Park».
- Тестовая страница: https://paddingtonparkdubai.com/home-test (согласована клиентом).
- Главная: https://paddingtonparkdubai.com/

## Правила

1. Сначала резервная копия главной (шаг 1).
2. **Копировать только блоки, но не настройки страницы.** У /home-test стоит запрет индексации. Если он попадёт на главную, сайт выпадет из Google.
3. **Старые блоки на главной не удалять и не редактировать.** Новые блоки сами скрывают старую обложку и старую секцию Holiday Camps.
4. Форму на сайте не отправлять.
5. Публиковать только главную и резервную копию. «Опубликовать все страницы» не нажимать.
6. **Если что-то не совпадает с описанием, остановиться** и описать, что видно на экране.

## Какие три блока переносим

Все три — блоки **T123 «HTML-код»**. В редакторе Tilda они выглядят как серые плашки с надписью вроде «HTML-код», скрипты в редакторе не работают. Узнать блок можно по первой строке кода в «Контенте»:

| Блок | Первая строка кода | Где стоит на /home-test |
|---|---|---|
| A. Слайдер первого экрана | `<!-- PPX · Блок A: слайдер первого экрана` | Второй сверху, сразу под первым блоком (меню и обложка) |
| B. Holiday Camps | `<!-- PPX · Блок B: Holiday Camps` | Под блоком с письмом директора, перед подвалом |
| C. Цены Winter Camp | `<!-- PPX · Блок C: цены Winter Camp` | Сразу под блоком B, перед подвалом |

Проверьте, что на /home-test таких блоков ровно три. Если найдётся ещё блок, которого нет на главной, не переносите его, а сообщите.

## Шаг 1. Резервная копия главной

1. Список страниц проекта → у главной «…» → **«Дублировать»**.
2. Настройки копии:
   - адрес `home-backup-2026-12-22`;
   - заголовок `BACKUP · Home 22.12.2026`;
   - галочка «Запретить индексацию», если она есть.
3. В поле HEAD копии в начало добавить:

```html
<meta name="robots" content="noindex, nofollow">
```

4. Сохранить. Опубликовать копию. Больше её не трогать.

## Шаг 2. Перенос блоков A, B и C

Для каждого блока по очереди: A, потом B, потом C.

**Способ 1: копирование блока Tilda**
1. Откройте редактор /home-test и наведите курсор на блок.
2. В меню блока (иконка «…» или «Настройки») нажмите **«Копировать»**.
3. Откройте редактор главной. Наведите курсор на место вставки (см. таблицу ниже) и нажмите **«Вставить»**. Обычно это значок в панели над блоком или пункт в библиотеке блоков «+».

**Способ 2, если кнопки «Вставить» нет: перенос кода**
1. На /home-test откройте у блока «Контент», выделите весь код (Ctrl+A / Cmd+A) и скопируйте (Ctrl+C / Cmd+C).
2. На главной нажмите «+» в нужном месте → «Другое» → **T123 «HTML-код»**.
3. «Контент» → вставить код → **«Сохранить и закрыть»**.

Куда ставить на главной:

| Блок | Место на главной |
|---|---|
| A | Сразу под первым блоком (меню и обложка) |
| B | Под блоком с письмом директора и старой секцией Holiday Camps, перед подвалом |
| C | Сразу под блоком B, перед подвалом |

После вставки каждого блока откройте его «Контент» на главной. Первая строка кода должна совпадать с таблицей выше.

## Шаг 3. Ссылки на блог (тоже согласовано)

### 3.1. Шапка

1. Откройте «Контент» первого блока главной (меню и обложка).
2. Найдите (Ctrl+F / Cmd+F) строку:

```html
href="https://paddingtonparkdubai.com/blog">Parent Guides</a>
```

3. Замените на:

```html
href="https://paddingtonparkdubai.com/blog">Blog</a>
```

4. Совпадение должно быть одно. «Сохранить и закрыть».

### 3.2. Подвал

Откройте «Контент» блока подвала, в котором есть «© 2024-2026 Paddington Park ECC». Сделайте замены. Каждая строка должна найтись ровно один раз.

| # | Найти | Заменить на |
|---|---|---|
| 1 | `<a href="#rec1398994411">Parents Community</a>` | `<a href="#PaddingtonParkTeam">Our team</a>` |
| 2 | `<a href="#rec1381696931">Holiday Programmes</a>` | `<a href="#camps">Holiday Camps</a>` |
| 3 | `<a href="https://paddingtonparkdubai.com/blog">Parent Guides</a>` | `<a href="https://paddingtonparkdubai.com/blog">Blog</a>` |
| 4 | `<a href="#rec1381696441">Book a tour</a>` | `<a href="#pp-form">Book a tour</a>` |
| 5 | `<a href="#rec1381696441">Paddington Park Early Learning Centre Dubai, Arjan, AlBarsha South</a>` | `<a href="https://www.google.com/maps/search/?api=1&query=Paddington+Park+Early+Childhood+Centre+Arjan+Dubai" target="_blank" rel="noopener">Paddington Park Early Learning Centre Dubai, Arjan, AlBarsha South</a>` |

Ссылки 1, 2, 4 и 5 сейчас никуда не ведут: они указывают на блоки, которых на странице нет. «Сохранить и закрыть».

### 3.3. Блок «From our blog» над подвалом

1. На главной нажмите «+» сразу под блоком C, перед подвалом.
2. «Другое» → T123 «HTML-код».
3. Вставьте код из раздела «Код блока D» в конце файла → «Сохранить и закрыть».

## Шаг 4. Настройки главной: только проверить

Откройте «Настройки» главной и ничего не меняйте. Проверьте три пункта:
- адрес страницы пустой, или страница отмечена как главная;
- нет галочки «Запретить индексацию»;
- в поле HEAD нет `noindex`.

Если что-то не так, остановиться и сообщить.

## Шаг 5. Публикация и проверка

1. В редакторе главной нажмите **«Опубликовать»**.
2. Откройте `https://paddingtonparkdubai.com/` в окне инкогнито. Проверьте на компьютере и в мобильном режиме DevTools (390 px):
   - [ ] Первый экран — слайдер из 3 слайдов (Winter Camp, Our campus, British EYFS). Старой обложки нет.
   - [ ] Слайды листаются сами, стрелками и свайпом на телефоне.
   - [ ] «See dates & fees» ведёт к блоку цен, «Book a tour» к форме.
   - [ ] Пункт меню «Holiday Camps» ведёт на новый блок кэмпов. Старой секции с зелёно-серым фоном и четырьмя карточками нет.
   - [ ] Блок цен: Morning 250, Full day 350, Afternoon 250, неделя 800.
   - [ ] Блок «From our blog»: 4 карточки открывают статьи, «All articles» открывает /blog.
   - [ ] В меню и в подвале есть пункт «Blog», он открывает /blog.
   - [ ] В подвале «Our team», «Holiday Camps» и «Book a tour» прокручивают к своим блокам. Адрес открывает Google Maps.
   - [ ] Кнопки WhatsApp открывают чат с номером +971 52 129 0607.
   - [ ] В исходном коде главной (Ctrl+U) нет `noindex`, а canonical — `https://paddingtonparkdubai.com`.
3. Сравните главную с https://paddingtonparkdubai.com/home-test: верх и блоки кэмпов и цен должны выглядеть одинаково. На главной дополнительно есть блок блога и «Blog» в меню.

## Отчёт

Прислать:
- ссылку на главную и на резервную копию;
- скриншоты первого экрана (компьютер и телефон) и подвала;
- пункты чек-листа, которые не прошли.

## Откат

Удалить с главной блоки A, B, C и блок блога, вернуть тексты шапки и подвала по таблицам в обратную сторону и опубликовать. Старые блоки не трогали, поэтому страница вернётся к прежнему виду. Полная копия старой главной лежит в `home-backup-2026-12-22`.

## После публикации

Через 1–2 дня, если всё в порядке, снимите /home-test с публикации. Удалять её не нужно.

## Код блока D (From our blog)

```html
<!-- PPX · Блок D: ссылки на блог над подвалом главной. -->
<style>
.ppx-blog{--g:#1c4130;--cream:#f4f1e3;--paper:#fffbf1;--gold:#c4a362;--gold-ink:#7a5f27;--line:#d9d3bb;--ink:#3d4a42;
background:var(--paper);padding:80px 20px;font-family:'Montserrat',Arial,sans-serif;color:var(--ink)}
.ppx-blog *{box-sizing:border-box}
.ppx-blog__in{max-width:1200px;margin:0 auto}
.ppx-blog__head{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;justify-content:space-between;margin-bottom:32px}
.ppx-blog__up{margin:0 0 12px;font:600 13px/1 'Montserrat',Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-ink)}
.ppx-blog__title{margin:0;font:600 clamp(36px,4.4vw,54px)/1.05 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-blog__title em{font-style:italic;color:var(--gold-ink)}
.ppx-blog a.ppx-blog__all.ppx-blog__all{font:600 14px/1.3 'Montserrat',Arial,sans-serif;letter-spacing:.04em;color:var(--g) !important;
text-decoration:none !important;border-bottom:1px solid var(--gold);padding-bottom:3px}
.ppx-blog__list{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin:0;padding:0;list-style:none}
.ppx-blog a.ppx-blog__card.ppx-blog__card{display:flex;flex-direction:column;height:100%;padding:24px 22px;border-radius:20px;background:var(--cream);
border:1px solid var(--line);color:var(--g) !important;text-decoration:none !important;transition:border-color .2s,transform .2s}
.ppx-blog a.ppx-blog__card.ppx-blog__card:hover{border-color:var(--gold);transform:translateY(-2px)}
.ppx-blog__tag{margin:0 0 12px;font:600 11px/1.3 'Montserrat',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-ink)}
.ppx-blog__name{margin:0 0 10px;font:700 23px/1.15 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-blog__txt{margin:0 0 18px;font-size:14px;line-height:1.55;color:var(--ink)}
.ppx-blog__more{margin-top:auto;font-size:13px;font-weight:600;color:var(--g)}
.ppx-blog a:focus-visible{outline:2px solid var(--gold-ink);outline-offset:3px}
@media (max-width:1060px){.ppx-blog__list{grid-template-columns:repeat(2,1fr)}}
@media (max-width:640px){
.ppx-blog{padding:64px 16px}
.ppx-blog__list{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin-right:-16px;padding-right:16px;scrollbar-width:none}
.ppx-blog__list::-webkit-scrollbar{display:none}
.ppx-blog__list li{flex:0 0 80%;scroll-snap-align:start}}
</style>

<section class="ppx-blog" id="ppx-blog" aria-labelledby="ppx-blog-title">
  <div class="ppx-blog__in">
    <div class="ppx-blog__head">
      <div>
        <p class="ppx-blog__up">From our blog</p>
        <h2 class="ppx-blog__title" id="ppx-blog-title">Parent guides <em>from Paddington Park</em></h2>
      </div>
      <a class="ppx-blog__all" href="https://paddingtonparkdubai.com/blog">All articles →</a>
    </div>
    <ul class="ppx-blog__list">
      <li><a class="ppx-blog__card" href="https://paddingtonparkdubai.com/blog/nursery-arjan-al-barsha-south">
        <p class="ppx-blog__tag">Local guide</p>
        <h3 class="ppx-blog__name">Nursery in Arjan &amp; Al Barsha South</h3>
        <p class="ppx-blog__txt">What to compare close to home and what to ask on a tour.</p>
        <span class="ppx-blog__more">Read the guide →</span></a></li>
      <li><a class="ppx-blog__card" href="https://paddingtonparkdubai.com/blog/khda-nursery-licence-ratings">
        <p class="ppx-blog__tag">Choosing a nursery</p>
        <h3 class="ppx-blog__name">KHDA and nurseries in Dubai</h3>
        <p class="ppx-blog__txt">Licences, ratings and what to check before you enrol.</p>
        <span class="ppx-blog__more">Read the guide →</span></a></li>
      <li><a class="ppx-blog__card" href="https://paddingtonparkdubai.com/blog/toddler-room-2-3-years">
        <p class="ppx-blog__tag">Inside our rooms</p>
        <h3 class="ppx-blog__name">Meet Miss Sophie: our toddler room</h3>
        <p class="ppx-blog__txt">How our 2–3 year olds spend their day and settle in.</p>
        <span class="ppx-blog__more">Read the article →</span></a></li>
      <li><a class="ppx-blog__card" href="https://paddingtonparkdubai.com/blog/screen-free-childhood">
        <p class="ppx-blog__tag">Our approach</p>
        <h3 class="ppx-blog__name">Screen-free childhood: why we choose play</h3>
        <p class="ppx-blog__txt">Why play comes first in our early years day.</p>
        <span class="ppx-blog__more">Read the article →</span></a></li>
    </ul>
  </div>
</section>
```
