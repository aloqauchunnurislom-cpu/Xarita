# Supabase — foydalanuvchilar statistikasi va admin kirish

Sayt har bir profil uchun quyidagilarni Supabase'ga yuboradi: ism, darajasi, soʻrovnoma javoblari va natija soni
(oʻrganilgan / jami, keyingi mavzu, ketma-ket kunlar). Admin panel (`/admin/users`) shularni koʻrsatadi.
Profildan chiqilsa, qator oʻchiriladi.

Kod: `src/lib/cloud.ts`, `src/components/user/CloudSync.tsx`, `src/lib/admin-api.ts`. SQL: `schema.sql`.

## Bir martalik sozlash (~10 daqiqa)

1. **supabase.com** → *Start your project* → GitHub bilan kiring → **New project**
   - Name: `xarita`, Region: *Central EU (Frankfurt)* (Oʻzbekistonga eng yaqin), parolni saqlab qoʻying.
2. **SQL Editor** → *New query* → `schema.sql` ni toʻliq joylang → **Run**. "Success" chiqishi kerak.
3. **Authentication → Sign In / Providers → Email**: *Allow new users to sign up* — **oʻchiring** (begonalar akkaunt ochmasin).
4. **Authentication → Users → Add user → Create new user**: emailingiz + kuchli parol, *Auto Confirm User* ✓.
5. **SQL Editor** da (emailni kichik harflarda yozing):
   ```sql
   insert into public.admins (email) values ('sizning@email.com') on conflict do nothing;
   ```
6. **Project Settings → API Keys** (yoki *Data API*): `Project URL` va **anon / publishable** kalitni oling.
   ⚠️ `service_role` / *secret* kalitni HECH QAYERGA qoʻymang.
7. **Vercel → Project → Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://<loyiha>.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon / publishable kalit
   → **Deployments → ⋯ → Redeploy**.
   Lokal sinov uchun xuddi shu ikki qatorni `.env.local` ga yozing (git'ga tushmaydi).
8. Saytda profil yarating, keyin `/admin/users` → 4-qadamdagi email va parol bilan kiring.

## Xavfsizlik
- Brauzerdagi kalit ochiq (shunday moʻljallangan). Jadvallar yopiq: RLS yoqilgan, siyosat yoʻq, anon/authenticated huquqi olingan.
- Brauzer faqat `sync_learner` / `forget_learner` ni chaqira oladi — maʼlumot qatʼiy tekshiriladi, notanish maydonlar tashlanadi.
- Oʻqish faqat `admin_*` funksiyalar orqali: Supabase'ga kirgan va emaili `public.admins` da boʻlgan foydalanuvchi.
- Har bir brauzerning id'si (32 belgi) maxfiy kalit vazifasini bajaradi; panelda faqat birinchi 8 belgisi koʻrinadi.
- Cheklov: Supabase bepul tarifida IP boʻyicha limit yoʻq — kimdir koʻp soxta profil yuborishi mumkin (faqat statistikani buzadi,
  boshqa maʼlumotni oʻqiy olmaydi). Kerak boʻlsa: Supabase → *Edge Functions* yoki Vercel orqali limit qoʻshiladi.
