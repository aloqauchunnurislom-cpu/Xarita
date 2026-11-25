# Tanishuv soʻrovnomasi (konvert)

> 2026-11-23, foydalanuvchi talabi: roʻyxatdan oʻtgandan keyin konvert uchib keladi, ekran markazida
> kattalashib ochiladi, ichidan savollar chiqadi. Javoblar saqlanadi; muallifga yuborish — keyingi masala.

## Hozir qanday ishlaydi
- **Qachon:** profil bor va soʻrovnoma javobsiz boʻlsa — har qanday sahifada (kirish sahifasidan tashqari).
  Roʻyxatdan oʻtgach darhol chiqadi. "Keyinroq" / Esc — faqat shu brauzer seansiga yopiladi, keyingi safar yana soʻraladi.
- **Ketma-ketlik (~2.3 s):** konvert burchakdan uchib keladi → markazda kattalashadi → qopqogʻi ochiladi →
  xat koʻtariladi → xat kartaga aylanadi → savollar bittadan (tepada 3 bekatli liniya — progress).
  Harakat oʻchirilgan boʻlsa (reduced-motion) — karta darhol.
- **Savollar va javob identifikatorlari** (`src/lib/survey.ts`):

| Savol | id | Javoblar (id) |
|---|---|---|
| Til oʻrganishda AI dan foydalanasizmi? | `aiUse` | `daily`, `weekly`, `rarely`, `never` |
| Qancha vaqtdan beri faol oʻrganyapsiz? | `duration` | `starting`, `lt6m`, `6to12m`, `1to3y`, `gt3y` |
| Oʻz darajangizni qanday baholaysiz? | `selfLevel` | `a1`, `a2`, `b1`, `b2`, `c1`, `unsure` |

- **Saqlash:** `localStorage` → `xarita:user:v1` → `survey: { version, answers, answeredAt }` (profil bilan birga,
  zaxira faylga ham tushadi). `selfLevel` profil darajasiga ham yoziladi (`unsure` → daraja nomaʼlum, A1 dan).
- **Kabinet:** "Tanishuv javoblari" boʻlimi — javoblar koʻrinadi, "Javoblarni oʻzgartirish" soʻrovnomani qayta ochadi.

## Keyingi qadam: javoblarni muallifga yuborish (tanlash kerak)
Server yoʻq, shuning uchun variantlar:

| Variant | Qanday | Afzallik | Kamchilik |
|---|---|---|---|
| **A. Telegram bot** | Kichik server funksiyasi (masalan, Vercel/Cloudflare) javobni botga yuboradi, bot sizga xabar yozadi | Darhol telefoningizga keladi | Bot tokeni serverda saqlanishi kerak (brauzerda emas) |
| **B. Google Forms / Sheets** | Javoblar formaga yuboriladi, jadvalda yigʻiladi | Bepul, jadval tayyor, statistikasi bor | Shaxsiy maʼlumot Google’da |
| **C. Oʻz API + maʼlumotlar bazasi** | 5-bosqich (haqiqiy hisob) bilan birga | Toʻliq nazorat, keyin tahlil | Eng koʻp ish |

Tavsiya: **A yoki B** hozir, **C** — 5-bosqichda. Har holda: yuborishdan oldin foydalanuvchiga
"javoblaringiz muallifga anonim yuboriladi" degan ogohlantirish qoʻshish (ism yuborilmaydi yoki ixtiyoriy).
Kod tayyorlangan joy: `userActions.saveSurvey` (user-store) — yuborishni shu yerdan chaqirish kifoya.
