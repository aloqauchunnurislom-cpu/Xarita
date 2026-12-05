import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 2 — Terminal va fayl tizimi (2-bob): LX-06 … LX-10. */
export const terminal: Record<string, StationLesson> = {
  // ── LX-06 Terminal, Shell va buyruq sintaksisi ──
  "LX-06": techLesson({
    intro: "Grafik interfeys faqat dasturchi ruxsat bergan tugmalarni beradi, terminal esa butun tizim ustidan hokimiyat. Avval terminal bilan qobiqni farqlaymiz, keyin buyruq qanday tuzilishini oʻrganamiz.",
    rules: [
      rule(
        "Terminal va Shell — ikki xil narsa",
        "Terminal emulator vs shell",
        "[Terminal] (QTerminal, GNOME Terminal, Konsole) — faqat oyna: klaviaturadan yozilganni qobiqqa uzatadi va javobni ekranga chiqaradi. U buyruqlarni oʻzi tushunmaydi.\n[Shell] (qobiq) — haqiqiy tarjimon: siz «ls -la» deb Enter bosganingizda, aynan qobiq satrni tahlil qiladi (parsing), oʻzgaruvchilarni ochadi va yadroga tizim chaqiruvlarini yuboradi.",
        {
          table: tbl(
            ["Qobiq", "Fayl", "Izoh"],
            [
              ["Bourne Shell", "/bin/sh", "klassik, eng oddiy"],
              ["Bash", "/bin/bash", "koʻp yillar standart; serverlarda hamon asosiy"],
              ["Zsh", "/bin/zsh", "Kalida standart: aqlli toʻldirish, rangli sintaksis"],
            ],
            1,
          ),
        },
      ),
      rule(
        "Prompt va buyruq anatomiyasi",
        "Prompt, command, options, arguments",
        "«ixlosbek@prod-srv:/var/log$» — [prompt]: foydalanuvchi nomi @ kompyuter nomi : joriy katalog va huquq belgisi. [$] — oddiy foydalanuvchi, [#] — root. «~» — uy katalogi.\nBuyruq: [buyruq] + [bayroqlar] (options) + [argumentlar]. Qisqa bayroqlar bitta chiziqcha bilan va birlashtirib yoziladi (-l -a -h = -lah); uzun bayroqlar ikki chiziqcha bilan (--all, --human-readable) va birlashtirilmaydi.",
        {
          formulas: [cmd("ls [-l -a] --human-readable /etc/ssh", "ls — buyruq, -l -a va --human-readable — bayroqlar, /etc/ssh — argument")],
          warn: "Linux katta-kichik harfni farqlaydi: «ls -s» va «ls -S» — butunlay boshqa buyruqlar; «Notes.txt» va «notes.txt» — ikki xil fayl.",
        },
      ),
      rule(
        "Tezkor tugmalar",
        "Shortcuts",
        "Tajribali mutaxassisni tezligidan tanish mumkin. Eng muhimlari — [Tab] (avtomatik toʻldirish) va [Ctrl+R] (tarixdan qidirish).",
        {
          table: tbl(
            ["Tugma", "Vazifasi"],
            [
              ["Tab / Tab Tab", "buyruq yoki fayl nomini toʻldiradi / barcha variantlarni koʻrsatadi"],
              ["Ctrl + C", "ishlayotgan jarayonga SIGINT — darhol toʻxtatadi"],
              ["Ctrl + Z", "jarayonni toʻxtatib turadi (SIGTSTP); fg bilan qaytadi"],
              ["Ctrl + D", "kiritish tugadi (EOF); boʻsh satrda — qobiqdan chiqish"],
              ["Ctrl + L", "ekranni tozalash (clear)"],
              ["Ctrl + A / Ctrl + E", "satr boshiga / oxiriga"],
              ["Ctrl + U / Ctrl + K", "kursordan chapdagi / oʻngdagi matnni oʻchirish"],
              ["Ctrl + R", "tarixdan interaktiv qidirish"],
            ],
            0,
          ),
        },
      ),
    ],
    examples: [
      group("prompt", "Promptni oʻqish", [
        wx("«root@kali:~#» promptidan nimani bilib olasiz?", "Foydalanuvchi — root, kompyuter — kali, katalog — uy (/root), # — super-foydalanuvchi", "Bunday terminalda har bir buyruq cheklovsiz bajariladi — ehtiyot boʻling."),
        wx("«nurislom@kali:/var/log$» da qaysi katalogdasiz?", "/var/log, oddiy foydalanuvchi sifatida", "$ belgisi — oddiy huquq."),
      ]),
      group("keys", "Qaysi tugma?", [
        wx("ping toʻxtamay ishlayapti. Uni qanday toʻxtatasiz?", "Ctrl + C", "SIGINT signali jarayonni toʻxtatib, yangi prompt ochadi."),
        wx("Kecha yozgan uzun nmap buyrugʻingizni qayta topish kerak.", "Ctrl + R, keyin «nmap» deb yozish", "Har Ctrl + R bosilganda oldingi mosligi chiqadi."),
        wx("Qaysi qobiqda ishlayotganingizni bilish", "echo $SHELL", "Kalida odatda /usr/bin/zsh yoki /bin/zsh chiqadi."),
      ]),
    ],
    quiz: [
      q("Buyruq satrini tahlil qilib, yadroga chaqiruv yuboradigan dastur:", ["Shell (qobiq)", "Terminal emulyatori", "Monitor drayveri", "GRUB"], 0, "Terminal — faqat oyna; tarjimon — qobiq."),
      q("Kali Linuxda standart qobiq:", ["Zsh", "Bash", "sh", "fish"], 0, "Kali soʻnggi yillarda Zsh ni standart qilgan; u Bash bilan deyarli mos."),
      q("Promptdagi # belgisi nimani bildiradi?", ["root (super-foydalanuvchi)", "izoh", "oddiy foydalanuvchi", "xato"], 0, "$ — oddiy foydalanuvchi, # — root."),
      q("«ls -lah» qaysi yozuvga teng?", ["ls -l -a -h", "ls --lah", "ls -l --a --h", "ls lah"], 0, "Qisqa bayroqlar birlashtirib yoziladi."),
      q("Ishlab turgan jarayonni darhol toʻxtatish:", ["Ctrl + C", "Ctrl + Z", "Ctrl + D", "Ctrl + L"], 0, "Ctrl + Z — faqat toʻxtatib turadi, Ctrl + D — EOF."),
      q("Tarixdan buyruq qidirish:", ["Ctrl + R", "Ctrl + A", "Ctrl + K", "Tab"], 0, "reverse-i-search."),
      q("«ls -s» va «ls -S» haqida toʻgʻri gap:", ["Ikki xil buyruq: Linux harf kattaligini farqlaydi", "Bir xil", "Ikkinchisi xato", "Faqat root farq koʻradi"], 0, "-s — bloklar hajmi, -S — hajm boʻyicha tartiblash."),
      q("Uzun bayroqlar qanday yoziladi?", ["Ikki chiziqcha bilan: --all", "Bitta chiziqcha bilan: -all", "Slesh bilan: /all", "Plyus bilan: +all"], 0, "Uzun bayroqlar birlashtirilmaydi."),
    ],
    qa: [
      qa("Terminal emulyatori va Shell oʻrtasida qanday vazifaviy farq bor?", "Terminal — grafik oyna: harflarni qobiqqa uzatadi va javobni koʻrsatadi. Shell — buyruqlarni tahlil qilib bajaradigan tarjimon (Bash, Zsh): u yadroga tizim chaqiruvlarini yuboradi."),
      qa("Ctrl + C va Ctrl + Z ning farqi?", "Ctrl + C jarayonni toʻxtatadi (SIGINT). Ctrl + Z uni oʻchirmasdan muzlatadi (SIGTSTP) — keyin fg bilan oldinga yoki bg bilan fonga qaytarish mumkin."),
      qa("Promptda «~» nimani bildiradi?", "Joriy foydalanuvchining uy katalogini: oddiy userda /home/<nom>, root da /root."),
    ],
  }),

  // ── LX-07 man va yordam tizimi ──
  "LX-07": techLesson({
    intro: "Tajribali muhandis minglab bayroqlarni yodlamaydi — u qoʻllanmadan soniyalarda topadi. Bu bekatda man ning 9 boʻlimini va buyruq qayerda ekanini aniqlashni oʻrganamiz.",
    rules: [
      rule(
        "man: 9 boʻlimli ensiklopediya",
        "Manual pages",
        "«man» — tizimning ichki qoʻllanmasi, u [9 ta raqamlangan boʻlim]dan iborat. Bir xil nom bir necha boʻlimda boʻlishi mumkin: «passwd» buyrugʻi (1-boʻlim) va /etc/passwd fayli formati (5-boʻlim). «man passwd» birinchi topilganini — 1-boʻlimni ochadi; fayl tuzilishi kerak boʻlsa, [man 5 passwd] deb yoziladi.",
        {
          table: tbl(
            ["Boʻlim", "Mazmuni", "Misol"],
            [
              ["1", "oddiy buyruqlar va dasturlar", "man 1 ls"],
              ["2", "tizim chaqiruvlari (yadro)", "man 2 fork"],
              ["3", "C kutubxonasi funksiyalari", "man 3 printf"],
              ["4", "maxsus fayllar (/dev)", "man 4 null"],
              ["5", "fayl formatlari va sozlamalar", "man 5 crontab"],
              ["6", "oʻyinlar", "man 6 intro"],
              ["7", "turli: protokollar, regex, ASCII", "man 7 ip"],
              ["8", "tizim boshqaruvi (root)", "man 8 iptables"],
              ["9", "yadro ichki funksiyalari", "man 9 intro"],
            ],
            0,
          ),
          tip: "man ichida: «/soʻz» — qidirish, n — keyingisi, q — chiqish.",
        },
      ),
      rule(
        "Buyruqni topish: apropos, whatis, --help",
        "Searching the manuals",
        "Qaysi buyruq kerakligini eslay olmasangiz, kalit soʻz boʻyicha qidiring: [man -k] yoki uning toʻliq muqobili [apropos]. Nom qaysi boʻlimlarda borligini [man -f] (whatis) koʻrsatadi. Koʻp buyruqlarda qisqa yordam ham bor: «buyruq --help».",
        {
          formulas: [
            cmd("man -f passwd", "passwd (1) — change user password\npasswd (5) — the password file"),
            cmd("apropos \"network interface\"", "kalit soʻz qatnashgan barcha buyruqlar"),
            cmd("ls --help | less", "qisqa yordamni sahifalab oʻqish"),
          ],
        },
      ),
      rule(
        "Buyruq nima va qayerda?",
        "type, which, whereis",
        "Bir nom bir necha narsa boʻlishi mumkin: qobiqning ichki buyrugʻi ([builtin]), taxallus ([alias]) yoki diskdagi dastur.",
        {
          table: tbl(
            ["Buyruq", "Nima qiladi", "Misol natijasi"],
            [
              ["type cd", "buyruq turini aytadi", "cd is a shell builtin"],
              ["which nmap", "$PATH dagi dastur yoʻli", "/usr/bin/nmap"],
              ["whereis passwd", "dastur, sozlama va man fayllari", "/usr/bin/passwd /etc/passwd …"],
            ],
            0,
          ),
          warn: "«which cd» hech narsa topmaydi: cd — diskdagi dastur emas, qobiqning ichki buyrugʻi. Buni «type» koʻrsatadi.",
        },
      ),
    ],
    examples: [
      group("sec", "Qaysi boʻlim?", [
        wx("/etc/passwd faylining ustunlari tuzilishini oʻqish kerak.", "man 5 passwd", "Fayl formatlari — 5-boʻlim. «man passwd» esa buyruqni (1) ochib qoʻyadi."),
        wx("crontab faylidagi vaqt maydonlarini oʻqish kerak.", "man 5 crontab", "«man crontab» — crontab buyrugʻi (1-boʻlim)."),
        wx("iptables qaysi boʻlimda?", "8-boʻlim", "Tizim boshqaruvi buyruqlari — 8-boʻlim; «man 8 iptables»."),
      ]),
      group("find", "Buyruqni topish", [
        wx("Disk boʻlimlari bilan ishlaydigan buyruqni eslay olmayapsiz.", "apropos partition", "Natijada fdisk, parted, cfdisk kabi buyruqlar chiqadi."),
        wx("ll — dasturmi yoki taxallus?", "type ll", "Kalida odatda: ll is an alias for ls -l."),
      ]),
    ],
    quiz: [
      q("/etc/passwd faylining formati qaysi boʻlimda?", ["5", "1", "8", "2"], 0, "Fayl formatlari va sozlamalar — 5-boʻlim."),
      q("Tizim chaqiruvlari (fork, open) qaysi boʻlimda?", ["2", "3", "7", "9"], 0, "2 — system calls; 3 — kutubxona funksiyalari."),
      q("Kalit soʻz boʻyicha buyruq qidirish:", ["apropos", "whereis", "type", "which"], 0, "apropos = man -k."),
      q("Nom qaysi boʻlimlarda borligini koʻrsatadi:", ["man -f (whatis)", "man -k", "man -a", "man -s"], 0, "man -f passwd → passwd (1), passwd (5)."),
      q("«type cd» natijasi:", ["cd is a shell builtin", "/usr/bin/cd", "cd: not found", "alias cd"], 0, "cd — qobiqning ichki buyrugʻi."),
      q("$PATH dan dastur yoʻlini topadi:", ["which", "apropos", "man -f", "file"], 0, "which nmap → /usr/bin/nmap."),
      q("Root uchun boshqaruv buyruqlari (useradd, iptables) boʻlimi:", ["8", "1", "5", "6"], 0, "8 — System administration commands."),
      q("man sahifasidan chiqish tugmasi:", ["q", "Esc", "Ctrl + X", ":wq"], 0, "man sahifalarni less orqali koʻrsatadi; chiqish — q."),
    ],
    qa: [
      qa("«man 1 passwd» va «man 5 passwd» qanday maʼlumotni koʻrsatadi?", "1-boʻlim — parolni oʻzgartiruvchi passwd buyrugʻi va uning bayroqlari; 5-boʻlim — /etc/passwd faylining formati (7 ta ustun)."),
      qa("type, which va whereis ning farqi?", "type — nom builtin, alias yoki dastur ekanini aytadi; which — $PATH dagi dastur yoʻlini; whereis — dastur, uning man sahifalari va sozlama fayllari joyini."),
      qa("Buyruq nomini bilmasangiz, qanday topasiz?", "apropos <kalit soʻz> (yoki man -k) — tavsifida shu soʻz bor barcha buyruqlarni chiqaradi."),
    ],
  }),

  // ── LX-08 FHS va /dev ──
  "LX-08": techLesson({
    intro: "Linuxda C: yoki D: yoʻq — hamma narsa bitta «/» dan boshlanadigan daraxt. Qaysi katalogda nima turishini bilish ham maʼmurga, ham pentesterga birinchi kundan kerak.",
    rules: [
      rule(
        "FHS: yagona daraxt",
        "Filesystem Hierarchy Standard",
        "FHS ga koʻra butun tizim [ildiz katalogi] «/» dan boshlanadi. Ikkinchi disk yoki fleshka ham yangi harf olmaydi — daraxtning biror shoxiga (/mnt, /media) [ulanadi] (mount).",
        {
          table: tbl(
            ["Katalog", "Nima saqlanadi"],
            [
              ["/bin, /sbin", "bazaviy buyruqlar (ls, cp) va root dasturlari (fdisk, iptables); hozir /usr/bin ga havola"],
              ["/boot", "yadro (vmlinuz), initrd, GRUB sozlamalari"],
              ["/etc", "barcha matnli sozlamalar: passwd, shadow, hosts, ssh/sshd_config"],
              ["/home", "foydalanuvchilar uy kataloglari"],
              ["/root", "root ning uy katalogi (/home ichida emas)"],
              ["/var", "oʻzgaruvchan maʼlumot: /var/log, /var/www/html, /var/spool"],
              ["/tmp, /var/tmp", "vaqtinchalik fayllar; hamma yoza oladi"],
              ["/usr", "dasturlar, kutubxonalar; Kalida wordlistlar (/usr/share/wordlists)"],
              ["/opt", "uchinchi tomon dasturlari"],
              ["/lib, /lib64", "kutubxonalar (.so) va yadro modullari"],
              ["/proc, /sys", "virtual: yadro xotirada hosil qiladi (/proc/cpuinfo)"],
              ["/run", "ishlayotgan jarayonlarning PID fayllari va soketlari"],
              ["/mnt, /media", "qoʻlda va avtomatik ulanadigan disklar"],
            ],
            0,
          ),
          tip: "Pentester va maʼmur eng koʻp /etc ga, keyin /var/log va /home ga qaraydi.",
        },
      ),
      rule(
        "/tmp va /var/tmp",
        "Temporary files",
        "Ikkalasiga hamma yoza oladi (drwxrwxrwt). Farqi: [/tmp] tizim qayta yonganda tozalanadi, [/var/tmp] esa saqlanib qoladi.",
        {
          warn: "Hujumchilar eksploit skriptlarini koʻpincha /tmp ga yuklaydi — u hamma uchun ochiq. Audit paytida /tmp dagi notanish bajariladigan fayllar birinchi tekshiriladi.",
        },
      ),
      rule(
        "«Hamma narsa — fayl»: /dev qurilmalari",
        "Block and character devices",
        "Disklar, klaviatura, terminallar /dev ichida fayl koʻrinishida turadi. «ls -l /dev» satrining birinchi harfi turini aytadi.\n[b — blokli qurilmalar]: maʼlumotni bloklar bilan (512 bayt, 4 KB) oʻqiydi-yozadi, istalgan joyiga murojaat mumkin: /dev/sda, /dev/sda1, /dev/nvme0n1.\n[c — belgili qurilmalar]: baytma-bayt oqim, keshsiz: klaviatura, /dev/tty1, /dev/pts/0, shuningdek soxta qurilmalar.",
        {
          table: tbl(
            ["Soxta qurilma", "Vazifasi"],
            [
              ["/dev/null", "«qora tuynuk»: yozilgan hamma narsani izsiz yutadi"],
              ["/dev/zero", "cheksiz nol baytlar"],
              ["/dev/urandom", "kriptografik tasodifiy baytlar"],
            ],
            0,
          ),
        },
      ),
    ],
    examples: [
      group("where", "Qayerda?", [
        wx("SSH server sozlamasi qayerda?", "/etc/ssh/sshd_config", "Sozlamalar — /etc da."),
        wx("Apache sahifalari qayerda turadi?", "/var/www/html", "Veb sahifalar — oʻzgaruvchan maʼlumot, shuning uchun /var ichida."),
        wx("Protsessor haqida maʼlumot", "cat /proc/cpuinfo", "/proc diskda joy egallamaydi — yadro uni oʻqilganda hosil qiladi."),
      ]),
      group("dev", "Qurilmalar", [
        wx("«brw-rw---- 1 root disk 8, 0 /dev/sda» — bu qanday qurilma?", "Blokli (b) — qattiq disk", "Satr «b» bilan boshlangan."),
        wx("Xatolarni ekranga chiqarmasdan yoʻqotish", "buyruq 2>/dev/null", "stderr qora tuynukka yuboriladi (3-bobda batafsil)."),
        wx("16 ta tasodifiy bayt olish", "head -c 16 /dev/urandom | xxd", "xxd ikkilik baytlarni oʻn oltilik koʻrinishda chiqaradi."),
      ]),
    ],
    quiz: [
      q("Tizim sozlamalari saqlanadigan katalog:", ["/etc", "/var", "/usr", "/opt"], 0, "/etc — matnli konfiguratsiya fayllari."),
      q("Tizim jurnallari qayerda?", ["/var/log", "/etc/log", "/tmp/log", "/proc/log"], 0, "/var — oʻzgaruvchan maʼlumotlar."),
      q("root foydalanuvchining uy katalogi:", ["/root", "/home/root", "/", "/etc/root"], 0, "U alohida, himoyalangan holda ildizda."),
      q("Qayta yonganda tozalanadigan katalog:", ["/tmp", "/var/tmp", "/home", "/opt"], 0, "/var/tmp saqlanib qoladi."),
      q("Diskda joy egallamaydigan virtual katalog:", ["/proc", "/boot", "/usr", "/var"], 0, "/proc va /sys ni yadro xotirada hosil qiladi."),
      q("«ls -l /dev» da satr «c» bilan boshlansa:", ["Belgili qurilma", "Blokli qurilma", "Katalog", "Havola"], 0, "c — character device (tty, null)."),
      q("Yuborilgan maʼlumotni izsiz yutadi:", ["/dev/null", "/dev/zero", "/dev/sda", "/dev/tty"], 0, "Qora tuynuk."),
      q("Yadro va GRUB fayllari:", ["/boot", "/bin", "/lib", "/run"], 0, "vmlinuz, initrd.img, grub/."),
    ],
    qa: [
      qa("/tmp va /var/tmp kataloglarining qayta yonishdagi farqi nimada?", "/tmp tizim qayta yonganda tozalanadi; /var/tmp dagi fayllar saqlanib qoladi. Ikkalasiga hamma yoza oladi (Sticky Bit bilan)."),
      qa("Blokli va belgili qurilmalar farqi? Misollar keltiring.", "Blokli (b) — maʼlumot bloklab, istalgan joyidan oʻqiladi: /dev/sda, /dev/nvme0n1. Belgili (c) — baytma-bayt oqim, keshsiz: /dev/tty1, /dev/null, /dev/urandom."),
      qa("Nima uchun /etc pentester uchun muhim?", "U yerda foydalanuvchilar (/etc/passwd), xizmat sozlamalari (sshd_config), xostlar (/etc/hosts), cron jadvallari turadi — notoʻgʻri sozlama yoki yozish mumkin boʻlgan fayl imtiyoz oshirish yoʻli boʻlishi mumkin."),
    ],
  }),

  // ── LX-09 Yo'llar va fayllar ──
  "LX-09": techLesson({
    intro: "Endi daraxt boʻylab yuramiz: manzil yozishning ikki usuli va fayl-kataloglar bilan ishlashning asosiy buyruqlari.",
    rules: [
      rule(
        "Absolyut va nisbiy yoʻl",
        "Absolute vs relative path",
        "[Absolyut yoʻl] har doim «/» dan boshlanadi va qayerda turganingizdan qatʼi nazar bir joyni bildiradi: /var/log/apache2/access.log.\n[Nisbiy yoʻl] joriy katalogga nisbatan yoziladi va «/» bilan boshlanmaydi: apache2/access.log, ../etc/passwd.",
        {
          table: tbl(
            ["Belgi", "Maʼnosi"],
            [
              [".", "joriy katalog"],
              ["..", "bir pogʻona yuqori (ota katalog)"],
              ["~", "uy katalogi"],
              ["-", "oldingi katalog (cd -, $OLDPWD)"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Harakat va koʻrish",
        "pwd, cd, ls, tree",
        "Qayerdaligingizni [pwd], koʻchishni [cd], tarkibni [ls] koʻrsatadi.",
        {
          table: tbl(
            ["Bayroq", "ls da maʼnosi"],
            [
              ["-l", "batafsil: ruxsat, egasi, hajm, sana"],
              ["-a", "yashirin («.» bilan boshlanuvchi) fayllar ham"],
              ["-h", "hajm KB / MB / GB da"],
              ["-t / -S / -r", "vaqt / hajm boʻyicha, teskari tartib"],
              ["-i", "inode raqami"],
            ],
            0,
          ),
          formulas: [cmd("ls -laht /var/log", "eng yangi jurnallar yuqorida"), cmd("tree -L 2 /etc/ssh", "faqat 2 pogʻona chuqurlikda daraxt")],
        },
      ),
      rule(
        "Yaratish, nusxalash, koʻchirish, oʻchirish",
        "mkdir, touch, cp, mv, rm",
        "[mkdir -p] yoʻl-yoʻlakay yetishmagan ota kataloglarni ham yaratadi. [touch] boʻsh fayl yaratadi yoki vaqt tamgʻasini yangilaydi. Katalogni nusxalash uchun [cp -r] shart; [-p] ruxsat va vaqtni saqlaydi. [mv] koʻchiradi yoki nomini oʻzgartiradi. [rmdir] faqat boʻsh katalogni oʻchiradi, [rm -rf] esa hammasini soʻramasdan.",
        {
          formulas: [
            cmd("mkdir -p ~/audit/2026/{recon,exploits,reports}", "{} — bitta buyruqda uchta katalog"),
            cmd("touch report_{1..5}.md", "report_1.md … report_5.md"),
            cmd("cp -rp /etc/ssh ~/backup_ssh", "katalogni ruxsatlari bilan nusxalash"),
            cmd("mv old_scan.txt nmap_final.txt", "nomini oʻzgartirish"),
          ],
          warn: "rm -rf da savdo yoʻq: axlat qutisi yoʻq, qayta tiklash yoʻq. Ayniqsa root bilan yoʻlni ikki marta tekshiring.",
        },
      ),
      rule(
        "file: kengaytmaga ishonmang",
        "Magic bytes",
        "Linuxda kengaytma (.txt, .jpg) — faqat inson uchun yorliq. [file] buyrugʻi faylning birinchi baytlariga (magic bytes) qarab haqiqiy turini aytadi.",
        {
          formulas: [cmd("file rasm.jpg", "rasm.jpg: ELF 64-bit LSB pie executable — bu rasm emas, dastur!")],
          tip: "Hujumchi zararli dasturni «hisobot.pdf» deb nomlashi mumkin. Shubhali faylni ochishdan oldin file bilan tekshiring.",
        },
      ),
    ],
    examples: [
      group("path", "Yoʻllar", [
        wx("/home/nurislom/projects dasiz. /var/log ga nisbiy yoʻl bilan qanday borasiz?", "cd ../../../var/log", "Birinchi .. → /home/nurislom, ikkinchisi → /home, uchinchisi → /.", "Ildizdan keyin var/log ga tushamiz.", "Absolyut yoʻl bilan oddiyroq: cd /var/log — u qayerda turganingizga bogʻliq emas."),
        wx("Oldingi turgan katalogingizga bir buyruq bilan qaytish", "cd -", "$OLDPWD ga qaytaradi va yangi katalogni chiqaradi."),
      ]),
      group("files", "Fayllar bilan ishlash", [
        wx("~/kiber_kurs ichida hafta_1 … hafta_4, har birida nazariya, amaliyot, hisobot papkalarini yarating.", "mkdir -p ~/kiber_kurs/hafta_{1..4}/{nazariya,amaliyot,hisobot}", "{1..4} va {a,b,c} birga 12 ta katalog hosil qiladi.", "tree ~/kiber_kurs bilan tekshiring."),
        wx("~/audit/temp_files katalogini ichidagisi bilan oʻchirish", "rm -rf ~/audit/temp_files", "-r — rekursiv, -f — soʻramasdan."),
        wx("Katta jurnallarni hajm boʻyicha koʻrish", "ls -lhS /var/log", "-S eng kattasini birinchi chiqaradi."),
      ]),
    ],
    quiz: [
      q("Absolyut yoʻl qaysi?", ["/var/log/syslog", "log/syslog", "../log", "./syslog"], 0, "Absolyut yoʻl har doim / dan boshlanadi."),
      q("«..» nimani bildiradi?", ["Ota katalogni", "Joriy katalogni", "Uy katalogini", "Ildizni"], 0, ". — joriy, .. — bir pogʻona yuqori."),
      q("Yashirin fayllarni ham koʻrsatish:", ["ls -a", "ls -h", "ls -S", "ls -i"], 0, "Yashirin fayllar nuqta bilan boshlanadi: .bashrc."),
      q("Yetishmagan ota kataloglarni ham yaratadi:", ["mkdir -p", "mkdir -m", "touch -p", "cp -p"], 0, "-p (parents)."),
      q("Katalogni nusxalash uchun cp ga qaysi bayroq shart?", ["-r", "-i", "-v", "-f"], 0, "Rekursiv nusxa."),
      q("Faqat boʻsh katalogni oʻchiradi:", ["rmdir", "rm -rf", "rm -i", "del"], 0, "rm -r esa ichidagisi bilan oʻchiradi."),
      q("Fayl nomini oʻzgartirish:", ["mv", "cp", "rename-file", "touch"], 0, "mv eski yangi."),
      q("Faylning haqiqiy turini magic bytes boʻyicha aniqlaydi:", ["file", "type", "stat", "which"], 0, "file kengaytmaga emas, mazmunga qaraydi."),
    ],
    qa: [
      qa("Absolyut va nisbiy yoʻlning farqi? Misol keltiring.", "Absolyut / dan boshlanadi va har joydan bir xil: /etc/ssh/sshd_config. Nisbiy joriy katalogga bogʻliq: /etc da turganda ssh/sshd_config."),
      qa("Nima uchun «file» buyrugʻi xavfsizlik uchun muhim?", "Kengaytma oʻzgartirilishi mumkin: zararli ELF dastur «rasm.jpg» deb nomlanadi. file sarlavha baytlarini oʻqib, «ELF 64-bit executable» deb haqiqiy turini fosh qiladi."),
      qa("cp -p va cp -r ning vazifalari?", "-r — katalogni ichidagisi bilan nusxalaydi; -p — ruxsatlar, egasi va vaqt tamgʻalarini saqlaydi. Zaxira uchun odatda birga ishlatiladi: cp -rp."),
    ],
  }),

  // ── LX-10 Inode va havolalar ──
  "LX-10": techLesson({
    intro: "Fayl oʻz nomini bilmaydi! Bu bekatda inode tushunchasini va undan kelib chiqadigan ikki xil havolani — hardlink va softlink ni koʻramiz.",
    rules: [
      rule(
        "Inode",
        "Index node",
        "Diskdagi har bir faylga noyob raqam — [inode] beriladi. Inode da faylning barcha metamaʼlumoti turadi: egasi (UID/GID), ruxsatlari, hajmi, vaqtlari (ctime, mtime, atime) va maʼlumot qaysi bloklarda yotgani.\nFayl [nomi esa inode da emas]: u katalog ichidagi «nom → inode raqami» juftligi, xolos.",
        {
          formulas: [cmd("ls -i", "1-ustun — inode raqami"), cmd("stat fayl.txt", "inode, havolalar soni, ruxsat va uchta vaqt")],
        },
      ),
      rule(
        "Hardlink va softlink",
        "ln vs ln -s",
        "[Qattiq havola] (ln) — bir xil inode ga yana bitta teng huquqli nom. [Ramziy havola] (ln -s) — yangi inode li kichik fayl, ichida faqat asl faylning yoʻli yozilgan (Windowsdagi yorliq kabi).",
        {
          table: tbl(
            ["Xususiyat", "Hardlink (ln)", "Softlink (ln -s)"],
            [
              ["Inode", "asl fayl bilan bir xil", "yangi, alohida"],
              ["Asl fayl oʻchsa", "maʼlumot saqlanadi", "havola uziladi (broken link)"],
              ["Katalogga", "mumkin emas", "mumkin"],
              ["Boshqa diskka", "mumkin emas (bitta fayl tizimi)", "mumkin"],
            ],
            1,
          ),
          formulas: [cmd("ln secret.txt hard_secret.txt\nln [-s] secret.txt soft_secret.txt")],
          tip: "Maʼlumot diskdan faqat unga olib boruvchi [oxirgi] hardlink oʻchganda yoʻqoladi. «ls -l» dagi ruxsatdan keyingi raqam — havolalar soni.",
        },
      ),
    ],
    examples: [
      group("lab", "Azamatning tajribasi", [
        wx("echo \"kalit\" > secret.txt; ln secret.txt hard.txt; ln -s secret.txt soft.txt; ls -li — nima koʻrinadi?", "secret.txt va hard.txt bir xil inode, havolalar soni 2; soft.txt — boshqa inode, «l» turi va «-> secret.txt»", "Hardlink yangi fayl emas, eski inode ga yangi nom.", "Softlink ruxsati lrwxrwxrwx koʻrinadi."),
        wx("Endi «rm secret.txt». cat soft.txt va cat hard.txt nima beradi?", "soft.txt: No such file or directory; hard.txt: kalit", "Softlink ichida faqat «secret.txt» degan yoʻl bor edi — u yoʻq endi.", "Hardlink orqali inode va maʼlumot tirik."),
      ]),
      group("use", "Amaliy qoʻllash", [
        wx("/opt/tool/run.sh ni hamma joydan «tool» deb chaqirish", "sudo ln -s /opt/tool/run.sh /usr/local/bin/tool", "Softlink boshqa katalogga ham, boshqa diskka ham boʻla oladi.", "Absolyut yoʻl ishlating — nisbiy yoʻl havola joylashgan joyga nisbatan oʻqiladi."),
        wx("Uzilgan havolalarni topish", "find / -xtype l 2>/dev/null", "-xtype l — oxiri yoʻq joyga koʻrsatgan ramziy havolalar."),
      ]),
    ],
    quiz: [
      q("Inode da nima saqlanmaydi?", ["Fayl nomi", "Egasi (UID)", "Ruxsatlar", "Maʼlumot bloklari manzili"], 0, "Nom katalogda: «nom → inode»."),
      q("Inode raqamini koʻrsatadi:", ["ls -i", "ls -h", "ls -n", "ls -t"], 0, "-i — inode."),
      q("Hardlink yaratish:", ["ln asl.txt nom.txt", "ln -s asl.txt nom.txt", "cp -l asl.txt", "link -s"], 0, "-s qoʻshilsa softlink boʻladi."),
      q("Hardlink inode raqami asl fayl bilan…", ["Bir xil", "Har doim katta", "Boshqa", "Nol"], 0, "Ikkalasi bitta inode ning teng huquqli nomlari."),
      q("Asl fayl oʻchirilsa softlink:", ["Uziladi (broken)", "Asl faylni tiklaydi", "Maʼlumotni saqlaydi", "Hardlinkka aylanadi"], 0, "Ichida faqat yoʻl bor edi."),
      q("Katalogga qaysi havola yaratish mumkin?", ["Faqat softlink", "Faqat hardlink", "Ikkalasi ham", "Hech biri"], 0, "Kataloglarga hardlink taqiqlangan."),
      q("Boshqa disk boʻlimidagi faylga qaysi havola?", ["Softlink", "Hardlink", "Ikkalasi ham", "Hech biri"], 0, "Inode raqami faqat bitta fayl tizimi ichida maʼnoli."),
      q("Softlinkning ls -l dagi birinchi harfi:", ["l", "h", "s", "-"], 0, "lrwxrwxrwx … soft -> asl."),
    ],
    qa: [
      qa("Nima uchun hardlink asl fayl oʻchirilganda ham maʼlumotni yoʻqotmaydi?", "rm faqat nomni (katalog yozuvini) oʻchiradi va inode dagi havolalar sonini kamaytiradi. Inode va maʼlumot bloklari havolalar soni 0 boʻlgandagina boʻshatiladi; hardlink hali bor ekan, son ≥ 1."),
      qa("Hardlink va softlink ning 3 ta farqini ayting.", "1) Inode: hardlink — bir xil, softlink — yangi. 2) Asl fayl oʻchsa: hardlink ishlaydi, softlink uziladi. 3) Hardlink katalog va boshqa diskka mumkin emas, softlink mumkin."),
      qa("Fayl nomi qayerda saqlanadi?", "Ota katalogning ichida — «nom → inode raqami» juftligi sifatida; inode ning oʻzida nom yoʻq."),
    ],
  }),
};
