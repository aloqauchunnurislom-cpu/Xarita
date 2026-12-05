import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 4 — Foydalanuvchilar va ruxsatlar (4-bob): LX-16 … LX-20. Written from the defender's side: audit and hardening. */
export const ruxsat: Record<string, StationLesson> = {
  // ── LX-16 Foydalanuvchi turlari, passwd, shadow ──
  "LX-16": techLesson({
    intro: "Kiberxavfsizlikda eng katta zaiflik — haddan tashqari koʻp berilgan huquq. Bu bob foydalanuvchilar, guruhlar va ruxsatlar haqida; boshlanishi — yadro odamlarni qanday taniydi.",
    rules: [
      rule(
        "Uch toifa hisob",
        "Root, service, regular",
        "Linux boshidan koʻp foydalanuvchili tizim. Yadro ismlarni tanimaydi — u har bir foydalanuvchini raqam bilan taniydi: [UID] (User ID) va [GID] (Group ID).",
        {
          table: tbl(
            ["Toifa", "UID", "Vazifasi"],
            [
              ["root", "0", "tizimning mutlaq egasi: yadro uning uchun ruxsat tekshiruvini chetlab oʻtadi"],
              ["xizmat hisoblari", "1–999", "www-data, postgres, sshd — xizmatlar cheklangan huquqda ishlashi uchun"],
              ["oddiy foydalanuvchilar", "1000 va yuqori", "real odamlar; faqat oʻz /home katalogi va ruxsat berilgan fayllar"],
            ],
            1,
          ),
          tip: "Xizmat hisoblariga interaktiv qobiq berilmaydi: /usr/sbin/nologin yoki /bin/false yoziladi — bu hisob bilan oddiy usulda tizimga kirib boʻlmaydi.",
        },
      ),
      rule(
        "/etc/passwd — 7 ustun",
        "User database",
        "Har satr — bitta foydalanuvchi, maydonlar «:» bilan ajratilgan. Bu faylni hamma oʻqiy oladi (rw-r--r--), chunki koʻp dasturlarga UID ↔ ism kerak.",
        {
          formulas: [cmd("nurislom:x:1001:1001:Nurislom Kiberxavfsizlik:/home/nurislom:/bin/zsh")],
          table: tbl(
            ["№", "Maydon", "Misol"],
            [
              ["1", "foydalanuvchi nomi", "nurislom"],
              ["2", "parol koʻrsatkichi: x = xesh /etc/shadow da", "x"],
              ["3", "UID", "1001"],
              ["4", "asosiy guruh GID", "1001"],
              ["5", "GECOS izoh (toʻliq ism)", "Nurislom Kiberxavfsizlik"],
              ["6", "uy katalogi", "/home/nurislom"],
              ["7", "kirish qobigʻi", "/bin/zsh"],
            ],
            1,
          ),
        },
      ),
      rule(
        "/etc/shadow va /etc/group",
        "Password hashes, groups",
        "Tarixda xeshlar /etc/passwd da turardi — hamma oʻqiy olgani uchun xavfli edi. Shu sababli ular faqat root oʻqiy oladigan [/etc/shadow] ga koʻchirildi (9 ta maydon).\nXesh boshidagi belgi algoritmni aytadi: [$6$] — SHA-512, [$y$] — yescrypt. «!» yoki «*» — hisob bloklangan. Keyingi maydonlar: oxirgi oʻzgartirilgan kun (1970-01-01 dan), minimal va maksimal kun, ogohlantirish, nofaol davr, tugash sanasi.\n[/etc/group] — 4 maydon: guruh nomi : x : GID : aʼzolar.",
        {
          formulas: [cmd("nurislom:$y$j9T$…:19668:0:99999:7:::", "/etc/shadow satri"), cmd("sudo:x:27:nurislom,ixlosbek", "/etc/group: sudo guruhi aʼzolari")],
          warn: "/etc/shadow ning ruxsati 640 (root:shadow) yoki undan qatʼiyroq boʻlishi shart. Uni hamma oʻqiy olsa — bu jiddiy hodisa.",
        },
      ),
    ],
    examples: [
      group("read", "Satrni oʻqish", [
        wx("«www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin» — bu qanday hisob?", "Xizmat hisobi (UID 33), veb-server uchun; qobigʻi nologin — interaktiv kirish yoʻq", "UID 1–999 oraligʻida.", "Uy katalogi — /var/www."),
        wx("/etc/shadow da «ali:!$6$…» — nima bildiradi?", "ali hisobining paroli bloklangan, algoritm SHA-512", "Xesh oldidagi «!» — bloklash belgisi (passwd -l yoki usermod -L)."),
      ]),
      group("audit", "Audit", [
        wx("UID si 0 boʻlgan barcha hisoblar", "awk -F ':' '$3 == 0 {print $1}' /etc/passwd", "Toʻgʻri tizimda faqat «root» chiqishi kerak.", "Boshqa nom chiqsa — kimdir oʻziga root huquqli yashirin hisob qoʻshgan: darhol tekshiring."),
        wx("Haqiqiy kirish qobigʻi bor foydalanuvchilar", "grep -vE 'nologin|false$' /etc/passwd", "Roʻyxatda notanish yoki ishlatilmayotgan hisob boʻlmasligi kerak."),
      ]),
    ],
    quiz: [
      q("root ning UID si:", ["0", "1", "1000", "999"], 0, "UID 0 — super-foydalanuvchi."),
      q("Oddiy foydalanuvchilar UID si odatda:", ["1000 va yuqori", "0", "1–999", "65534"], 0, "1–999 — xizmat hisoblari."),
      q("Parol xeshlari saqlanadigan fayl:", ["/etc/shadow", "/etc/passwd", "/etc/group", "/etc/hash"], 0, "Faqat root oʻqiy oladi."),
      q("/etc/passwd dagi 2-maydondagi x nimani bildiradi?", ["Xesh /etc/shadow da", "Hisob bloklangan", "Parol yoʻq", "Root"], 0, "Haqiqiy xesh shadow faylida."),
      q("/etc/passwd da nechta maydon bor?", ["7", "9", "4", "5"], 0, "shadow — 9, group — 4."),
      q("/etc/passwd ning 7-maydoni:", ["Kirish qobigʻi", "Uy katalogi", "UID", "Izoh"], 0, "Masalan /bin/zsh yoki /usr/sbin/nologin."),
      q("Xeshning boshida $6$ boʻlsa, algoritm:", ["SHA-512", "MD5", "yescrypt", "bcrypt"], 0, "$y$ — yescrypt (yangi Debian/Kali)."),
      q("Xizmat hisobiga beriladigan qobiq:", ["/usr/sbin/nologin", "/bin/bash", "/bin/zsh", "/root"], 0, "Interaktiv kirishni yopadi."),
    ],
    qa: [
      qa("Nima uchun xizmat hisoblariga /usr/sbin/nologin qobigʻi beriladi?", "Bu hisoblar odamlar uchun emas, xizmatlar uchun. nologin interaktiv kirishni taqiqlaydi: xizmat buzilgan taqdirda ham uning hisobi orqali oddiy terminal sessiyasini ochib boʻlmaydi."),
      qa("Nima uchun parol xeshlari /etc/passwd dan /etc/shadow ga koʻchirildi?", "/etc/passwd ni barcha dasturlar oʻqishi kerak (rw-r--r--). Xeshlar u yerda boʻlsa, har qanday user ularni nusxalab olishi mumkin edi. /etc/shadow ni faqat root oʻqiydi."),
      qa("Linux yadrosi foydalanuvchini nima orqali taniydi?", "Ism orqali emas, UID (va guruhni GID) raqami orqali. Ismlar faqat inson uchun — ular /etc/passwd da raqamga bogʻlanadi."),
    ],
  }),

  // ── LX-17 Hisoblarni boshqarish ──
  "LX-17": techLesson({
    intro: "Ixlosbek yangi xodim Azamat uchun hisob ochishi, parol muddatini belgilashi va guruhlarga qoʻshishi kerak. Bu bekat — maʼmurning kundalik buyruqlari.",
    rules: [
      rule(
        "Yaratish va oʻchirish",
        "useradd, adduser, userdel",
        "[useradd] — pastki darajadagi bazaviy buyruq: hamma narsani bayroqlar bilan aytish kerak. Debian/Kalida [adduser] — interaktiv skript: uy katalogi va parolni savol-javob bilan oʻzi sozlaydi.",
        {
          formulas: [
            cmd("sudo useradd [-m] [-s /bin/bash] [-G sudo] azamat", "-m uy katalogi, -s qobiq, -G qoʻshimcha guruh"),
            cmd("sudo passwd azamat", "parol oʻrnatish"),
            cmd("sudo userdel [-r] vaqtinchalik_user", "-r uy katalogi va pochtasini ham oʻchiradi"),
          ],
        },
      ),
      rule(
        "usermod: oʻzgartirish va bloklash",
        "Modify, lock",
        "[usermod -aG guruh user] foydalanuvchini eski guruhlaridan chiqarmasdan yangi guruhga qoʻshadi. [-L] bloklaydi, [-U] ochadi, -s qobiqni, -l nomni, -d uy katalogini oʻzgartiradi.",
        {
          formulas: [cmd("sudo usermod -aG docker,wireshark azamat")],
          warn: "«usermod -G sudo azamat» (a siz) Azamatni BOSHQA barcha qoʻshimcha guruhlaridan chiqarib yuboradi — faqat sudo qoladi. Har doim -aG yozing.",
        },
      ),
      rule(
        "Parol siyosati: passwd va chage",
        "Password aging",
        "[passwd] parolni boshqaradi: -l bloklash, -u ochish, -d oʻchirish, -S holat. [chage] parolning yaroqlilik muddatini: -l jadvalni koʻrish, -M 90 har 90 kunda almashtirish, -W ogohlantirish kunlari, -E YYYY-MM-DD hisob tugash sanasi.",
        {
          formulas: [cmd("sudo chage -E 2026-12-31 -M 60 azamat"), cmd("sudo chage -l azamat", "natijani tekshirish")],
        },
      ),
      rule(
        "Guruhlar va kimligingiz",
        "groupadd, gpasswd, id, su, getent",
        "[groupadd] / groupdel guruh yaratadi va oʻchiradi; [gpasswd -a user guruh] qoʻshadi, -d chiqaradi. [id], whoami, groups — UID, GID va guruhlar. [su - user] boshqa foydalanuvchiga oʻtadi («-» uning muhitini va uy katalogini ham yuklaydi). [getent passwd user] — lokal fayldan tashqari LDAP / Active Directory dan ham oladi.",
        {
          formulas: [cmd("sudo groupadd pentest_team && sudo gpasswd -a nurislom pentest_team"), cmd("id nurislom", "uid=1001(nurislom) gid=1001(nurislom) groups=…,27(sudo)")],
          tip: "Guruh oʻzgarishi joriy sessiyada darhol koʻrinmaydi — foydalanuvchi qayta kirishi (yoki newgrp) kerak.",
        },
      ),
    ],
    examples: [
      group("new", "Yangi xodim", [
        wx("auditor1 hisobini uy katalogi va bash bilan yarating, sec_audit guruhiga qoʻshing.", "sudo groupadd sec_audit && sudo useradd -m -s /bin/bash -G sec_audit auditor1", "Avval guruh boʻlishi kerak, keyin -G uni ishlatadi."),
        wx("auditor1 hisobi 2026-12-31 da oʻchsin; tekshiring.", "sudo chage -E 2026-12-31 auditor1 && sudo chage -l auditor1", "chage -l natijasida «Account expires: Dec 31, 2026»."),
      ]),
      group("lock", "Ishdan ketgan xodim", [
        wx("Xodim ketdi, lekin fayllari kerak. Hisobni oʻchirmay toʻxtating.", "sudo usermod -L azamat && sudo chage -E 0 azamat", "-L parolni bloklaydi; chage -E 0 hisobni muddatidan oʻtgan qiladi — kalit bilan kirish ham yopiladi."),
        wx("Fayllar arxivlangach hisobni butunlay oʻchirish", "sudo userdel -r azamat", "-r /home/azamat ni ham oʻchiradi."),
      ]),
    ],
    quiz: [
      q("useradd da uy katalogini yaratadigan bayroq:", ["-m", "-d", "-h", "-u"], 0, "-m (make home)."),
      q("Eski guruhlarni saqlab, yangi guruhga qoʻshish:", ["usermod -aG", "usermod -G", "usermod -g", "groupadd -a"], 0, "a — append."),
      q("Hisobni bloklash:", ["usermod -L", "usermod -U", "userdel -L", "passwd -u"], 0, "-U — ochish."),
      q("userdel -r nima qiladi?", ["Hisob bilan uy katalogini ham oʻchiradi", "Faqat parolni oʻchiradi", "Root ni oʻchiradi", "Hisobni bloklaydi"], 0, "-r (remove home)."),
      q("Hisobning tugash sanasini belgilash:", ["chage -E", "chage -M", "passwd -E", "usermod -X"], 0, "-M — parolning maksimal yoshi."),
      q("Parolni har 90 kunda almashtirishga majburlash:", ["chage -M 90", "chage -E 90", "passwd -M 90", "chage -W 90"], 0, "-W — ogohlantirish kunlari."),
      q("Foydalanuvchining UID, GID va guruhlarini koʻrsatadi:", ["id", "who", "w", "last"], 0, "id nurislom."),
      q("Boshqa userga uning toʻliq muhiti bilan oʻtish:", ["su - ixlosbek", "su ixlosbek", "sudo ixlosbek", "login -e"], 0, "«-» muhit va uy katalogini yuklaydi."),
    ],
    qa: [
      qa("«usermod -G sudo azamat» bilan «usermod -aG sudo azamat» ning xavfli farqi nimada?", "-G yolgʻiz qoʻshimcha guruhlar roʻyxatini ALMASHTIRADI — Azamat docker, wireshark kabi boshqa guruhlardan chiqib ketadi. -aG esa eski guruhlarni saqlab, sudo ni qoʻshadi."),
      qa("useradd va adduser farqi?", "useradd — pastki darajadagi buyruq, hamma narsa bayroqlar bilan (-m, -s, -G). adduser — Debian/Kalidagi interaktiv skript: uy katalogini yaratadi, parol va maʼlumotlarni savol bilan soʻraydi."),
      qa("Ketgan xodimning hisobini nima uchun darhol oʻchirmay, avval bloklash maʼqul?", "Uning fayllari, cron vazifalari yoki xizmatlari kerak boʻlishi mumkin; avval usermod -L / chage -E 0 bilan kirishni yopib, maʼlumotni arxivlab, keyin userdel -r qilinadi."),
    ],
  }),

  // ── LX-18 sudo ──
  "LX-18": techLesson({
    intro: "Root parolini hamma maʼmurga tarqatish — katta xato: kim nima qilganini bilib boʻlmaydi, bitta xodim ketsa hamma serverda parol almashtiriladi. Yechim — sudo.",
    rules: [
      rule(
        "sudo nima beradi?",
        "Superuser do",
        "[sudo] bilan oddiy foydalanuvchi [oʻz paroli]ni kiritib, faqat oʻziga ruxsat berilgan buyruqlarni root nomidan bajaradi. Har bir amal [/var/log/auth.log] ga aniq foydalanuvchi nomi bilan yoziladi.\nQoidalar /etc/sudoers va /etc/sudoers.d/ da. Debian/Kalida [sudo] guruhi aʼzolari (Red Hat da wheel) toʻliq huquqqa ega.",
      ),
      rule(
        "/etc/sudoers qoidasi",
        "Rule anatomy",
        "Qoida: [kim] [qaysi xostda] = ([kimning nomidan] : [qaysi guruh]) [qaysi buyruqlar]. «%» bilan boshlansa — guruh.",
        {
          formulas: [
            cmd("root      ALL=(ALL:ALL) ALL", "root hamma joyda hammasini"),
            cmd("%sudo     ALL=(ALL:ALL) ALL", "sudo guruhi aʼzolari"),
            cmd("azamat    ALL=(root) /usr/bin/systemctl restart nginx", "faqat bitta aniq buyruq"),
          ],
          warn: "Eng kam huquq tamoyili: buyruqni toʻliq yoʻl va aniq argument bilan yozing. Matn muharrirlari, qobiqlar yoki interpretatorlarga sudo ruxsati amalda toʻliq root huquqiga teng — ularni bunday roʻyxatga qoʻshmang. NOPASSWD ni faqat zarur avtomatlashtirish uchun, tor buyruqqa bering.",
        },
      ),
      rule(
        "visudo va sudo -l",
        "Safe editing, audit",
        "/etc/sudoers ni hech qachon oddiy nano bilan tahrirlamang: bitta sintaksis xatosi tizimda hech kim sudo ishlata olmay qolishiga olib keladi. [sudo visudo] saqlashdan oldin sintaksisni tekshiradi.\n[sudo -l] — joriy foydalanuvchi qaysi buyruqlarni sudo bilan bajara olishini koʻrsatadi. Maʼmur har bir hisob uchun bu roʻyxatni vaqti-vaqti bilan tekshirib turadi.",
        {
          formulas: [cmd("sudo visudo"), cmd("sudo visudo -f /etc/sudoers.d/azamat", "alohida fayl — tartibli boshqaruv"), cmd("sudo -l -U azamat", "azamat nimalarga ruxsatli — audit")],
        },
      ),
    ],
    examples: [
      group("rule", "Qoida yozish", [
        wx("deploy foydalanuvchisiga faqat apache2 ni qayta yoqishga ruxsat bering.", "deploy ALL=(root) /usr/bin/systemctl restart apache2", "Toʻliq yoʻl va aniq argument — boshqa hech narsa ruxsat etilmaydi.", "sudo visudo -f /etc/sudoers.d/deploy bilan yozing."),
        wx("«%devops ALL=(ALL) ALL» nimani bildiradi?", "devops guruhining har bir aʼzosi hamma xostda istalgan buyruqni (parol bilan) bajaradi", "% — guruh belgisi.", "Bu keng huquq: guruh aʼzolari roʻyxatini nazorat qiling."),
      ]),
      group("audit", "Audit", [
        wx("Kim qachon sudo ishlatganini koʻrish", "sudo grep sudo /var/log/auth.log", "Har satrda foydalanuvchi, katalog va bajarilgan buyruq bor."),
        wx("Barcha sudoers qoidalarida NOPASSWD bormi?", "sudo grep -r NOPASSWD /etc/sudoers /etc/sudoers.d/", "Topilgan har bir qoida asoslanganmi — tekshiring."),
      ]),
    ],
    quiz: [
      q("sudo da qaysi parol soʻraladi?", ["Foydalanuvchining oʻz paroli", "root paroli", "Guruh paroli", "Hech qanday"], 0, "su esa nishon foydalanuvchining parolini soʻraydi."),
      q("sudo amallari qaysi jurnalga yoziladi?", ["/var/log/auth.log", "/var/log/kern.log", "/etc/sudoers", "/var/log/dpkg.log"], 0, "Kim, qachon, qaysi buyruq."),
      q("/etc/sudoers ni xavfsiz tahrirlash:", ["sudo visudo", "sudo nano /etc/sudoers", "sudo vim /etc/sudoers", "echo >> /etc/sudoers"], 0, "visudo sintaksisni tekshiradi."),
      q("Joriy user uchun sudo ruxsatlari roʻyxati:", ["sudo -l", "sudo -s", "sudo -i", "sudo -k"], 0, "list."),
      q("sudoers da «%» belgisi:", ["Guruh", "Izoh", "Barcha xostlar", "Parolsiz"], 0, "%sudo — sudo guruhi."),
      q("Debian/Kalida toʻliq sudo huquqli guruh:", ["sudo", "wheel", "admin", "root"], 0, "Red Hat oilasida — wheel."),
      q("Eng xavfsiz sudo qoidasi:", ["Aniq toʻliq yoʻlli bitta buyruq", "ALL", "NOPASSWD: ALL", "Qobiqqa ruxsat"], 0, "Eng kam huquq tamoyili."),
      q("Nega root parolini hamma maʼmurga berish yomon?", ["Kim nima qilgani nomaʼlum qoladi", "Parol uzun boʻladi", "sudo ishlamay qoladi", "Yadro bloklaydi"], 0, "sudo esa har amalni ism bilan qayd etadi."),
    ],
    qa: [
      qa("sudo ning root parolini tarqatishdan 2 ta afzalligi?", "1) Har bir amal auth.log ga aniq foydalanuvchi nomi bilan yoziladi — javobgarlik bor. 2) Xodim ketsa faqat uning hisobi bloklanadi, root paroli almashtirilmaydi; huquqni buyruq darajasida cheklash ham mumkin."),
      qa("Nima uchun /etc/sudoers ni visudo bilan tahrirlash shart?", "visudo saqlashdan oldin sintaksisni tekshiradi. Oddiy muharrirda qilingan xato tizimda sudo ni butunlay ishdan chiqarishi mumkin."),
      qa("Sudo qoidalarini audit qilishda nimalarga qaraysiz?", "ALL bilan keng berilgan huquqlar, NOPASSWD qoidalari, toʻliq yoʻlsiz buyruqlar, muharrir yoki qobiq kabi dasturlarga berilgan ruxsatlar, ishlatilmayotgan hisoblar."),
    ],
  }),

  // ── LX-19 rwx, chmod, chown, umask ──
  "LX-19": techLesson({
    intro: "Har bir fayl uchun uch toifa subyekt va uch xil huquq bor. Bu bekatda ruxsatlarni oʻqish, oʻzgartirish va yangi fayllar qanday ruxsat olishini oʻrganamiz.",
    rules: [
      rule(
        "u, g, o va rwx",
        "Permission triplets",
        "«ls -l» dagi 10 belgining birinchisi — tur (- fayl, d katalog, l havola, b, c). Qolgan 9 tasi uchta uchlik: [u] — egasi, [g] — guruh, [o] — boshqalar ([a] — hammasi).",
        {
          formulas: [cmd("-rwxr-x--- 1 ixlosbek devs 812 deploy.sh", "egasi: rwx, guruh: r-x, boshqalar: ---")],
          table: tbl(
            ["Belgi", "Son", "Fayl uchun", "Katalog uchun"],
            [
              ["r", "4", "mazmunni oʻqish", "ichidagi nomlarni koʻrish (ls)"],
              ["w", "2", "mazmunni oʻzgartirish", "ichida fayl yaratish, oʻchirish, nomini oʻzgartirish"],
              ["x", "1", "dastur sifatida ishga tushirish", "ichiga kirish (cd)"],
            ],
            0,
          ),
          warn: "Katalogga w berilsa, undagi faylni (hatto sizga tegishli boʻlmagan va oʻqib boʻlmaydigan faylni ham) oʻchirish mumkin — faylni oʻchirish katalog huquqi.",
        },
      ),
      rule(
        "chmod: ramziy va oktal",
        "Change mode",
        "Ramziy usul: [u+x] (qoʻshish), «g-w» (olib tashlash), [o=r] (aniq belgilash). Oktal usulda har uchlik raqamlari qoʻshiladi: rwx = 4+2+1 = 7, rw- = 6, r-x = 5, r-- = 4.",
        {
          formulas: [
            cmd("chmod u+x skript.sh", "egasiga bajarish huquqini qoʻshish"),
            cmd("chmod [750] deploy.sh", "egasi rwx, guruh r-x, boshqalar ---"),
            cmd("chmod 600 ~/.ssh/id_ed25519", "maxfiy kalit — faqat egasi oʻqiydi va yozadi"),
            cmd("chmod -R g-w /srv/data", "-R katalog ichidagilarga ham"),
          ],
        },
      ),
      rule(
        "chown, chgrp, stat",
        "Ownership",
        "[chown user:guruh fayl] egasi va guruhni oʻzgartiradi (faqat root). [chgrp] faqat guruhni. [stat] ruxsatlarni oktal koʻrinishda ham koʻrsatadi.",
        {
          formulas: [cmd("sudo chown -R www-data:www-data /var/www/html"), cmd("stat -c '%a %U %G %n' /etc/shadow", "640 root shadow /etc/shadow")],
        },
      ),
      rule(
        "umask",
        "Default permissions",
        "Yangi fayl va katalog ruxsatini [umask] belgilaydi. Bazaviy ruxsat: katalog — 0777, fayl — 0666 (yangi faylga x avtomatik berilmaydi). Hisob [bitli]: ruxsat = bazaviy AND NOT umask.",
        {
          table: tbl(
            ["umask", "Yangi katalog", "Yangi fayl"],
            [
              ["0022", "755 (rwxr-xr-x)", "644 (rw-r--r--)"],
              ["0027", "750 (rwxr-x---)", "640 (rw-r-----)"],
              ["0077", "700 (rwx------)", "600 (rw-------)"],
            ],
            0,
          ),
          tip: "0027 da oddiy ayirish xato beradi (6 − 7 manfiy). Bitli hisob: 0666 AND NOT 0027 = 0640.",
        },
      ),
    ],
    examples: [
      group("oct", "Oktal hisob", [
        wx("rw-r----- ni oktalda yozing", "640", "rw- = 4+2 = 6; r-- = 4; --- = 0."),
        wx("chmod 754 dan keyin ruxsat qanday koʻrinadi?", "rwxr-xr--", "7 = rwx, 5 = r-x, 4 = r--."),
      ]),
      group("fix", "Tuzatish", [
        wx("Skript «Permission denied» deyapti, lekin uni oʻqiy olasiz.", "chmod u+x skript.sh", "Bajarish uchun x biti kerak."),
        wx("Maxfiy kalit faylini hamma oʻqiy oladi (644). Tuzating.", "chmod 600 ~/.ssh/id_ed25519", "SSH bunday kalitni rad etadi va bu xavfli — faqat egasi."),
        wx("/srv da hamma yoza oladigan (777) fayllarni toping.", "find /srv -type f -perm -0002 2>/dev/null", "-perm -0002 — boshqalar uchun w biti bor."),
      ]),
    ],
    quiz: [
      q("rwx ning oktal qiymati:", ["7", "6", "5", "4"], 0, "4 + 2 + 1."),
      q("chmod 640 dan keyin guruh huquqi:", ["r--", "rw-", "r-x", "---"], 0, "6 — egasi rw-, 4 — guruh r--, 0 — boshqalar."),
      q("Katalog uchun x nimani bildiradi?", ["Ichiga kirish (cd)", "Ichidagini koʻrish", "Fayl yaratish", "Dastur ishga tushirish"], 0, "r — roʻyxat, w — yaratish/oʻchirish."),
      q("Katalogda fayl yaratish va oʻchirish uchun huquq:", ["w", "r", "x", "s"], 0, "Faylni oʻchirish — katalog huquqi."),
      q("Fayl egasini va guruhini oʻzgartirish:", ["chown", "chmod", "chgrp -u", "umask"], 0, "chown user:guruh."),
      q("umask 022 da yangi fayl ruxsati:", ["644", "755", "666", "600"], 0, "0666 AND NOT 0022."),
      q("Yangi fayllarga nima uchun x avtomatik berilmaydi?", ["Bazaviy ruxsat 666", "umask taqiqlaydi", "Yadro bloklaydi", "Beriladi"], 0, "Xavfsizlik uchun."),
      q("SSH maxfiy kaliti uchun toʻgʻri ruxsat:", ["600", "644", "755", "777"], 0, "Faqat egasi."),
    ],
    qa: [
      qa("Katalog uchun w va x ruxsatlari qanday maʼnoni anglatadi?", "w — katalog ichida fayl yaratish, oʻchirish va nomini oʻzgartirish; x — katalog ichiga kirish (cd) va undagi fayllarga murojaat qilish."),
      qa("chmod 750 deploy.sh ni tushuntiring.", "7 — egasi rwx (oʻqiydi, yozadi, ishga tushiradi), 5 — guruh r-x (oʻqiydi va ishga tushiradi), 0 — boshqalarda hech qanday huquq yoʻq."),
      qa("umask 0027 da yangi fayl va katalog qanday ruxsat oladi?", "Fayl: 0666 AND NOT 0027 = 0640 (rw-r-----). Katalog: 0777 AND NOT 0027 = 0750 (rwxr-x---)."),
    ],
  }),

  // ── LX-20 SUID, SGID, Sticky ──
  "LX-20": techLesson({
    intro: "Oddiy 9 bitdan tashqari yana uchta maxsus bit bor. Ular foydali muammolarni hal qiladi, lekin notoʻgʻri berilsa — tizimdagi eng xavfli sozlamalardan biri. Bu bekatda ularni tanish, audit qilish va himoyalashni oʻrganamiz.",
    rules: [
      rule(
        "Uch maxsus bit",
        "Special permission bits",
        "Ular toʻrt xonali oktal sonning birinchi xonasida yoziladi: 4000, 2000, 1000.",
        {
          table: tbl(
            ["Bit", "Qiymat va belgi", "Vazifasi"],
            [
              ["SUID", "4000, egasining x oʻrnida s: -rwsr-xr-x", "dastur kim ishga tushirishidan qatʼi nazar fayl EGASI huquqi bilan ishlaydi. Misol: /usr/bin/passwd — user oʻz parolini /etc/shadow ga yoza oladi"],
              ["SGID", "2000, guruhning x oʻrnida s: drwxrwsr-x", "katalogda: ichida yaratilgan har bir fayl katalog guruhini oladi — jamoaviy ish uchun"],
              ["Sticky", "1000, oxirgi x oʻrnida t: drwxrwxrwt", "umumiy katalogda (/tmp) faylni faqat uning egasi (yoki root) oʻchira oladi"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Nima uchun SUID xavfli?",
        "Least privilege",
        "SUID root dasturdagi har qanday kamchilik oddiy userga root huquqini berib qoʻyishi mumkin. Ayniqsa umumiy maqsadli dasturlarga (muharrirlar, interpretatorlar, fayl nusxalovchilar, arxivatorlar) SUID berish yoki ularni sudoers da parolsiz qoldirish — klassik notoʻgʻri sozlama. Bunday xavfli dasturlar ochiq katalogda (GTFOBins) jamlangan — himoyachilar ham undan oʻz tizimini tekshirish uchun foydalanadi.\nQoida: SUID faqat tizim taqdim etgan va zarur dasturlarda (passwd, su, sudo …) boʻlsin; roʻyxat [mazmuni maʼlum] va vaqti-vaqti bilan [solishtiriladigan] boʻlsin.",
        {
          formulas: [
            cmd("find / -perm -4000 -type f -exec ls -la {} \\; 2>/dev/null", "SUID fayllar roʻyxati — audit"),
            cmd("find / -perm -2000 -type f 2>/dev/null", "SGID fayllar"),
            cmd("sudo chmod u-s /usr/local/bin/keraksiz_dastur", "keraksiz SUID ni olib tashlash"),
          ],
          tip: "Toza tizimda roʻyxatni faylga saqlang va keyingi tekshiruvlarda diff bilan solishtiring — yangi paydo boʻlgan SUID fayl darhol koʻrinadi.",
        },
      ),
      rule(
        "Jamoaviy katalog: SGID + Sticky",
        "Shared directory",
        "developers guruhi uchun umumiy katalog: hamma yozadi, fayllar guruhga tegishli boʻladi (SGID), lekin hech kim birovning faylini oʻchira olmaydi (Sticky). 2 + 1 = 3 → [3770].",
        {
          formulas: [cmd("sudo mkdir /srv/shared_dev\nsudo chown root:developers /srv/shared_dev\nsudo chmod [3770] /srv/shared_dev"), cmd("ls -ld /srv/shared_dev", "drwxrws--T 2 root developers … — T: boshqalarda x yoʻq")],
          warn: "Katta S yoki T — maxsus bit bor, lekin ostidagi x yoʻq. Kichik s / t — ikkalasi ham bor.",
        },
      ),
    ],
    examples: [
      group("read", "Belgini oʻqish", [
        wx("«-rwsr-xr-x root root /usr/bin/passwd» — nima uchun s bor?", "SUID: passwd root huquqi bilan ishlaydi", "Oddiy user parolini almashtirganda /etc/shadow ga yozish kerak — buni faqat root qila oladi."),
        wx("«drwxrwxrwt /tmp» dagi t nimani bildiradi?", "Sticky Bit: har kim yozadi, lekin faqat oʻz faylini oʻchiradi", "Aks holda bir user boshqasining vaqtinchalik fayllarini oʻchira olardi."),
      ]),
      group("audit", "Audit va himoya", [
        wx("Hozirgi SUID roʻyxatini saqlang va ertaga solishtiring.", "find / -perm -4000 -type f 2>/dev/null | sort > suid_bugun.txt; diff suid_kecha.txt suid_bugun.txt", "sort — tartib bir xil boʻlsin.", "diff dagi «>» satrlari — yangi paydo boʻlgan SUID fayllar: ularni darhol tekshiring."),
        wx("/srv/audit_docs ga SGID va Sticky Bit oʻrnating.", "sudo chmod g+s,+t /srv/audit_docs", "Ramziy usulda: g+s — SGID, +t — Sticky."),
      ]),
    ],
    quiz: [
      q("SUID ning oktal qiymati:", ["4000", "2000", "1000", "7000"], 0, "SGID — 2000, Sticky — 1000."),
      q("SUID oʻrnatilgan dastur kimning huquqi bilan ishlaydi?", ["Fayl egasining", "Ishga tushirgan userning", "Guruhning", "Har doim root ning"], 0, "Egasi root boʻlsa — root huquqi bilan."),
      q("/tmp dagi t harfi:", ["Sticky Bit", "SUID", "SGID", "Vaqtinchalik fayl"], 0, "drwxrwxrwt."),
      q("Katalogdagi SGID nima qiladi?", ["Yangi fayllar katalog guruhini oladi", "Hamma root boʻladi", "Fayllar oʻchmaydi", "Katalog yashiriladi"], 0, "Jamoaviy ish uchun."),
      q("SUID fayllarni topish:", ["find / -perm -4000 -type f", "find / -perm -1000", "ls -s /", "grep suid /etc"], 0, "Audit buyrugʻi."),
      q("chmod 3770 qaysi maxsus bitlarni oʻrnatadi?", ["SGID va Sticky", "SUID va SGID", "Faqat SUID", "Uchala bit"], 0, "2 + 1 = 3."),
      q("Keraksiz SUID ni olib tashlash:", ["chmod u-s fayl", "chmod -t fayl", "chown -s fayl", "rm -s fayl"], 0, "u-s."),
      q("ls -l da katta S nimani bildiradi?", ["SUID/SGID bor, lekin x yoʻq", "Hajm katta", "Simvolik havola", "Soket"], 0, "Kichik s — ikkalasi ham bor."),
    ],
    qa: [
      qa("SUID, SGID va Sticky Bit qanday muammolarni hal qiladi?", "SUID — oddiy userga aniq bir vazifani yuqori huquq bilan bajarish (passwd bilan parol almashtirish). SGID — umumiy katalogda fayllar avtomatik jamoa guruhiga tegishli boʻladi. Sticky — hamma yoza oladigan katalogda hech kim birovning faylini oʻchira olmaydi."),
      qa("SUID auditini qanday tashkil qilasiz?", "Toza holatda find / -perm -4000 -type f roʻyxatini saqlash, keyin muntazam (masalan, cron bilan) yangi roʻyxat bilan diff qilish; roʻyxatda boʻlmasligi kerak boʻlgan har bir faylni tekshirib, keraksiz bitni chmod u-s bilan olib tashlash."),
      qa("Nima uchun umumiy maqsadli dasturlarga SUID berish xavfli?", "Muharrir, interpretator yoki fayl nusxalovchi istalgan faylni oʻqish-yozish yoki buyruq bajarish imkonini beradi; SUID root bilan bu imkoniyat oddiy userga root huquqida oʻtadi."),
    ],
  }),
};
