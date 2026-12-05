import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 1 — Linux va Kali Linux asoslari (1-bob): LX-01 … LX-05. */
export const asoslar: Record<string, StationLesson> = {
  // ── LX-01 Operatsion tizim va Linux yadrosi ──
  "LX-01": techLesson({
    intro: "Brauzer ham, terminal ham, Nmap ham temir qurilmalar bilan toʻgʻridan-toʻgʻri gaplasha olmaydi. Oradagi vositachi — operatsion tizim va uning yuragi, yadro. Bu bekatda yadro qanday ishlashini va nega Linux monolit yadro ekanini koʻramiz.",
    rules: [
      rule(
        "Operatsion tizim va yadro",
        "Operating system, kernel",
        "Operatsion tizim (OT) protsessor, tezkor xotira (RAM), disk va tarmoq kartasini boshqaradi: dasturlarga xotira ajratadi va ularning bir-biriga xalaqit bermay ishlashini taʼminlaydi.\nAslida «Linux» soʻzi butun tizimni emas, faqat [yadro]ni (kernel) bildiradi. Yadro kompyuter yonganda xotiraga birinchi yuklanadi va oʻchgunicha ishlab turadi. Unga GNU utilitalari, qobiq (shell), kutubxonalar va grafik muhit qoʻshilgandagina toʻla [GNU/Linux] tizimi hosil boʻladi.",
        {
          tip: "Imtihon va suhbatlarda «Linux — bu yadro, distributiv esa yadro + dasturlar toʻplami» degan javob aniq va toʻgʻri hisoblanadi.",
        },
      ),
      rule(
        "Kernel Space va User Space",
        "Ring 0 and Ring 3",
        "Protsessor xavfsizlik uchun ishni himoya halqalariga boʻladi. [Ring 0] — yadro makoni (Kernel Space): faqat yadro va drayverlar ishlaydi, ular istalgan xotira katagiga va qurilmaga bevosita murojaat qila oladi.\n[Ring 3] — foydalanuvchi makoni (User Space): terminal, veb-server, Python skriptlari, hatto Nmap ham shu cheklangan makonda ishlaydi. Dasturga diskdan fayl oʻqish yoki tarmoqqa paket yuborish kerak boʻlsa, u yadroga [tizim chaqiruvi] (system call) orqali iltimos yuboradi; yadro huquqni tekshiradi, amalni bajaradi va natijani qaytaradi.",
        {
          table: tbl(
            ["Tizim chaqiruvi", "Nima qiladi"],
            [
              ["open(), read(), write()", "faylni ochish, oʻqish, yozish"],
              ["fork(), execve()", "yangi jarayon yaratish va unga dastur yuklash"],
              ["socket()", "tarmoq ulanishi uchun soket ochish"],
            ],
            0,
          ),
          warn: "User Space dagi dastur diskka «toʻgʻridan-toʻgʻri» yozmaydi — har doim yadro orqali. Shuning uchun ruxsatlar (4-bob) ishlaydi: yadro har bir chaqiruvda kim soʻrayotganini tekshiradi.",
        },
      ),
      rule(
        "Monolit yadro va mikroyadro",
        "Monolithic kernel vs microkernel",
        "[Monolit yadro]da jarayonlar, xotira, fayl tizimi, tarmoq steki va barcha drayverlar bitta Kernel Space ichida ishlaydi — bir-birini oddiy funksiya chaqiruvi bilan chaqirgani uchun juda tez.\n[Mikroyadro]da yadroda faqat eng zarur qism (jarayonlararo xabar, bazaviy xotira) qoladi, drayverlar va fayl tizimi User Space ga chiqariladi — xavfsizroq, lekin har amalda makonlar oʻrtasida xabar almashish (context switch) kerak boʻlgani uchun sekinroq.",
        {
          table: tbl(
            ["Mezon", "Monolit (Linux)", "Mikroyadro (MINIX)"],
            [
              ["Tezlik", "juda yuqori", "sekinroq"],
              ["Drayver qulasa", "butun tizim toʻxtashi mumkin (Kernel Panic)", "faqat oʻsha xizmat qayta yoqiladi"],
              ["Kengaytirish", "LKM modullari: modprobe / insmod", "yangi xizmat — oddiy dastur"],
              ["Misollar", "Linux, BSD, MS-DOS", "MINIX, QNX, GNU Hurd, L4"],
            ],
            1,
          ),
          tip: "Windows NT va macOS (XNU) — gibrid yadro: ikki maktab orasida.",
        },
      ),
      rule(
        "Yuklanadigan yadro modullari",
        "Loadable Kernel Modules",
        "Linux monolit boʻlsa ham qotib qolgan emas: [LKM] texnologiyasi drayverni tizimni oʻchirmasdan yadroga ulash va uzish imkonini beradi.",
        {
          formulas: [
            cmd("lsmod", "hozir yuklangan yadro modullari roʻyxati"),
            cmd("sudo modprobe [bluetooth]", "modulni (bogʻliqlari bilan birga) yadroga ulash"),
            cmd("uname -r", "yadro versiyasi"),
          ],
          warn: "Yadro moduli Ring 0 da ishlaydi. Shubhali modul (rootkit) butun tizim ustidan nazorat oladi — shuning uchun modul oʻrnatish faqat root ga ruxsat etilgan.",
        },
      ),
    ],
    examples: [
      group("ring", "Qaysi makonda?", [
        wx("Firefox brauzeri qaysi makonda ishlaydi?", "User Space (Ring 3)", "Brauzer — oddiy foydalanuvchi dasturi.", "U sahifani yuklash uchun yadrodan socket() va read() chaqiruvlari orqali tarmoqdan foydalanadi."),
        wx("Wi-Fi kartasining drayveri qayerda ishlaydi?", "Kernel Space (Ring 0)", "Drayverlar yadro modullari sifatida yuklanadi.", "Shu sababli drayverdagi xato butun tizimni toʻxtatishi mumkin (Kernel Panic)."),
        wx("«cat /etc/hostname» bajarilganda yadro nima qiladi?", "open() va read() chaqiruvlarini bajaradi", "cat — User Space dasturi.", "U open() bilan faylni ochishni soʻraydi, yadro ruxsatni tekshiradi.", "read() bilan mazmun olinadi va write() bilan ekranga chiqariladi."),
      ]),
      group("info", "Tizim haqida maʼlumot", [
        wx("Yadro versiyasini va arxitekturani bitta buyruq bilan bilish", "uname -a", "-a (all) — yadro nomi, xost nomi, versiya, arxitektura (x86_64) — hammasi bir qatorda."),
        wx("Distributiv nomi va versiyasini bilish", "cat /etc/os-release", "Faylda NAME, VERSION, ID kabi qatorlar bor: masalan, ID=kali."),
        wx("Tizim yonganda yadro nima deganini koʻrish", "sudo dmesg | head", "dmesg — yadro xabarlari halqali buferi; yuklanish va drayver xabarlari shu yerda."),
      ]),
    ],
    quiz: [
      q("«Linux» atamasi aniq maʼnoda nimani bildiradi?", ["Yadroni (kernel)", "Butun grafik muhitni", "Bash qobigʻini", "Paket menejerini"], 0, "Linux — Linus Torvalds yozgan yadro. Butun tizim toʻgʻrirogʻi GNU/Linux deyiladi."),
      q("Qaysi makonda faqat yadro va drayverlar ishlaydi?", ["Ring 0 — Kernel Space", "Ring 3 — User Space", "Swap", "/home"], 0, "Ring 0 — eng yuqori imtiyozli rejim; oddiy dasturlar Ring 3 da ishlaydi."),
      q("Foydalanuvchi dasturi diskdagi faylni qanday oʻqiydi?", ["Tizim chaqiruvi (system call) orqali yadrodan soʻraydi", "Diskka toʻgʻridan-toʻgʻri murojaat qiladi", "Faqat root boʻlsa oʻqiy oladi", "Drayverni oʻzi yuklaydi"], 0, "open() va read() — yadroga yuboriladigan iltimos; yadro ruxsatni tekshiradi."),
      q("Monolit yadroning asosiy afzalligi?", ["Yuqori tezlik: komponentlar bir makonda", "Drayver qulasa ham tizim ishlayveradi", "Drayverlar User Space da", "Yadro juda kichik"], 0, "Bir makonda turgan qismlar bir-birini funksiya chaqiruvi bilan chaqiradi — xabar almashish shart emas."),
      q("Qaysi tizim mikroyadroli?", ["MINIX", "Linux", "MS-DOS", "FreeBSD"], 0, "MINIX — Tanenbaumning mikroyadroli oʻquv tizimi; Linux, MS-DOS, BSD — monolit."),
      q("Drayverni tizimni qayta yoqmasdan yadroga ulash texnologiyasi?", ["LKM (modprobe / insmod)", "GRUB", "systemd", "LVM"], 0, "Loadable Kernel Modules — Linux monolit boʻlsa ham modulli boʻlishining sababi."),
      q("Yadro versiyasini koʻrsatadigan buyruq:", ["uname -r", "cat /etc/hostname", "whoami", "lsblk"], 0, "uname -r yadro versiyasini, uname -a esa toʻliq maʼlumotni chiqaradi."),
      q("Monolit yadroda drayver jiddiy xato qilsa nima boʻlishi mumkin?", ["Kernel Panic — butun tizim toʻxtaydi", "Faqat oʻsha drayver qayta yonadi", "Hech narsa boʻlmaydi", "Drayver avtomatik oʻchiriladi"], 0, "Drayver Ring 0 da yadro bilan bir makonda — uning xatosi yadroning xatosi."),
    ],
    qa: [
      qa("Nima uchun foydalanuvchi dasturlari qattiq disk yoki tarmoq kartasiga toʻgʻridan-toʻgʻri murojaat qila olmaydi?", "Ular Ring 3 da — cheklangan makonda ishlaydi; qurilmalarga faqat yadro (Ring 0) murojaat qiladi. Dastur yadrodan tizim chaqiruvi orqali soʻraydi, yadro esa huquqni tekshirib, amalni bajaradi.", "Bu himoya bitta dasturning xatosi yoki zararli kodi boshqa dasturlar va qurilmalarni buzishiga yoʻl qoʻymaydi."),
      qa("Monolit yadro va mikroyadro oʻrtasidagi 3 ta asosiy farqni ayting.", "1) Joylashuv: monolitda drayverlar va fayl tizimi Kernel Space da, mikroyadroda User Space da. 2) Tezlik: monolit tezroq, mikroyadro context switch tufayli sekinroq. 3) Bardoshlilik: monolitda drayver xatosi butun tizimni toʻxtatishi mumkin, mikroyadroda faqat oʻsha xizmat qayta yonadi."),
      qa("System call nima? 3 ta misol keltiring.", "Dasturning yadroga yuboradigan rasmiy iltimosi. Misollar: open() — faylni ochish, fork() — yangi jarayon, socket() — tarmoq soketi."),
      qa("Linux monolit boʻlsa, unga yangi drayverni qanday qoʻshish mumkin?", "LKM orqali: «sudo modprobe modul_nomi» drayverni yadroga tizimni qayta yoqmasdan ulaydi; «lsmod» yuklangan modullarni koʻrsatadi."),
    ],
  }),

  // ── LX-02 Unix, GNU va Linux tarixi ──
  "LX-02": techLesson({
    intro: "Linux birdaniga paydo boʻlmagan: unga UNIX, GNU va MINIX yoʻl ochgan. Tarixni bilish «nega Linuxda hamma narsa — fayl» va «nega u bepul» degan savollarga javob beradi.",
    rules: [
      rule(
        "UNIX: hammasining boshlanishi",
        "UNIX, 1969",
        "1969-yilda AT&T kompaniyasining Bell Labs laboratoriyasida [Ken Tompson] va [Dennis Ritchi] UNIX operatsion tizimini yaratdi. Ritchi C tilini ixtiro qilib, UNIX ni C da qayta yozdi — tizimni turli kompyuterlarga koʻchirish (portativlik) mumkin boʻldi.\nKeyin UNIX tijoriy, yopiq litsenziyaga oʻtdi: kodini hatto universitetlarda oʻqitish taqiqlandi. Bu cheklov ikki muhim voqeaga sabab boʻldi.",
      ),
      rule(
        "GNU, GPL va MINIX",
        "GNU's Not Unix",
        "[1983] — Richard Stallman dasturiy taʼminot erkinligi uchun [GNU] loyihasini va [GPL] (General Public License) erkin litsenziyasini boshladi. GNU doirasida GCC kompilyatori, Bash qobigʻi, Emacs va oʻnlab utilitalar yaratildi, lekin oʻz yadrosi (GNU Hurd) tayyor emas edi.\n[1987] — professor Endryu Tanenbaum talabalarga OT tuzilishini oʻrgatish uchun mikroyadroli MINIX ni yaratdi.",
        {
          tip: "GPL ning asosiy sharti: GPL kodini oʻzgartirib tarqatsangiz, oʻzgartirilgan kodni ham ochiq qilishingiz shart. Shu sababli Linux yadrosi hamon ochiq.",
        },
      ),
      rule(
        "Linus Torvalds va 1991-yil",
        "Linux is born",
        "1991-yilda Xelsinki universitetining 21 yoshli talabasi [Linus Torvalds] Intel 80386 kompyuterida MINIX dan foydalanib, uning imkoniyatlaridan qoniqmadi va noldan oʻz monolit yadrosini yozdi. [1991-yil 25-avgust] kuni u comp.os.minix guruhiga yangi erkin OT ustida ishlayotganini eʼlon qildi.\nTez orada Torvalds yadrosi Stallmanning GNU dasturlari bilan birlashdi va GPLv2 ostida bugungi GNU/Linux ekotizimi tugʻildi.",
        {
          table: tbl(
            ["Yil", "Voqea"],
            [
              ["1969", "UNIX — Bell Labs (Tompson, Ritchi)"],
              ["1983", "GNU loyihasi va GPL — Stallman"],
              ["1987", "MINIX — Tanenbaum"],
              ["1991", "Linux yadrosi — Torvalds"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Linux, Windows va macOS",
        "Comparison",
        "Uchta tizimning eng katta farqi — kod ochiqligi va boshqaruv falsafasida. Linuxda [«hamma narsa — fayl»]: sozlamalar oddiy matnli fayllarda (/etc), asosiy vosita — buyruq satri.",
        {
          table: tbl(
            ["Xususiyat", "GNU/Linux", "Windows", "macOS"],
            [
              ["Kod", "ochiq (GPL)", "yopiq", "pastki qatlami (Darwin/XNU) ochiq"],
              ["Fayl tizimi", "yagona ildiz /", "har disk harf bilan: C:\\, D:\\", "yagona ildiz / (APFS)"],
              ["Sozlamalar", "matnli fayllar, CLI", "Reestr (Registry), GUI", "GUI + Zsh terminal"],
              ["Kuchli tomoni", "serverlar, bulut, pentest", "korporativ ish stansiyalari, AD", "dasturchi va dizaynerlar"],
            ],
            1,
          ),
        },
      ),
    ],
    examples: [
      group("hist", "Tarixiy savollar", [
        wx("Bash qobigʻi qaysi loyihada yaratilgan?", "GNU loyihasida", "Bash — Bourne-Again Shell; GNU ning asosiy utilitalaridan biri."),
        wx("Linux nima uchun «GNU/Linux» deb ham ataladi?", "Yadro — Linux, qolgan asosiy dasturlar — GNU", "Torvalds faqat yadroni yozdi.", "Kompilyator, qobiq va utilitalar GNU loyihasidan olingan."),
        wx("Linux monolit yadromi yoki mikroyadromi va bu nimaga bogʻliq?", "Monolit", "Torvalds MINIX (mikroyadro) dan foydalangan, ammo tezlik uchun oʻz yadrosini monolit qilib yozgan."),
      ]),
      group("cmp", "Amalda farq", [
        wx("Windowsda «C:\\Users\\Ali» ga mos Linux manzili qanday?", "/home/ali", "Linuxda disk harflari yoʻq: hammasi bitta ildiz «/» dan boshlanadi.", "Foydalanuvchi papkalari /home ichida."),
        wx("Windows Reestriga oʻxshash sozlamalar Linuxda qayerda?", "/etc katalogidagi matnli fayllarda", "Masalan, /etc/hostname — kompyuter nomi, /etc/ssh/sshd_config — SSH sozlamasi."),
      ]),
    ],
    quiz: [
      q("UNIX qaysi yili va qayerda yaratilgan?", ["1969, Bell Labs", "1983, MIT", "1991, Xelsinki", "1987, Amsterdam"], 0, "Ken Tompson va Dennis Ritchi, AT&T Bell Labs, 1969."),
      q("C tilini kim yaratgan?", ["Dennis Ritchi", "Linus Torvalds", "Richard Stallman", "Endryu Tanenbaum"], 0, "Ritchi C ni yaratib, UNIX ni C da qayta yozdi."),
      q("GNU loyihasi va GPL litsenziyasining asoschisi?", ["Richard Stallman", "Linus Torvalds", "Ken Tompson", "Mati Aharoni"], 0, "1983-yil, dasturiy taʼminot erkinligi uchun."),
      q("MINIX ni kim va nima uchun yaratgan?", ["Tanenbaum — OT tuzilishini oʻqitish uchun", "Torvalds — serverlar uchun", "Stallman — GNU yadrosi sifatida", "Microsoft — tijorat uchun"], 0, "1987-yil, mikroyadroli oʻquv tizimi."),
      q("Linux yadrosi eʼlon qilingan sana:", ["1991-yil 25-avgust", "1969-yil 1-yanvar", "1983-yil 27-sentyabr", "2013-yil 13-mart"], 0, "Torvalds comp.os.minix guruhiga xabar yozgan kun."),
      q("Linux yadrosi qaysi litsenziya ostida tarqatiladi?", ["GPLv2", "Proprietary", "MIT", "Freeware"], 0, "GPLv2 — oʻzgartirilgan kod ham ochiq boʻlishi shart."),
      q("Linuxning boshqaruv falsafasi:", ["Hamma narsa — fayl", "Hamma narsa — Reestr", "Hamma narsa — oyna", "Hamma narsa — xizmat"], 0, "Qurilmalar, sozlamalar, jarayonlar maʼlumoti ham fayl koʻrinishida."),
      q("Linuxda ikkinchi disk ulansa, u…", ["Daraxtning biror katalogiga ulanadi (mount)", "D: harfini oladi", "Alohida ildiz yaratadi", "Faqat root koʻradi"], 0, "Disklar yagona daraxtga katalog sifatida ulanadi: /mnt, /media …"),
    ],
    qa: [
      qa("UNIX yopiq litsenziyaga oʻtgach qanday ikki voqea yuz berdi?", "1) 1983 — Stallman GNU loyihasi va GPL ni boshladi. 2) 1987 — Tanenbaum oʻquv uchun MINIX ni yaratdi. Ikkalasi 1991-yilda Linux tugʻilishiga zamin boʻldi."),
      qa("Linux va Windows fayl tizimi tuzilishidagi asosiy farq nima?", "Linuxda yagona ildiz «/» va bitta daraxt; disklar kataloglarga ulanadi. Windowsda har mantiqiy disk alohida harf bilan boshlanadi (C:\\, D:\\)."),
      qa("Nima uchun serverlar va kiberxavfsizlikda Linux yetakchi?", "Kod ochiq (tekshirish va oʻzgartirish mumkin), bepul, sozlamalari matnli fayllarda — avtomatlashtirish oson, buyruq satri kuchli; Kali va Parrot kabi pentest tizimlari ham Linux asosida."),
    ],
  }),

  // ── LX-03 Distributivlar, Kali Linux va pentest ──
  "LX-03": techLesson({
    intro: "Yadro bitta, distributivlar yuzlab. Bu bekatda distributiv oilalarini, Kali Linux qayerdan kelganini va kiberxavfsizlik tekshiruvi qanday bosqichlarda oʻtishini koʻramiz.",
    rules: [
      rule(
        "Distributiv oilalari",
        "Distribution families",
        "[Distributiv] (distro) — Linux yadrosi, GNU dasturlari, paket menejeri va grafik muhitdan yigʻilgan tayyor tizim. Amalda uchta katta oila bor; ularni paket formati va menejeridan tanish oson.",
        {
          table: tbl(
            ["Oila", "Paket / menejer", "Vakillar"],
            [
              ["Debian", ".deb — dpkg, apt", "Debian, Ubuntu, Mint, Kali, Parrot"],
              ["Red Hat", ".rpm — rpm, dnf / yum", "RHEL, Fedora, Rocky, AlmaLinux, CentOS"],
              ["Arch va mustaqil", "pacman, zypper, portage", "Arch, BlackArch, openSUSE, Gentoo, Alpine"],
            ],
            1,
          ),
          tip: "Rolling-release — tizim versiyama-versiya emas, uzluksiz yangilanib boradi (Arch, Kali Rolling).",
        },
      ),
      rule(
        "Kali Linux",
        "History and purpose",
        "Offensive Security (OffSec) jamoasi (Mati Aharoni, Devon Kearns) avval Knoppix asosidagi WHAX va Auditor ni birlashtirib, 2006-yilda [BackTrack] ni chiqardi. 2013-yilda BackTrack [Debian Testing] ustida noldan qayta qurilib, [Kali Linux] nomini oldi.\nKali — uy kompyuteri uchun emas: u xavfsizlik auditi, pentest, raqamli kriminalistika, teskari muhandislik uchun moslashtirilgan; 600 dan ortiq vosita bor, yadrosi Wi-Fi paket inyeksiyasi uchun yamalgan.",
      ),
      rule(
        "Kim xaker va qanday tekshiruv?",
        "Threat actors and assessments",
        "[White Hat] — tizim egasining yozma ruxsati bilan tekshiruvchi etikal xaker. [Black Hat] — gʻarazli, noqonuniy hujumchi. [Gray Hat] — ruxsatsiz tadqiq qilib, keyin zaiflik haqida xabar beruvchi.\nTekshiruvlar qamroviga koʻra uch pogʻona: [VA] (Vulnerability Assessment) — zaifliklarni topib roʻyxatlash, ekspluatatsiyasiz; [Pentest] — zaiflikdan foydalanib, kirib borish mumkinligini isbotlash (Black, Gray, White Box); [Red Team] — real APT hujumini xodimlar va jismoniy xavfsizlik bilan birga simulyatsiya qilish; Blue Team (SOC) esa himoyalanadi.",
        {
          warn: "Ruxsatsiz skanerlash va kirish — qonunbuzarlik. Barcha mashqlar faqat oʻz laboratoriyangizda yoki yozma ruxsat (Rules of Engagement) bilan.",
        },
      ),
      rule(
        "Cyber Kill Chain",
        "Six stages",
        "Har qanday pentest qatʼiy bosqichlar bilan oʻtadi. Bosqichlar tartibini bilish — hisobotni ham, himoyani ham toʻgʻri qurishning asosi.",
        {
          table: tbl(
            ["Bosqich", "Nomi", "Mohiyati va vositalar"],
            [
              ["1", "Reconnaissance", "razvedka: domen, IP, xodimlar (whois, dig, theHarvester)"],
              ["2", "Scanning & Enumeration", "ochiq port, xizmat versiyalari (nmap, gobuster, nikto)"],
              ["3", "Exploitation", "dastlabki kirish (Metasploit, sqlmap, searchsploit)"],
              ["4", "Privilege Escalation", "user → root (sudo -l, SUID, LinPEAS)"],
              ["5", "Persistence & Lateral Movement", "kirishni saqlab qolish, boshqa serverlarga oʻtish"],
              ["6", "Reporting & Remediation", "dalillar (PoC) va tuzatish tavsiyalari bilan hisobot"],
            ],
            1,
          ),
        },
      ),
    ],
    examples: [
      group("family", "Qaysi oila?", [
        wx("Serverda «dnf install nginx» ishladi. Bu qaysi oila?", "Red Hat oilasi", "dnf / yum — .rpm paketlar menejeri (Fedora, RHEL, Rocky)."),
        wx("Kali Linux qaysi bazaga qurilgan?", "Debian Testing", "Shu sababli Kalida apt va .deb ishlaydi — Ubuntu bilan bir xil buyruqlar."),
      ]),
      group("stage", "Qaysi bosqich?", [
        wx("Pentester «sudo -l» bilan qaysi buyruqlarni root nomidan bajara olishini tekshirmoqda.", "4-bosqich: Privilege Escalation", "Dastlabki kirish allaqachon bor; endi imtiyozni oshirish yoʻli qidirilmoqda."),
        wx("Kompaniya xodimlarining email manzillari ochiq manbalardan yigʻilmoqda.", "1-bosqich: Reconnaissance (OSINT)", "Nishonga hali hech narsa yuborilmagan — bu passiv razvedka."),
        wx("Topilgan zaifliklar va ularni yopish tavsiyalari hujjatga yozilmoqda.", "6-bosqich: Reporting & Remediation", "Hisobotsiz pentest tugallanmagan hisoblanadi."),
      ]),
    ],
    quiz: [
      q("Kali Linux qaysi distributiv asosida qurilgan?", ["Debian Testing", "Red Hat", "Arch Linux", "Gentoo"], 0, "2013-yilda BackTrack Debian Testing ustida qayta qurilgan."),
      q("Kali Linuxning oldingi nomi:", ["BackTrack", "Parrot", "Knoppix", "BlackArch"], 0, "BackTrack (2006) → Kali Linux (2013)."),
      q(".rpm paketlari qaysi oilaga xos?", ["Red Hat", "Debian", "Arch", "Alpine"], 0, "rpm, dnf / yum — Red Hat, Fedora, Rocky, AlmaLinux."),
      q("Yozma ruxsat bilan tekshiruvchi mutaxassis:", ["White Hat", "Black Hat", "Gray Hat", "Script kiddie"], 0, "Etikal xaker har doim ruxsat (Rules of Engagement) bilan ishlaydi."),
      q("Zaifliklarni ekspluatatsiya qilmasdan roʻyxatlash:", ["Vulnerability Assessment", "Penetration Testing", "Red Team", "Persistence"], 0, "VA — skanerlash va baholash; Pentest esa zaiflikdan foydalanib isbotlaydi."),
      q("Kill Chain ning 2-bosqichi:", ["Scanning & Enumeration", "Exploitation", "Reporting", "Persistence"], 0, "Razvedkadan keyin portlar va xizmatlar chuqur tekshiriladi."),
      q("Oddiy userdan root ga koʻtarilish bosqichi:", ["Privilege Escalation", "Reconnaissance", "Lateral Movement", "Remediation"], 0, "4-bosqich: SUID, sudo -l, yadro zaifliklari."),
      q("Blue Team nima bilan shugʻullanadi?", ["Hujumlarni aniqlash va qaytarish (SOC)", "Hujumni simulyatsiya qilish", "Faqat hisobot yozish", "Wi-Fi tekshirish"], 0, "Red Team hujum qiladi, Blue Team himoyalanadi, Purple Team ikkalasini bogʻlaydi."),
    ],
    qa: [
      qa("VA, Penetration Testing va Red Team amaliyotlarining maqsadi nimada?", "VA — zaifliklarni avtomatik skanerlar bilan topib, xavf darajasini belgilash (ekspluatatsiyasiz). Pentest — zaiflikdan foydalanib, kirib borish mumkinligini isbotlash. Red Team — real hujumchini (APT) texnik, ijtimoiy va jismoniy yoʻllar bilan simulyatsiya qilib, himoyaning (Blue Team) tayyorligini sinash."),
      qa("Black Box, Gray Box va White Box pentestning farqi?", "Black Box — tekshiruvchiga oldindan hech qanday maʼlumot berilmaydi; Gray Box — qisman maʼlumot yoki oddiy foydalanuvchi huquqi; White Box — toʻliq maʼlumot va manba kodlari bilan."),
      qa("Cyber Kill Chain ning 6 bosqichini tartib bilan ayting.", "1) Reconnaissance, 2) Scanning & Enumeration, 3) Exploitation, 4) Privilege Escalation, 5) Persistence & Lateral Movement, 6) Reporting & Remediation."),
      qa("Debian, Red Hat va Arch oilalarini paket menejeridan qanday ajratasiz?", "Debian — apt / dpkg (.deb); Red Hat — dnf / yum / rpm (.rpm); Arch — pacman."),
    ],
  }),

  // ── LX-04 Xavfsiz laboratoriya ──
  "LX-04": techLesson({
    intro: "Oltin qoida: shubhali buyruqni, skanerni yoki firewall qoidasini hech qachon ish kompyuteringizda yoki begona serverda sinamang. Buning uchun virtual laboratoriya quriladi.",
    rules: [
      rule(
        "Gipervizor: Host va Guest",
        "Virtualization lab",
        "[Gipervizor] (VirtualBox, VMware Workstation) asosiy tizim — [Host OS] — resurslarining bir qismini ajratib, ichida mustaqil [Guest OS] yaratadi: masalan, Kali Linux va nishon sifatida Metasploitable yoki Ubuntu Server.\nVirtual mashina buzilsa ham, host tizimga zarar yetmaydi; snapshot bilan bir zumda oldingi holatga qaytish mumkin.",
        {
          tip: "Kali uchun tavsiya: kamida 2 ta CPU yadrosi, 4 GB RAM, 40 GB disk.",
        },
      ),
      rule(
        "Live va Forensic rejim",
        "Boot modes",
        "[Live] — tizim diskka hech narsa yozmasdan toʻliq RAM da ishlaydi; kompyuter oʻchsa, barcha oʻzgarishlar yoʻqoladi (agar shifrlangan persistence sozlanmagan boʻlsa).\n[Forensic] rejim — buzilgan kompyuterdan raqamli dalil olish uchun: Kali ichki disklarni va hatto swap ni [avtomatik ulamaydi] (no automount), ularni faqat oʻqish uchun saqlaydi, ulangan USB larga tegmaydi — dalilning bitta biti ham oʻzgarmasligi kerak.",
      ),
      rule(
        "Virtual tarmoq rejimlari",
        "NAT, Bridged, Host-Only",
        "Virtual mashina tarmoqqa qanday ulanishi xavfsizlikni belgilaydi. Zaif mashinalar va zararli dasturlar bilan ishlaganda tarmoq [izolyatsiya] qilinishi shart.",
        {
          table: tbl(
            ["Rejim", "Qanday ishlaydi", "Qachon"],
            [
              ["NAT", "VM host IP si ortida internetga chiqadi; tashqaridan VM ga kirib boʻlmaydi", "apt update, xavfsiz internet"],
              ["NAT Network", "bir nechta VM bir-birini koʻradi va internetga chiqadi", "Kali + Ubuntu Server laboratoriyasi"],
              ["Bridged", "VM routerdan alohida IP oladi — xuddi alohida kompyuter", "haqiqiy LAN bilan ishlash (xavfli tajribaga emas)"],
              ["Host-Only / Internal", "VM lar faqat bir-biri va host bilan; internet yoʻq", "Metasploitable, DVWA, zararli fayllar"],
            ],
            0,
          ),
        },
      ),
      rule(
        "ISO obrazni tekshirish: SHA256",
        "Checksum",
        "Yuklab olingan obraz uzatishda shikastlangan yoki oʻrtadagi hujumchi ([MITM]) uni zararli nusxaga almashtirgan boʻlishi mumkin. Shuning uchun oʻrnatishdan oldin [nazorat yigʻindisi] (checksum) tekshiriladi: hisoblangan SHA256 xesh rasmiy roʻyxatdagi bilan bir xil boʻlishi kerak.",
        {
          formulas: [
            cmd("sha256sum kali-linux-2025.1-installer-amd64.iso", "faylning SHA256 xeshini hisoblash"),
            cmd("sha256sum [-c] SHA256SUMS", "rasmiy roʻyxat bilan avtomatik solishtirish: «fayl: OK»"),
          ],
          warn: "Xesh bitta bayt oʻzgarsa ham butunlay boshqacha chiqadi. «Deyarli bir xil» xesh boʻlmaydi — bir belgi farq qilsa ham faylni ishlatmang.",
        },
      ),
    ],
    examples: [
      group("net", "Qaysi tarmoq rejimi?", [
        wx("Metasploitable zaif mashinasini sinash kerak, u internetga chiqmasligi shart.", "Host-Only (yoki Internal Network)", "Zaif mashina tashqi tarmoqdan butunlay uzilgan boʻladi, Kali uni ichki tarmoqda koʻradi."),
        wx("Kali va Ubuntu Server bir-birini koʻrishi va ikkalasi ham apt update qilishi kerak.", "NAT Network", "Oddiy NAT da VM lar bir-birini koʻrmaydi; NAT Network umumiy virtual routerni beradi."),
      ]),
      group("hash", "SHA256 amaliyoti", [
        wx("ISO va SHA256SUMS fayli bitta papkada. Bitta buyruq bilan tekshiring.", "sha256sum -c SHA256SUMS", "-c (check) roʻyxatdagi har bir fayl xeshini hisoblab, «OK» yoki «FAILED» deydi."),
        wx("Roʻyxatda oʻnta fayl bor, sizda faqat bittasi. Faqat uni tekshiring.", "grep kali-linux-2025.1-live-amd64.iso SHA256SUMS | sha256sum -c", "grep kerakli qatorni ajratadi, quvur (|) uni sha256sum -c ga beradi."),
      ]),
    ],
    quiz: [
      q("Zararli fayllarni tekshirish uchun eng xavfsiz VM tarmoq rejimi:", ["Host-Only", "Bridged", "NAT", "Toʻgʻridan-toʻgʻri Wi-Fi"], 0, "Host-Only / Internal — internetdan izolyatsiya."),
      q("Bridged rejimda VM IP manzilni qayerdan oladi?", ["Uy yoki ofis routeridan, alohida kompyuter kabi", "Hostdan NAT orqali", "Hech qayerdan", "Faqat statik"], 0, "Shu sababli Bridged xavfli tajribalar uchun tavsiya etilmaydi."),
      q("Live rejimda kompyuter oʻchsa oʻzgarishlar…", ["Yoʻqoladi (persistence boʻlmasa)", "Diskka saqlanadi", "Bulutga yuklanadi", "USB ga yoziladi"], 0, "Live tizim RAM da ishlaydi."),
      q("Forensic rejimning asosiy xususiyati:", ["Disklarni avtomatik ulamaydi, faqat oʻqish", "Internetni oʻchiradi", "Parolni soʻramaydi", "Diskni shifrlaydi"], 0, "Dalil bitta bit ham oʻzgarmasligi kerak — no automount."),
      q("Fayl xeshini rasmiy roʻyxat bilan solishtirish:", ["sha256sum -c SHA256SUMS", "sha256sum -x SHA256SUMS", "cat SHA256SUMS", "md5 -check"], 0, "-c — check rejimi."),
      q("Checksum tekshiruvi nimadan himoyalaydi?", ["Shikastlangan yoki almashtirilgan (MITM) obrazdan", "Viruslardan butunlay", "Parol oʻgʻirlashdan", "Disk toʻlishidan"], 0, "Xesh mos kelmasa, fayl asl nusxa emas."),
      q("Host OS va Guest OS: Kali VirtualBox ichida ishlasa, Kali —", ["Guest OS", "Host OS", "Gipervizor", "BIOS"], 0, "Mehmon tizim gipervizor ichida ishlaydi."),
      q("Bitta bayt oʻzgargan faylning SHA256 xeshi:", ["Butunlay boshqacha boʻladi", "Bir belgisi farq qiladi", "Bir xil qoladi", "Boʻsh chiqadi"], 0, "Xesh funksiyalarining «koʻchki» xossasi."),
    ],
    qa: [
      qa("Live (Forensic Mode) oddiy Live rejimdan qaysi jihatlari bilan farq qiladi?", "Forensic rejimda Kali ichki disklarni va swap ni avtomatik ulamaydi, ularni faqat oʻqish holatida saqlaydi va ulangan USB qurilmalarga tegmaydi. Maqsad — raqamli dalilning bironta biti ham oʻzgarmasligi."),
      qa("NAT va Host-Only rejimlarining farqi nima?", "NAT — VM internetga host orqali chiqadi, lekin tashqaridan unga kirib boʻlmaydi. Host-Only — VM lar faqat bir-biri va host bilan gaplashadi, internet butunlay yoʻq."),
      qa("Nima uchun ISO ni xeshini tekshirmasdan oʻrnatish xavfli?", "Fayl yuklashda buzilgan boʻlishi yoki MITM hujumchi uni zararli kod qoʻshilgan nusxaga almashtirgan boʻlishi mumkin; xesh mos kelishi faylning asl ekanini koʻrsatadi."),
    ],
  }),

  // ── LX-05 GPG, LUKS, Preseed ──
  "LX-05": techLesson({
    intro: "SHA256 faylning butunligini tekshiradi, lekin hujumchi ISO bilan birga SHA256SUMS ni ham almashtirsa-chi? Bu bekatda imzo, shifrlash va avtomatik oʻrnatishni koʻramiz.",
    rules: [
      rule(
        "Kali xavfsizlik siyosati",
        "kali-dev → kali-rolling",
        "Kali paketlari avval [kali-dev] sinov omborida tekshiriladi, soʻng foydalanuvchilar ishlatadigan [kali-rolling] omboriga oʻtkaziladi.\nKalida barcha tarmoq xizmatlari (SSH, Apache, PostgreSQL) standart holatda [oʻchiq] turadi: pentester begona tarmoqqa ulanganda uning kompyuterida birorta ham port ochilmaydi.",
      ),
      rule(
        "GPG imzo bilan tekshirish",
        "Signature verification",
        "SHA256SUMS fayli Kali jamoasining maxfiy PGP kaliti bilan imzolanadi va [SHA256SUMS.gpg] bilan birga tarqatiladi. Hujumchi roʻyxatni oʻzgartirsa, imzo buziladi — maxfiy kalitsiz yangi imzo yasab boʻlmaydi.\nTartib: rasmiy kalitni import qilish → barmoq izini tekshirish → imzoni tekshirish → shundan keyin ISO xeshini tekshirish.",
        {
          formulas: [
            cmd("wget -q -O - https://archive.kali.org/archive-key.asc | gpg --import", "rasmiy kalitni yuklab, kalitlar halqasiga qoʻshish"),
            cmd("gpg --fingerprint 44C6513A8E4FB3D30875F758ED444FF07D8D0BF6", "barmoq izi rasmiy saytdagi bilan bir xilmi"),
            cmd("gpg [--verify] SHA256SUMS.gpg SHA256SUMS", "kutilgan javob: Good signature from \"Kali Linux Repository\""),
          ],
          tip: "Faqat «Good signature» boʻlsa SHA256SUMS ga ishonish mumkin; keyin oddiy sha256sum -c bilan ISO tekshiriladi.",
        },
      ),
      rule(
        "LUKS va LVM: diskni toʻliq shifrlash",
        "Full disk encryption",
        "Auditorning noutbukida mijozlar hisobotlari saqlanadi. Noutbuk yoʻqolsa, diskni boshqa kompyuterga ulab oʻqish imkonsiz boʻlishi kerak.\nOʻrnatishda «Guided — use entire disk and set up encrypted LVM» tanlansa, disk boʻlimi [LUKS] konteyneri bilan shifrlanadi, ichida [LVM] mantiqiy boʻlimlari (root, home, swap) yaratiladi. Har yonishda GRUB dan keyin LUKS paroli soʻraladi.",
      ),
      rule(
        "Shifrlangan persistence va Preseed",
        "Encrypted persistence, unattended install",
        "Live fleshkada oʻzgarishlarni saqlash uchun boʻsh joyda yangi boʻlim ochiladi, [cryptsetup luksFormat] bilan shifrlanadi, ichiga «persistence» yorliqli ext4 va «/ union» yozilgan persistence.conf joylanadi.\n[Preseed] — oʻnlab mashinani bir xil oʻrnatish uchun: til, klaviatura, disk, paketlar haqidagi savollarga javoblar oldindan preseed.cfg fayliga yoziladi va oʻrnatish inson ishtirokisiz (PXE yoki ISO orqali) boradi.",
        {
          formulas: [
            cmd("dd if=kali-live.iso of=/dev/sdb bs=4M status=progress oflag=sync", "ISO ni fleshkaga yozish"),
            cmd("cryptsetup --verify-passphrase luksFormat /dev/sdb3\ncryptsetup open /dev/sdb3 kali_usb", "3-boʻlimni shifrlash va ochish"),
            cmd("mkfs.ext4 -L persistence /dev/mapper/kali_usb", "shifrlangan konteyner ichida fayl tizimi"),
            cmd("echo \"/ union\" > /mnt/usb/persistence.conf", "persistence sozlamasi"),
          ],
          warn: "dd da of= ni adashtirish (masalan, /dev/sda) ichki diskingizni oʻchirib yuboradi. Avval lsblk bilan fleshka nomini aniq tekshiring.",
        },
      ),
    ],
    examples: [
      group("trust", "Ishonch zanjiri", [
        wx("Hujumchi saytni buzib, ISO va SHA256SUMS ni almashtirdi. Nima uni fosh qiladi?", "gpg --verify SHA256SUMS.gpg SHA256SUMS", "Hujumchida Kali jamoasining maxfiy kaliti yoʻq.", "Shuning uchun imzo «BAD signature» boʻladi yoki umuman tekshirilmaydi."),
        wx("Imzo «Good signature». Endi nima qilinadi?", "grep <iso_nomi> SHA256SUMS | sha256sum -c", "Endi roʻyxatga ishonsa boʻladi — ISO ning xeshi u bilan solishtiriladi."),
      ]),
      group("enc", "Shifrlash", [
        wx("Shifrlangan boʻlimni yopib, fleshkani xavfsiz chiqarish", "umount /mnt/usb && cryptsetup close kali_usb", "Avval fayl tizimi uziladi, keyin LUKS konteyneri yopiladi — kalit xotiradan tozalanadi."),
        wx("50 ta Kali mashinasini bir xil sozlamalar bilan oʻrnatish kerak.", "Preseed (preseed.cfg) + PXE yoki ISO", "Savollarga javoblar faylda — har mashinada qoʻlda bosish shart emas."),
      ]),
    ],
    quiz: [
      q("Kali paketlari foydalanuvchiga qaysi ombordan keladi?", ["kali-rolling", "kali-dev", "debian-stable", "kali-old"], 0, "Avval kali-dev da tekshiriladi, keyin kali-rolling ga oʻtadi."),
      q("Kalida SSH va Apache standart holatda:", ["Oʻchiq (disabled)", "Yoqilgan", "Faqat Wi-Fi da yoqilgan", "Oʻrnatilmagan"], 0, "Begona tarmoqda port ochilmasligi uchun."),
      q("SHA256SUMS ga ishonish uchun avval nima tekshiriladi?", ["GPG imzo (SHA256SUMS.gpg)", "Fayl hajmi", "Fayl nomi", "Yuklash tezligi"], 0, "Imzo roʻyxatning rasmiy jamoadan ekanini isbotlaydi."),
      q("Imzo toʻgʻri boʻlsa gpg nima deydi?", ["Good signature", "Checksum OK", "Signature valid: yes", "Verified 100%"], 0, "gpg --verify natijasi: Good signature from …"),
      q("Disk boʻlimini shifrlovchi texnologiya:", ["LUKS", "LVM", "GRUB", "FHS"], 0, "LUKS — shifrlash konteyneri; LVM — uning ichidagi mantiqiy boʻlimlar."),
      q("LUKS boʻlimini yaratish buyrugʻi:", ["cryptsetup luksFormat /dev/sdb3", "mkfs.luks /dev/sdb3", "gpg --encrypt /dev/sdb3", "lvcreate --luks"], 0, "cryptsetup — LUKS boshqaruvchisi."),
      q("Persistence boʻlimining yorligʻi (label):", ["persistence", "kali", "home", "root"], 0, "mkfs.ext4 -L persistence …"),
      q("Inson ishtirokisiz avtomatik oʻrnatish fayli:", ["preseed.cfg", "persistence.conf", "fstab", "sources.list"], 0, "Preseed savollarga javoblarni oldindan beradi."),
    ],
    qa: [
      qa("Agar hujumchi ISO bilan birga SHA256SUMS ni ham almashtirsa, SHA256 tekshiruvi foyda beradimi?", "Yoʻq — soxta roʻyxat soxta ISO ga mos keladi. Shuning uchun roʻyxatning oʻzi GPG imzo (SHA256SUMS.gpg) bilan tekshiriladi: maxfiy kalitsiz toʻgʻri imzo yasab boʻlmaydi."),
      qa("LUKS va LVM bir-biridan nimasi bilan farq qiladi va qanday birga ishlaydi?", "LUKS — boʻlimni shifrlaydigan kriptografik konteyner; LVM — diskni moslashuvchan mantiqiy boʻlimlarga boʻladi. Kalida fizik boʻlim LUKS bilan shifrlanadi, uning ichida LVM boʻlimlari (root, home, swap) yaratiladi."),
      qa("dd bilan fleshkaga yozishdan oldin nimani tekshirish shart?", "lsblk bilan fleshkaning qurilma nomini (masalan /dev/sdb) — of= xato boʻlsa, ichki disk ustidan yozib yuboriladi."),
    ],
  }),
};
