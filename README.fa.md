# نگاهبان — Negahban
## سامانه هوشمند امنیت و نگهبانی

<div align="center" dir="rtl">

![مجوز](https://img.shields.io/badge/license-MIT-blue.svg)
![وضعیت](https://img.shields.io/badge/status-Published-brightgreen.svg)
![پلتفرم](https://img.shields.io/badge/platform-Web-blue.svg)
![زبان](https://img.shields.io/badge/language-Persian-green.svg)

**🌐 [نسخه زنده پروژه](https://sobhanaz.github.io/Gardian-One/) | 📖 [پروپوزال کامل](https://sobhanaz.github.io/Gardian-One/negahban-proposal.html) | ⬇️ [دانلود PDF](https://sobhanaz.github.io/Gardian-One/negahban-proposal.pdf) | 🎯 [توجیه ارزش](https://sobhanaz.github.io/Gardian-One/negahban-why.html)**

**📚 فارسی | [English](README.md)**

*آینده امنیت هوشمند است. تقویت تخصص انسانی با بینش های مبتنی بر هوش مصنوعی.*

</div>

---

## 📋 نمای کلی

**نگاهبان** (Negahban - "The Guardian") یک پلتفرم جامع **انسان + ماشین** در حوزه امنیت است که امنیت فیزیکی را با تقویت هوشمندانه نیروهای نگهبانی مستقر در محل متحول می کند، نه با جایگزینی آن ها.

### مسئله
امنیت سنتی معمولاً با این چالش ها روبه رو است:
- ❌ پایش دستی که در معرض خستگی و خطای انسانی قرار دارد
- ❌ واکنش دیرهنگام به رخدادها
- ❌ قابلیت محدود ردیابی لحظه ای
- ❌ نبود ردپای ممیزی یکپارچه و قابل اتکا

### راهکار
نگاهبان با ترکیب هوش مصنوعی پیشرفته و روش های اثبات شده امنیتی، این قابلیت ها را ارائه می دهد:

- 🧠 **تشخیص چهره مبتنی بر هوش مصنوعی** - تشخیص افراد مجاز/غیرمجاز به صورت لحظه ای همراه با هشدار فوری
- 👤 **اعتبارسنجی نگهبان** - تحلیل رفتاری برای اطمینان از حضور فرد صحیح در پست
- 📍 **موقعیت یابی داخلی زنده (RTLS)** - ردیابی زنده نگهبان و دارایی ها روی نقشه داخلی
- 🚪 **کنترل دسترسی هوشمند** - ترمینال بیومتریک، گیت و مدیریت دسترسی مبتنی بر نقش/ناحیه
- 📊 **ردپای ممیزی کامل** - ثبت هر رویداد با زمان، مکان و تصویر
- 🏛️ **حاکمیت داده** - استقرار 100٪ درون سازمانی؛ داده های بیومتریک هرگز از سایت خارج نمی شوند

---

## 🎯 قابلیت های اصلی

| قابلیت | توانمندی | مزیت |
|---------|-----------|---------|
| **تشخیص چهره** | شناسایی بیومتریک مبتنی بر هوش مصنوعی | تشخیص فوری تهدید |
| **تحلیل رفتاری** | اعتبارسنجی شیفت نگهبان و تشخیص ناهنجاری | جلوگیری از جعل هویت |
| **ردیابی لحظه ای** | موقعیت یابی RTLS همراه با نقشه طبقات | بهینه سازی زمان پاسخ |
| **کنترل دسترسی** | احراز هویت چندعاملی و مدیریت نواحی | امنیت یکپارچه |
| **گزارش دهی هوشمند** | ثبت خودکار رویدادها و تحلیل | انطباق و بینش عملیاتی |
| **آماده یکپارچه سازی** | پشتیبانی از گیت، دوربین و تجهیزات IoT | اکوسیستم مقیاس پذیر |

---

## 📁 ساختار پروژه

```
Negahban/
├── index.html                      # هاب ورودی
├── negahban-proposal.html          # پروپوزال کامل (سند اصلی)
├── negahban-why.html               # توجیه ارزش و ارزش پیشنهادی
├── negahban-onepager.html          # خلاصه مدیریتی
├── negahban-cost-calculator.html   # مدل سازی تعاملی هزینه
├── negahban-roi.html               # تحلیل ROI و نقطه سر به سر
├── negahban-technical-spec.html    # معماری فنی
├── negahban-tech-stack.html        # فناوری ها و فرایند توسعه
├── negahban-supplement.html        # تحلیل عمیق مالی و فنی
├── negahban-commercial.html        # قیمت گذاری، قراردادها و SLA
├── negahban-pilot.html             # پیشنهاد پایلوت (POC)
├── negahban-compliance.html        # حریم خصوصی، انطباق و سوالات متداول
├── logo-preview.html               # نمایش هویت بصری برند
├── content.js                      # محتوای مشترک و ابزارها
├── pricing.js                      # قیمت ها: تنها جای تغییر عدد
├── check-prices.js                 # پیدا کردن قیمت های قدیمی با node check-prices.js
├── live-rate.js                    # نرخ لحظه ای دلار و جمع کل (صفحه اصلی و پروپوزال)
├── building-3d.js                  # مدل سه بعدی ساختمان نمونه (پروپوزال)
├── building-3d.png                 # تصویر ثابت مدل سه بعدی (PDF و اسلاید)
├── favicon.svg                     # آیکن پروژه
├── negahban-proposal.pdf           # خروجی پروپوزال (PDF)
├── negahban-proposal.docx          # خروجی پروپوزال (Word)
├── README.fa.md                    # README فارسی
└── README.md                       # همین فایل در نسخه انگلیسی
```

---

## 📚 مجموعه کامل اسناد

همه اسناد **زنده، تعاملی و آماده چاپ** هستند و از RTL فارسی به صورت کامل پشتیبانی می کنند:

### اسناد اصلی
| سند | هدف | قالب |
|----------|---------|--------|
| **[پروپوزال کامل](https://sobhanaz.github.io/Gardian-One/negahban-proposal.html)** | طراحی کامل سیستم، معماری و مدل کسب وکار | HTML تعاملی |
| **[توجیه ارزش](https://sobhanaz.github.io/Gardian-One/negahban-why.html)** | چرا نگاهبان؟ مزیت رقابتی و محرک های ROI | HTML تعاملی |
| **[خلاصه مدیریتی](https://sobhanaz.github.io/Gardian-One/negahban-onepager.html)** | مرور یک صفحه ای برای تصمیم گیران | HTML |

### ابزارهای تعاملی
| ابزار | عملکرد | کاربرد |
|------|----------|----------|
| **[ماشین حساب هزینه](https://sobhanaz.github.io/Gardian-One/negahban-cost-calculator.html)** | مدل سازی لحظه ای بودجه | شخصی سازی پیشنهاد |
| **[تحلیل ROI](https://sobhanaz.github.io/Gardian-One/negahban-roi.html)** | مدل سازی سربه سر و بازگشت | برنامه ریزی مالی |

### فنی و انطباق
| سند | جزئیات |
|----------|---------|
| **[مشخصات فنی](https://sobhanaz.github.io/Gardian-One/negahban-technical-spec.html)** | معماری سیستم، API ها و یکپارچه سازی ها |
| **[پشته فناوری](https://sobhanaz.github.io/Gardian-One/negahban-tech-stack.html)** | انتخاب فناوری، فرایند توسعه و نقشه راه |
| **[انطباق](https://sobhanaz.github.io/Gardian-One/negahban-compliance.html)** | سیاست حریم خصوصی، حفاظت داده و انطباق مقرراتی |
| **[تحلیل عمیق مالی و فنی](https://sobhanaz.github.io/Gardian-One/negahban-supplement.html)** | جزئیات هزینه و زمان بندی پیاده سازی |

### تجاری و پیاده سازی
| سند | محتوا |
|----------|---------|
| **[کیت تجاری](https://sobhanaz.github.io/Gardian-One/negahban-commercial.html)** | مدل قیمت، شرایط پرداخت، توافق های خدمات و گارانتی |
| **[برنامه پایلوت](https://sobhanaz.github.io/Gardian-One/negahban-pilot.html)** | پیشنهاد POC، زمان بندی و شاخص های موفقیت |

---

## سناریوی مرجع

ارقام این اسناد بر اساس یک سناریوی نمونه تنظیم شده اند:

- **ساختمان 11 طبقه** ایمنی/اداری
- **500** کارمند + **200** مراجعه کننده روزانه
- حدود **110** دوربین، **18** ترمینال بیومتریک، **4** گیت

## برآورد هزینه در یک نگاه

> فرض پایه: **USD = ۲۸۷٬۰۰۰ تومان** (287,000 toman، بازار آزاد، ۶ دی ۱۴۰۵). همه اعداد به صورت زنده در
> [ماشین حساب هزینه](https://sobhanaz.github.io/Gardian-One/negahban-cost-calculator.html) قابل ویرایش هستند.

| آیتم | برآورد |
|---|---|
| استقرار هر ساختمان (سخت افزار + نصب + راه اندازی) | ≈ **۳۹٫۷** میلیارد تومان |
| توسعه پلتفرم (یک باره، قابل سرشکن در چند سایت) | ≈ **۱۳٫۴** میلیارد تومان |
| **مجموع کل** | ≈ **۵۳٫۱** میلیارد تومان |
| عملیات سال اول (داخل رقم استقرار) | ≈ ۲٫۵۲ میلیارد تومان |

هزینه توسعه یک باره است و برای ساختمان دوم عمدتاً فقط بخش استقرار مورد نیاز است.

---

## پشته فناوری پیشنهادی

| لایه | فناوری |
|---|---|
| سرویس های بک اند | **Go** |
| هوش مصنوعی / بینایی ماشین | **Python** + ONNX Runtime (TensorRT/CUDA) |
| اپلیکیشن موبایل | **Flutter** (Android/iOS) |
| داشبورد وب | **React** + TypeScript |
| پایگاه داده | **PostgreSQL** + pgvector + TimescaleDB |
| کش / حضور | **Redis** |
| گذرگاه پیام | **NATS JetStream** |
| پردازش ویدیو | **GStreamer** / FFmpeg |
| ارکستریشن | **Docker** + **Kubernetes** |
| ذخیره سازی آبجکت | **MinIO** (S3، درون سازمانی) |
| مشاهده پذیری | Prometheus + Grafana + Loki + OpenTelemetry |

> این پشته فناوری مربوط به **محصول پیشنهادی** است. این مخزن صرفاً مجموعه ای ایستا از
> اسناد HTML (بدون مرحله Build) به همراه Chart.js از CDN است.

---

## ساختار مخزن

```
.
├── index.html                      # هاب ورودی
├── negahban-proposal.html          # پروپوزال اصلی (دارای لینک به همه صفحات)
├── negahban-why.html               # ارزش پیشنهادی / توجیه تجاری
├── negahban-onepager.html          # خلاصه مدیریتی (چاپ A4)
├── negahban-cost-calculator.html   # مدل تعاملی هزینه
├── negahban-roi.html               # مدل تعاملی ROI
├── negahban-technical-spec.html    # مشخصات فنی و راهنمای پیاده سازی
├── negahban-supplement.html        # تحلیل حساسیت، BMC، SWOT، فناوری و پیش نیازها
├── logo-preview.html               # مدل های لوگو و هویت بصری
├── content.js                      # منبع واحد محتوای پروپوزال
├── pricing.js                      # قیمت ها: تنها جای تغییر عدد
├── check-prices.js                 # پیدا کردن قیمت های قدیمی با node check-prices.js
├── live-rate.js                    # نرخ لحظه ای دلار و جمع کل (صفحه اصلی و پروپوزال)
├── building-3d.js                  # مدل سه بعدی ساختمان نمونه (پروپوزال)
├── building-3d.png                 # تصویر ثابت مدل سه بعدی (PDF و اسلاید)
├── favicon.svg                     # آیکن مشترک برند
├── negahban-pitch.pptx             # فایل ارائه
├── negahban-proposal.pdf / .docx   # خروجی های پروپوزال
├── README.fa.md                    # README فارسی
└── .github/workflows/deploy.yml    # استقرار GitHub Pages
```

`content.js` منبع واحد ساختار/محتوای پروپوزال است (بلوک های تایپ شده مانند `p`،
`table`، `cards`، `stats`، `features` و ... ) که برای تولید خروجی HTML و Word استفاده
می شود و در زمان اجرای صفحات منتشرشده بارگذاری نمی شود.

---

## مشاهده و توسعه محلی

نیازی به Build یا وابستگی نیست. فایل `index.html` (هاب) یا هر صفحه دیگر را مستقیم در مرورگر باز کنید.
صفحات تعاملی (ماشین حساب هزینه و ROI) تغییرات را در `localStorage` نگه می دارند و دکمه
**Reset** برای بازگردانی مقادیر پیش فرض دارند.

## استقرار

هر Push روی `main` به صورت خودکار از طریق
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
در GitHub Pages منتشر می شود (آپلود ریشه مخزن به عنوان آرتیفکت Pages). آدرس نسخه زنده:
https://sobhanaz.github.io/Gardian-One/

---

## 🛠️ پشته فناوری

### پشته پیشنهادی محصول
پلتفرم نگاهبان با فناوری های سازمانی زیر معماری شده است:

**بک اند و پردازش**
- **Go** - سرویس های بک اند با کارایی بالا و پردازش همزمان
- **Python** - خط لوله AI/ML با OpenCV و TensorFlow برای بینایی ماشین
- **ONNX Runtime** - استنتاج بهینه با شتاب TensorRT برای پردازش لحظه ای

**فرانت اند و کلاینت**
- **React + TypeScript** - داشبورد وب مدرن و Type-safe
- **Flutter** - اپلیکیشن های بومی iOS/Android
- **HTML5/CSS3** - رابط کاربری استاندارد وب

**داده و ذخیره سازی**
- **PostgreSQL** - پایگاه داده رابطه ای اصلی با pgvector برای embedding
- **TimescaleDB** - بهینه سازی سری زمانی برای لاگ رخدادها
- **MinIO** - ذخیره سازی آبجکت سازگار S3 به صورت On-Prem برای تصویر/ویدیو
- **Redis** - کش درون حافظه و رهگیری حضور لحظه ای

**یکپارچه سازی و پیام رسانی**
- **NATS JetStream** - گذرگاه پیام قابل اعتماد برای رویدادهای سیستم
- **GStreamer / FFmpeg** - پردازش و مدیریت استریم ویدیو

**زیرساخت و مشاهده پذیری**
- **Docker + Kubernetes** - ارکستریشن کانتینر و مقیاس پذیری
- **Prometheus + Grafana** - متریک و مصورسازی
- **Loki** - لاگ متمرکز توزیع شده
- **OpenTelemetry** - رهگیری انتها به انتها

### این مخزن
این مخزن یک **ارائه HTML ایستا** از پروپوزال نگاهبان است:
- بدون نیاز به Build یا Compile
- HTML/CSS خالص به همراه Chart.js برای مصورسازی تعاملی
- طراحی واکنش گرا با پشتیبانی فارسی (RTL) و انگلیسی (LTR)
- استقرار خودکار روی GitHub Pages

---

## 🚀 شروع سریع

### مشاهده آنلاین
برای مشاهده نسخه زنده، به این آدرس بروید:
[https://sobhanaz.github.io/Gardian-One/](https://sobhanaz.github.io/Gardian-One/)

### توسعه محلی
1. **کلون کردن مخزن:**
   ```bash
   git clone https://github.com/sobhanaz/Gardian-One.git
   cd Gardian-One
   ```

2. **باز کردن در مرورگر:**
   - با `index.html` به عنوان هاب ورودی شروع کنید
   - به هر سند از طریق لینک های داخلی بروید
   - نیازی به وابستگی، Build tool یا Local server نیست

3. **ویرایش و تست:**
   - هر فایل HTML را ویرایش کنید
   - مرورگر را Refresh کنید
   - صفحات تعاملی مقادیر را در `localStorage` نگه می دارند
   - با دکمه "Reset" مقادیر پیش فرض را بازگردانید

### ماشین حساب های هزینه و ROI
- **ماشین حساب هزینه:** ویرایش تعداد تجهیزات، نرخ های اجرا و زمان بندی
- **مدل ROI:** تنظیم فرضیات صرفه جویی و هزینه مبنا
- همه تغییرات به صورت محلی ذخیره می شوند؛ با بستن و بازکردن مرورگر قابل بررسی هستند

---

## 📊 استقرار مرجع

این پروپوزال شامل ارقام یک سناریوی مرجع است:

| شاخص | مقدار |
|--------|-------|
| نوع ساختمان | مجموعه ایمنی/اداری |
| تعداد کارکنان | 500 |
| مراجعه کننده روزانه | 200 |
| تعداد طبقات | 11 |
| تعداد دوربین IP | ~110 |
| ترمینال بیومتریک | 18 |
| گیت ورودی | 4 |

تمام برآوردهای هزینه و زمان بندی در ابزارهای تعاملی **کاملاً قابل ویرایش** هستند.

---

## 💰 برآورد سرمایه گذاری

| مولفه | برآورد هزینه (USD) |
|-----------|-----------------|
| استقرار هر ساختمان (شامل عملیات سال اول) | $138K |
| توسعه پلتفرم | $47K |
| **مجموع (تک سایت)** | **$185K** |

*اعداد بر اساس نرخ USD = 287,000 تومان هستند. برای مدل سازی زنده به [ماشین حساب هزینه](https://sobhanaz.github.io/Gardian-One/negahban-cost-calculator.html) مراجعه کنید.*

هزینه توسعه **یک باره** است؛ برای ساختمان های بعدی عمدتاً فقط هزینه استقرار تکرار می شود.

---

## 📄 مجوز

این پروژه تحت **MIT License** منتشر شده است.

```
MIT License

Copyright (c) 2026 Sobhan Azimzadeh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

برای جزئیات کامل، فایل [LICENSE](LICENSE) را ببینید.

---

## 🔗 لینک ها و منابع

- **سایت زنده:** https://sobhanaz.github.io/Gardian-One/
- **مخزن:** https://github.com/sobhanaz/Gardian-One
- **نویسنده:** [Sobhan Azimzadeh](https://github.com/sobhanaz)
- **ارتباط:** ۰۹۰۵۸۴۳۲۴۵۲ (تلفن و واتساپ) | sobhan.gjhav.azimzadeh@gmail.com | [Telegram](https://t.me/sobhanazimzadeh) | [LinkedIn](https://www.linkedin.com/in/sobhan-azimzadeh-b956aa234)

---

## 🎯 وضعیت پروژه

| جنبه | وضعیت |
|--------|--------|
| مستندات | ✅ کامل |
| استقرار وب | ✅ فعال روی GitHub Pages |
| ابزارهای تعاملی | ✅ عملیاتی |
| پشتیبانی فارسی | ✅ پشتیبانی کامل RTL |
| واکنش گرایی موبایل | ✅ بهینه |

---

<br/>

## 📝 کپی رایت و انتساب

**Negahban Project** © 2026 [Sobhan Azimzadeh](https://github.com/sobhanaz)

- **نویسنده:** Sobhan Azimzadeh، CEO @ TECSO Digital Agency
- **مخزن:** [GitHub - Gardian-One](https://github.com/sobhanaz/Gardian-One)
- **مجوز:** MIT (مطابق فایل [LICENSE](LICENSE))
- **نسخه های زبانی:** [English](README.md) | [فارسی](README.fa.md)

---

**ساخته شده با ❤️ توسط [Sobhan Azimzadeh](https://github.com/sobhanaz) | CEO @ TECSO**
