# XARITA

Bepul oʻquv sayti: fan **metro xaritasi** koʻrinishida. Har bir daraja — liniya, har bir mavzu — bekat,
bekatlar orasidagi chiziqlar — "avval nimani bilish kerak". Birinchi xarita: **oʻzbek tilida soʻzlashuvchilar uchun ingliz tili**
(A1 → B1, 4 liniya, 24 modul, 7 takrorlash).

Sayt: https://xarita-two.vercel.app

## Nimalar bor
- **Xarita** (`/xarita/english`) — hammaga ochiq; har bir bekatning oʻz sahifasi (oldin nima kerak, keyin nima ochiladi).
- **Tayyor darslar** (A1–A2 zamonlari) — tushuntirish, 3 ta AI prompt (ChatGPT / Claude’da ochiladi), manbalar; bepul profil bilan.
- **Tematik mavzular** (`/xarita/english/mavzular`) — haftalik kundalik mavzular: soʻzlar → speaking → savol-javob.
- **Darajani aniqlash** — "nima qila olaman" roʻyxati boʻyicha qaysi liniyadan boshlash tavsiyasi.
- **Kabinet** — profil va natijalar brauzerda; statistikasi muallifga (Supabase, ixtiyoriy).
- **Admin panel** (`/admin`) — server tomonda login va parol bilan qulflangan.

## Ishga tushirish
```bash
npm install
npm run dev          # http://localhost:3000 (faqat shu kompyuter)
npm run lint
npm run validate:map # data/xarita_topics.json tekshiruvi
```

Sozlamalar — `.env.example`. Supabase va admin qulfi — `supabase/README.md`.

## Texnologiya
Next.js 15 (App Router), TypeScript, Tailwind CSS v4, React Flow (xarita). Oʻz serveri yoʻq: sahifalar statik,
admin va statistika uchun Vercel funksiyalari va Supabase.

## Hujjatlar
- `CLAUDE.md` — loyiha tuzilishi va qoidalari
- `docs/reja.md` — yagona reja (tekshiruv, oʻzgartirishlar roʻyxati, keyingi ishlar)
- `docs/xavfsizlik-audit.md`, `docs/telegram-bot.md`, `docs/sorovnoma.md`

Muallif: Nurislom · Telegram: [@Nur1slommm](https://t.me/Nur1slommm)
