# Art Shot — موقع + لوحة تحكم

- **الديمو (يفتح من الموبايل):** https://abdallh-tolpa.github.io/artshot-demo/
- **الكود الكامل (سيرفر Node + Postgres):** ريبو خاص `artshot`

## قاعدة البيانات

البيانات بتتحفظ في **جوجل شيت** على درايف، والموقع بيقرا ويكتب فيه عن طريق **Apps Script Web App**.

- الشيت: `Art Shot — قاعدة البيانات`
- السكريبت: `Art Shot DB` (Apps Script) — الكود في `apps-script/Code.gs`
- الرابط بينهم: `assets/js/api.js` (متغيّر `ARTSHOT_API`)

كل تاب في الشيت = جدول: `services` / `users` / `orders` / `months` / `log`.
تعدّل صف في الشيت → الموقع يقراه في التحميل الجاي.

لو النت قطع أو الشيت مش متاح، الموقع بيكمل على نسخة محلية في المتصفح وبيزامن لما يرجع.

## صفحات

| صفحة | إيه فيها |
|---|---|
| `index.html` | الموقع العام (عربي/إنجليزي) + الخدمات |
| `services.html?s=slug` | تفاصيل خدمة |
| `login.html` | تسجيل دخول (owner / admin / staff / client) |
| `dashboard.html` | لوحة التحكم: إحصائيات، خدمات، مستخدمين، طلبات، سجل |

## حسابات الديمو

| إيميل | باسورد | صلاحية |
|---|---|---|
| owner@artshot.demo | artshot123 | كل حاجة |
| admin@artshot.demo | artshot123 | كل حاجة |
| staff@artshot.demo | artshot123 | من غير المستخدمين |
| client@artshot.demo | artshot123 | مفيش لوحة تحكم |
