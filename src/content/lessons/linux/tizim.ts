import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 5 — Jarayonlar va tizim boshqaruvi (5-bob): LX-21 … LX-27. */
export const tizim: Record<string, StationLesson> = {
  // ── LX-21 Jarayonlar ──
  "LX-21": techLesson({
    intro: "Diskdagi fayl — harakatsiz dastur. Uni ishga tushirsangiz, u tirik jarayonga aylanadi. Bu bekatda jarayonlarni koʻrish, fonga oʻtkazish va toʻxtatishni oʻrganamiz.",
    rules: [
      rule(
        "Dastur, jarayon, PID",
        "Program vs process",
        "Ishga tushgan dasturga yadro xotira ajratadi va noyob raqam beradi — [PID]. Har jarayonning otasi bor — [PPID]: ota jarayon fork() va execve() bilan bolasini yaratadi. Tizim yonganda yadro birinchi boʻlib [PID 1] ni (systemd yoki init) ishga tushiradi; qolganlar uning shoxlari.",
        {
          formulas: [cmd("ps aux", "barcha jarayonlar: user, PID, %CPU, %MEM, buyruq"), cmd("pstree -p", "ota-bola daraxti PID lar bilan"), cmd("top  /  htop", "jonli monitor (htop rangli va qulay)")],
        },
      ),
      rule(
        "Fon va oldingi plan",
        "Jobs",
        "Buyruq oxiriga [&] qoʻyilsa, u fonda ishlaydi va terminal boʻshaydi. [jobs] fon vazifalarini koʻrsatadi, [fg %1] oldinga qaytaradi, [bg %1] toʻxtatilgan (Ctrl + Z) vazifani fonda davom ettiradi. [nohup buyruq &] — terminal yopilsa yoki SSH uzilsa ham jarayon ishlayveradi.",
        {
          formulas: [cmd("sleep 300 &\njobs\nfg %1")],
        },
      ),
      rule(
        "Signallar va kill",
        "Signals",
        "[kill PID] standart holatda [15 — SIGTERM] yuboradi: «iltimos, fayllarni saqlab, yopil». [kill -9 PID] — [SIGKILL]: yadro jarayonni darhol, soʻramasdan yoʻq qiladi. Nom boʻyicha: [killall] yoki [pkill].",
        {
          table: tbl(
            ["Signal", "Raqam", "Maʼnosi"],
            [
              ["SIGINT", "2", "Ctrl + C"],
              ["SIGKILL", "9", "majburiy, ushlab boʻlmaydi"],
              ["SIGTERM", "15", "muloyim toʻxtatish (standart)"],
              ["SIGTSTP", "20", "Ctrl + Z — toʻxtatib turish"],
            ],
            0,
          ),
          tip: "Avval kill (15), jarayon javob bermasa — kill -9. SIGKILL dan keyin dastur maʼlumotni saqlab ulgurmaydi.",
        },
      ),
      rule(
        "Kim ulangan, nima oʻzgarmoqda",
        "w, who, watch",
        "[w] va [who] — hozir serverga kim, qaysi IP dan ulangan va nima qilmoqda. [watch -n 1 buyruq] — buyruqni har soniyada qayta bajarib, natijani jonli koʻrsatadi.",
        {
          formulas: [cmd("watch -n 1 ss -tp", "ochiq TCP ulanishlarni jonli kuzatish")],
        },
      ),
    ],
    examples: [
      group("stop", "Osilib qolgan jarayon", [
        wx("sleep 300 & ni ishga tushirib, PID ini toping va toʻxtating.", "ps aux | grep sleep → kill -9 <PID>", "jobs yoki ps aux | grep sleep PID ni beradi.", "Oddiy holatda avval kill <PID> yetarli."),
        wx("Barcha apache2 jarayonlarini nom boʻyicha toʻxtatish", "sudo killall apache2", "PID qidirish shart emas."),
      ]),
      group("watch", "Kuzatish", [
        wx("Eng koʻp xotira yeyayotgan 5 ta jarayon", "ps aux --sort=-%mem | head -n 6", "Birinchi satr — sarlavha, shuning uchun 6."),
        wx("Uzoq skanerni SSH uzilsa ham davom ettirish", "nohup ./uzun_skript.sh > natija.log 2>&1 &", "nohup HUP signalini eʼtiborsiz qoldiradi."),
      ]),
    ],
    quiz: [
      q("Tizimdagi birinchi jarayon (PID 1):", ["systemd yoki init", "bash", "kernel", "login"], 0, "Qolganlari uning avlodlari."),
      q("Jarayonlarning ota-bola daraxti:", ["pstree", "ps -tree", "top -t", "jobs"], 0, "pstree -p PID lar bilan."),
      q("kill PID standart holatda qaysi signalni yuboradi?", ["SIGTERM (15)", "SIGKILL (9)", "SIGINT (2)", "SIGHUP (1)"], 0, "Muloyim toʻxtatish."),
      q("Jarayonni majburiy, darhol toʻxtatish:", ["kill -9", "kill -15", "kill -1", "kill -0"], 0, "SIGKILL ni ushlab boʻlmaydi."),
      q("Buyruqni fonda ishga tushirish:", ["oxiriga & qoʻyish", "oldiga ! qoʻyish", "bg buyruq", "Ctrl + C"], 0, "sleep 300 &."),
      q("Toʻxtatilgan vazifani fonda davom ettirish:", ["bg %1", "fg %1", "jobs %1", "kill %1"], 0, "fg — oldinga."),
      q("SSH uzilsa ham jarayon davom etishi uchun:", ["nohup", "watch", "jobs", "pkill"], 0, "No Hang Up."),
      q("Hozir kim ulanganini koʻrsatadi:", ["w", "ps", "id", "df"], 0, "who ham."),
    ],
    qa: [
      qa("kill -15 (SIGTERM) va kill -9 (SIGKILL) ning farqi nima?", "SIGTERM dasturga yopilishni «soʻraydi» — u fayllarini saqlab, toza chiqishi mumkin; dastur uni eʼtiborsiz ham qoldirishi mumkin. SIGKILL ni yadro bajaradi — jarayon darhol yoʻq qilinadi, saqlashga imkon yoʻq."),
      qa("Dastur va jarayon farqi?", "Dastur — diskdagi harakatsiz fayl. Jarayon — uning ishlayotgan nusxasi: xotirasi, PID, PPID va holati bor. Bitta dasturdan bir nechta jarayon boʻlishi mumkin."),
      qa("Ctrl + Z dan keyin jarayonni qanday davom ettirasiz?", "fg — oldingi planda, bg — fonda; jobs bilan raqamini koʻrib, fg %1 kabi tanlash mumkin."),
    ],
  }),

  // ── LX-22 dpkg va APT ──
  "LX-22": techLesson({
    intro: "Debian, Ubuntu va Kalida dasturlar .deb paketlarida keladi. Paket boshqaruvi ikki pogʻonali: pastda dpkg, ustida aqlli APT.",
    rules: [
      rule(
        "dpkg — pastki pogʻona",
        "Debian package manager",
        "[dpkg] lokal .deb faylni oʻrnatadi (-i), oʻchiradi (-r), oʻrnatilganlarni koʻrsatadi (-l). Lekin u internetdagi omborlarga ulanmaydi va [bogʻliqliklarni] (dependencies) oʻzi topib oʻrnatmaydi.\nBir paket ikkinchisini, u uchinchisini talab qilib tizim chigal holatga tushishi [Dependency Hell] deyiladi.",
        {
          formulas: [cmd("sudo dpkg -i dastur.deb"), cmd("dpkg -l | grep nmap", "nmap oʻrnatilganmi")],
        },
      ),
      rule(
        "APT — yuqori pogʻona",
        "Advanced Package Tool",
        "[APT] /etc/apt/sources.list va sources.list.d/ dagi rasmiy omborlardan paketlar roʻyxatini oladi, bogʻliqliklarni hisoblab, hammasini yuklaydi va oʻrnatish uchun dpkg ga beradi.",
        {
          formulas: [cmd("deb http://http.kali.org/kali kali-rolling main contrib non-free non-free-firmware", "Kalining rasmiy ombori")],
          warn: "sources.list ga notanish omborlarni qoʻshmang: ombor egasi tizimingizga istalgan paketni root huquqi bilan oʻrnata oladi.",
        },
      ),
      rule(
        "Asosiy apt buyruqlari",
        "Daily use",
        "[apt update] faqat roʻyxatni (indeksni) yangilaydi, [apt full-upgrade] oʻrnatilgan paketlarni yangilaydi. [purge] paketni sozlamalari bilan oʻchiradi, [autoremove] keraksiz qoldiqlarni tozalaydi.",
        {
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["sudo apt update && sudo apt full-upgrade -y", "indeksni yangilash va tizimni yangilash"],
              ["apt search gobuster / apt show gobuster", "qidirish va maʼlumot"],
              ["sudo apt install htop tree -y", "oʻrnatish"],
              ["sudo apt --fix-broken install", "dpkg -i dan keyin yetishmagan bogʻliqliklarni tuzatish"],
              ["sudo apt purge paket && sudo apt autoremove -y", "toʻliq tozalash"],
            ],
            0,
          ),
        },
      ),
    ],
    examples: [
      group("deb", "Lokal .deb", [
        wx("chrome.deb ni oʻrnatdingiz, dpkg bogʻliqlik xatosi berdi.", "sudo apt --fix-broken install", "APT yetishmagan kutubxonalarni ombordan topib oʻrnatadi va paketni tugatadi."),
        wx("/usr/bin/nmap qaysi paketga tegishli?", "dpkg -S /usr/bin/nmap", "-S — fayl egasi paketni qidiradi."),
      ]),
      group("apt", "APT bilan", [
        wx("apt install «Unable to locate package» deyapti.", "sudo apt update ni bajarish", "Indeks eskirgan boʻlishi mumkin — yangi paketlar roʻyxatda yoʻq."),
        wx("Paketni sozlamalari bilan olib tashlab, qoldiqlarni tozalash", "sudo apt purge paket_nomi && sudo apt autoremove -y", "remove /etc dagi sozlamalarni qoldiradi, purge — yoʻq."),
      ]),
    ],
    quiz: [
      q("Bogʻliqliklarni avtomatik hal qiladi:", ["apt", "dpkg", "tar", "make"], 0, "dpkg buni qila olmaydi."),
      q("Lokal .deb faylni oʻrnatish:", ["dpkg -i", "dpkg -r", "apt search", "dpkg -l"], 0, "-i install."),
      q("apt update nima qiladi?", ["Paketlar roʻyxatini (indeksni) yangilaydi", "Barcha paketlarni yangilaydi", "Yangi yadro oʻrnatadi", "Ombor qoʻshadi"], 0, "Yangilash — upgrade / full-upgrade."),
      q("Omborlar manzili saqlanadigan fayl:", ["/etc/apt/sources.list", "/etc/apt.conf", "/var/lib/dpkg", "/etc/repos"], 0, "va sources.list.d/."),
      q("Paketni sozlamalari bilan oʻchirish:", ["apt purge", "apt remove", "apt clean", "dpkg -l"], 0, "remove sozlamalarni qoldiradi."),
      q("Keraksiz bogʻliqliklarni tozalash:", ["apt autoremove", "apt autoclean", "apt purge -a", "dpkg -c"], 0, "Endi hech kimga kerak boʻlmagan paketlar."),
      q("Dependency Hell nima?", ["Bogʻliqliklar chigalligi", "Yadro xatosi", "Disk toʻlishi", "Ombor ishlamasligi"], 0, "Paketlar bir-birini zanjir boʻlib talab qiladi."),
      q("Fayl qaysi paketdan ekanini topish:", ["dpkg -S", "dpkg -i", "apt show", "which -p"], 0, "search."),
    ],
    qa: [
      qa("dpkg va apt oʻrtasida qanday farq bor? Dependency Hell nima?", "dpkg — lokal .deb ni oʻrnatadi, lekin omborlarga ulanmaydi va bogʻliqliklarni oʻrnatmaydi. apt omborlardan paket va barcha bogʻliqliklarini yuklab, dpkg ga beradi. Dependency Hell — paketlar bir-birini zanjir boʻlib talab qilib, tizim chigal holatga tushishi."),
      qa("apt update va apt full-upgrade farqi?", "update — faqat omborlardagi paketlar roʻyxatini yangilaydi; full-upgrade — oʻrnatilgan paketlarni yangi versiyaga oʻtkazadi (kerak boʻlsa eskilarini oʻchirib ham)."),
      qa("Nima uchun notanish omborni qoʻshish xavfli?", "APT paketlarni root huquqi bilan oʻrnatadi; ombor egasi xohlagan kodni tizimingizga kiritishi mumkin."),
    ],
  }),

  // ── LX-23 Arxivlash ──
  "LX-23": techLesson({
    intro: "Zaxira olish, jurnallarni yuborish, manba kodini tarqatish — hammasi arxiv. Bu bekatda arxivlash va siqishni farqlaymiz va tar bayroqlarini oʻrganamiz.",
    rules: [
      rule(
        "Arxivlash va siqish",
        "Archive vs compress",
        "[Arxivlash] — koʻp fayl va katalogni ruxsatlari va tuzilmasi bilan bitta faylga jamlash ([tar]). [Siqish] — hajmni algoritm bilan kichraytirish (gzip, bzip2, xz, zstd). tar bayroqlar bilan ikkalasini birga bajaradi.",
      ),
      rule(
        "tar bayroqlari",
        "Tape archive",
        "[c] — yaratish, [x] — ochish, [t] — ichini koʻrish, [v] — jarayonni koʻrsatish, [f] — fayl nomi (oxirida turadi!). Siqish: [z] gzip, [j] bzip2, [J] xz. [-C] — qayerga ochish.",
        {
          table: tbl(
            ["Format", "Yaratish", "Ochish"],
            [
              [".tar", "tar -cvf backup.tar /etc/ssh", "tar -xvf backup.tar"],
              [".tar.gz", "tar -czvf logs.tar.gz /var/log", "tar -xzvf logs.tar.gz -C /tmp"],
              [".tar.bz2", "tar -cjvf src.tar.bz2 ./project", "tar -xjvf src.tar.bz2"],
              [".tar.xz", "tar -cJvf kernel.tar.xz ./linux", "tar -xJvf kernel.tar.xz"],
            ],
            0,
          ),
          tip: "Tezlik va siqish: gzip — tez; bzip2 — kuchliroq; xz — eng kuchli, sekinroq (yadro kodi shu formatda).",
        },
      ),
      rule(
        "zip va 7z",
        "Cross-platform",
        "[zip -r] Windows bilan ham ochiladigan universal format. [7z] yuqori siqish va [AES-256] parolli shifrlash beradi.",
        {
          formulas: [cmd("zip -r hisobot.zip ./hisobot_papka\nunzip hisobot.zip"), cmd("7z a -p maxfiy.7z ./hujjatlar\n7z x maxfiy.7z", "-p parolni soʻraydi — uni buyruq satriga yozmang")],
          warn: "Parolni buyruqning oʻziga yozsangiz (-pParol), u shell tarixida va ps roʻyxatida koʻrinib qoladi.",
        },
      ),
    ],
    examples: [
      group("backup", "Zaxira", [
        wx("/etc ni bugungi sana bilan gzip arxivga oling.", "sudo tar -czvf etc_$(date +%F).tar.gz /etc", "$(date +%F) → 2026-12-05 kabi sana.", "Ruxsatlar arxivda saqlanadi."),
        wx("Arxivni ochmasdan ichida nima borligini koʻrish", "tar -tzvf etc_2026-12-05.tar.gz", "t — list."),
      ]),
      group("open", "Ochish", [
        wx("logs.tar.gz ni /tmp/logs ichiga ochish", "mkdir -p /tmp/logs && tar -xzvf logs.tar.gz -C /tmp/logs", "-C — maqsad katalog."),
        wx("Fayl .tar.xz. Qaysi harf kerak?", "J (katta): tar -xJvf fayl.tar.xz", "kichik j — bzip2."),
      ]),
    ],
    quiz: [
      q("tar da yangi arxiv yaratish harfi:", ["c", "x", "t", "f"], 0, "x — ochish, t — roʻyxat."),
      q("gzip bilan siqish uchun tar harfi:", ["z", "j", "J", "g"], 0, "j — bzip2, J — xz."),
      q("Arxivni boshqa katalogga ochish:", ["-C katalog", "-d katalog", "-o katalog", "> katalog"], 0, "Katta C."),
      q("Eng kuchli siqadigan, lekin sekinroq:", ["xz", "gzip", "zip", "tar"], 0, ".tar.xz."),
      q("Faqat arxivlaydi, siqmaydi:", ["tar -cvf", "tar -czvf", "gzip", "7z a"], 0, ".tar."),
      q("Parol bilan AES-256 shifrlash imkoni bor:", ["7z", "tar", "gzip", "bzip2"], 0, "zip ham parol qoʻyadi, lekin 7z ning AES-256 i kuchli."),
      q("tar da f bayrogʻi:", ["Arxiv fayl nomi", "Majburiy", "Filtr", "Tezkor"], 0, "Undan keyin fayl nomi keladi."),
      q("Windows bilan eng mos format:", ["zip", "tar.xz", "tar.bz2", "cpio"], 0, "Universal."),
    ],
    qa: [
      qa("Arxivlash va siqish farqi nima?", "Arxivlash koʻp faylni tuzilmasi va ruxsatlari bilan bitta faylga jamlaydi (tar), hajmni kamaytirmaydi. Siqish fayl hajmini algoritm bilan kichraytiradi (gzip, xz). tar.gz — ikkalasi birga."),
      qa("tar -czvf ning har bir harfini tushuntiring.", "c — yaratish, z — gzip bilan siqish, v — jarayonni koʻrsatish, f — undan keyingi soʻz arxiv nomi."),
      qa("Nima uchun parolni buyruq satriga yozmaslik kerak?", "Buyruq shell tarixida (~/.bash_history) saqlanadi va ishlab turganda boshqa userlar ps orqali argumentlarni koʻrishi mumkin."),
    ],
  }),

  // ── LX-24 Xotira va disklar ──
  "LX-24": techLesson({
    intro: "Server sekinlashdi yoki «No space left on device» chiqdi. Maʼmur darhol xotira, disk va qurilmalarni tekshiradi — bu bekat shu tekshiruv haqida.",
    rules: [
      rule(
        "Xotira va joy",
        "free, df, du",
        "[free -h] — RAM va Swap. [df -hT] — har bir ulangan boʻlim: fayl tizimi turi, hajmi, boʻsh joyi. [du -sh] — aynan qaysi katalog qancha joy egallagan.",
        {
          formulas: [cmd("free -h"), cmd("df -hT"), cmd("sudo du -sh /var/* | sort -h", "eng katta kataloglar oxirida")],
        },
      ),
      rule(
        "Inode tugashi",
        "df -i",
        "Disk GB lab boʻsh tursa ham «No space left» chiqishi mumkin: millionlab mayda fayllar [inode] limitini tugatadi. [df -i] inode bandligini koʻrsatadi.",
        {
          tip: "Koʻpincha aybdor — tozalanmagan sessiya yoki kesh fayllari (masalan, /var/lib/php/sessions).",
        },
      ),
      rule(
        "Boʻlimlash, formatlash, ulash",
        "lsblk, fdisk, mkfs, mount",
        "[lsblk] disklarni daraxt koʻrinishida, [fdisk -l] boʻlimlar jadvalini (MBR/GPT) koʻrsatadi. [mkfs.ext4] boʻlimda fayl tizimi yaratadi, [mount] katalogga ulaydi, [umount] xavfsiz uzadi. Qayta yonganda avtomatik ulanishi uchun boʻlimning [UUID] si (blkid) [/etc/fstab] ga yoziladi.",
        {
          formulas: [
            cmd("lsblk\nsudo fdisk -l"),
            cmd("sudo mkfs.ext4 /dev/sdb1", "DIQQAT: boʻlimdagi maʼlumot oʻchadi"),
            cmd("sudo mount /dev/sdb1 /mnt/data\nsudo umount /mnt/data"),
            cmd("sudo blkid /dev/sdb1", "UUID ni fstab uchun olish"),
          ],
          warn: "fstab dagi xato tizimni yuklanmay qoldirishi mumkin. Yozgandan keyin «sudo mount -a» bilan tekshiring — xato boʻlsa hozir chiqadi, qayta yonishda emas.",
        },
      ),
      rule(
        "Qurilmalar",
        "Hardware inspection",
        "[lspci] — ona platadagi PCI qurilmalar (videokarta, tarmoq kartasi), [lsusb] — USB qurilmalar (masalan, tashqi Wi-Fi adapter), [lshw] va [lscpu] — toʻliq apparat va protsessor hisoboti.",
      ),
    ],
    examples: [
      group("space", "Joy qayerga ketdi?", [
        wx("/ boʻlimi 98% toʻla. Qaysi katalog aybdor?", "sudo du -sh /* 2>/dev/null | sort -h | tail", "Eng kattasiga kirib, xuddi shuni takrorlang (masalan /var/log)."),
        wx("df boʻsh joy koʻrsatadi, lekin fayl yaratib boʻlmaydi.", "df -i", "IUse% 100% boʻlsa — inode tugagan: mayda fayllarni toping va tozalang."),
      ]),
      group("disk", "Yangi disk", [
        wx("Yangi /dev/sdb1 ni ext4 qilib /mnt/data ga ulang.", "sudo mkfs.ext4 /dev/sdb1 && sudo mkdir -p /mnt/data && sudo mount /dev/sdb1 /mnt/data", "Avval lsblk bilan qurilma nomini aniq tekshiring.", "df -hT bilan natijani koʻring."),
        wx("Ulangan USB Wi-Fi adapter tizimda koʻrinadimi?", "lsusb", "Ishlab chiqaruvchi va model satri chiqadi."),
      ]),
    ],
    quiz: [
      q("RAM va Swap ni koʻrsatadi:", ["free -h", "df -h", "du -h", "lsblk"], 0, "-h — tushunarli birliklar."),
      q("Boʻlimlar bandligi va fayl tizimi turi:", ["df -hT", "du -sh", "free -t", "mount -h"], 0, "T — type."),
      q("Katalog egallagan joy:", ["du -sh", "df -sh", "ls -s", "free -d"], 0, "Disk Usage."),
      q("Boʻsh joy bor, lekin fayl yaratilmaydi. Nimani tekshirasiz?", ["df -i", "free -h", "lspci", "uname"], 0, "Inode tugagan boʻlishi mumkin."),
      q("Disklarni daraxt koʻrinishida koʻrsatadi:", ["lsblk", "lspci", "fdisk -x", "tree /dev"], 0, "Block devices."),
      q("Qayta yonganda avtomatik ulanish uchun fayl:", ["/etc/fstab", "/etc/mtab", "/etc/disks", "/boot/fstab"], 0, "UUID bilan yoziladi."),
      q("USB qurilmalar roʻyxati:", ["lsusb", "lspci", "lsblk", "lsmod"], 0, "lspci — PCI."),
      q("fstab ni yozgandan keyin xatoni tekshirish:", ["sudo mount -a", "sudo fstab -t", "reboot", "lsblk -f"], 0, "Barcha yozuvlarni hozir ulab koʻradi."),
    ],
    qa: [
      qa("df va du ning farqi?", "df — boʻlimlar darajasida: umumiy, band va boʻsh joy. du — katalog va fayllar darajasida: aynan nima joy egallayotgani."),
      qa("Diskda joy bor, lekin «No space left on device» chiqyapti. Sababi va tekshiruvi?", "Inode lar tugagan boʻlishi mumkin — millionlab mayda fayllar. df -i bilan IUse% ni tekshirish va mayda fayllar koʻp katalogni topib tozalash kerak."),
      qa("Yangi diskni doimiy ulash uchun qanday qadamlar kerak?", "lsblk bilan nomini aniqlash → mkfs bilan fayl tizimi → katalog yaratib mount → blkid bilan UUID olib /etc/fstab ga yozish → mount -a bilan tekshirish."),
    ],
  }),

  // ── LX-25 Jurnallar ──
  "LX-25": techLesson({
    intro: "Har qanday hujumni fosh etish va nosozlik sababini topish jurnallardan boshlanadi. Bu bekatda qaysi jurnal nimani yozishini va ularni qanday oʻqishni oʻrganamiz.",
    rules: [
      rule(
        "/var/log: asosiy jurnallar",
        "Traditional logs",
        "Anʼanaviy jurnallar [/var/log] da turadi.",
        {
          table: tbl(
            ["Jurnal", "Nima yoziladi"],
            [
              ["auth.log (RHEL: secure)", "eng muhim xavfsizlik jurnali: kirishlar, SSH, xato parollar, sudo buyruqlari"],
              ["syslog (RHEL: messages)", "tizim va xizmatlarning umumiy xabarlari"],
              ["kern.log", "yadro va drayver xabarlari"],
              ["apache2/access.log", "veb-serverga kelgan har bir soʻrov"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Ikkilik jurnallar: wtmp, btmp",
        "last, lastb",
        "Ular matn emas — cat bilan oʻqib boʻlmaydi. [wtmp] — muvaffaqiyatli kirib-chiqishlar ([last]), [btmp] — muvaffaqiyatsiz urinishlar ([sudo lastb]), lastlog — har bir user oxirgi marta qachon kirgani.",
        {
          formulas: [cmd("last -n 10", "oxirgi 10 ta kirish"), cmd("sudo lastb | head", "muvaffaqiyatsiz urinishlar")],
        },
      ),
      rule(
        "journalctl va dmesg",
        "systemd journal",
        "Zamonaviy tizimlarda systemd-journald hamma xabarni markaziy jurnalda yigʻadi; uni [journalctl] oʻqiydi. [dmesg -T] — yadro xabarlari odam oʻqiydigan vaqt bilan.",
        {
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["journalctl -u ssh", "faqat ssh xizmati xabarlari"],
              ["journalctl -f", "jonli kuzatish"],
              ["journalctl -p err -b", "joriy yonishdagi barcha xatolar"],
              ["journalctl --since \"1 hour ago\"", "oxirgi bir soat"],
              ["sudo dmesg -T | tail -n 30", "yangi ulangan qurilma, apparat xatolari"],
            ],
            0,
          ),
          tip: "Hujumchi izini yashirish uchun koʻpincha jurnallarni tozalaydi. Jurnallarni alohida serverga yuborib turish (markaziy log server, SIEM) shu sababli muhim.",
        },
      ),
    ],
    examples: [
      group("ssh", "SSH tekshiruvi", [
        wx("SSH xizmatining oxirgi 20 ta xabari", "sudo journalctl -u ssh -n 20", "-n — oxirgi N satr."),
        wx("Bugun nechta xato parol kiritilgan?", "sudo grep -c \"Failed password\" /var/log/auth.log", "Juda koʻp boʻlsa — kimdir parol terib koʻrmoqda: IP larni ajratib bloklash kerak (39-bekat)."),
      ]),
      group("hw", "Tizim", [
        wx("Fleshka ulandi, lekin koʻrinmayapti. Yadro nima dedi?", "sudo dmesg -T | tail -n 30", "Qurilma nomi (sdb) yoki xato xabari chiqadi."),
        wx("Joriy yonishdagi barcha xatolar", "journalctl -p err -b", "-p err — xato va undan jiddiyroq, -b — shu yonish."),
      ]),
    ],
    quiz: [
      q("SSH kirishlari va sudo buyruqlari yoziladigan jurnal:", ["/var/log/auth.log", "/var/log/syslog", "/var/log/kern.log", "/var/log/dpkg.log"], 0, "Eng muhim xavfsizlik jurnali."),
      q("wtmp faylini oʻqish:", ["last", "cat", "less", "tail"], 0, "Ikkilik fayl."),
      q("Muvaffaqiyatsiz kirish urinishlari:", ["sudo lastb", "last", "who", "w"], 0, "btmp fayli."),
      q("Faqat bitta xizmatning jurnali:", ["journalctl -u ssh", "journalctl -f", "journalctl -b", "dmesg -u"], 0, "-u — unit."),
      q("Jurnalni jonli kuzatish:", ["journalctl -f", "journalctl -l", "journalctl -n", "journalctl -x"], 0, "follow."),
      q("Yadro xabarlari:", ["dmesg", "last", "wtmp", "who"], 0, "kern.log ham."),
      q("journalctl -p err -b nimani chiqaradi?", ["Joriy yonishdagi xatolar", "Barcha ogohlantirishlar", "Faqat SSH", "Oxirgi soat"], 0, "-b — boot."),
      q("Nima uchun jurnallarni alohida serverga yuborish foydali?", ["Hujumchi lokal jurnalni oʻchirsa ham nusxa qoladi", "Disk tejaladi", "Tezroq yoziladi", "Shifrlanadi"], 0, "Markaziy log / SIEM."),
    ],
    qa: [
      qa("Nima uchun /var/log/wtmp faylini cat bilan oʻqib boʻlmaydi va u qaysi buyruq bilan koʻriladi?", "U ikkilik (binary) formatda yozilgan; cat tushunarsiz belgilar chiqaradi. last buyrugʻi uni oʻqib, kirish-chiqishlar tarixini jadval qilib koʻrsatadi."),
      qa("Server buzilgan deb gumon qilsangiz, qaysi jurnallarni birinchi tekshirasiz?", "auth.log (kirishlar, sudo), last va lastb (kim qachon kirgan, urinishlar), journalctl -u ssh, veb-server boʻlsa access.log va error.log."),
      qa("journalctl da faqat oxirgi bir soatdagi SSH xabarlarini qanday chiqarasiz?", "sudo journalctl -u ssh --since \"1 hour ago\""),
    ],
  }),

  // ── LX-26 Cron ──
  "LX-26": techLesson({
    intro: "Maʼmur har kecha soat 3 da zaxira olish uchun uygʻonmaydi — buni cron qiladi. Bu bekatda crontab ning besh maydonini oʻqish va yozishni oʻrganamiz.",
    rules: [
      rule(
        "cron va crontab",
        "Scheduler",
        "[cron] — vaqt boʻyicha vazifalarni bajaradigan demon. Har foydalanuvchi oʻz jadvalini [crontab -e] bilan tahrirlaydi, [crontab -l] bilan koʻradi. Tizim jadvallari [/etc/crontab] va [/etc/cron.d/] da — u yerda buyruqdan oldin qaysi foydalanuvchi nomidan bajarilishi ham yoziladi.",
      ),
      rule(
        "Besh vaqt maydoni",
        "Cron syntax",
        "Tartib: [daqiqa] [soat] [oy kuni] [oy] [hafta kuni], keyin buyruq. «*» — har qanday qiymat, «*/15» — har 15 da, «1-5» — oraliq, «1,15» — roʻyxat.",
        {
          table: tbl(
            ["Maydon", "Qiymatlar"],
            [
              ["daqiqa", "0–59"],
              ["soat", "0–23"],
              ["oy kuni", "1–31"],
              ["oy", "1–12"],
              ["hafta kuni", "0–7 (0 va 7 — yakshanba, 1 — dushanba)"],
            ],
            0,
          ),
          formulas: [
            cmd("30 2 * * * /usr/bin/tar -czf /backup/web_$(date +\\%F).tar.gz /var/www", "har kuni 02:30 da zaxira"),
            cmd("*/15 * * * * /home/ixlosbek/scripts/health_check.sh", "har 15 daqiqada"),
            cmd("0 8 * * 1 /usr/bin/find /tmp -type f -mtime +7 -delete", "har dushanba 08:00 da"),
          ],
          warn: "crontab ichida % maxsus belgi — date +\\%F kabi ekranlash kerak. Buyruqlarga toʻliq yoʻl yozing: cron ning $PATH i juda qisqa.",
        },
      ),
      rule(
        "Xavfsizlik nigohi",
        "Auditing cron",
        "Cron vazifasi doimiy ravishda, koʻpincha root nomidan ishlaydi. Shuning uchun audit paytida barcha jadvallar va ular chaqiradigan skriptlar tekshiriladi: skriptni oddiy user [oʻzgartira olmasligi] kerak.",
        {
          formulas: [cmd("sudo ls -la /etc/cron.d /etc/cron.daily\nsudo crontab -l -u root", "tizim va root jadvallari")],
        },
      ),
    ],
    examples: [
      group("read", "Jadvalni oʻqish", [
        wx("«0 4 * * 5 /opt/backup.sh» qachon ishlaydi?", "Har juma soat 04:00 da", "0 — daqiqa, 4 — soat, 5 — hafta kuni (juma)."),
        wx("«0 0 1 * *» qachon?", "Har oyning 1-kuni yarim tunda", "Oy kuni = 1, qolganlari har qanday."),
      ]),
      group("write", "Jadval yozish", [
        wx("Har 5 daqiqada vaqtni ~/cron_test.log ga yozish", "*/5 * * * * date >> $HOME/cron_test.log", "crontab -e bilan qoʻshing; 10 daqiqadan soʻng faylni tekshiring."),
        wx("Ish kunlari soat 18:00 da hisobot skripti", "0 18 * * 1-5 /home/ali/hisobot.sh", "1-5 — dushanbadan jumagacha."),
      ]),
    ],
    quiz: [
      q("Oʻz cron jadvalingizni tahrirlash:", ["crontab -e", "crontab -l", "cron -e", "vim /etc/cron"], 0, "-l — koʻrish."),
      q("Crontab ning birinchi maydoni:", ["Daqiqa", "Soat", "Oy kuni", "Hafta kuni"], 0, "daqiqa soat kun oy hafta_kuni."),
      q("«*/15 * * * *» maʼnosi:", ["Har 15 daqiqada", "Har soatning 15-daqiqasida", "Har 15 soatda", "Kuniga 15 marta"], 0, "*/N — qadam."),
      q("«0 4 * * 5» qachon?", ["Har juma 04:00", "Har 5-kuni 04:00", "Har kuni 05:04", "Mayda har kuni"], 0, "5 — hafta kuni."),
      q("Hafta kunida 0 nimani bildiradi?", ["Yakshanba", "Dushanba", "Shanba", "Har kun"], 0, "7 ham yakshanba."),
      q("Tizim cron jadvallari katalogi:", ["/etc/cron.d", "/var/cron", "/home/cron", "/usr/cron"], 0, "va /etc/crontab."),
      q("crontab ichida date +%F ni qanday yozish kerak?", ["date +\\%F", "date +%%F", "date '+F'", "oʻzgarishsiz"], 0, "% — maxsus belgi."),
      q("Cron skriptlari auditida asosiy savol:", ["Skriptni oddiy user oʻzgartira oladimi", "Skript qancha uzun", "Qaysi muharrirda yozilgan", "Nomi nima"], 0, "Root nomidan ishlaydigan skript hamma uchun yoziladigan boʻlmasligi kerak."),
    ],
    qa: [
      qa("Crontab jadvalida «0 4 * * 5» yozuvi vazifa qachon bajarilishini anglatadi?", "Har juma kuni soat 04:00 da (0 — daqiqa, 4 — soat, oy kuni va oy — har qanday, 5 — juma)."),
      qa("Foydalanuvchi crontabi va /etc/crontab ning farqi?", "Foydalanuvchi crontabi (crontab -e) shu user nomidan ishlaydi va 5 vaqt maydoni + buyruqdan iborat. /etc/crontab va /etc/cron.d dagi yozuvlarda vaqtdan keyin qaysi user nomidan bajarilishi ham yoziladi."),
      qa("Nima uchun cron dagi buyruqlarga toʻliq yoʻl yoziladi?", "cron vazifalari qisqa $PATH bilan ishlaydi; terminalda ishlagan buyruq cron da «command not found» berishi mumkin."),
    ],
  }),

  // ── LX-27 Chuqur APT va butunlik ──
  "LX-27": techLesson({
    intro: "Paket ichida nima bor, bir nechta ombordan qaysi biri ustun, va tizim fayllarini kimdir oʻzgartirdimi — bu bekat professional maʼmur savollariga javob beradi.",
    rules: [
      rule(
        ".deb paket ichida",
        "Package anatomy",
        "Har .deb aslida [ar] arxivi: [debian-binary] (format versiyasi), [data.tar.xz] (dasturning fayllari), [control.tar.xz] (paket pasporti).",
        {
          table: tbl(
            ["Element", "Vazifasi"],
            [
              ["control", "nom, versiya, arxitektura; Depends, Pre-Depends, Recommends, Suggests, Conflicts, Breaks, Provides, Replaces"],
              ["preinst / postinst", "fayllar yoyilishidan oldin / keyin ishlaydigan skriptlar (masalan, xizmat userini yaratish)"],
              ["prerm / postrm", "oʻchirishdan oldin / keyin (xizmatni toʻxtatish, tozalash)"],
              ["conffiles", "yangilanishda APT ustidan yozmaydigan sozlama fayllari"],
              ["md5sums", "har bir faylning nazorat yigʻindisi"],
            ],
            0,
          ),
          formulas: [cmd("dpkg -I paket.deb\ndpkg -c paket.deb", "control maʼlumoti va fayllar roʻyxati — oʻrnatmasdan")],
          warn: "Maintainer skriptlari root huquqi bilan ishlaydi. Notanish manbadan olingan .deb ni oʻrnatishdan oldin dpkg -I / -c bilan koʻzdan kechiring.",
        },
      ),
      rule(
        "Metapaketlar, Pinning, Multi-Arch",
        "Advanced APT",
        "Kali [metapaketlari] yuzlab vositani bitta buyruq bilan oʻrnatadi: kali-linux-default, kali-linux-large, kali-tools-web, kali-tools-forensics …\n[APT Pinning] (/etc/apt/preferences) bir nechta ombor boʻlganda ustuvorlikni belgilaydi: 100 — oʻrnatilgan, 500 — standart, 990 — maqsadli reliz, 1001+ — hatto eski versiyaga qaytishga majburlaydi.\n[Multi-Arch] — 64-bitli tizimda 32-bitli (i386) paketlar.",
        {
          formulas: [cmd("sudo dpkg --add-architecture i386 && sudo apt update")],
        },
      ),
      rule(
        "Butunlik nazorati: dpkg -V va AIDE",
        "Integrity checking",
        "[dpkg --verify] (dpkg -V) oʻrnatilgan fayllarni paket bazasidagi md5sums bilan solishtiradi. Natijadagi [5] — fayl mazmuni asl paketdagidan farq qiladi; c — bu sozlama fayli (oʻzgarishi mumkin).\n[AIDE] butun fayl tizimining xesh bazasini yaratib, keyinroq ruxsatsiz oʻzgarishlarni topadi — trojan yoki rootkit almashtirgan tizim fayllari shunday fosh boʻladi.",
        {
          formulas: [
            cmd("sudo dpkg --verify", "??5?????? c /etc/ssh/sshd_config"),
            cmd("sudo apt install aide -y\nsudo aideinit\nsudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db\nsudo aide.wrapper --check", "baza yaratish va tekshirish"),
          ],
          tip: "AIDE bazasini toza tizimda yarating va uni boshqa joyda (faqat oʻqiladigan muhitda) saqlang — hujumchi bazani ham oʻzgartira olmasin.",
        },
      ),
    ],
    examples: [
      group("verify", "Butunlik", [
        wx("dpkg --verify «??5?????? /usr/bin/ls» chiqardi (c belgisisiz). Nima qilasiz?", "Jiddiy signal: tizim dasturi oʻzgargan — hodisa sifatida tekshirish", "c yoʻq — bu sozlama emas, dastur.", "dpkg -S /usr/bin/ls bilan paketni topib, ishonchli manbadan qayta oʻrnatish va hodisani tergov qilish kerak."),
        wx("/etc/ssh/sshd_config uchun «5 c» chiqdi.", "Odatda normal: sozlamani maʼmur oʻzgartirgan", "Baribir oʻzgarish siz qilganingizmi — diff bilan tekshiring."),
      ]),
      group("deb", "Paketni tekshirish", [
        wx("paket.deb ni oʻrnatmasdan qanday fayllar qoʻshishini bilish", "dpkg -c paket.deb", "Fayllar roʻyxati va ruxsatlari chiqadi."),
        wx("Kalida veb-tahlil vositalarini toʻplam qilib oʻrnatish", "sudo apt install kali-tools-web", "Metapaket — bogʻliqliklari orqali butun toʻplam."),
      ]),
    ],
    quiz: [
      q(".deb paket aslida qanday arxiv?", ["ar", "zip", "rar", "7z"], 0, "ichida debian-binary, control.tar.xz, data.tar.xz."),
      q("Paket oʻrnatilgandan keyin ishlaydigan skript:", ["postinst", "preinst", "prerm", "postrm"], 0, "Masalan, xizmat userini yaratadi."),
      q("Yangilanishda APT ustidan yozmaydigan sozlamalar roʻyxati:", ["conffiles", "md5sums", "control", "Depends"], 0, "Maʼmur oʻzgarishlari saqlanadi."),
      q("dpkg --verify natijasidagi 5:", ["Fayl mazmuni oʻzgargan (MD5 farq)", "5-versiya", "5 ta xato", "Fayl yoʻq"], 0, "MD5 nazorat yigʻindisi mos emas."),
      q("Butun fayl tizimi xesh bazasini yaratadi:", ["AIDE", "APT", "dpkg -l", "cron"], 0, "Advanced Intrusion Detection Environment."),
      q("Pin-Priority 1001 nimaga olib keladi?", ["Hatto eski versiyaga qaytishga majburlaydi", "Paketni bloklaydi", "Standart ustuvorlik", "Faqat xavfsizlik yangilanishlari"], 0, "1000 dan katta — downgrade."),
      q("32-bitli paketlarni yoqish:", ["dpkg --add-architecture i386", "apt install 32bit", "dpkg -i --i386", "uname -m i386"], 0, "Multi-Arch."),
      q(".deb ning control maʼlumotini oʻrnatmasdan koʻrish:", ["dpkg -I", "dpkg -i", "dpkg -l", "dpkg -V"], 0, "Katta I — info."),
    ],
    qa: [
      qa("dpkg -V va AIDE nima uchun kerak va qanday farq qiladi?", "Ikkalasi ham ruxsatsiz oʻzgartirilgan fayllarni topadi. dpkg -V faqat paketlardan oʻrnatilgan fayllarni ularning asl md5sums bilan solishtiradi. AIDE butun fayl tizimining (tanlangan kataloglar) oʻz xesh bazasini yaratib, har qanday oʻzgarishni koʻrsatadi."),
      qa(".deb dagi preinst va postinst skriptlari nima uchun xavfli boʻlishi mumkin?", "Ular oʻrnatish paytida root huquqi bilan ishlaydi; notanish manbadan olingan paket ular orqali tizimga istalgan oʻzgarish kiritishi mumkin."),
      qa("APT Pinning qachon kerak?", "Bir nechta ombor ulangan boʻlsa (masalan, kali-rolling va boshqa reliz), qaysi ombordagi paket ustun ekanini Pin-Priority bilan belgilash uchun."),
    ],
  }),
};
