# خانه خودرو — نسخهٔ طراحی

این نسخه فقط رابط نمایشی فرانت‌اند است. ورودی برنامه دیگر AuthProvider یا api.ts را اجرا نمی‌کند. داده‌های نمونه در src/entities و fixtures هر feature هستند؛ ورود، ثبت، ویرایش، حذف و دعوت هیچ درخواست API یا ذخیرهٔ واقعی انجام نمی‌دهند. ساختار قبلی از src حذف شده است؛ راهنمای ساختار جدید در ARCHITECTURE.md قرار دارد.

## مسیرها
- `/`: صفحهٔ اصلی، پارالاکس تصویر و آشکارسازی بخش‌ها با اسکرول
- `/login`: شمارهٔ همراه و پیش‌نمایش کد تأیید
- `/garage`: خودروها، جست‌وجو، فیلتر و خلاصهٔ سرویس
- `/garage/new`: فرم دومرحله‌ای افزودن خودرو
- `/garage/:carId`: مشخصات و سرویس‌های خودروی نمونه
- `/garage/:carId/edit`: فرم ویرایش
- `/garage/:carId/services/new`: فرم ثبت سرویس
- `/garage/:carId/services/:serviceId`: جزئیات سرویس
- `/services`: تاریخچه و نمودار نمایشی هزینه‌ها
- `/household` و `/household/:householdId`: خانواده، اعضا و خودروها
- `/households/join/:token`: پیش‌نمایش دعوت
- `/catalog`: کاتالوگ نمایشی و فیلتر بدنه
- `/profile`: پروفایل و ترجیحات نمایشی
- `/notifications`: حالت خالی اعلان‌ها
- `/install`: راهنمای نصب PWA
- مسیر نامعتبر: صفحهٔ ۴۰۴

## طراحی و دسترس‌پذیری
رنگ‌های ذغالی و قرمز، فونت محلی وزیرمتن، RTL، نمایش واکنش‌گرا، منوی پایین موبایل، label فرم‌ها، فوکوس قابل‌مشاهده، dialog استاندارد با Escape و پشتیبانی از prefers-reduced-motion. عکس‌های red-drive و dark-ribbon از مراجع ارسالی کاربر هستند؛ hero-car از دارایی قبلی پروژه است.

## PWA
`npm run build` و سپس `npm run preview` خروجی قابل‌نصب را در localhost فراهم می‌کند. Service Worker فقط در خروجی production ثبت می‌شود. در انتشار عمومی HTTPS لازم است. manifest، آیکون‌های PNG و SVG و fallback آفلاین پوسته موجودند. فقط منابع عمومی رابط کش می‌شوند؛ `/api/`، درخواست‌های غیر GET و درخواست دارای Authorization کنار گذاشته می‌شوند. پیش از اتصال حساب واقعی، سیاست کش صفحات شخصی و تست نصب در دستگاه‌های هدف باید بازبینی شود.

## حدود نسخه
امنیت واقعی احراز هویت، کنترل دسترسی، ارسال پیامک، دادهٔ پایدار و مجوزهای خانواده جزو این مرحله نیست. گزینهٔ اعلان صرفاً نمونهٔ UI است. هیچ فایل بک‌اند یا Compose برای این طراحی تغییر نکرده است. پیش از اتصال API، محتوای نمایشی، شمارنده‌ها و داده‌های خودرو باید با دادهٔ واقعی جایگزین شوند.

## بررسی
`npm run build` برای TypeScript و خروجی Vite. بازبینی مرورگر در دسکتاپ و عرض ۳۹۰ پیکسل؛ کنترل جابه‌جایی گاراژ و مرحلهٔ دوم افزودن خودرو؛ بدون خطای کنسول در مسیرهای بررسی‌شده. تست کامل نصب/آفلاین روی گوشی واقعی هنوز انجام نشده است.

## تصویر تولیدشده
public/family-sedan.png با ابزار داخلی image_gen تولید شده است. پرامپت: Premium automotive website card photograph of a silver sporty family sedan, full car in front three-quarter view, dark charcoal studio garage, subtle red rim lighting, horizontal 3:2, no people, text, watermarks or legible badges.

## تصویر مخصوص دسکتاپ
public/hero-desktop.png با ابزار داخلی image_gen و ابعاد 1536×1024 از تصویر مرجع بازآفرینی شد. برای عرض بالاتر از 600 پیکسل با picture بارگذاری می‌شود. پرامپت: Re-render reference as a high-resolution sharp desktop automotive hero. Matte black sports coupe, rear three-quarter view, red taillight amid cinematic red and black light trails, landscape 3:2, car centered and entirely visible, sharp panels tires glass, blur only background, no text or watermarks.
