# Google Ads — журнал изменений (Paddington Park, 252-483-0937)

## 21 декабря 2026

**Минус-слова (кампания целиком, широкое соответствие):**
- Location Core (23889790736): dibber. Был клик по «dibber nursery damac hills», это конкурент.
- EYFS British (23884557594): islamic. Был клик по «british islamic nursery fees».

**Итоги 14–20 декабря:** расход 261 AED (неделей раньше 429), 90 кликов, 1 заявка с формы (Brand). Кампании тратят около 37 AED в день при бюджетах 102 AED: потери показов из-за бюджета почти нулевые, показы ограничивает рейтинг. Arjan после ставки 9 AED: 5 кликов за 16–20 декабря, клик 6.3 AED, заявок нет.

**Проверить:**
- 22 декабря: Near Me — две недели без заявок с 8 декабря; решить, оставить на минимуме или поставить на паузу.
- 20 декабря почти нулевой расход у всех кампаний: неполная выгрузка или спад на каникулах.

## 15 декабря 2026

По итогам мини-аудита 3–14 декабря.

**Минус-слова (кампания целиком):**
- EYFS British (23884557594), 7 шт.: [eyfs curriculum] (точное), "what is" (фраза), framework, pdf, training, course, jobs. Причина: 32 из 41 AED ушли на информационные запросы «eyfs curriculum» и «what is eyfs».
- Near Me (23884557792), 3 шт.: "little champions" (фраза), dewdrops, french.
- Winter Camp (24543543351), 5 шт. (фраза): loco bear, orange wheels, green planet, dubai chambers, jebel ali south. Это названия чужих кэмпов.

**Ставка:** Location Core → группа Arjan (192186373610), макс. цена клика 7 → 9 AED. Откат: `set_max_cpc` 7000000. Другие группы без изменений.

**Winter Camp (24543543351) поставлена на паузу** (кэмп начался 14 декабря). За 3–14 декабря: 305 AED, 0 заявок с формы, 4 клика на WhatsApp. Откат: `enable_campaign`. Активные бюджеты после паузы: Brand 30, Location Core 30, Premium 20, Near Me 12, EYFS 10 = 102 AED.

**Проверить:**
- 22 декабря: Arjan — цена клика, доля потерянных показов из-за рейтинга (было 63% по всей кампании), заявки.
- В интерфейсе всё ещё не сделано: whatsapp_click, phone_click, Conversation started → вторичные конверсии.

## 10 декабря 2026

- **Winter Camp (24543543351):** у обоих объявлений не было UTM-меток. Добавил суффикс конечного URL на уровне кампании: `utm_source=google&utm_medium=cpc&utm_campaign=ppd-search-winter-camp&utm_adgroup=winter-camp&utm_content=rsa`. Откат: `set_url_options` с пустым `final_url_suffix`.
- **Проверка меток.** У остальных кампаний (Brand, Near Me, Location Core, EYFS, Premium) UTM-метки в конечных URL стоят правильно.
- **Лид 8 декабря** пришёл с `utm_source=gbp`, но с `gad_campaignid=23884557792` (Near Me) и `wbraid`. Объявления Near Me ведут на URL с метками google/cpc. Вероятное объяснение (не подтверждено): клик по рекламе в Google Картах через адрес из профиля компании, при котором открывается сайт из профиля с метками gbp. Такие лиды в дашборде относим к Near Me.
- **Бюджет Winter Camp** с 7 декабря около 21 AED в день, то есть снижение до 20 AED применено.

## 2 декабря 2026

**Минус-слова (кампания целиком):**
- Winter Camp (24543543351), 18 шт.: summer, transportation, art, sports, ajman, 2025, ecoventure, "chubby cheeks", "oli oli", danube, expo, dia, temporary, bond, goc, "sk group", "dubai mall", dinosaur.
- Near Me, EYFS British, Premium Communities, Location Core: odyssey, klay, "bright minds", "little wonders", "cherry tree", "jebel ali", difc. В Premium ещё photos.

**Гео:**
- Показ только людям, которые находятся в зоне (PRESENCE вместо PRESENCE_OR_INTEREST): Near Me, Location Core, EYFS British, Premium Communities, Winter Camp. Brand без изменений.
- Near Me: вместо всего Дубая — радиус 15 км вокруг Arjan (25.058, 55.237). Откат: вернуть локацию 1000013 (Dubai).

**Ставки Location Core (23889790736):**
- Стратегия: Maximize clicks → Manual CPC.
- Макс. цена клика: Arjan 7 AED, Motor City / Sports City 6 AED, Dubai Hills 5 AED.
- Бюджет без изменений (30 AED/день).

Дневные бюджеты активных кампаний: Brand 30, Location Core 30, Winter Camp 30, Premium 20, Near Me 12, EYFS 10 = 132 AED (лимит 265).

**Проверить:**
- 5 декабря: Winter Camp — если нет заявок с формы, снизить бюджет до 20 AED/день.
- 16 декабря: Near Me — если нет заявок за 2 недели, перенести 12 AED/день в Location Core.
- Location Core: через неделю сверить цену клика и потерю показов из-за рейтинга.

**Сделать в интерфейсе Google Ads (не через API):**
- Goals → Conversions: phone_click, whatsapp_click, Conversation started → вторичные; основная — generate_lead.
- Winter Camp: дата окончания = день начала лагеря.
