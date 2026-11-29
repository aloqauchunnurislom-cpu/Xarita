# Supabase — foydalanuvchilar statistikasi; admin panel qulfi

Sayt har bir profil uchun quyidagilarni Supabase'ga yuboradi: ism, darajasi, soʻrovnoma javoblari va natija soni
(oʻrganilgan / jami, keyingi mavzu, ketma-ket kunlar). Admin panel (`/admin/users`) shularni koʻrsatadi.
Profildan chiqilsa, qator oʻchiriladi.

Kod: `src/lib/cloud.ts`, `src/components/user/CloudSync.tsx`, `src/app/api/admin-data`, `src/middleware.ts`,
`src/lib/server/admin-gate.ts`. SQL: `schema.sql`.

## Admin panel qulfi (birinchi navbatda)
Admin panel (`/admin`) sayt serverida qulflanadi (`src/middleware.ts`). Vercel → **Settings → Environment Variables**:
- `ADMIN_LOGIN` — loginingiz (masalan `muallif`)
- `ADMIN_PASSWORD` — kamida **12 belgili** kuchli parol (boshqa joyda ishlatmagan)
→ **Redeploy**. Ular boʻlmasa, internetdagi saytda `/admin` umuman ochilmaydi (404). Lokal `npm run dev` da ular
boʻlmasa panel ochiq (faqat shu kompyuterdan kiriladi). Parolni almashtirsangiz, hamma sessiyalar yopiladi.

## Supabase'ni sozlash (~7 daqiqa)

1. **supabase.com** → *Start your project* → GitHub bilan kiring → **New project**
   - Name: `xarita`, Region: *Central EU (Frankfurt)*, maʼlumotlar bazasi parolini saqlab qoʻying.
2. **SQL Editor** → *New query* → `schema.sql` ni toʻliq joylang → **Run**. "Success" chiqishi kerak.
3. **Project Settings → API Keys**: `Project URL`, **anon / publishable** kalit va **service_role / secret** kalitni oling.
4. **Vercel → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://<loyiha>.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon / publishable kalit (ochiq boʻlishi mumkin)
   - `SUPABASE_SERVICE_ROLE_KEY` = service_role / secret kalit — ⚠️ **NEXT_PUBLIC_ bilan BOSHLANMASIN**, hech kimga koʻrsatmang
   → **Deployments → ⋯ → Redeploy**. Lokal sinov uchun xuddi shu qatorlarni `.env.local` ga yozing (git'ga tushmaydi).
5. **Authentication → Sign In / Providers → Email**: *Allow new users to sign up* — yoqiq, *Confirm email* — **oʻchiq**
   (foydalanuvchilar login + parol bilan kiradi, email ishlatilmaydi).
6. Saytda roʻyxatdan oʻting → `/admin` → login va parol → **Foydalanuvchilar** (parolni unutganlarga yangi parol ham shu yerda).

## Yangilash
`schema.sql` oʻzgarganda uni SQL Editor’da **yana bir marta toʻliq** ishga tushiring — fayl takroriy ishga tushirishga
moslangan (`if not exists`, `create or replace`), maʼlumotlar oʻchmaydi. 2026-11-29: urinishlar cheklovi qoʻshildi.

## Xavfsizlik
- Brauzerdagi kalit ochiq (shunday moʻljallangan). Jadvallar yopiq: RLS yoqilgan, siyosat yoʻq, anon/authenticated huquqi olingan.
- Brauzer faqat `sync_learner` / `forget_learner` ni chaqira oladi — maʼlumot qatʼiy tekshiriladi, notanish maydonlar tashlanadi.
- Oʻqish faqat `admin_*` funksiyalar orqali va faqat **service** kalit bilan. Bu kalit faqat Vercel serverida turadi;
  uni `/api/admin-data` ishlatadi, u ham admin login cookie'sini tekshiradi.
- Har bir brauzerning id'si (32 belgi) maxfiy kalit vazifasini bajaradi; panelda faqat birinchi 8 belgisi koʻrinadi.
- Admin login: notoʻgʻri parolga ~1–1.5 s kechikish, faqat shu saytdan yuborilgan soʻrov; cookie HttpOnly, Secure, SameSite=Strict, 12 soat.
- IP boʻyicha cheklov (bazada, IP faqat hash koʻrinishida): bitta IP’dan soatiga 20 ta yangi profil va 300 ta yangilash;
  admin login — 10 urinish / IP va 50 / jami har 15 daqiqada.
- Hisoblar (login + parol): Authentication → Sign In / Providers → **Email**: *Allow new users to sign up* — **YOQIQ**,
  *Confirm email* — **OʻCHIQ**. Roʻyxatdan faqat `<login>@u.xarita-two.vercel.app` koʻrinishida oʻtiladi — baza
  triggeri boshqa (haqiqiy) emaillarni rad etadi, shuning uchun loyiha nomidan hech kimga xat ketmaydi.
- Har bir hisobning maʼlumoti (`user_data`) — RLS: faqat oʻz qatorini oʻqiydi va yozadi.
