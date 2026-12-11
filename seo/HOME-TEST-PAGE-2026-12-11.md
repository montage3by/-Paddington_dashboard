# Тестовая копия главной Paddington Park: слайдер, Holiday Camps, цены

Задание для браузерного агента (Claude in Chrome) в Tilda. Дата: 11.12.2026.

Сайт: paddingtonparkdubai.com, проект Tilda «Paddington Park» (projectid 11225493).

## Правила, которые нельзя нарушать

1. **Живую главную страницу не трогать.** Не редактировать, не публиковать, не менять ей настройки. Вся работа идет только на копии.
2. Публиковать только тестовую страницу (кнопка «Опубликовать» внутри копии). Кнопку «Опубликовать все страницы» не нажимать.
3. Форму «Book my tour» на тестовой странице не отправлять: заявки уходят в боевую CRM и почту.
4. Перед каждым сохранением проверить, что в адресной строке открыта именно копия: URL страницы `home-test`, а не главная.
5. Если что-то идет не по плану (нет кнопки, другой интерфейс, ошибка), остановиться и описать, что видно на экране. Не импровизировать на живой странице.

## Шаг 1. Сделать копию главной

1. Открыть проект Paddington Park в Tilda (список страниц).
2. Найти главную страницу (у нее метка «Главная», в превью первый экран «Paddington Park British Nursery»).
3. Навести на карточку страницы → «Настройки» или «…» → **«Дублировать»**. Подтвердить.
4. Открыть появившуюся копию (обычно называется «Копия …» и стоит в конце списка).

## Шаг 2. Настройки копии

Открыть «Настройки» копии:

1. **Главное:**
   - Заголовок: `TEST · Home (slider + camps + fees)`
   - Адрес страницы: `home-test`
   - Проверить, что страница **не** помечена главной.
2. **SEO / Ещё:** если есть галочка «Запретить индексацию страницы поисковыми роботами», поставить ее.
3. **HTML-код для вставки внутрь HEAD**:
   - Если в поле есть строки `<link rel="canonical" …>` или `<link rel="alternate" hreflang=…>`, удалить в копии только их. Остальное (JSON-LD, стили) оставить.
   - В начало поля добавить:

```html
<meta name="robots" content="noindex, nofollow">
```

4. Сохранить настройки.

## Шаг 3. Три новых блока T123

Все три блока добавляются одинаково:

1. «+» между блоками → «Другое» → **T123 «HTML-код»**.
2. В новом блоке «Контент» → вставить код целиком → «Сохранить и закрыть».

Где ставить:

| Блок | Куда | Что делает |
|---|---|---|
| **A. Слайдер** | Сразу под первым блоком страницы (меню + обложка) | При загрузке сам встает на место старой обложки и прячет ее. Меню остается сверху. |
| **B. Holiday Camps** | Под блоком с письмом директора и старой секцией Holiday Camps, перед подвалом | Удаляет на странице старую секцию `.pp-camps` и ее якорь `#camps`, ставит свой. Пункт меню «Holiday Camps» ведет на новый блок. |
| **C. Цены** | Сразу под блоком B | Якорь `#camp-fees`, на него ведут кнопки «See dates & fees» и «See fees». |

В редакторе Tilda скрипты не выполняются, поэтому старая обложка и старые кэмпы там будут видны. Это нормально: проверять результат нужно в предпросмотре или на опубликованной странице.

Старые блоки на копии не удалять и не редактировать: новые блоки заменяют их скриптом. Так проще откатиться.

### Код блока A. Слайдер первого экрана (3 слайда)

```html
<!-- PPX · Блок A: слайдер первого экрана (тестовая страница). Сам встает на место старой обложки. -->
<style>
.ppx-hero{--g:#1c4130;--g2:#24523d;--cream:#f4f1e3;--paper:#fffbf1;--gold:#c4a362;
position:relative;display:grid;width:100%;min-height:calc(100vh - 100px);min-height:calc(100svh - 100px);
overflow:hidden;background:var(--g);color:var(--paper);font-family:'Montserrat',Arial,sans-serif;
touch-action:pan-y}
.ppx-hero *{box-sizing:border-box}
.ppx-hero__slide{grid-area:1/1;position:relative;opacity:0;visibility:hidden;
transition:opacity 1s ease,visibility 0s linear 1s}
.ppx-hero__slide.is-on{opacity:1;visibility:visible;transition:opacity 1s ease}
.ppx-hero__bg{position:absolute;inset:0;background-size:cover;background-position:var(--pos,center);
transform:scale(1.06);transition:transform 7s ease-out}
.ppx-hero__slide.is-on .ppx-hero__bg{transform:scale(1)}
.ppx-hero__slide:after{content:"";position:absolute;inset:0;
background:linear-gradient(90deg,rgba(18,43,31,.88) 0%,rgba(18,43,31,.62) 45%,rgba(18,43,31,.15) 100%)}
.ppx-hero__in{position:relative;z-index:2;height:100%;max-width:1200px;margin:0 auto;
padding:72px 40px 130px;display:flex;flex-direction:column;justify-content:center}
.ppx-hero__brand{margin:0 0 22px;font:600 13px/1.4 'Montserrat',Arial,sans-serif;letter-spacing:.18em;
text-transform:uppercase;color:var(--gold)}
.ppx-hero__brand span{display:block;margin-top:4px;color:rgba(255,251,241,.75);letter-spacing:.12em;font-weight:500}
.ppx-hero__tag{display:inline-flex;align-self:flex-start;gap:8px;align-items:center;margin:0 0 18px;
padding:7px 14px;border:1px solid rgba(196,163,98,.7);border-radius:999px;
font:600 12px/1 'Montserrat',Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--paper)}
.ppx-hero__tag i{width:7px;height:7px;border-radius:50%;background:var(--gold);display:block}
.ppx-hero__title{margin:0 0 18px;max-width:720px;font:600 clamp(44px,6.4vw,84px)/1.02 'Cormorant Garamond',Georgia,serif;
color:var(--paper)}
.ppx-hero__title em{font-style:italic;color:var(--gold);font-weight:600}
.ppx-hero__text{margin:0 0 30px;max-width:560px;font:400 clamp(16px,1.5vw,19px)/1.6 'Montserrat',Arial,sans-serif;
color:rgba(255,251,241,.92)}
.ppx-hero__ctas{display:flex;flex-wrap:wrap;gap:12px}
.ppx-hero a.ppx-btn.ppx-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;
padding:0 28px;border-radius:999px;font:600 14px/1 'Montserrat',Arial,sans-serif;letter-spacing:.06em;
text-transform:uppercase;text-decoration:none !important;transition:background .2s,color .2s,border-color .2s}
.ppx-hero a.ppx-btn--gold.ppx-btn--gold{background:var(--gold);color:var(--g) !important;border:1px solid var(--gold)}
.ppx-hero a.ppx-btn--gold.ppx-btn--gold:hover{background:var(--paper);border-color:var(--paper)}
.ppx-hero a.ppx-btn--ghost.ppx-btn--ghost{background:transparent;color:var(--paper) !important;border:1px solid rgba(255,251,241,.6)}
.ppx-hero a.ppx-btn--ghost.ppx-btn--ghost:hover{background:var(--paper);color:var(--g) !important}
.ppx-hero__nav{position:absolute;z-index:3;left:0;right:0;bottom:36px;max-width:1200px;margin:0 auto;
padding:0 40px;display:flex;align-items:center;gap:18px}
.ppx-hero__dots{display:flex;gap:10px;flex:1}
.ppx-hero__dot{flex:0 1 150px;height:auto;padding:12px 0 0;border:0;background:none;cursor:pointer;text-align:left;
font:600 11px/1.3 'Montserrat',Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:rgba(255,251,241,.6)}
.ppx-hero__dot:before{content:"";display:block;height:2px;margin-bottom:10px;background:rgba(255,251,241,.3);
background-image:linear-gradient(var(--gold),var(--gold));background-repeat:no-repeat;background-size:0 100%}
.ppx-hero__dot.is-on{color:var(--paper)}
.ppx-hero__dot.is-on:before{background-size:100% 100%}
.ppx-hero.is-playing .ppx-hero__dot.is-on:before{animation:ppxBar var(--dur,7s) linear forwards}
@keyframes ppxBar{from{background-size:0 100%}to{background-size:100% 100%}}
.ppx-hero__arrow{width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,251,241,.5);
background:transparent;color:var(--paper);cursor:pointer;display:flex;align-items:center;justify-content:center;
font-size:20px;line-height:1;transition:background .2s,color .2s}
.ppx-hero__arrow:hover{background:var(--paper);color:var(--g)}
.ppx-hero button:focus-visible,.ppx-hero a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
@media (min-width:761px){.ppx-hero{max-height:860px}}
@media (max-width:760px){
.ppx-hero{min-height:calc(100svh - 90px)}
.ppx-hero__tag{font-size:11px;letter-spacing:.08em;line-height:1.3}
.ppx-hero__slide:after{background:linear-gradient(180deg,rgba(18,43,31,.35) 0%,rgba(18,43,31,.7) 45%,rgba(18,43,31,.92) 100%)}
.ppx-hero__in{padding:56px 20px 84px;justify-content:flex-end}
.ppx-hero__brand{font-size:11px;margin-bottom:14px}
.ppx-hero__text{margin-bottom:22px}
.ppx-hero__ctas{flex-direction:column}
.ppx-hero a.ppx-btn.ppx-btn{width:100%;min-height:48px}
.ppx-hero__nav{bottom:24px;padding:0 20px}
.ppx-hero__dot{font-size:0;flex:1}
.ppx-hero__arrow{display:none}}
@media (prefers-reduced-motion:reduce){
.ppx-hero__slide,.ppx-hero__bg{transition:none !important;transform:none !important}
.ppx-hero.is-playing .ppx-hero__dot.is-on:before{animation:none}}
</style>

<section class="ppx-hero" aria-roledescription="carousel" aria-label="Paddington Park highlights">
  <div class="ppx-hero__slide is-on" role="group" aria-roledescription="slide" aria-label="1 of 3">
    <div class="ppx-hero__bg" style="background-image:url('https://static.tildacdn.com/tild3239-3662-4961-b064-326263376466/exec-7c64b1e8-bebe-4.png');--pos:65% 30%"></div>
    <div class="ppx-hero__in">
      <h1 class="ppx-hero__brand">Paddington Park British Nursery<span>Al Barsha South 3, Arjan · Dubai</span></h1>
      <p class="ppx-hero__tag"><i></i>Winter Camp · 14–31 December · Ages 2–6</p>
      <h2 class="ppx-hero__title">The Elves’ <em>Workshop</em></h2>
      <p class="ppx-hero__text">Three themed weeks of toys, snow experiments and New Year celebrations, with days spent outdoors in our own natural play space.</p>
      <div class="ppx-hero__ctas">
        <a class="ppx-btn ppx-btn--gold" href="#camp-fees">See dates &amp; fees</a>
        <a class="ppx-btn ppx-btn--ghost" href="https://wa.me/971521290607?text=Hello%21%20I%27d%20like%20to%20book%20the%20Winter%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Book on WhatsApp</a>
      </div>
    </div>
  </div>

  <div class="ppx-hero__slide" role="group" aria-roledescription="slide" aria-label="2 of 3" aria-hidden="true">
    <div class="ppx-hero__bg" style="background-image:url('https://static.tildacdn.com/tild3566-3761-4662-a436-646238343762/pp-why-park.jpg');--pos:center 40%"></div>
    <div class="ppx-hero__in">
      <p class="ppx-hero__brand">Paddington Park British Nursery<span>Al Barsha South 3, Arjan · Dubai</span></p>
      <p class="ppx-hero__tag"><i></i>Our campus</p>
      <h2 class="ppx-hero__title">A park larger than <em>the building</em></h2>
      <p class="ppx-hero__text">A 30,000 sq ft outdoor park, plus a theatre, gym, music and sports, all on one campus in Arjan.</p>
      <div class="ppx-hero__ctas">
        <a class="ppx-btn ppx-btn--gold" href="#pp-form">Book a tour</a>
        <a class="ppx-btn ppx-btn--ghost" href="#facilities">Explore our space</a>
      </div>
    </div>
  </div>

  <div class="ppx-hero__slide" role="group" aria-roledescription="slide" aria-label="3 of 3" aria-hidden="true">
    <div class="ppx-hero__bg" style="background-image:url('https://optim.tildacdn.com/tild6265-6630-4161-a166-383832656463/-/resize/1920x/-/format/webp/Screenshot_2025-10-0.png.webp');--pos:center 35%"></div>
    <div class="ppx-hero__in">
      <p class="ppx-hero__brand">Paddington Park British Nursery<span>Al Barsha South 3, Arjan · Dubai</span></p>
      <p class="ppx-hero__tag"><i></i>British EYFS curriculum</p>
      <h2 class="ppx-hero__title">From 45 days <em>to FS2</em></h2>
      <p class="ppx-hero__text">One campus and one British curriculum for every early year, from the first months to the start of school.</p>
      <div class="ppx-hero__ctas">
        <a class="ppx-btn ppx-btn--gold" href="#pp-form">Join the Paddington Family</a>
        <a class="ppx-btn ppx-btn--ghost" href="#EYFSBritishCurriculum">Our programmes</a>
      </div>
    </div>
  </div>

  <div class="ppx-hero__nav">
    <div class="ppx-hero__dots">
      <button class="ppx-hero__dot is-on" type="button" aria-label="Slide 1: Winter Camp">Winter Camp</button>
      <button class="ppx-hero__dot" type="button" aria-label="Slide 2: Our campus">Our campus</button>
      <button class="ppx-hero__dot" type="button" aria-label="Slide 3: British EYFS">British EYFS</button>
    </div>
    <button class="ppx-hero__arrow" type="button" data-dir="-1" aria-label="Previous slide">&#8592;</button>
    <button class="ppx-hero__arrow" type="button" data-dir="1" aria-label="Next slide">&#8594;</button>
  </div>
</section>

<script>
(function(){
  function init(){
    var hero=document.querySelector('.ppx-hero');
    if(!hero||hero.getAttribute('data-ready'))return;
    hero.setAttribute('data-ready','1');
    /* Ставим слайдер на место старой обложки Tilda и прячем ее. Меню остается сверху. */
    var cover=document.querySelector('.t-cover');
    if(cover&&!cover.contains(hero)){
      cover.parentNode.insertBefore(hero,cover);
      cover.style.display='none';
    }
    var slides=hero.querySelectorAll('.ppx-hero__slide'),dots=hero.querySelectorAll('.ppx-hero__dot');
    var i=0,timer=null,DUR=7000,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    hero.style.setProperty('--dur',DUR/1000+'s');
    function go(n){
      i=(n+slides.length)%slides.length;
      for(var k=0;k<slides.length;k++){
        var on=k===i;
        slides[k].classList.toggle('is-on',on);
        slides[k].setAttribute('aria-hidden',on?'false':'true');
        dots[k].classList.toggle('is-on',on);
        dots[k].setAttribute('aria-current',on?'true':'false');
      }
      restart();
    }
    function stop(){clearTimeout(timer);hero.classList.remove('is-playing')}
    function restart(){
      stop();if(reduce)return;
      void hero.offsetWidth;hero.classList.add('is-playing');
      timer=setTimeout(function(){go(i+1)},DUR);
    }
    for(var d=0;d<dots.length;d++)(function(n){dots[n].addEventListener('click',function(){go(n)})})(d);
    var arrows=hero.querySelectorAll('.ppx-hero__arrow');
    for(var a=0;a<arrows.length;a++)arrows[a].addEventListener('click',function(){go(i+ +this.getAttribute('data-dir'))});
    hero.addEventListener('mouseenter',stop);
    hero.addEventListener('mouseleave',restart);
    hero.addEventListener('focusin',stop);
    document.addEventListener('visibilitychange',function(){document.hidden?stop():restart()});
    var x0=null;
    hero.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    hero.addEventListener('touchend',function(e){
      if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;
      if(Math.abs(dx)>45)go(i+(dx<0?1:-1));
    },{passive:true});
    hero.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1);
    });
    go(0);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
</script>
```

### Код блока B. Holiday Camps

```html
<!-- PPX · Блок B: Holiday Camps (тестовая страница). Заменяет старую секцию .pp-camps. -->
<style>
.ppx-camps{--g:#1c4130;--g2:#24523d;--cream:#f4f1e3;--paper:#fffbf1;--gold:#c4a362;--gold-ink:#7a5f27;
--sage:#a8bea2;--line:#d9d3bb;--ink:#3d4a42;--muted:#5e6a62;--terra:#c0603a;
background:var(--cream);padding:96px 20px 104px;font-family:'Montserrat',Arial,sans-serif;color:var(--ink)}
.ppx-camps *{box-sizing:border-box}
.ppx-camps__in{max-width:1200px;margin:0 auto}
.ppx-camps__head{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:end;margin-bottom:44px}
.ppx-camps__up{margin:0 0 12px;font:600 13px/1 'Montserrat',Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-ink)}
.ppx-camps__title{margin:0;font:600 clamp(40px,5vw,62px)/1.02 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-camps__title em{font-style:italic;color:var(--gold-ink)}
.ppx-camps__lead{margin:0;font-size:17px;line-height:1.65;color:var(--muted)}
/* сезоны */
.ppx-camps__year{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin:0 0 28px;padding:0;list-style:none;
border-top:1px solid var(--line)}
.ppx-camps__year li{padding:14px 12px 0 0;font:600 12px/1.4 'Montserrat',Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);position:relative}
.ppx-camps__year li b{display:block;margin-top:4px;font-weight:500;letter-spacing:0;text-transform:none;font-size:14px;color:var(--ink)}
.ppx-camps__year li.is-next{color:var(--g)}
.ppx-camps__year li.is-next:before{content:"";position:absolute;top:-2px;left:0;width:64%;height:3px;background:var(--gold)}
/* главная карточка */
.ppx-feat{display:grid;grid-template-columns:5fr 7fr;background:var(--paper);border:1px solid var(--line);border-radius:28px;overflow:hidden;
box-shadow:0 24px 60px -30px rgba(28,65,48,.35)}
.ppx-feat__media{position:relative;min-height:100%;background:var(--g)}
.ppx-feat__media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:60% 30%}
.ppx-feat__badge{position:absolute;top:20px;left:20px;padding:9px 14px;border-radius:999px;background:var(--gold);color:var(--g);
font:700 11px/1 'Montserrat',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}
.ppx-feat__body{padding:44px 48px 40px}
.ppx-feat__when{margin:0 0 10px;font:600 13px/1.4 'Montserrat',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--terra)}
.ppx-feat__name{margin:0 0 6px;font:600 clamp(36px,4vw,50px)/1.05 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-feat__sub{margin:0 0 24px;font:italic 400 22px/1.35 'Cormorant Garamond',Georgia,serif;color:var(--muted)}
.ppx-feat__facts{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 28px;padding:0;list-style:none}
.ppx-feat__facts li{padding:8px 14px;border-radius:999px;background:var(--cream);border:1px solid var(--line);font-size:13px;font-weight:500;color:var(--g)}
.ppx-weeks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 30px;padding:0;list-style:none;counter-reset:w}
.ppx-weeks li{padding:18px 16px 16px;border-radius:18px;background:var(--cream);border-top:3px solid var(--sage)}
.ppx-weeks li:nth-child(2){border-top-color:var(--gold)}
.ppx-weeks li:nth-child(3){border-top-color:var(--terra)}
.ppx-weeks__k{display:block;margin-bottom:6px;font:600 11px/1.3 'Montserrat',Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.ppx-weeks__t{display:block;margin-bottom:6px;font:700 21px/1.1 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-weeks__d{display:block;font-size:13px;line-height:1.5;color:var(--ink)}
.ppx-feat__ctas{display:flex;flex-wrap:wrap;gap:10px}
.ppx-camps a.ppx-cbtn.ppx-cbtn{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:999px;
font:600 13px/1 'Montserrat',Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none !important;transition:background .2s,color .2s}
.ppx-camps a.ppx-cbtn--g.ppx-cbtn--g{background:var(--g);color:var(--paper) !important;border:1px solid var(--g)}
.ppx-camps a.ppx-cbtn--g.ppx-cbtn--g:hover{background:var(--g2)}
.ppx-camps a.ppx-cbtn--o.ppx-cbtn--o{background:transparent;color:var(--g) !important;border:1px solid var(--g)}
.ppx-camps a.ppx-cbtn--o.ppx-cbtn--o:hover{background:var(--g);color:var(--paper) !important}
/* следующие сезоны */
.ppx-next{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:28px}
.ppx-next__card{display:flex;flex-direction:column;background:var(--paper);border:1px solid var(--line);border-radius:22px;overflow:hidden}
.ppx-next__img{aspect-ratio:16/10;overflow:hidden;background:var(--sage)}
.ppx-next__img img{width:100%;height:100%;object-fit:cover;display:block}
.ppx-next__body{display:flex;flex-direction:column;flex:1;padding:22px 22px 24px}
.ppx-next__when{margin:0 0 6px;font:600 12px/1.4 'Montserrat',Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-ink)}
.ppx-next__name{margin:0 0 16px;font:600 30px/1.05 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-camps a.ppx-next__link.ppx-next__link{margin-top:auto;align-self:flex-start;font:600 13px/1.3 'Montserrat',Arial,sans-serif;
letter-spacing:.04em;color:var(--g) !important;text-decoration:none !important;border-bottom:1px solid var(--gold);padding-bottom:3px}
.ppx-camps a.ppx-next__link.ppx-next__link:hover{color:var(--gold-ink) !important}
/* как записаться */
.ppx-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:44px 0 0;padding:28px 0 0;list-style:none;border-top:1px solid var(--line);counter-reset:s}
.ppx-steps li{counter-increment:s;display:grid;grid-template-columns:44px 1fr;gap:14px;align-items:start;font-size:15px;line-height:1.55}
.ppx-steps li:before{content:counter(s);display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;
background:var(--g);color:var(--paper);font:600 22px/1 'Cormorant Garamond',Georgia,serif}
.ppx-steps b{display:block;color:var(--g);font-weight:600}
.ppx-camps a:focus-visible{outline:2px solid var(--gold-ink);outline-offset:3px}
@media (max-width:960px){
.ppx-camps{padding:72px 16px 80px}
.ppx-camps__head{grid-template-columns:1fr;gap:16px;margin-bottom:32px}
.ppx-feat{grid-template-columns:1fr;border-radius:22px}
.ppx-feat__media{min-height:0;aspect-ratio:4/3}
.ppx-feat__body{padding:28px 22px 26px}
.ppx-weeks{grid-template-columns:1fr}
.ppx-feat__ctas{flex-direction:column}
.ppx-camps a.ppx-cbtn.ppx-cbtn{width:100%}
.ppx-next{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;margin-right:-16px;padding-right:16px;scrollbar-width:none}
.ppx-next::-webkit-scrollbar{display:none}
.ppx-next__card{flex:0 0 78%;scroll-snap-align:start}
.ppx-steps{grid-template-columns:1fr}}
@media (max-width:560px){.ppx-camps__year{grid-template-columns:repeat(2,1fr);row-gap:14px}}
</style>

<section class="ppx-camps" id="ppx-camps" aria-labelledby="ppx-camps-title">
  <a name="camps" style="font-size:0"></a>
  <div class="ppx-camps__in">
    <div class="ppx-camps__head">
      <div>
        <p class="ppx-camps__up">Holiday camps</p>
        <h2 class="ppx-camps__title" id="ppx-camps-title">A camp for <em>every season</em></h2>
      </div>
      <p class="ppx-camps__lead">Every holiday break Paddington Park runs a themed camp on our Arjan campus. Book a single morning, a full day or the whole week.</p>
    </div>

    <ul class="ppx-camps__year" aria-label="Camp calendar">
      <li class="is-next">Winter<b>14–31 Dec 2026</b></li>
      <li>Spring<b>5–12 Apr 2027</b></li>
      <li>Summer<b>5 Jul – 27 Aug 2027</b></li>
      <li>Autumn<b>Oct 2027 · dates TBA</b></li>
    </ul>

    <article class="ppx-feat">
      <div class="ppx-feat__media">
        <img src="https://optim.tildacdn.com/tild3239-3662-4961-b064-326263376466/-/resize/760x/-/format/webp/exec-7c64b1e8-bebe-4.png.webp" alt="A child with Santa at the Paddington Park winter celebration" loading="lazy">
        <span class="ppx-feat__badge">Booking open</span>
      </div>
      <div class="ppx-feat__body">
        <p class="ppx-feat__when">Winter Camp · 14–31 December 2026</p>
        <h3 class="ppx-feat__name">The Elves’ Workshop</h3>
        <p class="ppx-feat__sub">Days spent outdoors, in our own natural play space</p>
        <ul class="ppx-feat__facts">
          <li>Ages 2–6</li>
          <li>Arjan campus</li>
          <li>8:00 am – 6:00 pm</li>
          <li>By the day or by the week</li>
        </ul>
        <ol class="ppx-weeks">
          <li><span class="ppx-weeks__k">Week 1 · 14–18 Dec</span><span class="ppx-weeks__t">Santa’s Toy Workshop</span><span class="ppx-weeks__d">Wooden toys, tools &amp; tinkering</span></li>
          <li><span class="ppx-weeks__k">Week 2 · 21–24 Dec</span><span class="ppx-weeks__t">Winter Wonderland</span><span class="ppx-weeks__d">Snow, ice &amp; sparkly experiments</span></li>
          <li><span class="ppx-weeks__k">Week 3 · 28–31 Dec</span><span class="ppx-weeks__t">New Year Around the World</span><span class="ppx-weeks__d">Music, lanterns &amp; celebrations</span></li>
        </ol>
        <div class="ppx-feat__ctas">
          <a class="ppx-cbtn ppx-cbtn--g" href="https://wa.me/971521290607?text=Hello%21%20I%27d%20like%20to%20book%20the%20Winter%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Book on WhatsApp</a>
          <a class="ppx-cbtn ppx-cbtn--o" href="#camp-fees">See fees</a>
          <a class="ppx-cbtn ppx-cbtn--o" href="https://wa.me/971521290607?text=Hello%21%20Please%20send%20me%20the%20programme%20of%20the%20Winter%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Get the programme</a>
        </div>
      </div>
    </article>

    <div class="ppx-next">
      <article class="ppx-next__card">
        <div class="ppx-next__img"><img src="https://optim.tildacdn.com/tild6261-6432-4636-b833-343864666230/-/resize/760x/-/format/webp/spring_camp.jpg.webp" alt="Spring Camp at Paddington Park" loading="lazy" style="object-position:50% 62%"></div>
        <div class="ppx-next__body"><p class="ppx-next__when">April 5–12, 2027</p><h3 class="ppx-next__name">Spring Camp</h3>
        <a class="ppx-next__link" href="https://wa.me/971521290607?text=Hello%21%20Please%20let%20me%20know%20when%20booking%20opens%20for%20the%20Spring%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Notify me when booking opens →</a></div>
      </article>
      <article class="ppx-next__card">
        <div class="ppx-next__img"><img src="https://optim.tildacdn.com/tild3336-3132-4562-b765-326535393530/-/resize/760x/-/format/webp/pp-why-climb.jpg.webp" alt="Summer Camp at Paddington Park" loading="lazy" style="object-position:50% 55%"></div>
        <div class="ppx-next__body"><p class="ppx-next__when">July 5 – August 27, 2027</p><h3 class="ppx-next__name">Summer Camp</h3>
        <a class="ppx-next__link" href="https://wa.me/971521290607?text=Hello%21%20Please%20let%20me%20know%20when%20booking%20opens%20for%20the%20Summer%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Notify me when booking opens →</a></div>
      </article>
      <article class="ppx-next__card">
        <div class="ppx-next__img"><img src="https://optim.tildacdn.com/tild6332-3434-4736-b231-373933316562/-/resize/760x/-/format/webp/pp-camp-autumn.jpg.webp" alt="Autumn Camp at Paddington Park" loading="lazy"></div>
        <div class="ppx-next__body"><p class="ppx-next__when">October 2027 · dates TBA</p><h3 class="ppx-next__name">Autumn Camp</h3>
        <a class="ppx-next__link" href="https://wa.me/971521290607?text=Hello%21%20Please%20let%20me%20know%20the%20dates%20of%20the%20Autumn%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Ask about dates →</a></div>
      </article>
    </div>

    <ol class="ppx-steps" aria-label="How to book">
      <li><span><b>Pick your days</b>A morning, an afternoon, a full day or the whole week.</span></li>
      <li><span><b>Message us on WhatsApp</b>Tell us your child’s name, age and the dates you need.</span></li>
      <li><span><b>We confirm your place</b>Our team replies with the programme and the next steps.</span></li>
    </ol>
  </div>
</section>

<script>
(function(){
  function clean(){
    var mine=document.getElementById('ppx-camps');if(!mine)return;
    /* Старая секция кэмпов и ее якорь на тестовой странице больше не нужны */
    var old=document.querySelectorAll('.pp-camps');
    for(var i=0;i<old.length;i++)old[i].parentNode.removeChild(old[i]);
    var anchors=document.querySelectorAll('a[name="camps"]');
    for(var j=0;j<anchors.length;j++)if(!mine.contains(anchors[j]))anchors[j].parentNode.removeChild(anchors[j]);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',clean);else clean();
})();
</script>
```

### Код блока C. Цены Winter Camp

```html
<!-- PPX · Блок C: цены Winter Camp (тестовая страница). Ставится сразу под блоком B. -->
<style>
.ppx-fees{--g:#1c4130;--g2:#24523d;--cream:#f4f1e3;--paper:#fffbf1;--gold:#c4a362;--gold-ink:#7a5f27;--line:#d9d3bb;--ink:#3d4a42;--muted:#5e6a62;
position:relative;overflow:hidden;background:var(--g);color:var(--paper);padding:96px 20px 100px;font-family:'Montserrat',Arial,sans-serif}
.ppx-fees *{box-sizing:border-box}
.ppx-fees:before{content:"";position:absolute;right:-180px;top:-180px;width:520px;height:520px;border-radius:50%;
border:1px solid rgba(196,163,98,.25);box-shadow:0 0 0 60px rgba(196,163,98,.05),0 0 0 120px rgba(196,163,98,.03)}
.ppx-fees__in{position:relative;max-width:1200px;margin:0 auto}
.ppx-fees__head{text-align:center;max-width:720px;margin:0 auto 48px}
.ppx-fees__up{margin:0 0 12px;font:600 13px/1 'Montserrat',Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.ppx-fees__title{margin:0 0 14px;font:600 clamp(40px,5vw,62px)/1.02 'Cormorant Garamond',Georgia,serif;color:var(--paper)}
.ppx-fees__title em{font-style:italic;color:var(--gold)}
.ppx-fees__lead{margin:0;font-size:17px;line-height:1.6;color:rgba(255,251,241,.82)}
.ppx-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:0;padding:0;list-style:none}
.ppx-plan{position:relative;display:flex;flex-direction:column;padding:34px 30px 30px;border-radius:26px;background:var(--paper);color:var(--ink);text-align:center}
.ppx-plan--main{background:var(--cream);box-shadow:inset 0 0 0 2px var(--gold)}
.ppx-plan__flag{position:absolute;top:-13px;left:50%;transform:translateX(-50%);padding:7px 14px;border-radius:999px;background:var(--gold);color:var(--g);
font:700 11px/1 'Montserrat',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
.ppx-plan__name{margin:0 0 6px;font:600 13px/1 'Montserrat',Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-ink)}
.ppx-plan__time{margin:0 0 22px;font:600 26px/1.2 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-plan__price{margin:0 0 4px;font:600 64px/1 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-plan__price small{font:600 15px/1 'Montserrat',Arial,sans-serif;letter-spacing:.08em;vertical-align:28px;margin-right:6px;color:var(--gold-ink)}
.ppx-plan__per{margin:0 0 4px;font-size:13px;color:var(--muted)}
.ppx-week{display:grid;grid-template-columns:auto 1fr auto;gap:28px;align-items:center;margin-top:24px;padding:26px 32px;border-radius:26px;
border:1px solid rgba(196,163,98,.55);background:rgba(255,251,241,.05)}
.ppx-week__price{font:600 52px/1 'Cormorant Garamond',Georgia,serif;color:var(--gold);white-space:nowrap}
.ppx-week__price small{font:600 14px/1 'Montserrat',Arial,sans-serif;letter-spacing:.08em;vertical-align:22px;margin-right:6px}
.ppx-week__txt b{display:block;margin-bottom:4px;font:600 22px/1.2 'Cormorant Garamond',Georgia,serif;color:var(--paper)}
.ppx-week__txt span{font-size:14px;line-height:1.55;color:rgba(255,251,241,.78)}
.ppx-week__chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:0;padding:0;list-style:none}
.ppx-week__chips li{padding:8px 12px;border-radius:999px;background:rgba(255,251,241,.1);font-size:12px;font-weight:600;letter-spacing:.04em;color:var(--paper);white-space:nowrap}
.ppx-fees__foot{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;margin-top:36px;padding-top:28px;border-top:1px solid rgba(255,251,241,.15)}
.ppx-fees__note{margin:0;font-size:14px;line-height:1.6;color:rgba(255,251,241,.75)}
.ppx-fees a.ppx-fbtn.ppx-fbtn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;
background:var(--gold);color:var(--g) !important;font:600 14px/1 'Montserrat',Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;
text-decoration:none !important;transition:background .2s}
.ppx-fees a.ppx-fbtn.ppx-fbtn:hover{background:var(--paper)}
.ppx-fees a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
@media (max-width:960px){
.ppx-fees{padding:72px 16px 80px}
.ppx-plans{grid-template-columns:1fr;gap:12px}
.ppx-plan{display:grid;grid-template-columns:1fr auto;grid-template-areas:"n p" "t per";column-gap:12px;align-items:center;padding:20px 22px;text-align:left;border-radius:20px}
.ppx-plan__name{grid-area:n;margin:0 0 6px}.ppx-plan__time{grid-area:t;margin:0;font-size:21px}
.ppx-plan__price{grid-area:p;margin:0;font-size:46px;text-align:right}.ppx-plan__price small{vertical-align:18px;font-size:12px}
.ppx-plan__per{grid-area:per;margin:0;text-align:right}
.ppx-week{grid-template-columns:1fr;gap:14px;text-align:center;padding:24px 20px}
.ppx-week__chips{justify-content:center}
.ppx-fees__foot{flex-direction:column;text-align:center}
.ppx-fees a.ppx-fbtn.ppx-fbtn{width:100%}}
</style>

<section class="ppx-fees" id="camp-fees" aria-labelledby="ppx-fees-title">
  <a name="camp-fees" style="font-size:0"></a>
  <div class="ppx-fees__in">
    <div class="ppx-fees__head">
      <p class="ppx-fees__up">Winter Camp fees · 14–31 December</p>
      <h2 class="ppx-fees__title" id="ppx-fees-title">A day of camp, <em>your way</em></h2>
      <p class="ppx-fees__lead">Join us for a morning, an afternoon or the full day.</p>
    </div>

    <ul class="ppx-plans">
      <li class="ppx-plan">
        <p class="ppx-plan__name">Morning</p>
        <p class="ppx-plan__time">8:00 am – 2:00 pm</p>
        <p class="ppx-plan__price"><small>AED</small>250</p>
        <p class="ppx-plan__per">per day</p>
      </li>
      <li class="ppx-plan ppx-plan--main">
        <p class="ppx-plan__name">Full day</p>
        <p class="ppx-plan__time">8:00 am – 6:00 pm</p>
        <p class="ppx-plan__price"><small>AED</small>350</p>
        <p class="ppx-plan__per">per day</p>
      </li>
      <li class="ppx-plan">
        <p class="ppx-plan__name">Afternoon</p>
        <p class="ppx-plan__time">2:00 pm – 6:00 pm</p>
        <p class="ppx-plan__price"><small>AED</small>250</p>
        <p class="ppx-plan__per">per day</p>
      </li>
    </ul>

    <!-- ПРОВЕРИТЬ С КЛИЕНТОМ: на постере «AED 800 per week · 5 days», а недели 2 и 3 по 4 дня, и не указано, утро это, день или полный день -->
    <div class="ppx-week">
      <div class="ppx-week__price"><small>AED</small>800</div>
      <div class="ppx-week__txt"><b>Book the whole week</b><span>AED 800 per week · 5 days</span></div>
      <ul class="ppx-week__chips">
        <li>14–18 Dec</li><li>21–24 Dec</li><li>28–31 Dec</li>
      </ul>
    </div>

    <div class="ppx-fees__foot">
      <p class="ppx-fees__note">Ages 2–6 · Paddington Park, Al Barsha South 3, Arjan</p>
      <a class="ppx-fbtn" href="https://wa.me/971521290607?text=Hello%21%20I%27d%20like%20to%20book%20the%20Winter%20Camp%20at%20Paddington%20Park." target="_blank" rel="noopener">Book your days on WhatsApp</a>
    </div>
  </div>
</section>
```

## Шаг 4. Публикация и проверка

1. В копии нажать «Опубликовать» (только эту страницу).
2. Открыть `https://paddingtonparkdubai.com/home-test` в новой вкладке. Проверить на ширине около 1440 px и в мобильном режиме DevTools (390 px):
   - [ ] Первый экран: слайдер из трех слайдов (Winter Camp → Our campus → British EYFS). Старой обложки нет, меню над слайдером.
   - [ ] Слайды листаются сами (около 7 секунд), по стрелкам, по подписям внизу и свайпом на телефоне.
   - [ ] «See dates & fees» прокручивает к блоку цен, «Book a tour» к форме, «Our programmes» к EYFS.
   - [ ] Кнопки WhatsApp открывают wa.me/971521290607 с готовым текстом.
   - [ ] Пункт меню «Holiday Camps» ведет на новый блок. Старой секции с шалфейным фоном и четырьмя карточками на странице нет.
   - [ ] На телефоне карточки Spring / Summer / Autumn листаются вбок, кнопки во всю ширину, текст не обрезан.
   - [ ] Блок цен: Morning 250, Full day 350, Afternoon 250, неделя 800.
   - [ ] Главная `https://paddingtonparkdubai.com/` выглядит как раньше: старая обложка и старые кэмпы на месте.
3. Если что-то не так, сделать скриншот и описать. Код не переписывать.

## Отчет

Прислать:
- ссылку на тестовую страницу;
- 2 скриншота первого экрана (десктоп и телефон);
- список пунктов чек-листа, которые не прошли.

## Откат

Удалить страницу `home-test` в списке страниц проекта. Живая главная при этой работе не меняется.

## Что проверить с клиентом до переноса на боевую главную

- **Недельная цена.** На постере «AED 800 per week · 5 days», но недели 2 (21–24 Dec) и 3 (28–31 Dec) по 4 дня. Также не указано, какой вариант дня (утро, после обеда, полный день) входит в недельную цену. В блоке C стоит формулировка постера.
- **Дневная цена.** Первый постер: «or AED 250 per day». Второй: утро 250, после обеда 250, полный день 350. В блоках взята разбивка из второго постера, в слайдере «See dates & fees» без цифры.
- **Даты.** На текущем сайте Winter Camp «December 14, 2026 – January 4, 2027», на постере 14–31 декабря. В новых блоках стоят даты постера.
- **Постер JLT** (STEAM Winter Camp, Armada Tower, цены с VAT) относится к другому садику и в эту страницу не включен.
- **Фото.** В слайде Winter Camp стоит фото с Сантой с текущего сайта (оригинал около 2 МБ). Перед переносом на боевую лучше загрузить сжатую версию 1600 px.
