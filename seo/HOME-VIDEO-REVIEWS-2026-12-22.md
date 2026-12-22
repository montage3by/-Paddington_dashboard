# Блок видеоотзывов родителей на главной Paddington Park

Задание для браузерного агента (Claude in Chrome) в Tilda. Дата: 22.12.2026.

- Сайт: paddingtonparkdubai.com, проект Tilda «Paddington Park».
- Страница: только **главная** `https://paddingtonparkdubai.com/`.

## Что делаем

Добавляем на главную один новый блок T123 «HTML-код» с пятью видеоотзывами родителей (YouTube Shorts):

| # | Видео |
|---|---|
| 1 | https://youtube.com/shorts/BarhOB73OLg |
| 2 | https://youtube.com/shorts/N9lA3V5YopM |
| 3 | https://youtube.com/shorts/CDDAUzqKl5k |
| 4 | https://youtube.com/shorts/Rc-nJqEHEUQ |
| 5 | https://youtube.com/shorts/3inNI1OOWPw |

Как выглядит блок:
- Заголовок «Hear it from our parents», под ним пять вертикальных карточек с превью видео.
- Видео запускается прямо на странице по нажатию на карточку. Если запустить другое, предыдущее останавливается.
- На компьютере все пять карточек в один ряд, на телефоне они листаются вбок.
- Под карточками кнопка «Book a tour», она ведёт к форме.
- Пока видео не нажали, страница не грузит плеер YouTube, поэтому сайт не тормозит.

## Правила

1. Старые блоки главной не трогать, настройки страницы не менять.
2. Форму на сайте не отправлять.
3. Публиковать только главную. «Опубликовать все страницы» не нажимать.
4. Если что-то не совпадает с описанием, остановиться и описать, что видно на экране.

## Шаг 1. Добавить блок

1. Откройте редактор главной.
2. Найдите блок с формой **«COME AND SEE PADDINGTON PARK»**: поля имя, дата рождения ребёнка, телефон, кнопка «Book my tour».
3. Наведите курсор на верхнюю границу этого блока и нажмите «+», чтобы новый блок встал **прямо перед формой**.
4. «Другое» → **T123 «HTML-код»** → «Контент» → вставьте код из раздела «Код блока» ниже целиком → «Сохранить и закрыть».
5. Первая строка кода в блоке должна быть:

```text
<!-- PPX · Блок E: видеоотзывы родителей (YouTube Shorts). Ставится перед формой «Come and see». -->
```

В редакторе Tilda блок выглядит как серая плашка «HTML-код». Это нормально: скрипты в редакторе не работают.

## Шаг 2. Публикация и проверка

1. Нажмите «Опубликовать» в редакторе главной.
2. Откройте `https://paddingtonparkdubai.com/` в окне инкогнито. Проверьте на компьютере (около 1440 px) и в мобильном режиме DevTools (390 px):
   - [ ] Прямо перед формой «Come and see» стоит блок «Hear it from our parents» с 5 карточками.
   - [ ] На карточках видны кадры из видео. Если вместо кадров зелёный фон с кнопкой ▶, запишите это в отчёт.
   - [ ] Нажатие на каждую из 5 карточек запускает своё видео прямо в карточке. Проверьте все 5.
   - [ ] Если запустить второе видео, первое останавливается и снова становится карточкой.
   - [ ] На телефоне карточки листаются пальцем вбок.
   - [ ] Кнопка «Book a tour» прокручивает к форме.
   - [ ] Остальная страница выглядит как раньше.
3. Если видео пишет «Видео недоступно» / «Video unavailable» или «Воспроизведение на других сайтах запрещено», код не менять. Запишите номер видео в отчёт. Это настройка на YouTube: в YouTube Studio у видео должно быть включено «Разрешить встраивание» и стоять доступ «Открытый доступ» или «Доступ по ссылке».

## Отчёт

Прислать:
- скриншот блока на компьютере и на телефоне;
- какие из 5 видео запустились, а какие нет и с какой ошибкой;
- пункты чек-листа, которые не прошли.

## Откат

Удалить блок E с главной и опубликовать.

## Код блока

```html
<!-- PPX · Блок E: видеоотзывы родителей (YouTube Shorts). Ставится перед формой «Come and see». -->
<style>
.ppx-rev{--g:#1c4130;--g2:#24523d;--cream:#f4f1e3;--paper:#fffbf1;--gold:#c4a362;--gold-ink:#7a5f27;--line:#d9d3bb;--ink:#3d4a42;--muted:#5e6a62;
background:var(--cream);padding:88px 20px 92px;font-family:'Montserrat',Arial,sans-serif;color:var(--ink)}
.ppx-rev *{box-sizing:border-box}
.ppx-rev__in{max-width:1200px;margin:0 auto}
.ppx-rev__head{display:flex;flex-wrap:wrap;gap:20px;align-items:flex-end;justify-content:space-between;margin-bottom:36px}
.ppx-rev__up{margin:0 0 12px;font:600 13px/1 'Montserrat',Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gold-ink)}
.ppx-rev__title{margin:0 0 12px;font:600 clamp(38px,4.8vw,60px)/1.03 'Cormorant Garamond',Georgia,serif;color:var(--g)}
.ppx-rev__title em{font-style:italic;color:var(--gold-ink)}
.ppx-rev__lead{margin:0;max-width:560px;font-size:17px;line-height:1.6;color:var(--muted)}
.ppx-rev__arrows{display:flex;gap:10px}
.ppx-rev__arrow{width:48px;height:48px;border-radius:50%;border:1px solid var(--g);background:transparent;color:var(--g);cursor:pointer;
font-size:20px;line-height:1;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s}
.ppx-rev__arrow:hover{background:var(--g);color:var(--paper)}
.ppx-rev__track{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 4*18px)/5);gap:18px;margin:0;padding:0 0 4px;list-style:none;
overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none}
.ppx-rev__track::-webkit-scrollbar{display:none}
.ppx-rev__item{scroll-snap-align:start}
.ppx-rev__card{position:relative;display:block;width:100%;aspect-ratio:9/16;border-radius:22px;overflow:hidden;border:0;padding:0;cursor:pointer;
background:linear-gradient(160deg,var(--g2),var(--g));box-shadow:0 18px 40px -24px rgba(28,65,48,.55)}
.ppx-rev__card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.ppx-rev__card:hover img{transform:scale(1.04)}
.ppx-rev__card:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,43,31,0) 55%,rgba(18,43,31,.75) 100%)}
.ppx-rev__play{position:absolute;z-index:2;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;
background:rgba(255,251,241,.92);display:flex;align-items:center;justify-content:center;transition:transform .2s}
.ppx-rev__play:before{content:"";margin-left:5px;border-style:solid;border-width:11px 0 11px 18px;border-color:transparent transparent transparent var(--g)}
.ppx-rev__card:hover .ppx-rev__play{transform:scale(1.08)}
.ppx-rev__cap{position:absolute;z-index:2;left:16px;right:16px;bottom:16px;margin:0;text-align:left;
font:600 12px/1.35 'Montserrat',Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--paper)}
.ppx-rev__frame{position:relative;width:100%;aspect-ratio:9/16;border-radius:22px;overflow:hidden;background:#000}
.ppx-rev__frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ppx-rev__foot{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;margin-top:32px;padding-top:26px;border-top:1px solid var(--line)}
.ppx-rev__note{margin:0;font-size:15px;line-height:1.55;color:var(--muted)}
.ppx-rev a.ppx-rev__btn.ppx-rev__btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;
background:var(--g);color:var(--paper) !important;font:600 14px/1 'Montserrat',Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;
text-decoration:none !important;transition:background .2s}
.ppx-rev a.ppx-rev__btn.ppx-rev__btn:hover{background:var(--g2)}
.ppx-rev button:focus-visible,.ppx-rev a:focus-visible{outline:2px solid var(--gold-ink);outline-offset:3px}
@media (min-width:1101px){.ppx-rev__arrows{display:none}}
@media (max-width:1100px){.ppx-rev__track{grid-auto-columns:calc((100% - 2*18px)/3)}}
@media (max-width:640px){
.ppx-rev{padding:68px 16px 72px}
.ppx-rev__arrows{display:none}
.ppx-rev__track{grid-auto-columns:68%;gap:12px;margin-right:-16px;padding-right:16px}
.ppx-rev__foot{flex-direction:column;align-items:stretch;text-align:center}
.ppx-rev a.ppx-rev__btn.ppx-rev__btn{width:100%}}
</style>

<section class="ppx-rev" id="ppx-reviews" aria-labelledby="ppx-rev-title">
  <a name="reviews" style="font-size:0"></a>
  <div class="ppx-rev__in">
    <div class="ppx-rev__head">
      <div>
        <p class="ppx-rev__up">Parent reviews</p>
        <h2 class="ppx-rev__title" id="ppx-rev-title">Hear it from <em>our parents</em></h2>
        <p class="ppx-rev__lead">Families share what nursery life at Paddington Park is like for them and their children.</p>
      </div>
      <div class="ppx-rev__arrows">
        <button class="ppx-rev__arrow" type="button" data-dir="-1" aria-label="Previous videos">&#8592;</button>
        <button class="ppx-rev__arrow" type="button" data-dir="1" aria-label="Next videos">&#8594;</button>
      </div>
    </div>

    <ul class="ppx-rev__track">
      <li class="ppx-rev__item"><button class="ppx-rev__card" type="button" data-yt="BarhOB73OLg" aria-label="Play parent review 1">
        <img src="https://i.ytimg.com/vi/BarhOB73OLg/oar2.jpg" alt="" loading="lazy"><span class="ppx-rev__play"></span><span class="ppx-rev__cap">Parent review</span></button></li>
      <li class="ppx-rev__item"><button class="ppx-rev__card" type="button" data-yt="N9lA3V5YopM" aria-label="Play parent review 2">
        <img src="https://i.ytimg.com/vi/N9lA3V5YopM/oar2.jpg" alt="" loading="lazy"><span class="ppx-rev__play"></span><span class="ppx-rev__cap">Parent review</span></button></li>
      <li class="ppx-rev__item"><button class="ppx-rev__card" type="button" data-yt="CDDAUzqKl5k" aria-label="Play parent review 3">
        <img src="https://i.ytimg.com/vi/CDDAUzqKl5k/oar2.jpg" alt="" loading="lazy"><span class="ppx-rev__play"></span><span class="ppx-rev__cap">Parent review</span></button></li>
      <li class="ppx-rev__item"><button class="ppx-rev__card" type="button" data-yt="Rc-nJqEHEUQ" aria-label="Play parent review 4">
        <img src="https://i.ytimg.com/vi/Rc-nJqEHEUQ/oar2.jpg" alt="" loading="lazy"><span class="ppx-rev__play"></span><span class="ppx-rev__cap">Parent review</span></button></li>
      <li class="ppx-rev__item"><button class="ppx-rev__card" type="button" data-yt="3inNI1OOWPw" aria-label="Play parent review 5">
        <img src="https://i.ytimg.com/vi/3inNI1OOWPw/oar2.jpg" alt="" loading="lazy"><span class="ppx-rev__play"></span><span class="ppx-rev__cap">Parent review</span></button></li>
    </ul>

    <div class="ppx-rev__foot">
      <p class="ppx-rev__note">See it for yourself: come for a tour of our campus in Arjan.</p>
      <a class="ppx-rev__btn" href="#pp-form">Book a tour</a>
    </div>
  </div>
</section>

<script>
(function(){
  function init(){
    var root=document.getElementById('ppx-reviews');
    if(!root||root.getAttribute('data-ready'))return;
    root.setAttribute('data-ready','1');
    var track=root.querySelector('.ppx-rev__track');
    /* превью не загрузилось: остаётся фирменный зелёный фон с кнопкой */
    var imgs=root.querySelectorAll('.ppx-rev__card img');
    /* вертикальное превью Shorts (oar2) -> обычное (hqdefault) -> фон */
    for(var i=0;i<imgs.length;i++)imgs[i].addEventListener('error',function(){
      if(this.src.indexOf('/oar2.jpg')>-1){this.src=this.src.replace('/oar2.jpg','/hqdefault.jpg');}
      else{this.style.display='none';}
    });
    function stopAll(){
      var fr=root.querySelectorAll('.ppx-rev__frame');
      for(var k=0;k<fr.length;k++){fr[k].parentNode.replaceChild(fr[k].__card,fr[k]);}
    }
    root.addEventListener('click',function(e){
      var card=e.target.closest&&e.target.closest('.ppx-rev__card');
      if(card){
        stopAll();
        var id=card.getAttribute('data-yt');
        var box=document.createElement('div');box.className='ppx-rev__frame';box.__card=card;
        box.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="Parent review video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        card.parentNode.replaceChild(box,card);
        return;
      }
      var arrow=e.target.closest&&e.target.closest('.ppx-rev__arrow');
      if(arrow){
        var item=track.querySelector('.ppx-rev__item');
        var step=item?item.getBoundingClientRect().width+18:300;
        track.scrollBy({left:step*(+arrow.getAttribute('data-dir')),behavior:'smooth'});
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
</script>
```
