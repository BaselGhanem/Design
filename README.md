# Design Studio

معرض تجارب تصميم تفاعلية. تبدأ المجموعة باستوديو تصميم لقطات التحميل.

- `index.html`: واجهة المعرض وبطاقات التجارب.
- `experiments/preloader-studio.html`: الاستوديو التفاعلي، مع CSS محلي بدل تشغيل Tailwind من CDN.
- `source/preloader-studio.html`: الكود الأصلي المعروض للنسخ والتنزيل.

لإضافة تجربة، ضع ملفات معاينتها تحت `experiments/` وأضف بطاقة الى `index.html`. لا يحتاج تشغيل الموقع الى Node أو Firebase. للمعاينة محليا شغّل `python3 -m http.server` من جذر المستودع.

## تجديد CSS لاستوديو اللودر

```sh
npx --yes tailwindcss@3.4.17 -i build/studio-input.css -c build/studio-tailwind.cjs --content experiments/preloader-studio.html -o experiments/studio-utilities.css --minify
```
