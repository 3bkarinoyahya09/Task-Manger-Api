# Task Manager API

مشروع Backend بسيط لإدارة المهام باستخدام **Node.js + Express + MongoDB (Mongoose)**.

## التشغيل

```bash
npm install
cp .env.example .env   # ثم عدّل القيم حسب بيئتك
npm run dev
```

السيرفر هيشتغل على: `http://localhost:5000`

## اختبار الـ API

1. افتح Postman.
2. استورد ملف `postman/Task-Manager-API.postman_collection.json`.
3. عدّل متغير `base_url` لو محتاج (افتراضيًا `http://localhost:5000/api`).
4. بعد عمل *Create User*، انسخ الـ `_id` من الرد وضعه في متغير `user_id` بالـ Collection، عشان تقدر تعمل *Create Task* مرتبطة بيه.

## هيكل المشروع

راجع ملف `Task-Manager-API-Instructions.md` (لو موجود عندك) للتفاصيل الكاملة عن كل جزء وربطه بخطة الأسابيع العشرة.
