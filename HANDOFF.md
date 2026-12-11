# «Остання станція» — передача проєкту в новий чат

## Для користувача
1. Відкрий новий чат у Claude Code (хмарна сесія).
2. Завантаж цей архів `laststation_project_v16_3.zip`.
3. Напиши: **«Розпакуй архів, прочитай HANDOFF.md і TODO.md, продовжуємо гру»**.

---

## Для Claude (технічне резюме)

**Що це.** Оригінальна 2D піксель-арт гра для Android (WebView APK) у дусі side-scroller оборони (метро, генератор, ночі з потворами). Мова UI: українська + англійська. Користувач пише російською/українською, а відповідати треба російською, коротко і по ділу.

**Поточна версія:** versionCode 79, versionName 21.9, minSdk 24, package com.zhuk.laststation (на коді v21.3; стара 21.4 з коренями — гілка backup-v21.4). Наступна: 80 / «22.0». Збірка дає APK і LastStation.aab (Google Play), див. docs/GOOGLE_PLAY.md.

### Правила роботи з користувачем
- Лише оригінальний контент, не копіювати існуючі ігри.
- «Просто запиши» / «записуй до команди» означає тільки додати пункт у TODO.md, **APK не збирати**, доки користувач не скаже «зроби АПК».
- Після збірки треба надіслати APK і веб-версію (один HTML-файл) через SendUserFile, плюс скріншоти нового.
- Не публікувати artifact без прямого прохання.
- Email користувача приватний.

### Структура
- `assets/index.html`: уся логіка гри (~1300 рядків, мінімізований стиль).
- `assets/sprites.js`: процедурні піксель-спрайти, painter `Pn`. Тут `build()` будує об'єкт `S`.
- `src/…/MainActivity.java`: WebView-обгортка. `res/`, `AndroidManifest.xml`.
- `build.sh`: збірка без Gradle (aapt → javac → dalvik-exchange → zipalign → apksigner). Результат: `PoslednyayaStanciya.apk`. Його треба копіювати в `Ostannya_Stanciya_vX_Y.apk`.
- `release.keystore`: **ключ підпису, не губити** (пароль `laststation`, alias `station`). Без нього нові APK не встановляться поверх старих.
- `TODO.md`: історія і **черга задач (розділ «Черга»)**.
- `tests/`: Playwright-скрипти (t12…t31) і `shs.js` + `sheet*.html` для аркушів спрайтів. Шляхи в них абсолютні: `/home/user/laststation/...` і старий scratchpad. Перед запуском треба виправити шляхи.

### Підготовка середовища (нова сесія)
```bash
sudo apt-get install -y aapt dalvik-exchange apksigner zipalign libandroid-23-java openjdk-21-jdk-headless
mkdir -p /home/user/laststation && cd /home/user/laststation && unzip <архів>   # щоб шляхи тестів збігались
./build.sh
```
Веб-версія (один файл): вбудувати `sprites.js` в `index.html` замість `<script src="sprites.js"></script>`.

### Ключові поняття коду (index.html)
- `LEVELS[0..2]`: 1 «Остання» (20 днів), 2 «Безіменна» (15 днів, `ab`, `boss2`, `partsKuz`), 3 «Зарічна» (14 днів, `ab`, `ruin`, `spores`, `boss:[5,14]`). `LV()` повертає поточний рівень, `G.lvl`.
- Прогрес: localStorage `laststation_progress` = `{unlocked}`. Рівень N відкривається після проходження N-1. Карта метро: `showMap()`, 6 станцій (6-та «Депо ★» фінальна, 4-та «Бастіон»).
- `T(uk,en)` для перекладів, `banner()`, `babble()` (голос «б-б-б»), `sfx()`.
- Рівень 2: зламаний поїзд (`G.cart.train/broken`), службові двері → інтер'єр (`G.inside`, `drawInside`, `innerTarget`), 4 вцілілих, записки `NOTES2` + відповіді командира `NOTE_REPLY2`, `trainFixed()` → Клин повертається через 3 дні (`C.ret`, `G.partsDay`). Бос «Згусток» (`S.boss2`).
- Рівень 3: Каспер (роль `kasper`, спрайт у білому простирадлі `ghostSpr`), бурмотіння-спогади `KSTORY` по одному на день, `KNONS`, нічні попередження, ночі спор (`G.spore`, `s.daze`), атмосфера руїн `ruinBg/ruinFloor`. Бос «Грибник» (`boss3Spr`, колишній командир Петро): 5-та ніч відступає на 50% HP, 14-та фінальна. Після смерті тіло падає (`G.cmdrFall`), катсцена `startCine(CINE_PETRO)`, потім розмова з Каспером `CINE_KASPER`. Рівень не закінчується без цієї розмови (`G.waitKasp`).
- Фінали: `startEnding()`. Рівень 1: дрезина → бронепоїзд (`drawTrain`), `END_LINES`. Рівні 2–3: `E.simple` + `END2`/`END3`. Меню «🎬 Фінали» (`showFinales`/`watchEnd(i)`): кнопка на кожен пройдений рівень. Кінцівка рівня 2 після від'їзду поїзда показує карту з поїздом (`mapTrip(a,b,done)`).
- Тестові хуки: `window.__g` = {G, keys, update, render, start(i), endTut, nextTut, save, loadSave}.

### Черга
Черга з TODO.md виконана у v16.4. Нові пункти користувача — записувати в TODO.md (розділ «Черга»).

Рівень 4 «Бастіон» (`LV().mil`) зроблено: `hatch` (гермодвері n=1/2, `hatchFixed`), `snrack` (снайперки, `s.sn`), Берет = guard з `s.beret` (невразлива, `CINE_BERET`, `beretBlueprint`), логіка Клина в `startDay` (C.stay/C.kept/C.noKeep), `milBg/milFloor/drawHatch`. Далі: історія Берет, рівні 5–6.
