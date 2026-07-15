# سراب — SARAB 🎓
منصة تعليمية مبنية بـ Expo React Native • RTL Arabic • Dark Theme • Supabase

---

## 🏗️ هيكل المشروع

```
sarab/
├── App.js                          ← تحميل الخطوط + المزودات + التنقل الجذري
├── src/
│   ├── theme/
│   │   └── colors.js               ← جميع التوكنات (ألوان، خطوط، مسافات)
│   ├── data/
│   │   ├── mockStudents.js         ← بيانات طلاب تجريبية
│   │   ├── mockLessons.js          ← بيانات دروس تجريبية
│   │   └── mockSduiLayout.js       ← بيانات واجهة SDUI تجريبية
│   ├── api/
│   │   ├── supabaseClient.js       ← اتصال Supabase (srraab)
│   │   ├── studentsApi.js          ← تسجيل دخول الطلاب
│   │   ├── lessonsApi.js           ← جلب الدروس والكورسات
│   │   └── sduiApi.js              ← جلب تخطيط الواجهة
│   ├── components/
│   │   ├── SubjectCard.js          ← كارد المادة الدراسية
│   │   ├── LiveBanner.js           ← بانر البث المباشر
│   │   ├── BannerCard.js           ← بانر إعلاني
│   │   ├── TeacherCard.js          ← كارد المعلم
│   │   └── LessonRow.js            ← صف درس في قائمة التشغيل
│   └── screens/
│       ├── AuthScreen.js           ← الشاشة 0: تسجيل الدخول
│       ├── SduiScreen.js           ← الشاشة 1: الواجهة الديناميكية
│       ├── FullPlayerScreen.js     ← الشاشة 2: مشغل ملء الشاشة
│       └── MiniPlayerScreen.js     ← الشاشة 3: مشغل مصغر + قائمة
```

---

## ⚡ تشغيل المشروع

### 1. إنشاء مشروع Expo جديد ونسخ الملفات
```bash
npx create-expo-app@latest sarab
cd sarab
# انسخ محتوى هذا المجلد داخله
```

### 2. تثبيت الـ Dependencies
```bash
npm install @supabase/supabase-js \
  @expo-google-fonts/tajawal \
  expo-font expo-video expo-linear-gradient \
  react-native-safe-area-context \
  react-native-reanimated \
  react-native-screens \
  @react-native-async-storage/async-storage
```

### 3. تشغيل محلياً
```bash
npx expo start
```

---

## 🗄️ Supabase — مشروع srraab

| المعلومة | القيمة |
|----------|--------|
| Project ID | `reodhfpcnphpcthdktrf` |
| URL | `https://reodhfpcnphpcthdktrf.supabase.co` |
| المنطقة | eu-central-1 |

### الجداول

| الجدول | الوظيفة |
|--------|---------|
| `sarab_students` | بيانات الطلاب وتسجيل الدخول |
| `sarab_lessons` | الدروس والمحاضرات |
| `sarab_sdui_layout` | التحكم بالواجهة من السيرفر |

---

## 📱 الشاشات الأربع

```
┌─────────────────────────────────────┐
│  0. AuthScreen                      │
│     تسجيل دخول بالهاتف + كلمة مرور  │
│     ↓ حفظ student_id في AsyncStorage│
└──────────────┬──────────────────────┘
               ↓
┌──────────────────────────────────────┐
│  1. SduiScreen                       │
│     واجهة ديناميكية من Supabase       │
│     JSON → Component Mapping         │
│     ↓ NAVIGATE_TO_FULL_PLAYER        │
│     ↓ NAVIGATE_TO_MINI_PLAYER        │
└───────┬──────────────┬───────────────┘
        ↓              ↓
┌───────────────┐  ┌───────────────────┐
│ 2. FullPlayer │  │ 3. MiniPlayer     │
│  ملء الشاشة   │  │  مشغل مصغر +      │
│  HLS / M3U8   │  │  قائمة الدروس     │
└───────────────┘  └───────────────────┘
```

---

## 🎨 نظام الألوان

| التوكن | اللون | الاستخدام |
|--------|-------|-----------|
| `colors.background` | `#0D1117` | خلفية التطبيق |
| `colors.card` | `#161B22` | السطوح والكروت |
| `colors.primary` | `#4F8EF7` | اللون الرئيسي |
| `colors.accent` | `#F7C94F` | الذهبي / الشارات |
| `colors.destructive` | `#F85149` | الأخطاء / البث المباشر |
| `colors.foreground` | `#F0F6FC` | النص الرئيسي |

> لإعادة التسمية: غيّر `colors.primary` فقط في `src/theme/colors.js`

---

## 🔄 تبديل الـ Backend

كل ملف API يحتوي على **Adapter مزدوج**:

```js
// ── ACTIVE: Supabase ──────────────────────────────
import { supabase } from "./supabaseClient";
export async function fetchSduiLayout() { ... }

// ── INACTIVE: Mock (للتطوير) ──────────────────────
// import { mockSduiLayout } from "../data/mockSduiLayout";
// export async function fetchSduiLayout() { ... }
```

للرجوع للـ Mock: علّق Supabase وفعّل Mock — الشاشات لا تتغير.

---

## 🔐 الأمان

- **RLS مفعّل** على الجداول الثلاثة
- كلمات المرور تُخزّن كـ `password_hash`
- **⚠️ مطلوب لاحقاً:** تفعيل `bcryptjs` للتشفير الحقيقي

```bash
npm install bcryptjs
```

```js
// عند إضافة طالب
const hash = await bcrypt.hash(password, 10);

// عند تسجيل الدخول
const valid = await bcrypt.compare(password, data.password_hash);
```

---

## 📦 بناء الـ APK

```bash
# تثبيت EAS CLI
npm install -g eas-cli
eas login

# إعداد المشروع
eas build:configure

# بناء APK للتجربة
eas build --platform android --profile preview

# بناء للـ Play Store
eas build --platform android --profile production
```

### app.json المطلوب
```json
"android": {
  "package": "com.sarab.app",
  "adaptiveIcon": {
    "foregroundImage": "./assets/adaptive-icon.png",
    "backgroundColor": "#0D1117"
  }
}
```

---

## 🚀 خارطة الطريق

- [x] هيكل المشروع الكامل
- [x] نظام التوكنات والألوان
- [x] Mock data للجداول الثلاثة
- [x] طبقة API قابلة للتبديل
- [x] الشاشات الأربع
- [x] ربط Supabase الحقيقي
- [x] RLS على قواعد البيانات
- [ ] تشفير كلمات المرور (bcrypt)
- [ ] بناء APK عبر EAS
- [ ] رفع على Google Play

---

*بُني بـ ❤️ — سراب × Claude*
