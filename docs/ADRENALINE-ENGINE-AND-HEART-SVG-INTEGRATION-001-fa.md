# قرارداد یکپارچگی موتور آدرنالین و SVG قلب — S.S

- **شناسه:** SS-ADRENALINE-HEART-INTEGRATION-001
- **نسخه:** 1.0.0
- **وضعیت:** AUDITED / INTEGRATION-PENDING / VISUAL-QA-PENDING
- **محصول:** S.S — Street Stars (بازی کودکی محمد)
- **شاخه:** `main`
- **مرجع اجرایی محصول:** `index.html`
- **مرجع قرارداد فنی و asset موتور:** [NU-Motor-Reservoir-NUGS](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS)

## 1. هدف و دامنه

این سند نقطهٔ اتصال واحد میان موتور هیجان/استرس/آدرنالین موجود در S.S، مانیتور vitals و asset برداری قلب را ثبت می‌کند. «Adrenaline» نام حوزه/خروجی فیزیولوژیک در همین زیرسامانه است؛ محصول یا موتور اجرایی مستقلی با این نام ایجاد نمی‌شود.

این سند جایگزین README محصول، قرارداد تخصصی Motor Reservoir یا سیاست‌های مرکزی NUGS نیست. جزئیات حاکمیتی در Protocol Registry باقی می‌ماند.

## 2. منابع canonical و تقدم

1. **کد و runtime بازی:** `S.S/index.html`؛ تنها محل اجرای موتور و HUD در محصول.
2. **قرارداد فنی و مالکیت asset قابل‌بازیافت:** [NUGS-STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md).
3. **نامزد SVG مرجع در مخزن تخصصی:** [ADRENALINE-HEART-SVG-CANDIDATE-002.svg](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg).
4. **این سند:** قرارداد اتصال مختص S.S و ثبت وضعیت تطبیق؛ مالک runtime یا نسخهٔ دوم asset نیست.

قواعد سراسری از [NUGS Protocol Registry](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project.) پیروی می‌کنند؛ به‌ویژه `NUGS-MAINLINE-ONLY-001 v1.4.0` و `NUGS-EXISTING-SUBSYSTEM-EXTENSION-NO-BLIND-REPLACEMENT-001 v1.0.2`.

## 3. ممیزی وضعیت فعلی S.S

بر اساس read-back از `index.html`:

- `StressEngine` با شناسهٔ فنی و نسخهٔ `1.3.0` از قبل پیاده‌سازی شده است.
- state واحد موتور شامل `adrenaline`، `heartRate`، `stress`، `stressZone`، `beatClock` و `beatPulse` است.
- `beatClock` با زمان شبیه‌سازی و `heartRate` موجود به `beatMs` تبدیل می‌شود؛ فاز چهارگانهٔ قلب از همین منبع محاسبه می‌شود.
- مانیتور فعلی از همان state، مقدار BPM، نوار آدرنالین، ناحیهٔ استرس و ECG را به‌روزرسانی می‌کند.
- قلب فعلی داخل HUD یک SVG کوچک و رویه‌ای با شناسهٔ `vitals-heart` است؛ فازهای CSS آن با `data-phase=0..3` کنترل می‌شوند.
- رابط عمومی `window.NUGSStressEngine` نیز نسخهٔ 1.3.0 همان موتور را ارائه می‌کند.

بنابراین موتور جدید، state دوم، BPM مستقل، beat clock مستقل، HUD دوم، RAF/timer/renderer/canvas جدید یا event loop موازی نباید ساخته شود.

## 4. وضعیت و یکپارچگی فایل SVG

دو فایل با نام یکسان در دو مخزن مشاهده شدند؛ آن‌ها در حال حاضر byte-identical نیستند و نباید با کپی کورکورانه یکی جایگزین دیگری شود:

| محل | نسخهٔ اعلام‌شده | Git blob SHA | وضعیت |
|---|---:|---|---|
| Motor Reservoir: `docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg` | 2.0.0 | `75603a2e7ee32d3dc6fe7b8c9364afb3e2db595f` | نامزد مرجع تخصصی؛ هنوز ادغام‌نشده |
| S.S: `docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg` | 2.0.1 | `a09be55a246da324e87230e1a3035e1a6deabdfa` | نامزد مختص محصول؛ هنوز ادغام‌نشده |

نسخهٔ S.S فرادادهٔ محصول و موتور را اضافه می‌کند و تفاوت محتوایی آن با نسخهٔ Motor فراتر از صرفاً SHA است. تا انجام diff ساختاری/معنایی و تعیین lineage، هر دو فایل به‌عنوان candidate نگهداری می‌شوند؛ هیچ‌کدام asset runtime پذیرفته‌شده محسوب نمی‌شود. مرجع تخصصی برای تصمیم دربارهٔ asset، Motor Reservoir است؛ هر نسخهٔ محصولی باید provenance و رابطهٔ نسخه‌ای روشن داشته باشد.

## 5. قرارداد اتصال قلب به موتور موجود

پس از تکمیل تطبیق asset، اتصال باید در همان HUD موجود و به‌صورت افزایشی انجام شود:

1. SVG منتخب به‌عنوان ساختار برداری قلب سالم و نمای بیرونی، جایگزین قلب placeholder فعلی در همان جایگاه `#vitals-heart` شود؛ نه اینکه یک پنل یا مانیتور دوم بسازد.
2. چهار فاز قلب فقط از `physiology.beatClock` و `beatMs = 60000 / heartRate` محاسبه شوند؛ منبع زمان مستقل مجاز نیست.
3. اگر asset از `#heart-organ` و `--heart-scale` استفاده می‌کند، مقدار scale فقط از فاز/دامنهٔ beat موجود تزریق شود.
4. ECG، BPM، آدرنالین، stress zone، glow و marker همگی از همان state موجود خوانده شوند.
5. هیچ JavaScript، timer، CSS keyframes، RAF، renderer، canvas، event bus یا state مستقل درون asset اضافه نشود.
6. SVG باید مستقل، بدون raster خارجی، بدون متن/کنترل ناخواسته و با شناسه‌های داخلی یکتا باشد. هر filter پرهزینه باید از نظر هزینهٔ رندر بررسی شود.
7. pause، hidden tab، scene exit، reduced-motion، low-power، resize و dispose باید lifecycle موجود HUD را رعایت کنند.

## 6. محدودیت‌های محصول و ایمنی تجربه

- پروفایل S.S همچنان `STORY_NON_FATAL` و no-fail است؛ این مانیتور ابزار پزشکی نیست و دادهٔ واقعی سلامت نمایش نمی‌دهد.
- برچسب `GAME SIMULATION · NOT MEDICAL DATA` حفظ شود.
- رنگ تنها حامل وضعیت نباشد؛ BPM و zone متن/دسترس‌پذیری قابل‌خواندن داشته باشند.
- reduced-motion و low-power باید انیمیشن را به حالت ثابت/کم‌هزینه کاهش دهند.
- هیچ ادعای پذیرش آناتومیک، مجوز asset، عملکرد یا بهبود FPS بدون شواهد و تأیید مربوط ثبت نشود.

## 7. گام‌های اجرایی و معیار پذیرش

- [x] مخزن و فایل اجرایی محصول شناسایی و read-back شدند.
- [x] وجود `StressEngine 1.3.0` و state/beatClock/HUD موجود تأیید شد.
- [x] هر دو candidate SVG و blob SHA آن‌ها ثبت شدند.
- [ ] diff ساختاری/معنایی دو candidate و lineage نسخه‌ها تکمیل شود.
- [ ] asset منتخب از نظر provenance، مجوز و بازبینی آناتومیک بررسی و تأیید شود.
- [ ] قلب منتخب در همان `#vitals-heart` و چهار فاز آن به beatClock متصل شود.
- [ ] شناسه‌های SVG و DOM، فیلترها، ابعاد و رفتار responsive بررسی شوند.
- [ ] V8 compile و source read-back پس از تغییر انجام شود.
- [ ] Browser QA در desktop/mobile، pause/hidden/scene exit و reduced-motion اجرا شود.
- [ ] frame-time/FPS/heap در دستگاه و viewport یکسان، قبل و بعد اندازه‌گیری شود.
- [ ] پذیرش بصری/محصولی مالک ثبت شود.

تا تکمیل موارد باز، وضعیت integration برابر `PENDING` است. Source read-back فعلی، وجود موتور و candidateها را اثبات می‌کند؛ ادغام SVG آناتومیک، Browser QA، benchmark و پذیرش نهایی را اثبات نمی‌کند.

## 8. Change Record

هر تغییر بعدی در موتور، HUD یا asset باید با رکورد جداگانه شامل هدف، SHA مبنا، فایل‌های متأثر، وابستگی‌ها، تصمیم reuse/extension، تست‌ها، read-back و روش بازگشت ثبت شود. تغییرها فقط به‌صورت ترتیبی روی `main` موجود انجام می‌شوند.

---

**اصل نهایی:** یک محصول S.S، یک `StressEngine 1.3.0`، یک state فیزیولوژی، یک vitals HUD، یک beat clock و یک مسیر asset پذیرفته‌شده. آدرنالین و قلب لایه‌ها/خروجی‌های همان سیستم‌اند، نه سامانه‌های موازی.
