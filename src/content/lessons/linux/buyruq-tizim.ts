import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, sx, tbl, techLesson, wx } from "./build.ts";

/**
 * Command stations of lines 4–5 (user request 2026-12-06): LX-50 users and groups, LX-51 permissions, LX-52 processes,
 * LX-53 packages and archives, LX-54 disks, logs and cron. In formulas `\\[ \\]` = an optional part.
 */
export const buyruqTizim: Record<string, StationLesson> = {
  // ── LX-50 Buyruqlar: foydalanuvchilar va guruhlar ──
  "LX-50": techLesson({
    intro: "Hisob yaratish, guruhga qoʻshish, parol muddatini belgilash va boshqa foydalanuvchi nomidan ishlash — administratorning kundalik ishi. Bu bekatda shu buyruqlarning toʻliq shakli jamlangan.",
    rules: [
      rule(
        "useradd, usermod, userdel",
        "Managing accounts",
        "[useradd] — past darajali buyruq: -m yozilmasa uy katalogi yaratilmaydi, -s yozilmasa qobiq /bin/sh boʻlishi mumkin. [adduser] (Debian, Kali) xuddi shu ishni savol-javob bilan qiladi. [usermod -aG] mavjud guruhlarni saqlab, yangisini qoʻshadi.",
        {
          formulas: [
            sx("useradd \\[-m\\] \\[-s QOBIQ\\] \\[-G GURUH,...\\] \\[-c IZOH\\] \\[-e SANA\\] NOM"),
            sx("usermod \\[-aG GURUH,...\\] \\[-s QOBIQ\\] \\[-L | -U\\] \\[-l YANGI_NOM\\] NOM"),
            sx("userdel \\[-r\\] NOM"),
            cmd("sudo useradd -m -s /bin/bash -G docker -c 'Test hisobi' tester", "uy katalogi, Bash, docker guruhi, izoh"),
          ],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["-m", "uy katalogini /etc/skel dan yaratadi"],
              ["-s QOBIQ", "kirish qobigʻi (/bin/bash, /usr/sbin/nologin)"],
              ["-G GURUH,...", "qoʻshimcha guruhlar"],
              ["-a (usermod bilan)", "eski guruhlarga QOʻSHADI, almashtirmaydi"],
              ["-L / -U", "hisobni bloklash / ochish"],
              ["-e SANA", "hisob tugash sanasi (YYYY-MM-DD)"],
              ["userdel -r", "uy katalogi va pochtasi bilan oʻchirish"],
            ],
            0,
          ),
          warn: "-a siz «usermod -G docker ali» alini sudo va boshqa barcha guruhlardan chiqarib yuboradi — faqat docker qoladi.",
        },
      ),
      rule(
        "passwd va chage",
        "Passwords and ageing",
        "[passwd] argumentsiz oʻz parolingizni oʻzgartiradi; root boshqa foydalanuvchi nomini berishi mumkin. [chage] parol muddatlarini boshqaradi: [-l] — hozirgi sozlamalarni koʻrish.",
        {
          formulas: [
            sx("passwd \\[-l | -u | -e | -S\\] \\[NOM\\]"),
            sx("chage \\[-l\\] \\[-M MAKS_KUN\\] \\[-m MIN_KUN\\] \\[-W OGOHLANTIRISH\\] \\[-E SANA\\] NOM"),
            cmd("sudo chage -M 90 -W 7 ali", "parol 90 kunda eskiradi, 7 kun oldin ogohlantiriladi"),
            cmd("sudo passwd -e ali", "keyingi kirishda yangi parol soʻraladi"),
          ],
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["passwd -l / -u", "parolni bloklash / ochish"],
              ["passwd -S", "parol holati (P — bor, L — bloklangan)"],
              ["chage -l", "oxirgi oʻzgarish, muddat, tugash sanasi"],
              ["chage -E 0", "hisob muddatini darhol tugatish"],
            ],
            0,
          ),
        },
      ),
      rule(
        "groupadd, gpasswd, groups, id",
        "Groups",
        "Guruh yaratish — [groupadd], aʼzo qoʻshish va chiqarish — [gpasswd -a | -d]. [id] foydalanuvchining UID, asosiy guruhi va barcha guruhlarini, [groups] — faqat guruh nomlarini chiqaradi.",
        {
          formulas: [
            sx("groupadd \\[-g GID\\] GURUH"),
            sx("gpasswd -a|-d NOM GURUH"),
            sx("groups \\[NOM\\]"),
            sx("id \\[-u -g -G -n\\] \\[NOM\\]"),
            cmd("sudo gpasswd -d ali docker", "alini docker guruhidan chiqarish"),
          ],
          tip: "Yangi guruh joriy seansga taʼsir qilmaydi: foydalanuvchi chiqib qayta kirishi yoki «newgrp GURUH» buyrugʻini berishi kerak.",
        },
      ),
      rule(
        "su va sudo",
        "Acting as another user",
        "[su] boshqa foydalanuvchining PAROLINI soʻraydi va uning qobigʻini ochadi; «su -» uning muhitini ham yuklaydi. [sudo] esa SIZNING parolingizni soʻraydi va /etc/sudoers ruxsat bergan bitta buyruqni bajaradi — har biri jurnalga yoziladi.",
        {
          formulas: [
            sx("su \\[-\\] \\[NOM\\] \\[-c BUYRUQ\\]"),
            sx("sudo \\[-u NOM\\] \\[-i | -s\\] \\[-l\\] \\[-k\\] \\[BUYRUQ\\]"),
            cmd("sudo -u postgres psql", "postgres foydalanuvchisi nomidan"),
            cmd("sudo -l", "menga qaysi buyruqlar ruxsat etilgan?"),
          ],
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["sudo -i", "root ning kirish qobigʻi (muhiti bilan)"],
              ["sudo -s", "root qobigʻi, joriy muhitda"],
              ["sudo -k", "saqlangan ruxsatni bekor qilish — keyingi safar parol soʻraladi"],
              ["su - NOM", "NOM boʻlib toʻliq kirish"],
            ],
            0,
          ),
        },
      ),
    ],
    examples: [
      group("acc", "Hisoblar", [
        wx("Faqat SFTP uchun, terminalga kira olmaydigan «backup» hisobini yarating.", "sudo useradd -m -s /usr/sbin/nologin backup", "nologin qobigʻi interaktiv kirishni rad etadi."),
        wx("Ishdan ketgan xodim hisobini oʻchirmay toʻxtating.", "sudo usermod -L -e 1 olim", "-L parolni bloklaydi, -e 1 hisob muddatini oʻtgan sanaga qoʻyadi (kalit bilan kirish ham yopiladi)."),
        wx("Alini sudo guruhiga qoʻshing va tekshiring.", "sudo usermod -aG sudo ali && id ali", "-a boʻlmasa eski guruhlar yoʻqoladi."),
      ]),
      group("check", "Tekshirish", [
        wx("«ali» ning paroli qachon eskiradi?", "sudo chage -l ali", "Password expires satriga qarang."),
        wx("Qaysi foydalanuvchilar sudo guruhida?", "getent group sudo", "Chiqish: sudo:x:27:ali,vali — oxirida aʼzolar."),
      ]),
    ],
    quiz: [
      q("Uy katalogi bilan hisob yaratish:", ["useradd -m", "useradd -h", "useradd -d", "useradd -u"], 0, "-m — make home."),
      q("Eski guruhlarni saqlab, yangisiga qoʻshish:", ["usermod -aG GURUH NOM", "usermod -G GURUH NOM", "usermod -g GURUH NOM", "groupadd NOM GURUH"], 0, "-a — append."),
      q("Hisobni uy katalogi bilan oʻchirish:", ["userdel -r", "userdel -f", "userdel -a", "rm -r /home/NOM"], 0, "rm faqat katalogni oʻchiradi, hisob qoladi."),
      q("Foydalanuvchining parol muddatlarini koʻrish:", ["chage -l NOM", "passwd -l NOM", "id NOM", "chage -M NOM"], 0, "passwd -l — bloklaydi!"),
      q("Guruhdan aʼzoni chiqarish:", ["gpasswd -d NOM GURUH", "gpasswd -a NOM GURUH", "groupdel NOM", "usermod -d GURUH NOM"], 0, "-d — delete."),
      q("sudo kimning parolini soʻraydi?", ["Buyruqni berayotgan foydalanuvchining", "root ning", "Hech kimning", "Guruh parolini"], 0, "su esa maqsad foydalanuvchining parolini soʻraydi."),
      q("Sizga qaysi sudo buyruqlari ruxsat etilganini koʻrish:", ["sudo -l", "sudo -i", "sudo -k", "sudo -s"], 0, "list."),
      q("Interaktiv kirishni taqiqlovchi qobiq:", ["/usr/sbin/nologin", "/bin/bash", "/bin/zsh", "/bin/sh"], 0, "Xizmat hisoblari uchun."),
    ],
    qa: [
      qa("useradd va adduser ning farqi nimada?", "useradd — barcha distributivlardagi past darajali buyruq: hamma narsani bayroq bilan aytish kerak. adduser (Debian/Kali) — uning ustidagi skript: uy katalogini yaratadi, parol va maʼlumotlarni soʻrab oladi."),
      qa("Guruhga qoʻshilgan foydalanuvchi nega hali ruxsat olmadi?", "Guruhlar kirish paytida oʻqiladi. Foydalanuvchi chiqib qayta kirishi yoki newgrp bilan yangi qobiq ochishi kerak; id buyrugʻi joriy seans guruhlarini koʻrsatadi."),
      qa("su - va su (chiziqchasiz) farqi?", "su - maqsad foydalanuvchining toʻliq muhitini yuklaydi: uy katalogiga oʻtadi, uning PATH va sozlamalari ishlaydi. Chiziqchasiz su eski muhitni saqlaydi — boshqa PATH tufayli kutilmagan dastur ishga tushishi mumkin."),
    ],
  }),

  // ── LX-51 Buyruqlar: ruxsatlar va egalik ──
  "LX-51": techLesson({
    intro: "Ruxsat buyruqlarining ikki xil yozuvi bor: harflar bilan (u+x) va raqamlar bilan (755). Bu bekatda ikkalasining toʻliq sintaksisi, egalikni almashtirish va ruxsatlarni tekshirish usullari.",
    rules: [
      rule(
        "chmod: ramziy yozuv",
        "Symbolic mode",
        "Ramziy yozuv uch qismdan: [KIM] (u — egasi, g — guruh, o — boshqalar, a — hammasi), [AMAL] (+ qoʻshish, - olib tashlash, = aynan shunday qilish) va [HUQUQ] (r, w, x, X, s, t). Bir nechta oʻzgarish vergul bilan yoziladi.",
        {
          formulas: [
            sx("chmod \\[-R\\] \\[ugoa\\]...\\[+-=\\]\\[rwxXst\\]...\\[,...\\] FAYL..."),
            cmd("chmod u+x skript.sh", "egasiga bajarish huquqi"),
            cmd("chmod go-rwx maxfiy.txt", "guruh va boshqalardan hamma huquqni olish"),
            cmd("chmod -R u=rwX,g=rX,o= /srv/loyiha", "X — faqat kataloglarga (va allaqachon bajariladigan fayllarga) x"),
          ],
          table: tbl(
            ["Belgi", "Maʼnosi"],
            [
              ["u · g · o · a", "egasi · guruh · boshqalar · hammasi"],
              ["+ · - · =", "qoʻshish · olish · aynan oʻrnatish"],
              ["r · w · x", "oʻqish · yozish · bajarish (katalogda — kirish)"],
              ["X", "faqat katalog yoki bajariladigan faylga x"],
              ["s · t", "SUID/SGID · sticky bit"],
            ],
            0,
          ),
        },
      ),
      rule(
        "chmod: oktal yozuv",
        "Octal mode",
        "Har bir uchlik bitta raqam: r = 4, w = 2, x = 1, yigʻindisi olinadi. Uch raqam — egasi, guruh, boshqalar. Toʻrtinchi (oldingi) raqam — maxsus bitlar: 4 — SUID, 2 — SGID, 1 — sticky.",
        {
          formulas: [
            sx("chmod \\[-R\\] \\[S\\]UGO FAYL..."),
            cmd("chmod 640 /etc/app/secret.conf", "egasi rw-, guruh r--, boshqalar ---"),
            cmd("chmod 2775 /srv/umumiy", "SGID: ichida yaratilgan fayllar katalog guruhini oladi"),
          ],
          table: tbl(
            ["Raqam", "Huquqlar", "Qayerda kerak"],
            [
              ["600", "rw- --- ---", "SSH maxfiy kaliti, shaxsiy fayl"],
              ["644", "rw- r-- r--", "oddiy fayl, sayt sahifasi"],
              ["700", "rwx --- ---", "shaxsiy katalog, ~/.ssh"],
              ["750", "rwx r-x ---", "guruh uchun skript katalogi"],
              ["755", "rwx r-x r-x", "dasturlar, ochiq kataloglar"],
              ["1777", "rwx rwx rwt", "/tmp: hamma yozadi, faqat oʻzinikini oʻchiradi"],
            ],
            0,
          ),
          warn: "777 — «hamma hamma narsani qila oladi». Muammoni tez «tuzatadi», lekin har qanday foydalanuvchiga faylni almashtirishga yoʻl ochadi. Toʻgʻri egalik va guruhni oʻrnating.",
        },
      ),
      rule(
        "chown va chgrp",
        "Ownership",
        "[chown] egasini va xohlasangiz guruhni birga oʻzgartiradi: «EGA:GURUH». Faqat «:GURUH» yozilsa — faqat guruh oʻzgaradi (chgrp bilan bir xil). Egasini faqat root oʻzgartira oladi.",
        {
          formulas: [
            sx("chown \\[-R\\] \\[EGA\\]\\[:GURUH\\] FAYL..."),
            sx("chgrp \\[-R\\] GURUH FAYL..."),
            cmd("sudo chown -R www-data:www-data /var/www/sayt", "veb-server fayllari"),
            cmd("sudo chown :dev hisobot.md", "faqat guruh"),
            cmd("sudo chown --reference=namuna.txt yangi.txt", "boshqa fayldagi egalikni nusxalash"),
          ],
        },
      ),
      rule(
        "umask va tekshirish",
        "Defaults and audit",
        "[umask] yangi fayllardan olib tashlanadigan huquqlar: fayllar 666 dan, kataloglar 777 dan boshlanadi. umask 022 → fayl 644, katalog 755; umask 077 → 600 va 700. Ruxsatlarni raqam bilan koʻrish uchun [stat -c], muammoli fayllarni topish uchun [find -perm].",
        {
          formulas: [
            sx("umask \\[-S\\] \\[NNN\\]"),
            sx("stat -c '%a %U:%G %n' FAYL..."),
            sx("find YOʻL -perm -REJIM | /REJIM"),
            cmd("find / -xdev -type f -perm -4000 2>/dev/null", "SUID fayllar roʻyxati — audit uchun"),
            cmd("find /home -type f -perm -o+w", "boshqalar yoza oladigan fayllar"),
          ],
          tip: "-perm -4000 — «shu bit albatta bor», -perm /6000 — «SUID yoki SGID dan biri bor».",
        },
      ),
    ],
    examples: [
      group("set", "Ruxsat berish", [
        wx("deploy.sh ni egasi bajara olsin, boshqalar faqat oʻqisin.", "chmod 744 deploy.sh", "7 = rwx, 4 = r--."),
        wx("~/.ssh katalogi va kalitini toʻgʻri holatga keltiring.", "chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519", "SSH boshqalar oʻqiy oladigan kalitni rad etadi."),
        wx("Jamoa katalogida yangi fayllar jamoa guruhiga tegishli boʻlsin.", "sudo chgrp dev /srv/dev && sudo chmod 2770 /srv/dev", "SGID (2) guruhni meros qilib beradi."),
      ]),
      group("read", "Ruxsatni oʻqish", [
        wx("«-rw-r-----» ning raqamli koʻrinishi?", "640", "rw- = 6, r-- = 4, --- = 0."),
        wx("umask 027 boʻlsa, yangi fayl qanday ruxsat oladi?", "640", "666 dan 027 olib tashlanadi: guruhdan w, boshqalardan rw."),
      ]),
    ],
    quiz: [
      q("chmod 755 qaysi ruxsatlarga teng?", ["rwxr-xr-x", "rwxrwxr-x", "rw-r--r--", "rwx------"], 0, "7-5-5."),
      q("«chmod o= fayl» nima qiladi?", ["Boshqalardan barcha huquqni oladi", "Boshqalarga hamma huquqni beradi", "Egasini oʻzgartiradi", "Xato"], 0, "= dan keyin hech narsa yoʻq — boʻsh."),
      q("Kataloglarga x berib, oddiy fayllarga bermaslik:", ["X (katta harf)", "x", "s", "t"], 0, "chmod -R a+X."),
      q("Faqat guruhni oʻzgartiradigan chown yozuvi:", ["chown :dev fayl", "chown dev fayl", "chown dev: fayl", "chown -g dev fayl"], 0, "Ikki nuqtadan oldin hech narsa yoʻq."),
      q("chmod 1777 dagi 1 nima?", ["sticky bit", "SUID", "SGID", "bajarish"], 0, "4 — SUID, 2 — SGID, 1 — sticky."),
      q("umask 077 bilan yangi katalog ruxsati:", ["700", "755", "777", "077"], 0, "777 − 077."),
      q("Ruxsatni raqam koʻrinishida chiqarish:", ["stat -c '%a' fayl", "ls -i fayl", "chmod -l fayl", "umask fayl"], 0, "%a — octal."),
      q("SUID fayllarni topish:", ["find / -perm -4000", "find / -perm 777", "find / -user root", "find / -type s"], 0, "Audit uchun muhim roʻyxat."),
    ],
    qa: [
      qa("Katalogda r bor, lekin x yoʻq boʻlsa nima boʻladi?", "Fayllar nomini koʻrish mumkin (ls), lekin katalogga kirib boʻlmaydi (cd) va fayllarni ochib boʻlmaydi — x katalog uchun «ichidan oʻtish» huquqi."),
      qa("chmod 600 va chmod u=rw,go= bir xilmi?", "Ha, natija bir xil: rw-------. Farqi yozuvda: oktal shakl hamma uchlikni birdaniga oʻrnatadi, ramziy shakl esa faqat aytilgan qismni oʻzgartiradi (u+x kabi)."),
      qa("Nega veb-sayt fayllariga 777 berish xavfli?", "Serverdagi istalgan jarayon yoki foydalanuvchi ularni oʻzgartira oladi: sayt orqali kirgan hujumchi sahifaga zararli kod qoʻshadi. Toʻgʻrisi — egalikni www-data ga berib, 644/755 qoldirish."),
    ],
  }),

  // ── LX-52 Buyruqlar: jarayonlar ──
  "LX-52": techLesson({
    intro: "Ishlab turgan har bir dastur — jarayon. Ularni koʻrish, saralash, toʻxtatish, fonga oʻtkazish va ustuvorligini oʻzgartirish buyruqlari shu yerda jamlangan.",
    rules: [
      rule(
        "ps, pgrep, top",
        "Seeing processes",
        "[ps] — bir lahzalik surat. Ikki uslub bor: BSD («ps aux», chiziqchasiz) va UNIX («ps -ef»). [-o] bilan oʻzingiz xohlagan ustunlarni tanlaysiz. [pgrep] nom boʻyicha PID ni topadi. [top] — jonli koʻrinish.",
        {
          formulas: [
            sx("ps aux | ps -ef"),
            sx("ps -o MAYDON\\[,...\\] \\[-p PID | -u NOM | -C NOM\\] \\[--sort=-MAYDON\\]"),
            sx("pgrep \\[-a -l -u NOM -x\\] NAQSH"),
            sx("top \\[-u NOM\\] \\[-p PID\\] \\[-d SEK\\]"),
            cmd("ps -eo pid,user,%cpu,%mem,cmd --sort=-%mem | head", "eng koʻp xotira yeyayotgan jarayonlar"),
          ],
          table: tbl(
            ["top ichida", "Vazifasi"],
            [
              ["P · M", "CPU / xotira boʻyicha tartib"],
              ["k", "PID kiritib signal yuborish"],
              ["u", "bitta foydalanuvchi jarayonlari"],
              ["1", "har bir yadroni alohida koʻrish"],
              ["q", "chiqish"],
            ],
            0,
          ),
        },
      ),
      rule(
        "kill, pkill, killall",
        "Signals",
        "Bu buyruqlar jarayonni «oʻldirmaydi» — [signal] yuboradi. Standart — 15 (SIGTERM): «yopil, ishlaringni tugat». 9 (SIGKILL) ni yadro bajaradi, dastur fayllarini yopishga ham ulgurmaydi — oxirgi chora. [pkill] nom yoki naqsh boʻyicha, [killall] aniq nom boʻyicha yuboradi.",
        {
          formulas: [
            sx("kill \\[-SIGNAL | -s SIGNAL\\] PID..."),
            sx("kill -l"),
            sx("pkill \\[-SIGNAL\\] \\[-u NOM\\] \\[-x\\] NAQSH"),
            sx("killall \\[-SIGNAL\\] \\[-u NOM\\] NOM"),
            cmd("sudo kill -HUP $(pgrep -o nginx)", "HUP — koʻp xizmatlarda sozlamani qayta oʻqish"),
          ],
          table: tbl(
            ["Signal", "Raqam", "Maʼnosi"],
            [
              ["SIGHUP", "1", "qayta yuklanish / terminal yopildi"],
              ["SIGINT", "2", "Ctrl+C"],
              ["SIGKILL", "9", "darhol, rad etib boʻlmaydi"],
              ["SIGTERM", "15", "odobli toʻxtash (standart)"],
              ["SIGSTOP · SIGCONT", "19 · 18", "muzlatish · davom ettirish"],
            ],
            0,
          ),
          warn: "pkill naqsh boʻyicha ishlaydi: «pkill ssh» sshd ni ham, boshqalarning ssh seanslarini ham uzishi mumkin. Avval «pgrep -a ssh» bilan kim tushishini koʻring.",
        },
      ),
      rule(
        "&, jobs, fg, bg, nohup",
        "Job control",
        "Buyruq oxiridagi [&] uni fonda ishga tushiradi. [jobs] — shu terminal vazifalari, [fg %N] — oldinga, [bg %N] — Ctrl+Z bilan muzlatilganini fonda davom ettirish. Terminal yopilganda ham ishlashi uchun [nohup] (yoki tmux/screen).",
        {
          formulas: [
            sx("BUYRUQ &"),
            sx("jobs \\[-l\\]"),
            sx("fg|bg \\[%N\\]"),
            sx("nohup BUYRUQ \\[> FAYL 2>&1\\] &"),
            cmd("nohup ./zaxira.sh > zaxira.log 2>&1 &", "chiqish nohup.out ga emas, oʻz faylingizga"),
          ],
        },
      ),
      rule(
        "nice va renice",
        "Priority",
        "Ustuvorlik [-20] (eng yuqori) dan [19] gacha; standart — 0. Oddiy foydalanuvchi faqat oshira oladi (dasturni «kamtarroq» qila oladi), kamaytirish — faqat root.",
        {
          formulas: [sx("nice \\[-n N\\] BUYRUQ"), sx("renice \\[-n\\] N -p PID... | -u NOM"), cmd("nice -n 15 tar -czf zaxira.tgz /srv", "zaxira serverni sekinlashtirmasin")],
        },
      ),
    ],
    examples: [
      group("find", "Jarayonni topish", [
        wx("Qaysi jarayon eng koʻp CPU ishlatyapti?", "ps -eo pid,%cpu,cmd --sort=-%cpu | head -n 5", "Yoki top ichida P."),
        wx("apache2 jarayonlarining PID va buyruq satrini koʻring.", "pgrep -a apache2", "-a — toʻliq buyruq bilan."),
      ]),
      group("stop", "Toʻxtatish va fon", [
        wx("PID 4321 javob bermayapti. Qanday tartibda toʻxtatasiz?", "kill 4321, bir necha soniyadan keyin kerak boʻlsa kill -9 4321", "Avval SIGTERM — dastur ishini saqlab yopilishi uchun."),
        wx("Uzun nusxalashni Ctrl+Z bilan muzlatdingiz. Uni fonda davom ettiring.", "bg %1", "jobs bilan raqamini tekshiring."),
        wx("Terminal yopilsa ham skript ishlasin.", "nohup ./skan.sh > skan.log 2>&1 &", "Chiqish faylga yoziladi."),
      ]),
    ],
    quiz: [
      q("kill da signal yozilmasa qaysi biri yuboriladi?", ["SIGTERM (15)", "SIGKILL (9)", "SIGHUP (1)", "SIGINT (2)"], 0, "Odobli toʻxtash."),
      q("Dastur ushlab qola olmaydigan signal:", ["SIGKILL", "SIGTERM", "SIGHUP", "SIGINT"], 0, "Uni yadro bajaradi."),
      q("Nom boʻyicha PID topish:", ["pgrep", "pkill", "jobs", "nice"], 0, "pkill esa signal yuboradi."),
      q("Muzlatilgan vazifani fonda davom ettirish:", ["bg", "fg", "jobs", "nohup"], 0, "fg — oldinga olib chiqadi."),
      q("ps -eo pid,cmd dagi -o nima?", ["Chiqariladigan ustunlarni tanlash", "Faqat root jarayonlari", "Tartiblash", "Chiqishni faylga yozish"], 0, "output format."),
      q("Oddiy foydalanuvchi qaysi nice qiymatini qoʻya oladi?", ["10", "-5", "-20", "-1"], 0, "Manfiy (yuqori ustuvorlik) — faqat root."),
      q("Sozlamani qayta oʻqitish uchun koʻp demonlarga yuboriladigan signal:", ["SIGHUP", "SIGKILL", "SIGSTOP", "SIGINT"], 0, "kill -HUP PID."),
      q("Terminal yopilganda jarayon tugamasligi uchun:", ["nohup", "nice", "jobs", "bg"], 0, "HUP signalini eʼtiborsiz qoldiradi."),
    ],
    qa: [
      qa("Nega darhol kill -9 ishlatmaslik kerak?", "SIGKILL dasturga hech narsa qilishga imkon bermaydi: vaqtinchalik fayllar qoladi, maʼlumotlar bazasi yozuvi chala qolishi mumkin. Avval SIGTERM yuboriladi, faqat javob boʻlmasa — SIGKILL."),
      qa("ps aux va ps -ef farqi nima?", "Natija deyarli bir xil — hamma jarayonlar. aux (BSD uslubi) CPU va xotira foizini koʻrsatadi; -ef (UNIX uslubi) PPID ni koʻrsatadi, yaʼni ota jarayonni kuzatish qulayroq."),
      qa("Fonga oʻtgan jarayon terminal yopilganda nima boʻladi?", "Qobiq unga SIGHUP yuboradi va odatda u tugaydi. nohup, disown yoki tmux/screen ishlatilsa, jarayon terminalga bogʻliq boʻlmay qoladi."),
    ],
  }),

  // ── LX-53 Buyruqlar: paketlar va arxivlar ──
  "LX-53": techLesson({
    intro: "Dastur oʻrnatish va fayllarni yigʻib siqish — ikki kundalik ish. apt va dpkg ning amallari, tar ning «bitta amal + siqish + fayl» qoidasi va zip oilasi shu bekatda.",
    rules: [
      rule(
        "apt",
        "High-level package tool",
        "[apt] bogʻliqliklarni oʻzi topib oʻrnatadi. Har doim avval [update] — paketlar roʻyxatini yangilaydi (hech narsa oʻrnatmaydi), keyin [upgrade] — oʻrnatilganlarni yangilaydi.",
        {
          formulas: [
            sx("apt update"),
            sx("apt upgrade | full-upgrade \\[-y\\]"),
            sx("apt install \\[-y\\] \\[--no-install-recommends\\] PAKET\\[=VERSIYA\\]..."),
            sx("apt remove | purge PAKET..."),
            sx("apt search | show | policy NOM"),
            sx("apt list --installed | --upgradable"),
          ],
          table: tbl(
            ["Amal", "Vazifasi"],
            [
              ["update", "roʻyxatlarni yangilash"],
              ["upgrade / full-upgrade", "yangilash / kerak boʻlsa paket oʻchirib ham"],
              ["remove / purge", "oʻchirish / sozlama fayllari bilan oʻchirish"],
              ["autoremove", "endi hech kimga kerak boʻlmagan bogʻliqliklar"],
              ["show PAKET", "versiya, hajm, bogʻliqliklar, tavsif"],
              ["policy PAKET", "qaysi manbadan, qaysi versiya oʻrnatiladi"],
            ],
            0,
          ),
        },
      ),
      rule(
        "dpkg",
        "Low-level package tool",
        "[dpkg] bitta .deb fayl bilan ishlaydi va bogʻliqliklarni oʻzi yuklamaydi. Oʻrnatilgan paketlar haqida soʻrash uchun juda qulay: qaysi fayllar qaysi paketdan.",
        {
          formulas: [
            sx("dpkg -i FAYL.deb..."),
            sx("dpkg -l \\[NAQSH\\]"),
            sx("dpkg -L PAKET"),
            sx("dpkg -S YOʻL"),
            sx("dpkg -r | -P PAKET"),
            cmd("sudo dpkg -i paket.deb || sudo apt -f install", "yetishmagan bogʻliqliklarni apt toʻldiradi"),
          ],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["-i", "oʻrnatish"],
              ["-l", "oʻrnatilganlar roʻyxati (ii — oʻrnatilgan)"],
              ["-L", "paket qaysi fayllarni qoʻydi"],
              ["-S", "bu fayl qaysi paketdan"],
              ["-r / -P", "oʻchirish / sozlamalari bilan (purge)"],
            ],
            0,
          ),
        },
      ),
      rule(
        "tar",
        "Archives",
        "tar buyrugʻi doim [bitta amal] oladi: -c yaratish, -x ochish, -t roʻyxat. Siqish bayrogʻi ixtiyoriy: -z (gzip, .tar.gz), -j (bzip2, .tar.bz2), -J (xz, .tar.xz). [-f] dan keyin albatta arxiv nomi keladi, shuning uchun f bayroqlar oxirida yoziladi.",
        {
          formulas: [
            sx("tar -c|-x|-t \\[-z|-j|-J\\] \\[-v\\] -f ARXIV \\[FAYL\\]... \\[-C KATALOG\\] \\[--exclude=NAQSH\\]"),
            cmd("tar -czvf sayt.tar.gz /var/www/sayt", "yaratish, gzip, jarayonni koʻrsatish"),
            cmd("tar -tzf sayt.tar.gz", "ochmasdan ichini koʻrish"),
            cmd("tar -xzf sayt.tar.gz -C /tmp/tiklash", "boshqa katalogga ochish"),
            cmd("tar -czf kod.tgz --exclude='*.log' loyiha/", "loglarsiz arxiv"),
          ],
          warn: "«tar -cfz arxiv.tgz …» xato: -f dan keyingi «z» arxiv nomi deb olinadi. f — doim oxirgi harf.",
        },
      ),
      rule(
        "gzip, zip, unzip",
        "Compressing",
        "[gzip] bitta faylni siqadi va asl faylni OʻCHIRADI (-k saqlaydi). Ochish — gzip -d yoki gunzip. [zip] — Windows bilan almashish uchun: bir nechta fayl va kataloglarni bitta arxivga siqadi.",
        {
          formulas: [
            sx("gzip \\[-d -k -l -r -1…-9\\] FAYL..."),
            sx("zip \\[-r\\] \\[-e\\] ARXIV.zip FAYL..."),
            sx("unzip \\[-l\\] ARXIV.zip \\[-d KATALOG\\]"),
            sx("7z a|x|l ARXIV.7z \\[FAYL\\]..."),
            cmd("zcat app.log.2.gz | grep error", "siqilgan logni ochmasdan qidirish (yoki zgrep)"),
          ],
        },
      ),
    ],
    examples: [
      group("pkg", "Paketlar", [
        wx("/usr/bin/curl qaysi paketdan?", "dpkg -S /usr/bin/curl", "-S — search."),
        wx("nginx ni sozlamalari bilan butunlay olib tashlang.", "sudo apt purge nginx && sudo apt autoremove", "remove /etc dagi sozlamalarni qoldiradi."),
        wx("Yangilanishi kutilayotgan paketlarni koʻring.", "sudo apt update && apt list --upgradable", "update siz roʻyxat eski boʻladi."),
      ]),
      group("arc", "Arxivlar", [
        wx("/etc ni xz bilan siqib arxivlang.", "sudo tar -cJf etc.tar.xz /etc", "-J — xz; eng kichik hajm, eng sekin."),
        wx("arxiv.tar.gz ichidan faqat config.yml ni oching.", "tar -xzf arxiv.tar.gz loyiha/config.yml", "Ichki yoʻlni avval tar -tzf bilan koʻring."),
        wx("Logni siqing, lekin asli qolsin.", "gzip -k app.log", "app.log va app.log.gz ikkalasi qoladi."),
      ]),
    ],
    quiz: [
      q("apt update nima qiladi?", ["Paketlar roʻyxatini yangilaydi", "Hamma paketni yangilaydi", "Tizimni qayta yuklaydi", "Paket oʻrnatadi"], 0, "Yangilash — upgrade."),
      q("Sozlama fayllari bilan oʻchirish:", ["apt purge", "apt remove", "apt clean", "apt autoremove"], 0, "remove sozlamalarni qoldiradi."),
      q("Fayl qaysi paketga tegishli ekanini aniqlash:", ["dpkg -S YOʻL", "dpkg -L YOʻL", "dpkg -l YOʻL", "apt show YOʻL"], 0, "-L — aksincha: paketning fayllari."),
      q("tar da arxivni ochmasdan roʻyxatini koʻrish:", ["-t", "-x", "-c", "-v"], 0, "list."),
      q(".tar.xz yaratishda siqish bayrogʻi:", ["-J", "-z", "-j", "-x"], 0, "-z gzip, -j bzip2."),
      q("Arxivni /opt ga ochish:", ["tar -xzf a.tgz -C /opt", "tar -xzf a.tgz /opt", "tar -C -xzf /opt a.tgz", "tar -xzf /opt a.tgz"], 0, "-C — katalogga oʻtish."),
      q("gzip ning asl faylni saqlaydigan bayrogʻi:", ["-k", "-d", "-l", "-r"], 0, "keep."),
      q("«tar -cfz a.tgz dir» nega xato?", ["-f dan keyin arxiv nomi kelishi kerak, bu yerda «z» olinadi", "-c va -z birga boʻlmaydi", "dir yozilmasligi kerak", "Xato emas"], 0, "f oxirida yoziladi: -czf."),
    ],
    qa: [
      qa("dpkg -i dan keyin «dependency problems» chiqsa nima qilinadi?", "sudo apt -f install (fix-broken) — apt yetishmagan bogʻliqliklarni manbadan yuklab oʻrnatadi va chala qolgan paket sozlamasini yakunlaydi."),
      qa("Arxivlash va siqish farqi tar misolida?", "tar oʻzi faqat koʻp faylni bitta faylga yigʻadi (arxiv), hajmni kichraytirmaydi. -z, -j, -J bayroqlari natijani gzip, bzip2 yoki xz ga uzatadi — ana shu siqish."),
      qa("Server zaxirasini olishda tar ga qaysi bayroqlar foydali?", "-p (ruxsatlarni saqlash, root da standart), --exclude (keraksiz loglar), -C (nisbiy yoʻllar bilan arxivlash) va arxivdan keyin tar -tzf bilan tekshirish; muhim zaxirani sha256sum bilan belgilab qoʻyish."),
    ],
  }),

  // ── LX-54 Buyruqlar: disklar, jurnallar va cron ──
  "LX-54": techLesson({
    intro: "Disk toʻldimi, qayerda joy ketdi, xizmat nega yiqildi, zaxira har kecha ishlayaptimi — bu savollarga javob beradigan buyruqlarning shakli va bayroqlari.",
    rules: [
      rule(
        "df, du, free",
        "Space and memory",
        "[df] — fayl tizimlari boʻyicha boʻsh joy (diskdan qancha qoldi). [du] — katalog yoki fayl qancha joy egallagani (joy qayerga ketdi). [free] — operativ xotira va swap.",
        {
          formulas: [
            sx("df \\[-h -i -T\\] \\[YOʻL\\]..."),
            sx("du \\[-s -h -a\\] \\[--max-depth=N\\] \\[YOʻL\\]..."),
            sx("free \\[-h\\] \\[-s SEK\\]"),
            cmd("sudo du -h --max-depth=1 /var | sort -rh | head", "/var ichida eng koʻp joy olgan kataloglar"),
          ],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["df -h", "oʻqishga qulay hajmlar"],
              ["df -i", "inode lar: joy bor, lekin fayl yaratib boʻlmasa"],
              ["df -T", "fayl tizimi turi (ext4, xfs, tmpfs)"],
              ["du -s", "faqat jami, ichini sanab oʻtirmaydi"],
              ["free: available", "yangi dasturlar uchun haqiqatda boʻsh xotira"],
            ],
            0,
          ),
        },
      ),
      rule(
        "lsblk, mount, umount",
        "Devices and mounting",
        "[lsblk] disklar va boʻlimlarni daraxt koʻrinishida beradi; [-f] fayl tizimi va UUID ni ham koʻrsatadi. [mount] qurilmani katalogga ulaydi; argumentsiz — ulangan hammasini koʻrsatadi.",
        {
          formulas: [
            sx("lsblk \\[-f\\] \\[QURILMA\\]"),
            sx("mount \\[-t TUR\\] \\[-o OPSIYA,...\\] QURILMA KATALOG"),
            sx("umount KATALOG | QURILMA"),
            cmd("sudo mount -o ro /dev/sdb1 /mnt/usb", "faqat oʻqish uchun — dalil yoki notanish flesh uchun"),
            cmd("findmnt /mnt/usb", "qaysi qurilma, qaysi opsiyalar bilan ulangan"),
          ],
          table: tbl(
            ["Opsiya", "Maʼnosi"],
            [
              ["ro / rw", "faqat oʻqish / oʻqish-yozish"],
              ["noexec", "bu yerdagi dasturlarni ishga tushirib boʻlmaydi"],
              ["nosuid", "SUID bitlari eʼtiborsiz"],
              ["nodev", "qurilma fayllari ishlamaydi"],
            ],
            0,
          ),
          warn: "«target is busy» — kimdir oʻsha katalogda turibdi yoki fayl ochiq. lsof +D /mnt/usb bilan toping; umount ni majburlashga shoshilmang.",
        },
      ),
      rule(
        "journalctl",
        "systemd journal",
        "journalctl barcha xizmatlar jurnalini bir joyda saqlaydi. Filtrlarni birlashtirish mumkin: xizmat ([-u]), muhimlik ([-p]), vaqt ([--since]), joriy yuklanish ([-b]).",
        {
          formulas: [
            sx("journalctl \\[-u UNIT\\] \\[-f\\] \\[-n N\\] \\[-p DARAJA\\] \\[-b \\[-1\\]\\] \\[--since VAQT\\] \\[--until VAQT\\]"),
            cmd("journalctl -u ssh --since '1 hour ago'", "SSH xizmati, oxirgi bir soat"),
            cmd("journalctl -p err -b", "shu yuklanishdagi xatolar"),
            cmd("journalctl -f -u nginx", "jonli kuzatish"),
          ],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["-u UNIT", "bitta xizmat"],
              ["-f", "yangi yozuvlarni kutish"],
              ["-n N", "oxirgi N ta yozuv"],
              ["-p err | warning | info", "shu darajadan muhimroqlar"],
              ["-b / -b -1", "joriy / oldingi yuklanish"],
              ["--disk-usage", "jurnal qancha joy egallagan"],
            ],
            0,
          ),
        },
      ),
      rule(
        "crontab",
        "Scheduling",
        "[crontab -e] oʻz jadvalingizni muharrirda ochadi, [-l] koʻrsatadi, [-r] hammasini oʻchiradi (soʻramasdan!). Har satr: besh vaqt maydoni va buyruq.",
        {
          formulas: [
            sx("crontab \\[-u NOM\\] -e | -l | -r"),
            sx("DAQIQA SOAT KUN OY HAFTA_KUNI BUYRUQ"),
            cmd("30 2 * * * /usr/local/bin/zaxira.sh >> /var/log/zaxira.log 2>&1", "har kuni 02:30, chiqish logga"),
            cmd("*/10 9-18 * * 1-5 /opt/tekshir.sh", "ish kunlari 9:00–18:59, har 10 daqiqada"),
          ],
          table: tbl(
            ["Maydon", "Qiymatlar", "Belgilar"],
            [
              ["daqiqa", "0–59", "* — har biri"],
              ["soat", "0–23", "A-B — oraliq"],
              ["oy kuni", "1–31", "A,B — roʻyxat"],
              ["oy", "1–12", "*/N — har N da"],
              ["hafta kuni", "0–7 (0 va 7 — yakshanba)", "1-5 — dushanba–juma"],
            ],
            0,
          ),
          warn: "cron muhiti juda qisqa: PATH kam. Skriptda toʻliq yoʻllar yozing (/usr/bin/rsync) va chiqishni logga yoʻnaltiring — aks holda xatoni hech qachon koʻrmaysiz.",
        },
      ),
    ],
    examples: [
      group("disk", "Disk muammolari", [
        wx("Disk 100 %. Qaysi katalog aybdor?", "sudo du -h --max-depth=1 / 2>/dev/null | sort -rh | head", "Eng kattasiga kirib, xuddi shu buyruqni takrorlang."),
        wx("df boʻsh joy koʻrsatyapti, lekin fayl yaratib boʻlmayapti.", "df -i", "Inode lar tugagan: millionlab mayda fayllarni qidiring."),
        wx("Yangi fleshning fayl tizimini va UUID sini koʻring.", "lsblk -f", "UUID — /etc/fstab uchun ishonchli nom."),
      ]),
      group("log", "Jurnal va jadval", [
        wx("Kecha 22:00 dan 23:00 gacha cron nima qildi?", "journalctl -u cron --since '2026-12-05 22:00' --until '2026-12-05 23:00'", "Vaqt oraligʻi ikki bayroq bilan."),
        wx("Har yakshanba 03:00 da paket roʻyxatini yangilang.", "0 3 * * 0 /usr/bin/apt update", "Root jadvaliga: sudo crontab -e."),
      ]),
    ],
    quiz: [
      q("Katalog egallagan jami hajmni koʻrsatish:", ["du -sh KATALOG", "df -h KATALOG", "free -h", "lsblk KATALOG"], 0, "df — butun fayl tizimi."),
      q("Inode lar soni:", ["df -i", "du -i", "ls -i", "free -i"], 0, "ls -i — faylning inode raqami."),
      q("Fleshni faqat oʻqish uchun ulash opsiyasi:", ["-o ro", "-o rw", "-o noexec", "-t ro"], 0, "read-only."),
      q("journalctl da bitta xizmat jurnali:", ["-u", "-p", "-b", "-f"], 0, "unit."),
      q("journalctl -b -1:", ["oldingi yuklanish", "oxirgi 1 yozuv", "1 soat oldin", "1-darajali xatolar"], 0, "-b 0 — joriy."),
      q("«0 */6 * * *» qachon ishlaydi?", ["Har 6 soatda, soat boshida", "Har 6 daqiqada", "Har oyning 6-kuni", "Har kuni 06:00 da"], 0, "Daqiqa 0, soat */6."),
      q("crontab -r nima qiladi?", ["Butun jadvalni soʻramasdan oʻchiradi", "Jadvalni koʻrsatadi", "Jadvalni tahrirlaydi", "cron ni qayta yuklaydi"], 0, "-e bilan adashtirmang: tugmalar yonma-yon."),
      q("Haqiqatda boʻsh xotirani free ning qaysi ustuni koʻrsatadi?", ["available", "free", "shared", "buff/cache"], 0, "Kesh kerak boʻlsa boʻshatiladi."),
    ],
    qa: [
      qa("Katta logni rm bilan oʻchirdingiz, lekin df hali ham toʻla koʻrsatyapti. Nega?", "Fayl hali ham biror jarayon tomonidan ochiq — joy u yopilgunicha boʻshamaydi. sudo lsof +L1 bilan topib, xizmatni qayta yuklang. Kelgusida faylni oʻchirmay, «: > fayl.log» bilan boʻshating."),
      qa("cron dagi skript qoʻlda ishlaydi, cron da ishlamaydi. Birinchi nimani tekshirasiz?", "Muhit farqini: cron da PATH qisqa va joriy katalog boshqa. Skriptda toʻliq yoʻllarni yozing, chiqishni 2>&1 bilan logga yoʻnaltiring va journalctl -u cron dan ishga tushganini koʻring."),
      qa("Notanish fleshni ulashda qaysi opsiyalar xavfsizroq?", "ro,noexec,nosuid,nodev — faqat oʻqish, undan dastur ishga tushmaydi, SUID va qurilma fayllari ishlamaydi: sudo mount -o ro,noexec,nosuid,nodev /dev/sdb1 /mnt/usb."),
    ],
  }),
};
