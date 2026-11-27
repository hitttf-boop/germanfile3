# راهنمای انتشار GERMAN FILE با Supabase (رایگان)

## ۱) ساخت مخزن و بارگذاری

در پوشه پروژه (`D:\opencode\German`):

```bash
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin HEAD
```

سپس **Repository → Settings → Pages → Source: `main` / `(root)`**. آدرس سایت:
`https://<USERNAME>.github.io/<REPO>/`

## ۲) ساخت پروژه Supabase و جداول

1. در <https://supabase.com/dashboard> یک پروژه **رایگان** بسازید.
2. **SQL Editor → New query**، محتوای کامل `supabase/schema.sql` را بچسبانید و **Run** کنید.
   این فایل جداول `profiles`، `student_progress`، `activity_log`، `exercise_answers`،
   `test_scores` و `bank_progress` را همراه با ایندکسها، تریگرها و **همه سیاستهای RLS** میسازد.
3. امنیت: هر دانشجو فقط ردیفهایی را میخواند/مینویسد که `user_id` آنها برابر UUID حساب اوست.
   استاد (`role = 'teacher'`) میتواندتمام ردیفها را برای پنل کلاس ببیند. یک تریگر از
   تغییر نقش توسط خود دانشجو جلوگیری میکند.

## ۳) فعالسازی ورود با Gmail (Google OAuth)

1. در **Google Cloud Console → APIs & Services → Credentials** یک **OAuth client ID**
   از نوع Web application بسازید.
2. در **Authorized redirect URIs** وارد کنید:
   `https://<PROJECT-REF>.supabase.co/auth/v1/callback`
3. **Client ID** و **Client secret** را در
   Supabase → **Authentication → Providers → Google** وارد و آن را Enable کنید.
4. Supabase → **Authentication → URL Configuration**:
   - Site URL: `https://<USERNAME>.github.io/<REPO>/`
   - Redirect URLs: همان آدرس + `http://localhost:8000/**`
5. Supabase → **Project Settings → API**: **Project URL** و **anon key** عمومی را کپی کنید.

## ۴) تنظیمات فرانت

فایل `js/config.example.js` را به `js/config.js` کپی و مقادیر را جایگذاری کنید:

```js
GF.config = {
  supabase: {
    url: 'https://<PROJECT-REF>.supabase.co',
    anonKey: '<anon-key>',
    redirectTo: 'https://<USERNAME>.github.io/<REPO>/'
  }
};
```

تغییر را Commit و Push کنید. **هرگز Service Role Key را در فرانت قرار ندهید.**

## ۵) حساب استاد

یکبار با Gmail وارد شوید، سپس در Supabase → **Table Editor → profiles** ردیف آن کاربر را
روی `role = teacher` تنظیم کنید (این کار از مرورگر ممکن نیست).پس از آن گزینه **TEACHER** در منو
نمایش داده میشود: لیست دانشجویان، درصد پیشرفت، نمرات آزمونها، نقاط ضعف/قوت، آخرین زمان فعالیت
و میانگین کلی کلاس.

## ۶) ذخیره خودکار و حالت آفلاین

- تمام رویدادها (بخشهای تکمیلشده، پاسخ تمرینها، نمرات، Workbook، مرور بانکها، آخرین محل
  مطالعه، تاریخچه و نقاط ضعف) بدون دکمه Save ذخیره میشوند.
- هر کاربر با UUID منحصر به فرد Supabase (`auth.users.id`) شناسایی میشود.
- اگر اینترنت قطع شود، عملیات در صف `localStorage` میماند و پس از اتصال مجدد به طور
  خودکار همگامسازی میشود. بدون تنظیم Supabase هم برنامه در **حالت محلی** کاملاً کار میکند.
- دانشجوی تازهوارد چون ردیفی ندارد، از **۰٪** شروع میکند.

## محدودیتهای پلن رایگان Supabase

پلن Free برایاین پروژه کافی است: تا ۵۰۰ MB دیتابیس و ۵ GB ترافیک ماهانه. فایلهای صوتی در
خود مخزن GitHub Pages قرار دارند و از Supabase بارگذاری نمیشوند.
