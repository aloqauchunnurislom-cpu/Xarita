# XARITA — Telegram eslatma boti

> 2026-11-24. Foydalanuvchi: "Saytga oʻz Telegram botimizni ulaymiz. Bot hozircha bildirishnoma yuboradi:
> saytda qaysi vazifa chala boʻlsa, foydalanuvchi belgilagan vaqtda eslatadi."
> Qarorlar: bot — **alohida server** (Python yoki Node, VPS); eslatma — **vaqt + hafta kunlari**; bot hali yaratilmagan.
> Sayt qismi tayyor (pastda). Bu hujjat — bot serverini yozish uchun toʻliq shartnoma.

## 1. Umumiy sxema

```
 Brauzer (sayt, statik)                    Bot serveri (VPS)                      Telegram
 ───────────────────────                   ──────────────────                     ────────
 1. Kabinet → "Botni ulash"
    sayt maxfiy kod yaratadi (32 belgi) ──► t.me/<bot>?start=<kod> ─────────────► /start <kod>
                                           2. chat_id ↔ hash(kod) saqlanadi  ◄─── (webhook)
 3. GET /v1/link  (Bearer <kod>)  ───────► 200 {chatName}   → "Ulangan"
 4. PUT /v1/reminder  (sozlama + natija) ► saqlanadi (har oʻzgarishda, 1.5 s kechikish bilan)
                                           5. Har daqiqa: vaqti kelganlar → xabar ────► "Bugungi bekat: …"
```

- Saytda **server yoʻq**: brauzer bot serverining HTTP API’siga toʻgʻridan-toʻgʻri murojaat qiladi (CORS).
- **Yagona kalit — ulash kodi** (brauzer `localStorage`’da, zaxira faylga kirmaydi). Bot tokeni hech qachon brauzerga chiqmaydi.
- "Chala vazifa" = har fan uchun **keyingi oʻrganilmagan mavzu** (`nextStep()` — xarita va kabinetdagi "Keyingi bekat" bilan bir xil).

## 2. Botni yaratish (BotFather) — siz qilasiz

1. Telegramda **@BotFather** → `/newbot`.
2. Nomi: `XARITA eslatmalar` (koʻrinadigan nom). Username: masalan `xarita_eslatma_bot` (oxiri `bot` bilan tugashi shart).
3. BotFather **token** beradi (`123456:ABC…`). Uni **faqat bot serverining** `.env` fayliga yozing.
   Saytga, `NEXT_PUBLIC_*` ga, git’ga, chatga — **hech qachon**. Token oshkor boʻlsa: BotFather → `/revoke`.
4. Qoʻshimcha sozlash (ixtiyoriy):
   - `/setdescription` — "XARITA saytida tanlagan vaqtingizda keyingi mavzuni eslatadi."
   - `/setabouttext`, `/setuserpic` (logotip: `src/app/icon.svg` dan PNG).
   - `/setcommands`:
     ```
     start - Botni ishga tushirish
     holat - Eslatma sozlamalari va keyingi mavzu
     toxtat - Eslatmalarni toʻxtatish
     yordam - Yordam
     ```
5. Saytga ulash (`.env.local` yoki hosting sozlamalari, `.env.example` ga qarang):
   ```
   NEXT_PUBLIC_TELEGRAM_BOT=xarita_eslatma_bot
   NEXT_PUBLIC_BOT_API_URL=https://bot.xarita.uz
   ```
   Ikkalasi boʻlmasa, kabinetdagi karta "Bot tez orada ulanadi" deydi va hech narsa yuborilmaydi.

## 3. HTTP API (sayt ↔ bot serveri)

Hammasi `https://<bot server>/v1/…`, sarlavha: `Authorization: Bearer <kod>`.
Kod formati: `^[A-Za-z0-9_-]{16,64}$` (sayt 32 belgili yaratadi). Serverda koddan **SHA-256 hash** saqlanadi.

| Soʻrov | Javob | Maʼnosi |
|---|---|---|
| `GET /v1/link` | `200 {"chatName": "Ali"}` · `404` | Shu kod bilan /start bosilganmi? (sayt "Start"ni kutayotganda har 3 s soʻraydi, ~3 daqiqa) |
| `PUT /v1/reminder` (JSON, pastda) | `204` · `404` | Sozlama + natija xulosasini **toʻliq almashtiradi**. `404` → sayt ulanishni bekor qiladi va yangi kod yaratadi |
| `POST /v1/test` | `204` · `404` | Hozir sinov xabarini yuborish |
| `DELETE /v1/link` | `204` · `404` | Ulanishni oʻchirish (sayt: "Botni uzish", "Chiqish") |

`404` — "bunday ulanish yoʻq" (kod notoʻgʻri yoki bot toʻxtatilgan). Boshqa xatolar — `4xx/5xx`, sayt "Bot bilan bogʻlanib boʻlmadi" deydi.

### `PUT /v1/reminder` tanasi (`BotSnapshot` v2, `src/lib/bot-api.ts`)
```json
{
  "v": 2,
  "settings": { "enabled": true, "time": "20:00", "days": [1, 2, 3, 4, 5], "tz": "Asia/Tashkent" },
  "subjects": [ { "id": "english", "learned": 1, "total": 11, "next": "a1-present-continuous" } ],
  "lastLearnedAt": "2026-11-21T10:00:00.000Z",
  "streak": 3,
  "lang": "uz"
}
```
- **Faqat id’lar, erkin matn yoʻq.** Mavzu nomi, daraja kodi va havolani bot **saytning ochiq katalogidan** oladi:
  `GET <SITE_URL>/bot-catalog.json` → `{v, site, subjects:[{id,title,levels:[{id,code,topics:[{id,title,url}]}]}]}`
  (statik, har deploy’da yangilanadi; bot uni ~1 soatda bir qayta yuklaydi). Katalogda yoʻq `id` → `next` eʼtiborsiz.
  Sabab: brauzer maʼlumotini istalgan odam oʻzgartira oladi — matn va havola qabul qilinsa, bot bizning nomimizdan
  fishing xabar yuborish quroliga aylanadi.
- `days`: ISO hafta kunlari, 1 = dushanba … 7 = yakshanba. `time`: `HH:MM`, 24 soat, **foydalanuvchining** mahalliy vaqti (`tz`).
- `v` notanish boʻlsa → `422`. Ism, email yuborilmaydi.

### 3.1 Ulashni tasdiqlash (fishingga qarshi — majburiy)
Hujum: yomon niyatli odam oʻz kodi bilan `t.me/<bot>?start=<kod>` havolasini boshqaga yuboradi; u "Start" bossa,
uning Telegram’i hujumchining kodiga bogʻlanib qoladi (admin kirishida — hujumchi admin sessiyasini oladi).
Shuning uchun `/start <kod>` va `/start admin_<kod>` darhol bogʻlamaydi:
1. Bot **tasdiq kodi**ni hisoblaydi: `SHA-256(kod)` ning birinchi 3 bayti, hex, katta harf, `XXXX-XX` (`confirmCode()` — `src/lib/reminders.ts`).
   Sayt ham aynan shu kodni koʻrsatadi.
2. Bot xabari: "XARITA saytida eslatmalarni ulash soʻraldi. Tasdiq kodi: **AB12-CD** — saytdagi kod bilan bir xilmi?
   Siz boshlamagan boʻlsangiz, rad eting." + inline tugmalar **[Tasdiqlash] [Rad etish]**.
3. Faqat "Tasdiqlash" bosilgach `links` yoziladi / admin kodi tasdiqlanadi. Tasdiqlanmagan kod 5 daqiqada oʻchadi.
4. Admin: har yangi sessiya haqida barcha adminlarga xabar ("Yangi admin kirishi: …, vaqt"). `/sessiyalar` — roʻyxat va bekor qilish.

### Tekshirish (server tomonda majburiy)
- Tana ≤ 16 KB; `v === 1`; `time` — regex `^([01]\d|2[0-3]):[0-5]\d$`; `days` ⊂ 1…7; `tz` — haqiqiy IANA zona.
- `subjects` ≤ 20; `id`/`next` — slug (`^[a-z0-9][a-z0-9-]{0,63}$`) va katalogda boʻlishi shart; `learned/total` — 0…1000 butun son;
  `lastLearnedAt` — ISO sana (kelajakda emas); `streak` 0…10000.
- CORS: `Access-Control-Allow-Origin` — faqat sayt manzili (va dev’da `http://localhost:3000`);
  `Allow-Methods: GET, PUT, POST, DELETE, OPTIONS`; `Allow-Headers: Authorization, Content-Type`; `Max-Age: 86400`.
- Cheklov (rate limit): IP boʻyicha ~60 soʻrov/daqiqa; `POST /v1/test` — kod boʻyicha 1 marta / 30 s.
- Loglarda kodni yozmang (faqat hashning boshi).

## 4. Bot xatti-harakati

### Buyruqlar
- `/start <kod>` — kod formati toʻgʻri boʻlsa: `links` ga `{code_hash, chat_id, chat_name (first_name), created_at}` yozadi
  (shu chat’ning eski ulanishi boʻlsa — almashtiradi). Javob:
  > Salom, {ism}! 🚉 XARITA eslatmalari ulandi. Endi saytga qayting — vaqt va kunlarni oʻsha yerda tanlaysiz.
- `/start` (kodsiz) — "Eslatmalarni yoqish uchun saytda Kabinet → Telegram eslatmalar → «Telegram botni ulash» ni bosing." + sayt havolasi.
- `/holat` — vaqt, kunlar, keyingi mavzu, natija (`learned/total`).
- `/toxtat` — `enabled = false` (sayt keyingi sinxronda buni qayta yozishi mumkin — shuning uchun javobda "Saytda ham oʻchiring" deyiladi;
  yoki ulanishni oʻchirish: keyingi `PUT` → `404` → sayt "uzilgan" holatga oʻtadi).
- Foydalanuvchi botni bloklasa (`403 Forbidden: bot was blocked by the user`) — ulanishni oʻchiring.

### Rejalashtiruvchi (har daqiqa)
Har ulanish uchun, `settings.enabled` boʻlsa:
1. `now` ni `tz` boʻyicha hisoblang → bugungi sana `D`, hafta kuni `W`, vaqt `HH:MM`.
2. Shartlar: `W ∈ days` · `HH:MM ≥ time` · `last_sent_date ≠ D` (bir kunda bir marta; server qayta ishga tushsa ham kechikib yuboradi,
   lekin `time` dan 3 soatdan ortiq oʻtgan boʻlsa — oʻtkazib yuboring).
3. `lastLearnedAt` sanasi (`tz` da) `= D` boʻlsa — **yubormang** (bugun oʻqigan).
4. `next` i bor fan yoʻq boʻlsa — yubormang (hammasi tugagan).
5. Yuboring, `last_sent_date = D`.

### Xabar (oʻzbekcha, HTML parse mode — **har bir qiymat `html.escape()` dan oʻtadi**, katalogdan kelsa ham)
```
🚉 <b>Keyingi bekat: Present Continuous</b>
Ingliz tili · A1 — 11 ta mavzudan 1 tasi oʻrganildi.          ← nom/kod/url — katalogdan
🔥 3 kun ketma-ket — zanjirni uzmang!        ← faqat streak > 0 boʻlsa

[ Mavzuni ochish → ]                          ← inline tugma, url = next.url
```
Sinov xabari: xuddi shu, boshida "🔔 Sinov xabari".

## 5. Saqlash (minimal)
```
links(code_hash PK, chat_id UNIQUE, chat_name, created_at,
      snapshot JSON NULL, last_sent_date TEXT NULL, updated_at)
admin_codes(code_hash PK, state, chat_id, expires_at)      -- 5 daqiqa
admin_sessions(token_hash PK, chat_id, name, expires_at)   -- 12 soat
surveys(id PK, answers JSON, updated_at)
send_log(at, kind, chat_id, ok, error)                     -- 30 kun saqlanadi
```
SQLite yetarli (bitta VPS). Bot webhook rejimida (`setWebhook` + `secret_token` sarlavhasi tekshiriladi) yoki long polling.

## 6. Tavsiya etilgan stek
- **Python:** aiogram 3 (bot) + aiohttp (HTTP API, aiogram bilan bitta jarayonda) + APScheduler yoki oddiy `asyncio` sikl + SQLite (aiosqlite).
- **Node:** grammY + Hono/Fastify + node-cron + better-sqlite3.
- Server `.env`: `BOT_TOKEN`, `ADMIN_IDS`, `SITE_URL`, `ALLOWED_ORIGINS`, `DB_PATH`, `PORT`, `WEBHOOK_SECRET`.
- HTTPS majburiy (brauzer `https` saytdan `http` API’ga soʻrov yubormaydi): Caddy yoki nginx + Let’s Encrypt, masalan `bot.xarita.uz`.

## 7. Sayt qismi (bajarildi)
- `src/lib/reminders.ts` — sozlama turi, standart qiymatlar (20:00, har kuni), kod yaratish, tozalash (sanitize).
- `src/lib/bot-api.ts` — `botConfigured`, `botStartLink()`, `botApi.status / sync / test / unlink`, `BotSnapshot` turi.
- `src/lib/user-store.ts` — `reminders` maydoni, `userActions.setReminders()`; chiqishda oʻchadi; zaxira faylga kirmaydi.
- `src/components/user/ReminderCard.tsx` — kabinetdagi karta: vaqt, kunlar, ulash ("Start"ni kutish), yoqish/oʻchirish, sinov, uzish.
- `src/components/user/BotSync.tsx` — root layout’da: ulangan boʻlsa sozlama yoki natija oʻzgarganda `PUT /v1/reminder`.
- Mock server bilan tekshirildi (2026-11-24): ulash → sinxron (vaqt 07:30, Du–Ju) → sinov → uzish — konsol xatosiz.

## 8. Admin API (admin panel `/admin` uchun)

### 8.1 Kirish — Telegram orqali (parolsiz)
1. Panel bir martalik kod yaratadi (32 belgi) va `t.me/<bot>?start=admin_<kod>` ni ochadi.
2. Bot `/start admin_<kod>` ni oladi: **`chat_id` ∈ `ADMIN_IDS`** (server `.env`, vergul bilan ajratilgan Telegram ID’lar) boʻlsa —
   kodni "tasdiqlangan" deb saqlaydi (TTL 5 daqiqa, bir martalik), aks holda "rad etilgan" + javob: "Ruxsat yoʻq".
3. Panel har 2.5 s `POST /v1/admin/session {"code"}` soʻraydi:
   `200 {"token","name","expiresAt"}` (kod oʻchiriladi) · `404` hali kutilmoqda · `403` admin emas.
4. Token: 32 bayt tasodifiy, serverda **hash** saqlanadi, muddati **12 soat**, brauzerda `sessionStorage` (tab yopilsa yoʻqoladi).
   Barcha admin soʻrovlari: `Authorization: Bearer <token>`; muddati oʻtgan/notoʻgʻri → `401` (panel chiqib ketadi).
- Login kodlari: IP boʻyicha cheklov (masalan 10 / daqiqa), kod formati `^[A-Za-z0-9_-]{16,64}$`.
- Admin harakatlari (login, eʼlon) — server jurnaliga (kim, qachon, nechta qabul qiluvchi).

### 8.2 Soʻrovlar
| Soʻrov | Javob |
|---|---|
| `GET /v1/admin/me` | `{"name"}` |
| `POST /v1/admin/logout` | `204` — tokenni bekor qiladi |
| `GET /v1/admin/stats` | `AdminStats` (`src/lib/admin-api.ts`): `users{linked,enabled,active7d,finished}`, `sent{today,week,failedWeek}`, `survey{total,answers{savol:{javob:son}}}`, `progress{fan:{daraja kodi yoki "done": son}}`, `hours{"HH": son}` |
| `GET /v1/admin/users?cursor=` | `{"users": AdminUser[], "next": cursor\|null}` — 50 tadan; `id` — qisqa ichki id (**chat_id ham, ulash kodi ham emas**) |
| `GET /v1/admin/log?limit=50` | `{"entries": [{at, kind: reminder\|test\|broadcast, chatName, ok, error?}]}` |
| `POST /v1/admin/broadcast {"text","audience","dryRun"}` | `{"recipients"}`; `audience`: `all` · `enabled` · `inactive7d`; `dryRun: true` faqat sanaydi |

Eʼlon: matn ≤ 3500 belgi, **oddiy matn** sifatida yuboriladi (parse_mode yoʻq — HTML/Markdown inʼeksiyasi boʻlmaydi);
navbat orqali, Telegram cheklovi (~25 xabar/s) hisobga olinadi; bir vaqtda bitta eʼlon; 403 (bloklagan) → ulanish oʻchiriladi.

### 8.3 Soʻrovnoma (ochiq, anonim)
`POST /v1/survey {"v":1,"id","answers":{"aiUse","duration","selfLevel"}}` → `204`.
`id` — brauzerning tasodifiy id’si (takroriy javob eskisini almashtiradi). Javob id’lari faqat `src/lib/survey.ts` dagi roʻyxatdan;
boshqasi → `422`. IP boʻyicha cheklov. Ism yoki boshqa shaxsiy maʼlumot yoʻq.

## 9. Bot serveri xavfsizligi — majburiy roʻyxat (2026-11-24 audit)
Sayt tomoni tekshirildi (§10). Botning oʻzi yozilganda **har bir band** bajarilishi kerak:

**Sirlar**
- [ ] `BOT_TOKEN` faqat server `.env` da (fayl huquqi `600`, git’da emas); loglarga chiqmaydi. Oshkor boʻlsa — `/revoke`.
- [ ] Webhook: `setWebhook(..., secret_token=WEBHOOK_SECRET)`; har soʻrovda `X-Telegram-Bot-Api-Secret-Token` **doimiy vaqtli** solishtiriladi.
- [ ] Ulash kodlari, admin login kodlari va sessiya tokenlari DB’da faqat **SHA-256 hash** koʻrinishida; solishtirish `hmac.compare_digest`.

**Kirish va avtorizatsiya**
- [ ] §3.1 tasdiqlash tugmalari + tasdiq kodi (ulash va admin kirish uchun).
- [ ] Admin = `ADMIN_IDS` dagi `chat_id` (raqam), username emas (username oʻzgaradi). Har admin soʻrovida token muddati tekshiriladi.
- [ ] Admin tokeni 12 soat, logout’da va `/sessiyalar` orqali bekor qilinadi; yangi sessiya haqida xabar.

**Kiruvchi maʼlumot**
- [ ] Har endpoint: tana ≤ 16 KB, qatʼiy sxema (notanish maydon → `422`), turlar va diapazonlar (§3).
- [ ] Hech qanday matn yoki URL brauzerdan olinmaydi — faqat katalog (§3). Soʻrovnoma javoblari faqat ruxsat etilgan id’lar.
- [ ] SQL — faqat parametrlangan soʻrovlar. `tz` — `zoneinfo.ZoneInfo()` bilan tekshiriladi.
- [ ] Bot buyruqlari: `/start` parametri regex bilan tekshiriladi; boshqa matnlar eʼtiborsiz yoki yordam xabari.

**Chiquvchi xabarlar**
- [ ] HTML parse mode’da barcha qiymatlar escape qilinadi; eʼlonlar (broadcast) — parse mode **yoʻq**, oddiy matn.
- [ ] Inline tugma URL’lari faqat katalogdagi `url` (= `SITE_URL` bilan boshlanadi).

**Suiiste’mol va DoS (shu jumladan AI bilan avtomatlashtirilgan hujumlar)**
- [ ] Rate limit: IP boʻyicha (masalan 60/daq umumiy, `/v1/admin/session` va `/v1/survey` 10/daq), kod boʻyicha (`/v1/test` 1/30 s),
      Telegram chat boʻyicha (/start 5/daq). Kodlar 32 belgili tasodifiy — taxmin qilish (brute force) amalda imkonsiz, lekin limit baribir kerak.
- [ ] CORS: faqat `SITE_URL` (dev’da `http://localhost:3000`); `credentials` ishlatilmaydi (cookie yoʻq → CSRF yoʻq).
- [ ] Soʻrovnoma: bir id — bitta yozuv; IP boʻyicha kunlik limit; statistikada "shubhali portlash" ogohlantirishi.
- [ ] Eʼlon: bir vaqtda bitta, navbat, Telegram limitlari; 403 → ulanishni oʻchirish.

**Infratuzilma**
- [ ] HTTPS (Caddy / nginx + Let’s Encrypt), HSTS; faqat 443 ochiq (firewall), SSH — kalit bilan, parol oʻchirilgan.
- [ ] Jarayon root’dan emas, alohida foydalanuvchi; DB fayli `600`; kunlik shifrlangan zaxira.
- [ ] Bogʻliqliklar versiyasi qotirilgan (`requirements.txt` hash bilan yoki `package-lock.json`), `pip-audit` / `npm audit`.
- [ ] Loglar: kod/token/chat matni yozilmaydi; `send_log` 30 kundan keyin oʻchiriladi.

## 10. Sayt tomoni xavfsizlik auditi (2026-11-24)
Natija va tuzatishlar — `docs/xavfsizlik-audit.md`.

## 11. Keyingi qadamlar
- [ ] BotFather’da bot yaratish (siz) → username’ni ayting
- [ ] Bot serverini yozish (Python yoki Node — tanlang) va VPS’ga joylash, `bot.<domen>` HTTPS
- [ ] Saytga `NEXT_PUBLIC_TELEGRAM_BOT`, `NEXT_PUBLIC_BOT_API_URL`
- [ ] Haqiqiy botda toʻliq sinov (ulash, vaqtida eslatma, bloklash)
- [ ] Bot serverida admin API (§8) va `ADMIN_IDS` (Telegram ID’ingiz: @userinfobot dan bilib olasiz)
