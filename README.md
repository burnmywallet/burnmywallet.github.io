<div align="center">

<img src="docs/banner.png" alt="BURNMYWALLET: Abdelrahman Khamis, independent software engineer" width="100%" />

# Abdelrahman Khamis · BURNMYWALLET

مهندس برمجيات مستقل. أبني أنظمة الشركات: المحاسبة وERP، والمخازن والمبيعات، والتقارير المالية.

[الموقع](https://burnmywallet.github.io/) · [الأعمال](https://burnmywallet.github.io/work/) · [GitHub](https://github.com/burnmywallet) · [البريد](mailto:ujarangel@gmail.com) · [واتساب](https://wa.me/201286187173)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-24292F?style=flat-square&logo=github&logoColor=white)
![Licence](https://img.shields.io/badge/licence-All_rights_reserved-9D3D24?style=flat-square)
![Languages](https://img.shields.io/badge/languages-AR_·_EN-6D6154?style=flat-square)
![Themes](https://img.shields.io/badge/themes-4-8B94A2?style=flat-square)

</div>

---

<table>
  <tr>
    <td width="50%"><a href="https://burnmywallet.github.io/"><img src="docs/screens/home-ar.png" alt="الصفحة الرئيسية بالعربية" /></a></td>
    <td width="50%"><a href="https://burnmywallet.github.io/en/"><img src="docs/screens/home-en.png" alt="The home page in English" /></a></td>
  </tr>
  <tr>
    <td><a href="https://burnmywallet.github.io/work/"><img src="docs/screens/work-ar.png" alt="صفحة الأعمال" /></a></td>
    <td><a href="https://burnmywallet.github.io/work/daftar-cloud/"><img src="docs/screens/daftar-cloud-ar.png" alt="صفحة دفتر كلاود" /></a></td>
  </tr>
</table>

<table>
  <tr>
    <td width="30%"><img src="docs/screens/home-ar-mobile.png" alt="الرئيسية على الموبايل" /></td>
    <td width="70%"><a href="https://burnmywallet.github.io/contact/"><img src="docs/screens/contact-ar.png" alt="صفحة التواصل" /></a></td>
  </tr>
</table>

---

## لمحة

الموقع الشخصي لعبد الرحمن خميس، منشور على GitHub Pages. مكتوب بيد: HTML وCSS وJavaScript بلا مكتبات واجهة ولا خطوة بناء للواجهة، وصفحات ثابتة تُولَّد من ملفَّي محتوى. العربية على `/` والإنجليزية على `/en/`، وكل مسار ملف `index.html` مستقل، فالدخول المباشر والريفريش يعملان بلا سيرفر.

## الصفحات

| المسار | الصفحة |
| --- | --- |
| `/` · `/en/` | الرئيسية: التعريف، والأرقام، والأنظمة الأربعة، والتخصصات، ودعوة للتواصل |
| `/work/` | الأعمال: فلتر حسب المنصة، وبطاقة لكل نظام |
| `/work/daftar-cloud/` | دفتر كلاود: منصة محاسبة وERP سحابية متعددة الشركات، متوقفة ومؤرشفة، بكل قدراتها |
| `/work/logistox/` | Logistox: نظام مخازن ومبيعات |
| `/work/stock-movement/` | Stock-Movement: نظام مخازن ومستودعات |
| `/work/dar-analytics/` | Dar Analytics: نظام إدارة معمل تحاليل |
| `/stack/` | التقنيات والأرقام المقيسة على الكود |
| `/about/` | طريقة العمل، والأنظمة بترتيب بنائها |
| `/contact/` | واتساب، وبريد، ونموذج يفتح برنامج البريد |
| `/404.html` | صفحة غير موجودة ترجع الزائر للموقع |

## التصميم

- أربعة ثيمات: Midnight وObsidian وDaylight وWarm. الاختيار يُخزَّن في المتصفح، وأول زيارة تتبع إعداد النظام.
- عربي من اليمين إلى اليسار وإنجليزي من اليسار إلى اليمين من نفس المكوّنات، بخصائص CSS منطقية بدل قواعد منفصلة لكل اتجاه.
- خط IBM Plex Sans Arabic مستضاف داخل الريبو. الصفحة لا تطلب شيئًا من خارج الموقع: لا خطوط من CDN، ولا تحليلات، ولا كوكيز.
- حركة محسوبة: ظهور تدريجي عند التمرير، وانتقال بين الصفحات، وتُلغى كلها عند `prefers-reduced-motion`.
- ريسبونسف من 360px، وكل مسار يُفحص بلا تمرير أفقي.

## البناء

```bash
node site/build.mjs
```

يقرأ `site/content.ar.json` و`site/content.en.json` ويكتب صفحة `index.html` لكل مسار في اللغتين، ثم `404.html` و`sitemap.xml` و`robots.txt`. لا حزم ولا خطوة بناء للواجهة: ما في الريبو هو ما يُنشر.

النشر من الفرع `main` على GitHub Pages.

## هيكل الملفات

```text
.
├── site
│   ├── content.ar.json    # كل نصوص الموقع بالعربي
│   ├── content.en.json    # نفس النصوص بالإنجليزي
│   ├── build.mjs          # مولّد الصفحات والخريطة وrobots
│   └── og.html            # مصدر بطاقة المشاركة (1200×630)
├── assets
│   ├── style.css          # كل الأنماط، مكتوبة يدويًا
│   ├── app.js             # الثيم، والفلتر، والظهور، ونموذج التواصل
│   ├── fonts              # IBM Plex Sans Arabic (woff2، مستضاف محليًا)
│   ├── portrait.jpg
│   ├── share.jpg          # صورة المشاركة على الشبكات
│   └── favicon.svg
├── docs                   # صور الريدمي ولقطات الشاشة
├── index.html             # صفحة الجذر
├── en/ work/ stack/ about/ contact/
├── grand-livre/           # صفحة تعريفية مستقلة بدفتر كلاود، خارج تنقّل الموقع
├── 404.html
├── sitemap.xml
├── robots.txt
└── LICENSE
```

## المحتوى والأرقام

- لا رقم ولا مهارة غير موثّقة. كل رقم مقيس على الكود: 194 نقطة API و31 جدولًا و25 تقريرًا في Logistox، و34 صفحة إدارة و8 نقاط API و9 جداول في Dar Analytics، و67 جدولًا و23 وحدة API و129 اختبار باك-إند في دفتر كلاود (ديسمبر 2026).
- دفتر كلاود متوقف ومؤرشف، وصفحته تقول ذلك صراحةً ولا تدّعي أنه منشور.
- المستودعات الخاصة تُوصف بلا روابط.

## الحقوق

© 2026 Abdelrahman Khamis — BURNMYWALLET. All rights reserved.

الكود والتصميم والنصوص والصور ملكي. هذا الريبو ليس مفتوح المصدر، ولا يُمنح أي ترخيص لنسخه أو تعديله أو إعادة نشره أو استخدامه في عمل آخر، كليًا أو جزئيًا، دون إذن كتابي مسبق. التفاصيل في [LICENSE](LICENSE).

## التواصل

- واتساب: [+20 128 618 7173](https://wa.me/201286187173)
- البريد: [ujarangel@gmail.com](mailto:ujarangel@gmail.com)
- جيت هب: [github.com/burnmywallet](https://github.com/burnmywallet)

---

## Overview

The personal site of Abdelrahman Khamis, published on GitHub Pages. Hand-written HTML, CSS and JavaScript with no UI framework and no front-end build step; the pages are generated from two content files. Arabic lives at `/`, English at `/en/`. Every route is its own `index.html`, so a direct visit or a refresh works with no server.

## Pages

| Path | Page |
| --- | --- |
| `/` · `/en/` | Home: the introduction, the figures, the four systems, the specialties, and a call to get in touch |
| `/work/` | Work: a platform filter and one card per system |
| `/work/daftar-cloud/` | Daftar Cloud: a multi-tenant cloud accounting and ERP platform, stopped and archived, with every capability |
| `/work/logistox/` | Logistox: inventory and sales system |
| `/work/stock-movement/` | Stock-Movement: warehouse and inventory management |
| `/work/dar-analytics/` | Dar Analytics: lab management system |
| `/stack/` | Stack and the figures measured on the code |
| `/about/` | How I work, and the systems in the order I built them |
| `/contact/` | WhatsApp, email, and a form that opens your mail app |
| `/404.html` | Page not found, with a way back into the site |

## Design

- Four themes: Midnight, Obsidian, Daylight and Warm. The choice is stored in the browser, and a first visit follows the system setting.
- Arabic RTL and English LTR from the same components, using CSS logical properties instead of a separate rule set per direction.
- IBM Plex Sans Arabic is self-hosted in the repository. The page requests nothing from outside the site: no CDN fonts, no analytics, no cookies.
- Restrained motion: a reveal on scroll and a page transition, both cancelled under `prefers-reduced-motion`.
- Responsive from 360px, and every route is checked for horizontal overflow.

## Build

```bash
node site/build.mjs
```

Reads `site/content.ar.json` and `site/content.en.json`, writes one `index.html` per route in both languages, then `404.html`, `sitemap.xml` and `robots.txt`. No bundle and no front-end build: what is in the repository is what ships.

Deployment is from `main` on GitHub Pages.

## Content and figures

- No undocumented figure and no invented skill. Every number is measured on the code: 194 API endpoints, 31 tables and 25 reports in Logistox; 34 admin pages, 8 API endpoints and 9 tables in Dar Analytics; 67 tables, 23 API modules and 129 backend tests in Daftar Cloud (December 2026).
- Daftar Cloud is stopped and archived, and its page says so instead of implying that it ships today.
- Private repositories are described without links.

## Licence

© 2026 Abdelrahman Khamis — BURNMYWALLET. All rights reserved.

The code, the design, the copy and the images are mine. This repository is not open source, and no licence is granted to copy, modify, redistribute or reuse any part of it, in whole or in part, without prior written permission. See [LICENSE](LICENSE).

## Contact

- WhatsApp: [+20 128 618 7173](https://wa.me/201286187173)
- Email: [ujarangel@gmail.com](mailto:ujarangel@gmail.com)
- GitHub: [github.com/burnmywallet](https://github.com/burnmywallet)
