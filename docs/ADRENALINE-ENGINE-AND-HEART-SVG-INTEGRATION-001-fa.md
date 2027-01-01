# قرارداد یکپارچگی موتور آدرنالین و SVG قلب — S.S

- **شناسه:** SS-ADRENALINE-HEART-INTEGRATION-001
- **نسخه:** 1.4.0
- **وضعیت:** RUNTIME-INTEGRATED / PORTABLE-CORE-1.1.0 / INTEROP-BRIDGE-1.0.0 / RESPIRATION-ADAPTER-INTEGRATED / AUTOMATED-VALIDATION-PASS / PAGES-DEPLOYED / BROWSER-QA-PENDING
- **محصول:** S.S — Street Stars (بازی کودکی محمد)
- **شاخه:** `main`
- **مرجع اجرایی محصول:** `index.html`
- **مرجع قرارداد فنی و asset موتور:** [NU-Motor-Reservoir-NUGS](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS)

## ارجاع به پروندهٔ مستقل موتور NUGS

هویت جامع، واژگان جست‌وجو، مرزبندی موتور و asset، نقش مخازن و مسیر استفادهٔ مجدد در [NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001 v0.2.9](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001-fa.md) ثبت شده است. این سند همچنان قرارداد اتصال مختص S.S است؛ S.S میز توسعه و آزمون فعلی است، نه مالک انحصاری تعریف موتور.

## ارجاعات انتقال دانش و بازیابی

- پروندهٔ مستقل موتور: [NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001 v0.2.8](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001-fa.md).
- نمای دانشی در Danesh: [NUGS-KNOW-EXCITEMENT-STRESS-ADRENALINE-001 v0.1.0](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/nugs-excitement-stress-adrenaline-cardiac-engine-fa.md) — UNVERIFIED / human review pending.
- snapshot سرد و manifest بازیابی S.S: [NUGS-ARCHIVE-EXCITEMENT-STRESS-ADRENALINE-HEART-20261231-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/NUGS-ARCHIVE-EXCITEMENT-STRESS-ADRENALINE-HEART-20261231-001) — restore test not run.
- ممیزی تطبیقی و نقشهٔ تکمیل موتور: [NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-AUDIT-001](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-AUDIT-001-fa.md).
- pixel-heart با شناسهٔ MSS به lineage محصول مستقل M-S.S منتسب شده و snapshot سرد جداگانه دارد: [MSS-ADRENALINE-HEART-PIXEL-PIPELINE-002-COLD-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/MSS-ADRENALINE-HEART-PIXEL-PIPELINE-002).
- S.S source remains canonical; the Archive contains inert cold text and the Danesh record is a linked draft, not a runtime copy.

## 1. هدف و دامنه

این سند نقطهٔ اتصال واحد میان موتور هیجان/استرس/آدرنالین موجود در S.S، مانیتور vitals و asset برداری قلب را ثبت می‌کند. «Adrenaline» نام حوزه/خروجی فیزیولوژیک در همین زیرسامانه است؛ محصول یا موتور اجرایی مستقلی با این نام ایجاد نمی‌شود.

این سند جایگزین README محصول، قرارداد تخصصی Motor Reservoir یا سیاست‌های مرکزی NUGS نیست. جزئیات حاکمیتی در Protocol Registry باقی می‌ماند.

## 2. منابع canonical و تقدم

1. **منبع فیزیولوژی و HUD بازی:** `S.S/index.html`؛ مالک یگانهٔ StressEngine 1.4.0، physiology، Canvas و RAF.
2. **فایل یکپارچهٔ SVG و اتصال بصری:** `engine/adrenaline-heart-engine.js`؛ SVG نسخهٔ 2.0.1 را در خود دارد و فقط به beat clock موتور موجود متصل می‌شود؛ موتور فیزیولوژی دوم نیست.
3. **منبع SVG محصول:** `docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg`؛ نسخهٔ 2.0.1 و SHA ثبت‌شده در فایل adapter.
4. **قرارداد فنی upstream:** [NUGS-STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md) و نامزد نسخهٔ 2.0.0 در [Motor Reservoir](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg).
5. **این سند:** قرارداد اتصال مختص S.S؛ مالک runtime فیزیولوژی یا نسخهٔ دوم asset نیست.

قواعد سراسری از [NUGS Protocol Registry](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project.) پیروی می‌کنند؛ به‌ویژه `NUGS-MAINLINE-ONLY-001 v1.4.0` و `NUGS-EXISTING-SUBSYSTEM-EXTENSION-NO-BLIND-REPLACEMENT-001 v1.0.2`.

## 3. ممیزی وضعیت فعلی S.S

بر اساس read-back از `index.html`:

- `StressEngine` با شناسهٔ فنی و نسخهٔ `1.3.0` از قبل پیاده‌سازی شده است.
- state واحد موتور شامل `adrenaline`، `heartRate`، `stress`، `stressZone`، `beatClock` و `beatPulse` است.
- `beatClock` با زمان شبیه‌سازی و `heartRate` موجود به `beatMs` تبدیل می‌شود؛ فاز چهارگانهٔ قلب از همین منبع محاسبه می‌شود.
- state موتور علاوه بر آدرنالین/ضربان/استرس، شاخص‌های بازی `strain`، `focus`، `control` و `performance` را نیز نگه می‌دارد؛ این شاخص‌ها خروجی محاسبات بازی‌اند، نه سنجهٔ پزشکی.
- مانیتور فعلی از همان state، مقدار BPM، نوار آدرنالین، ناحیهٔ استرس و ECG را به‌روزرسانی می‌کند.
- قلب placeholder قبلی با SVG آناتومیک محصول جایگزین شده است؛ همان عنصر میزبان `#vitals-heart` حفظ شده است.
- `engine/adrenaline-heart-engine.js` فقط یک visual adapter است؛ markup برداری نسخهٔ 2.0.1 را در خود نگه می‌دارد و چهار حالت نمایشی را از `heartPhase` موجود می‌گیرد.
- `index.html` فایل adapter را پیش از اسکریپت بازی بارگذاری می‌کند و `updatePhysiology()` از طریق `window.SSAdrenalineHeartAdapter.sync(heartPhase, reducedVisuals)` آن را به‌روزرسانی می‌کند.
- رابط عمومی `window.NUGSStressEngine` همچنان تنها موتور فیزیولوژی و نسخهٔ 1.3.0 باقی می‌ماند.

بنابراین فایل جدید موتور فیزیولوژی نیست: state، BPM، beat clock، HUD، RAF، timer، renderer، canvas یا event loop دوم ایجاد نمی‌کند.

## 4. وضعیت و یکپارچگی فایل SVG

دو فایل با نام یکسان در دو مخزن مشاهده شدند؛ آن‌ها در حال حاضر byte-identical نیستند و نباید با کپی کورکورانه یکی جایگزین دیگری شود:

| محل | نسخهٔ اعلام‌شده | Git blob SHA | وضعیت |
|---|---:|---|---|
| Motor Reservoir: `docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg` | 2.0.0 | `75603a2e7ee32d3dc6fe7b8c9364afb3e2db595f` | منبع upstream منجمد؛ مرجع تخصصی |
| S.S: `docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg` | 2.0.1 | `a38f909b3859f10e7211c18e8be26e56e202a1b1` | منبع canonical محصول؛ در فایل adapter تعبیه شده |

نسخهٔ محصول، metadata مربوط به S.S و StressEngine 1.4.0 را دارد. تفاوت‌ها به‌عنوان lineage نسخه‌ای ثبت شده‌اند؛ runtime از دقیقاً محتوای داخلی SVG محصول 2.0.1 استفاده می‌کند. فایل `engine/adrenaline-heart-engine.js` مقدار source SHA را ثبت کرده و همان SVG را داخل عنصر موجود `#vitals-heart` mount می‌کند. فایل upstream در Motor Reservoir دست‌نخورده باقی مانده است.

## 5. قرارداد اتصال قلب به موتور موجود

اتصال runtime در `main` انجام شده است:

1. SVG نسخهٔ 2.0.1 در فایل واحد `engine/adrenaline-heart-engine.js` تعبیه شده و همان `#vitals-heart` موجود را پر می‌کند؛ پنل یا HUD دوم ساخته نشده است.
2. `index.html` فایل adapter را پیش از اسکریپت اصلی بارگذاری می‌کند؛ موتور فیزیولوژی `StressEngine 1.4.0` دست‌نخورده و مالک state باقی می‌ماند.
3. `updatePhysiology()` همان `beatClock` و `beatMs = 60000 / heartRate` را به `heartPhase` موجود تبدیل و به adapter می‌دهد.
4. نگاشت چهار حالت بصری در adapter: `P00` پرشدن/دیاستول پایانی (`1.000`)، `P01` پایان دیاستول/پیش‌انقباض (`1.012`)، `P02` سیستول/جهش (`0.965`)، `P03` شل‌شدن/دیاستول آغازین (`0.985`). این scaleها نشانه‌های نمایشی‌اند، نه شبیه‌سازی یا اعتبارسنجی پزشکی.
5. ECG، BPM، آدرنالین، stress zone، glow و marker همچنان از state واحد قبلی خوانده می‌شوند.
6. هیچ timer، CSS keyframes، RAF، renderer، canvas، event bus یا state فیزیولوژی مستقل به asset افزوده نشده است. adapter تنها یک فایل بصری است.
7. حالت reduced-motion/low-power با phase ثابت `P00` و scale `1.000` نمایش داده می‌شود؛ lifecycle pause/hidden/scene exit از همان suspension فعلی سند تبعیت می‌کند.
8. Browser QA، هزینهٔ فیلترهای SVG و benchmark واقعی هنوز باید روی دستگاه/مرورگر هدف بررسی شوند.

## 6. محدودیت‌های محصول و ایمنی تجربه

- پروفایل S.S همچنان `STORY_NON_FATAL` و no-fail است؛ این مانیتور ابزار پزشکی نیست و دادهٔ واقعی سلامت نمایش نمی‌دهد.
- برچسب `GAME SIMULATION · NOT MEDICAL DATA` حفظ شود.
- رنگ تنها حامل وضعیت نباشد؛ BPM و zone متن/دسترس‌پذیری قابل‌خواندن داشته باشند.
- reduced-motion و low-power باید انیمیشن را به حالت ثابت/کم‌هزینه کاهش دهند.
- هیچ ادعای پذیرش آناتومیک، مجوز asset، عملکرد یا بهبود FPS بدون شواهد و تأیید مربوط ثبت نشود.

## 7. گام‌های اجرایی و معیار پذیرش

- [x] مخزن و فایل اجرایی محصول شناسایی و read-back شدند.
- [x] وجود `StressEngine 1.4.0` و state/beatClock/HUD موجود تأیید شد.
- [x] هر دو candidate SVG و blob SHA آن‌ها ثبت شدند.
- [x] lineage و SHA دو candidate ثبت شد؛ نسخهٔ 2.0.1 محصول به‌عنوان runtime source انتخاب شد.
- [ ] provenance/license و بازبینی آناتومیک توسط مرجع واجد صلاحیت تأیید شود.
- [x] SVG در همان `#vitals-heart` و چهار فاز بصری به beatClock موجود متصل شد.
- [x] شناسهٔ `#heart-organ`، مسیرهای SVG و ساختار DOM از source read-back بررسی شدند.
- [x] V8 compile و source read-back برای adapter و اسکریپت بازی PASS شد.
- [ ] Browser QA در desktop/mobile، pause/hidden/scene exit و reduced-motion اجرا شود.
- [ ] frame-time/FPS/heap در دستگاه و viewport یکسان، قبل و بعد اندازه‌گیری شود.
- [ ] پذیرش بصری/محصولی مالک ثبت شود.

وضعیت integration برابر `RUNTIME-INTEGRATED` است؛ source read-back و V8 compile-only PASS شده‌اند. این موارد به‌تنهایی Browser QA، benchmark، بازبینی آناتومیک یا پذیرش بصری/محصولی را اثبات نمی‌کنند. SVG همچنان از نظر مجوز/provenance و پذیرش هنری در وضعیت review قرار دارد.

## 8. Change Record

- **1.1.0 — 2026-12-30:** SVG محصول 2.0.1 با source blob SHA برابر `a38f909b3859f10e7211c18e8be26e56e202a1b1` در فایل واحد `engine/adrenaline-heart-engine.js` تعبیه شد؛ adapter به `index.html` متصل شد و چهار حالت بصری را فقط از `heartPhase` موجود StressEngine 1.4.0 می‌گیرد. placeholder حذف شد. Source read-back و V8 compile-only برای هر دو فایل PASS؛ Browser QA، benchmark و visual/owner acceptance همچنان pending هستند.

**1.2.0 — 2026-12-31:** پروندهٔ canonical به v0.2.2 به‌روزرسانی شد؛ ممیزی تطبیقی و نقشهٔ تکمیل موتور لینک شد؛ lineage پیکسلی M-S.S از runtime S.S تفکیک و snapshot سرد مستقل آن ثبت شد. هستهٔ portable هنوز استخراج نشده و پذیرش نهایی باز است.

هر تغییر بعدی در موتور، HUD یا asset باید با رکورد جداگانه شامل هدف، SHA مبنا، فایل‌های متأثر، وابستگی‌ها، تصمیم reuse/extension، تست‌ها، read-back و روش بازگشت ثبت شود. تغییرها فقط به‌صورت ترتیبی روی `main` موجود انجام می‌شوند.

---

**اصل نهایی:** یک محصول S.S، یک `StressEngine 1.4.0`، یک state فیزیولوژی، یک vitals HUD، یک beat clock و یک مسیر asset پذیرفته‌شده. آدرنالین و قلب لایه‌ها/خروجی‌های همان سیستم‌اند، نه سامانه‌های موازی.


## Operation ledger and M-S.S pixel asset boundary

- [NUGS-OPS-20261231-001](https://github.com/mobinabinshun-beep/Repository/blob/main/Operations/2026-12-31/NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-KNOWLEDGE-TRANSFER-001-fa.md) records transfer commits, exact blob SHAs, read-back results and remaining gates.
- The `MSS-ADRENALINE-HEART-PIXEL-PIPELINE-002` document is attributed to the separate M-S.S product lineage. Its two current SVG paths have matching Git blob SHA and are cold-archived separately. The SVG includes its own script/RAF/performance clock and does not read live StressEngine data; it is not connected to S.S `StressEngine 1.4.0`.
- Comparative audit: [NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-AUDIT-001](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-AUDIT-001-fa.md).


## 9. StressEngine 1.4.0 — مدل عملکرد بازی

- **Runtime source:** هستهٔ مستقل `engine/nugs-stress-adrenaline-core.js` (API 1.1.0؛ model 1.4.0)؛ facade سازگار `window.NUGSStressEngine` در index.html نسخهٔ 1.4.0 را حفظ می‌کند. فایل `engine/adrenaline-heart-engine.js` همچنان adapter بصری است.
- **ورودی‌های بازی:** threat، physicalLoad، socialPressure، excitement، impact و fatigue. ورودی‌های قدیمی combat، running و critical برای سازگاری حفظ شده‌اند.
- **خروجی‌های بازی:** stress، adrenaline، heartRate، strain، focus، control و performance. فشار پایدار به‌تدریج strain را بالا می‌برد؛ تمرکز/کنترل را پایین می‌آورد؛ و با کاهش تهدید، بازیابی آغاز می‌شود.
- **زون‌ها:** مرزهای RESIST / ESCAPE / DANGER و hysteresis قبلی بدون تغییر باقی مانده‌اند.
- **نمایشگر:** تنها مانیتور Stress & Adrenaline به بازیکن نشان داده می‌شود؛ یک نوار خلاصهٔ PERFORMANCE با وضعیت CLEAR / UNDER PRESSURE / STRUGGLING به آن افزوده شده است. محاسبات تنفس/اکسیژن/انرژی در پس‌زمینه باقی می‌مانند و دیگر پنل مستقل بازیکن نیستند.
- **سازگاری:** stateهای checkpoint قدیمی که فیلدهای strain/focus/control/performance ندارند، در اولین update مقدار اولیهٔ امن دریافت می‌کنند.
- **ایمنی/دامنه:** این خروجی‌ها شاخص‌های gameplay هستند، نه دادهٔ واقعی یا تشخیص پزشکی. پروفایل STORY_NON_FATAL و منطق موجود پایان مأموریت تغییر نکرده است؛ هیچ پیامد پزشکی terminal جدیدی افزوده نشده است.
- **اعتبارسنجی خودکار:** tests/stress-engine.test.cjs و .github/workflows/runtime-validation.yml؛ آزمون‌های هیجان بازی، فشار پایدار، بازیابی، سازگاری save قدیمی و ثابت‌ماندن آستانه‌ها را پوشش می‌دهند.
- **Build:** 0.10.47 · **StressEngine facade:** 1.4.0 · **Core API:** 1.1.0 · **Interop API:** 1.0.0 · **Source index commit:** 0b03cd460149b9cb129ecfef054bf56892b6709c؛ GitHub Actions run 53067244691، syntax همهٔ engineها و 15/15 آزمون PASS؛ GitHub Pages deployment run 53067243547 نیز PASS شد. Browser/device QA و benchmark همچنان بازند.

**Change record — 1.3.0 — 2027-01-01:** توسعهٔ StressEngine 1.4.0 در همان state/clock، افزودن مدل strain و عملکرد، ساده‌سازی HUD به یک مانیتور و انتقال نمایش محاسبات تنفس/انرژی به پس‌زمینه؛ آستانه‌ها و رفتار terminal موجود تغییر نکردند.

**Change record — 1.3.1 — 2027-01-01:** اتصال control به سرعت حرکت محمد با ضریب محدود 0.82 تا 1.0؛ در وضعیت عادی سرعت تغییری نمی‌کند و کاهش control فقط هنگام فشار بالا اثر می‌گذارد. آزمون ایستا برای اتصال gameplay افزوده شد.

**Change record — 1.3.2 — 2027-01-01:** Build 0.10.46؛ تثبیت ضریب control در مسیر حرکت و نسخهٔ build؛ GitHub Actions run 53050364317 روی commit bd071c00a9a10b9ad9727154e160f1b82c2cbce6 با موفقیت کامل شد؛ syntax و هر شش آزمون رفتاری PASS شدند.


## 10. Portable core and physiology interoperability

- **Portable core:** `engine/nugs-stress-adrenaline-core.js`; UMD/CommonJS، بدون DOM، Canvas، window، RAF، timer، network یا dependency خارجی. API version 1.1.0؛ gameplay model compatibility version 1.4.0.
- **Compatibility facade:** `window.NUGSStressEngine.version` همچنان `1.4.0` است؛ `coreVersion` نسخهٔ core را جداگانه ارائه می‌کند.
- **Host-clock bridge:** `engine/physiology-interop.js`، API 1.0.0؛ ثبت/حذف adapter، domain ownership guard، state snapshot، reset/dispose، خطای ایزوله و عبور یک delta واحد میزبان.
- **Optional module:** `NUGSRespirationOxygenEngine` از طریق adapter با شناسهٔ `nugs.respiration-oxygen` ثبت می‌شود. اگر این module بارگذاری یا ثبت نشود، core مستقل اجرا می‌شود.
- **Product profiles:** پروفایل versioned با `createState({profile:{id,version,...}})` قابل تعریف است؛ default profile همان ضرایب، zoneها و hysteresis فعلی S.S را نگه می‌دارد. ترتیب مرزها و محدودهٔ HR اعتبارسنجی می‌شوند.
- **Interop determinism:** همهٔ adapterها delta یکسان می‌گیرند؛ خروجی ماژول‌ها از snapshot read-only tick قبلی به ورودی core map می‌شود، سپس core و pluginها به ترتیب مشخص update می‌شوند. mapping از snapshot ابتدای tick ساخته می‌شود تا نتیجه به ترتیب اجرای adapterها وابسته نشود.
- **Machine-readable manifest:** `engine/physiology-engine-manifest.json`.
- **Contract:** [NUGS-PHYSIOLOGY-INTEROPERABILITY-CONTRACT-001 v1.0.1](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-PHYSIOLOGY-INTEROPERABILITY-CONTRACT-001-fa.md).
- **Build:** 0.10.47 · **Core API:** 1.1.0 · **Interop API:** 1.0.0 · **Model facade:** StressEngine 1.4.0. CI برای commit نهایی باید همهٔ فایل‌های engine را syntax-check و آزمون‌های core/interop را اجرا کند؛ browser/device QA و benchmark همچنان جدا هستند.

**Change record — 1.4.0 — 2027-01-01:** استخراج core مستقل، افزودن پروفایل‌های versioned و پل adapter با clock میزبان، اتصال موتور تنفس موجود از bridge و حفظ facade نسخهٔ 1.4.0؛ CI 13/13 و Pages deploy PASS؛ بدون ساخت physiology state یا clock موازی.
