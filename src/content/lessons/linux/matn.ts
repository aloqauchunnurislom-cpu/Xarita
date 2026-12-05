import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 3 — Matn, oqimlar va qidiruv (3-bob): LX-11 … LX-15. */
export const matn: Record<string, StationLesson> = {
  // ── LX-11 Matnni ko'rish va tahrirlash ──
  "LX-11": techLesson({
    intro: "Linuxda sozlamalar ham, jurnallar ham — matn. 50 satrli sozlamani va 2 GB li access.log ni bir xil buyruq bilan oʻqimaymiz. Bu bekatda koʻrish vositalarini va ikki terminal muharririni oʻrganamiz.",
    rules: [
      rule(
        "Koʻrish vositalari",
        "cat, tac, nl, head, tail, less",
        "Har vazifaga oʻz vositasi bor: qisqa faylni [cat] bir zarbada chiqaradi, katta faylni [less] sahifalab koʻrsatadi, jurnal oxirini [tail] beradi.",
        {
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["cat -n / -A", "butun fayl; -n raqamlab, -A yashirin tab va satr oxirini ($) koʻrsatib"],
              ["tac", "teskari: oxirgi satrdan birinchisiga"],
              ["nl", "boʻsh boʻlmagan satrlarni raqamlaydi"],
              ["head -n 25", "boshidagi 25 satr (standart 10)"],
              ["tail -n 50", "oxiridagi 50 satr (standart 10)"],
              ["tail -f", "faylni yopmay, yangi satrlarni jonli kuzatish"],
              ["less / more", "sahifalab oʻqish; less da /soʻz qidirish, n / N, q chiqish"],
            ],
            0,
          ),
          formulas: [cmd("sudo tail [-f] /var/log/auth.log", "SSH ga kirish urinishlarini jonli kuzatish (chiqish — Ctrl + C)")],
          tip: "less faylni butunlay xotiraga yuklamaydi — gigabaytli jurnallar uchun aynan u kerak.",
        },
      ),
      rule(
        "nano",
        "Beginner-friendly editor",
        "SSH bilan ulangan serverda grafik oyna yoʻq — fayl terminal ichida tahrirlanadi. [nano] ochilishi bilan yozish mumkin, pastda yordam tugmalari bor (^ = Ctrl, M- = Alt).",
        {
          table: tbl(
            ["Tugma", "Vazifa"],
            [
              ["Ctrl + O", "saqlash (Write Out)"],
              ["Ctrl + X", "chiqish"],
              ["Ctrl + W", "qidirish"],
              ["Ctrl + K / Ctrl + U", "satrni kesish / qoʻyish"],
              ["Alt + U", "bekor qilish (Undo)"],
            ],
            0,
          ),
        },
      ),
      rule(
        "vim: uch rejim",
        "Modal editor",
        "[vim] har qanday UNIX serverida bor. U rejimli: ochilganda [Normal] rejimda boʻlasiz — harflar buyruq, matn emas! Yozish uchun [i] (yoki a) bilan [Insert] rejimiga oʻtasiz, qaytish — [Esc]. Saqlash va chiqish — [Last-Line] rejimida «:» bilan.",
        {
          table: tbl(
            ["Rejim", "Buyruqlar"],
            [
              ["Normal", "dd — satrni oʻchirish, yy — nusxa, p — qoʻyish, u — bekor qilish, /soʻz — qidirish"],
              ["Insert", "i yoki a bilan kirish, Esc bilan chiqish"],
              ["Last-Line", ":w saqlash, :wq yoki ZZ saqlab chiqish, :q! saqlamay chiqish, :set number"],
            ],
            0,
          ),
          warn: "vim dan chiqa olmay qolish — klassik holat. Yechim: Esc, keyin «:q!» va Enter (oʻzgarishlar saqlanmaydi).",
        },
      ),
    ],
    examples: [
      group("view", "Qaysi vosita?", [
        wx("2 GB li access.log ni koʻrib, ichidan «admin» ni qidirish", "less access.log, keyin /admin", "less sahifalab yuklaydi; n — keyingi moslik."),
        wx("Jurnalning faqat oxirgi 20 satri", "tail -n 20 /var/log/syslog", "-n N — satrlar soni."),
        wx("Sozlamadagi satr oxirida koʻrinmas probel bormi?", "cat -A sshd_config", "-A satr oxiriga $ qoʻyadi, tabni ^I deb koʻrsatadi."),
      ]),
      group("edit", "Muharrirda", [
        wx("vim da faylga satr qoʻshib, saqlab chiqish", "i → matn yozish → Esc → :wq → Enter", "i Insert rejimiga oʻtkazadi, Esc Normal ga qaytaradi, :wq saqlab chiqadi."),
        wx("nano da faylni saqlab chiqish", "Ctrl + O, Enter, Ctrl + X", "Ctrl + O fayl nomini tasdiqlashni soʻraydi."),
      ]),
    ],
    quiz: [
      q("Faylga yangi yozilayotgan satrlarni jonli kuzatish:", ["tail -f", "head -f", "cat -f", "less -n"], 0, "-f (follow)."),
      q("Faylni teskari tartibda chiqaradi:", ["tac", "rev", "nl", "sort -r"], 0, "tac — cat ning teskarisi."),
      q("Standart holatda head nechta satr chiqaradi?", ["10", "5", "20", "25"], 0, "head va tail — 10 tadan."),
      q("less ichida keyingi moslikka oʻtish:", ["n", "N", "q", "/"], 0, "n — keyingi, N — oldingi."),
      q("nano da faylni saqlash:", ["Ctrl + O", "Ctrl + S", "Ctrl + X", ":w"], 0, "Write Out."),
      q("vim ochilganda qaysi rejimda boʻlasiz?", ["Normal", "Insert", "Visual", "Last-Line"], 0, "Harflar bu rejimda buyruq."),
      q("vim da saqlamasdan majburan chiqish:", [":q!", ":wq", "ZZ", ":w"], 0, ":q! — oʻzgarishlar tashlab yuboriladi."),
      q("vim Normal rejimida satrni oʻchirish:", ["dd", "yy", "p", "u"], 0, "yy — nusxa, p — qoʻyish, u — bekor."),
    ],
    qa: [
      qa("cat va less ni qachon ishlatasiz?", "cat — qisqa fayllar uchun, mazmunni bir zarbada chiqaradi. less — katta fayllar uchun: sahifalab koʻrsatadi, orqaga-oldinga yuradi, qidiradi va butun faylni xotiraga yuklamaydi."),
      qa("vim ning uch rejimini va ular orasida qanday oʻtilishini tushuntiring.", "Normal — buyruqlar (dd, yy, p); Insert — matn yozish (i yoki a bilan kiriladi, Esc bilan chiqiladi); Last-Line — Normal da «:» bosib, :w, :wq, :q! kabi buyruqlar."),
      qa("Serverdagi SSH kirish urinishlarini real vaqtda qanday kuzatasiz?", "sudo tail -f /var/log/auth.log — fayl yopilmaydi, har yangi yozuv darhol chiqadi; toʻxtatish — Ctrl + C."),
    ],
  }),

  // ── LX-12 Oqimlar, quvurlar, yo'naltirish ──
  "LX-12": techLesson({
    intro: "UNIX ning eng buyuk gʻoyasi — kichik buyruqlarni quvur bilan ulash. Avval har dastur ega boʻlgan uchta kanalni koʻramiz, keyin ularni faylga va boshqa buyruqqa yoʻnaltiramiz.",
    rules: [
      rule(
        "Uchta standart oqim",
        "File descriptors 0, 1, 2",
        "Har bir dastur tashqi olam bilan uchta kanal ([fayl deskriptori]) orqali bogʻlanadi.",
        {
          table: tbl(
            ["Raqam", "Oqim", "Standart holat", "Yoʻnaltirish"],
            [
              ["0", "stdin — kiritish", "klaviatura", "<"],
              ["1", "stdout — natija", "ekran", "> va >>"],
              ["2", "stderr — xatolar", "ekran (alohida kanal)", "2>"],
            ],
            1,
          ),
          tip: "stderr alohida kanal boʻlgani uchun xatolarni natijadan ajratib, masalan 2>/dev/null bilan yoʻqotish mumkin.",
        },
      ),
      rule(
        "Yoʻnaltirish",
        "Redirection",
        "[>] faylga yozadi — eski mazmun [oʻchib ketadi]. [>>] oxiriga qoʻshadi. [2>] faqat xatolarni, [&>] (yoki > fayl 2>&1) ikkalasini bitta faylga yozadi.",
        {
          formulas: [
            cmd("nmap -sV 192.168.1.1 [>] scan.txt", "natijani faylga (ustidan yozib)"),
            cmd("echo \"# yangi qoida\" [>>] notes.txt", "oxiriga qoʻshish"),
            cmd("find / -name \"*.conf\" [2>/dev/null]", "«Permission denied» xatolarini yoʻqotish"),
            cmd("apt update [&>] update_full.log", "natija ham, xato ham bitta faylga"),
          ],
          warn: "«sort fayl.txt > fayl.txt» faylni boʻshatib qoʻyadi: qobiq avval faylni ochib tozalaydi, keyin sort ishlaydi. Natijani boshqa faylga yozing.",
        },
      ),
      rule(
        "Quvur va tee",
        "Pipes",
        "[|] chapdagi buyruqning stdout ini diskka yozmasdan oʻngdagi buyruqning stdin iga ulaydi. Natijani ham ekranda koʻrish, ham faylga saqlash kerak boʻlsa — T shaklidagi quvur [tee].",
        {
          formulas: [cmd("cat /etc/passwd | grep bash | wc -l", "bash qobiqli foydalanuvchilar soni"), cmd("ip a | tee interfeyslar.txt", "ekranda ham, faylda ham")],
        },
      ),
      rule(
        "Zanjir operatorlari",
        "; && ||",
        "Bir qatorda bir nechta buyruq: [;] — oldingisi xato bersa ham keyingisi bajariladi. [&&] — faqat oldingisi muvaffaqiyatli (chiqish kodi 0) boʻlsa. [||] — faqat oldingisi [xato] bersa (kod ≠ 0).",
        {
          formulas: [
            cmd("cd /tmp ; ls -la", "har holda ikkalasi"),
            cmd("mkdir Hisobot && cd Hisobot", "papka yaratilgandagina ichiga kirish"),
            cmd("ping -c 1 10.10.10.5 || echo \"Server oʻchiq!\"", "ping muvaffaqiyatsiz boʻlsagina xabar"),
          ],
        },
      ),
    ],
    examples: [
      group("redir", "Yoʻnaltirish", [
        wx("ls /root /etc 2> xato.txt — ekranda va faylda nima boʻladi?", "Ekranda /etc tarkibi, xato.txt da «/root: Permission denied»", "stdout (1) ekranga qoldi, stderr (2) faylga ketdi."),
        wx("Skript natijasini ham, xatolarini ham bitta jurnalga qoʻshib borish", "./skript.sh >> jurnal.log 2>&1", ">> qoʻshib yozadi, 2>&1 xatolarni ham stdout qayerga ketsa oʻsha yerga yuboradi.", "Tartib muhim: avval >>, keyin 2>&1."),
      ]),
      group("pipe", "Quvurlar va zanjirlar", [
        wx("Tizimda nechta foydalanuvchi bor (/etc/passwd satrlari)?", "wc -l < /etc/passwd", "< faylni stdin ga beradi; wc -l satrlarni sanaydi."),
        wx("Yangilanish muvaffaqiyatli boʻlsa oʻrnatish, xato boʻlsa xabar", "sudo apt update && sudo apt install htop || echo \"Xato!\"", "&& zanjiri bir xatoda uziladi, || unga zaxira beradi."),
      ]),
    ],
    quiz: [
      q("stderr ning deskriptor raqami:", ["2", "0", "1", "3"], 0, "0 — stdin, 1 — stdout, 2 — stderr."),
      q("Faylning oxiriga qoʻshib yozish:", [">>", ">", "2>", "<"], 0, "> esa eski mazmunni oʻchiradi."),
      q("Faqat xatolarni faylga yoʻnaltirish:", ["2> xato.log", "> xato.log", "&> xato.log", "| xato.log"], 0, "2 — stderr."),
      q("Natija va xatolar bitta faylga:", ["&> fayl", "2> fayl", "| fayl", "<< fayl"], 0, "Yoki > fayl 2>&1."),
      q("cmd1 && cmd2 da cmd2 qachon ishlaydi?", ["cmd1 muvaffaqiyatli tugasa (kod 0)", "cmd1 xato bersa", "Har doim", "Hech qachon"], 0, "Mantiqiy VA."),
      q("cmd1 || cmd2 da cmd2 qachon ishlaydi?", ["cmd1 xato bersa", "cmd1 muvaffaqiyatli tugasa", "Har doim", "Parallel"], 0, "Mantiqiy YOKI — zaxira."),
      q("Natijani ham ekranga, ham faylga chiqaradi:", ["tee", "cat", "split", "more"], 0, "T shaklidagi quvur."),
      q("cmd1 ; cmd2 da:", ["cmd2 har doim bajariladi", "faqat cmd1 xato bersa", "faqat cmd1 muvaffaqiyatli boʻlsa", "cmd2 bajarilmaydi"], 0, "Oddiy ketma-ketlik."),
    ],
    qa: [
      qa(">, >> va 2> operatorlarining farqi nimada?", "> — stdout ni faylga yozadi, eski mazmun oʻchadi; >> — fayl oxiriga qoʻshadi; 2> — faqat stderr ni (xatolarni) faylga yoʻnaltiradi."),
      qa("cmd1 && cmd2 bilan cmd1 || cmd2 qaysi holatda ikkinchi buyruqni ishga tushiradi?", "&& — cmd1 muvaffaqiyatli tugasa (chiqish kodi 0); || — cmd1 xato bersa (kod 0 dan farqli)."),
      qa("Quvur (|) faylga yoʻnaltirishdan nimasi bilan farq qiladi?", "Quvur maʼlumotni diskka yozmasdan bevosita keyingi buyruqning kirishiga uzatadi; yoʻnaltirish (>) esa natijani faylga saqlaydi."),
    ],
  }),

  // ── LX-13 find va locate ──
  "LX-13": techLesson({
    intro: "Minglab kataloglar ichidan kerakli faylni topishning ikki yoʻli bor: tezkor baza (locate) va jonli, aniq qidiruv (find). Kiberxavfsizlikda find — eng koʻp ishlatiladigan buyruqlardan biri.",
    rules: [
      rule(
        "locate va updatedb",
        "Indexed search",
        "[locate] diskni tekshirmaydi — oldindan tuzilgan bazadan (mlocate / plocate) qidiradi, shuning uchun millisoniyada javob beradi. Yangi yaratilgan fayl bazada boʻlmaydi: avval [sudo updatedb].",
        {
          formulas: [cmd("locate sshd_config"), cmd("sudo updatedb && locate yangi_fayl.txt", "bazani yangilab, keyin qidirish")],
        },
      ),
      rule(
        "find: mezonlar",
        "Real-time search",
        "[find] diskni real vaqtda aylanadi va faylni nomi, turi, hajmi, egasi, vaqti, ruxsatlari boʻyicha aniq filtrlaydi. Tuzilishi: find [qayerdan] [mezonlar] [amal].",
        {
          table: tbl(
            ["Mezon", "Maʼnosi", "Misol"],
            [
              ["-name / -iname", "nom (-iname harf kattaligini farqlamaydi)", "find /etc -iname \"*ssh*\""],
              ["-type f, d, l", "oddiy fayl, katalog, havola", "find /var/www -type f -name \"*.php\""],
              ["-size +50M / -50k", "hajmi kattaroq / kichikroq", "find /home -type f -size +50M"],
              ["-user / -group", "egasi yoki guruhi", "find / -user nurislom"],
              ["-perm -4000", "SUID biti bor fayllar", "find / -perm -4000 -type f"],
              ["-writable", "joriy user yoza oladigan", "find /etc -writable -type f"],
              ["-mtime -7 / -mmin -30", "oxirgi 7 kunda / 30 daqiqada oʻzgargan", "find /var/log -mmin -15"],
            ],
            0,
          ),
          tip: "find / … qidiruvlariga deyarli doim 2>/dev/null qoʻshiladi — oddiy user oʻqiy olmaydigan kataloglarning yuzlab «Permission denied» xatolari yoʻqoladi.",
        },
      ),
      rule(
        "-exec: topilgan har faylga amal",
        "Acting on results",
        "[-exec buyruq {} \\;] topilgan har bir faylga buyruqni qoʻllaydi: [{}] — fayl nomi oʻrni, [\\;] — buyruq oxiri.",
        {
          formulas: [cmd("find /tmp -name \"*.tmp\" -exec rm -f {} \\;", "eski .tmp fayllarni oʻchirish"), cmd("find / -perm -4000 -type f -exec ls -la {} \\; 2>/dev/null", "SUID fayllarni batafsil koʻrish")],
          warn: "-exec rm ni ishlatishdan oldin xuddi shu find ni amalsiz ishga tushirib, roʻyxatni koʻzdan kechiring.",
        },
      ),
    ],
    examples: [
      group("admin", "Maʼmur uchun", [
        wx("Uy kataloglarida 50 MB dan katta fayllarni topish", "find /home -type f -size +50M", "-type f — faqat fayllar, +50M — 50 MB dan katta."),
        wx("Tizimdagi 10 MB dan katta barcha fayllar, xatolarsiz", "find / -type f -size +10M 2>/dev/null", "2>/dev/null — Permission denied xabarlari yoʻqoladi."),
      ]),
      group("sec", "Xavfsizlik auditi", [
        wx("Oxirgi 15 daqiqada oʻzgargan jurnallar (hujum vaqtida nima yozildi?)", "find /var/log -mmin -15 -type f", "-mmin -15 — 15 daqiqadan yangiroq."),
        wx("/etc ichida oddiy user yoza oladigan fayllar — imtiyoz oshirish yoʻli", "find /etc -writable -type f 2>/dev/null", "Oddiy user /etc dagi faylga yoza olsa — bu jiddiy notoʻgʻri sozlama."),
        wx("Veb katalogdagi .php fayllarni topish", "find /var/www -type f -name \"*.php\"", "Nomni qoʻshtirnoqqa oling — aks holda * ni qobiq oldindan ochib yuboradi."),
      ]),
    ],
    quiz: [
      q("locate nima uchun juda tez?", ["Oldindan tuzilgan bazadan qidiradi", "Faqat /home ni koʻradi", "Faqat nomni tekshiradi", "Parallel ishlaydi"], 0, "Disk aylanilmaydi — baza qidiriladi."),
      q("locate yangi faylni topmayapti. Nima qilinadi?", ["sudo updatedb", "sudo find -update", "locate -f", "reboot"], 0, "Baza yangilanadi."),
      q("Harf kattaligini farqlamay nom boʻyicha qidirish:", ["-iname", "-name", "-type", "-regex"], 0, "-iname \"*ssh*\"."),
      q("Faqat kataloglarni qidirish:", ["-type d", "-type f", "-type l", "-dir"], 0, "d — directory."),
      q("SUID biti bor fayllar:", ["-perm -4000", "-perm 777", "-perm -2000", "-user root"], 0, "4000 — SUID; 2000 — SGID."),
      q("Oxirgi 7 kunda oʻzgargan fayllar:", ["-mtime -7", "-mtime +7", "-mmin -7", "-atime 7"], 0, "-7 — 7 kundan kam oldin."),
      q("-exec dagi {} nimani bildiradi?", ["Topilgan fayl nomini", "Joriy katalogni", "Uy katalogini", "Natijalar sonini"], 0, "\\; esa buyruq oxiri."),
      q("100 MB dan katta fayllar:", ["-size +100M", "-size -100M", "-size 100", "-big 100M"], 0, "+ — kattaroq, - — kichikroq."),
    ],
    qa: [
      qa("locate va find ning farqi?", "locate oldindan indekslangan bazadan qidiradi — juda tez, lekin yangi fayllarni updatedb siz koʻrmaydi va faqat nom boʻyicha. find diskni real vaqtda aylanadi — sekinroq, lekin nom, tur, hajm, egasi, ruxsat, vaqt boʻyicha aniq va amal (-exec) ham bajaradi."),
      qa("Nima uchun find / … oxiriga 2>/dev/null qoʻshiladi?", "Oddiy user koʻp kataloglarni oʻqiy olmaydi; har biri «Permission denied» xatosini stderr ga chiqaradi. 2>/dev/null ularni yoʻqotib, faqat foydali natijani qoldiradi."),
      qa("Hujumdan keyin qaysi fayllar oʻzgarganini qanday topasiz?", "find bilan vaqt boʻyicha: masalan, find / -mmin -60 -type f 2>/dev/null — oxirgi soatda oʻzgargan fayllar; /etc va /var/www ga alohida eʼtibor."),
    ],
  }),

  // ── LX-14 grep, regex, wildcard ──
  "LX-14": techLesson({
    intro: "find fayllarni tashqi belgilari boʻyicha qidiradi, grep esa ularning ICHIDAN. Bu bekatda grep bayroqlarini va koʻp adashtiriladigan ikki narsani — wildcard va regex ni ajratamiz.",
    rules: [
      rule(
        "grep bayroqlari",
        "Global Regular Expression Print",
        "[grep] fayl ichidagi satrlardan shablonni qidiradi va mos satrlarni chiqaradi. Jurnal tahlili va kod auditining asosi.",
        {
          table: tbl(
            ["Bayroq", "Vazifasi", "Misol"],
            [
              ["-i", "harf kattaligini farqlamaslik", "grep -i \"error\" /var/log/syslog"],
              ["-n", "satr raqamini koʻrsatish", "grep -n \"PermitRootLogin\" sshd_config"],
              ["-v", "mos KELMAGAN satrlar", "grep -v \"^#\" sshd_config"],
              ["-r", "katalog ichida rekursiv", "grep -rn \"password\" /var/www/html"],
              ["-c", "mos satrlar soni", "grep -c \"Failed password\" auth.log"],
              ["-l", "faqat fayl nomlari", "grep -rl \"API_KEY\" /home"],
              ["-w", "faqat butun soʻz", "grep -w \"root\" /etc/passwd"],
              ["-E", "kengaytirilgan regex (+ ? | ())", "grep -E \"Failed|Invalid\" auth.log"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Wildcard — fayl nomlari uchun",
        "Globbing",
        "[Wildcard] belgilarini qobiq fayl nomlariga qoʻllaydi (ls, cp, rm, find -name): buyruq ishga tushishidan oldin ular mos fayllar roʻyxatiga aylanadi.",
        {
          table: tbl(
            ["Belgi", "Maʼnosi", "Misol"],
            [
              ["*", "istalgancha belgi (0 ham)", "*.log — .log bilan tugaydigan hamma fayl"],
              ["?", "aynan bitta belgi", "fayl?.txt → fayl1.txt, lekin fayl10.txt emas"],
              ["\\[abc\\] yoki \\[0-9\\]", "qavsdagilardan bittasi", "log\\[0-9\\].txt"],
              ["\\[!0-9\\]", "raqam boʻlmagan bitta belgi", "\\[!0-9\\]*"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Regex — matn ichida",
        "Regular expressions",
        "[Regex] grep, sed, awk ichida matnni tasvirlaydi. Belgilar oʻxshash, lekin maʼnosi boshqa: regex dagi [*] — «oldingi belgi 0 yoki koʻp marta», wildcard dagi * — «istalgan matn».",
        {
          table: tbl(
            ["Belgi", "Maʼnosi", "Misol"],
            [
              ["^", "satr boshi", "grep '^root' /etc/passwd"],
              ["$", "satr oxiri", "grep 'bash$' /etc/passwd"],
              ["^$", "boʻsh satr", "grep -v '^$' fayl"],
              [".", "istalgan bitta belgi", "r..t → root, rest"],
              ["*", "oldingi belgi 0 yoki koʻp marta", "lo*g → lg, log, loog"],
              ["+ (-E)", "1 yoki koʻp marta", "\\[0-9\\]+"],
              ["{n,m} (-E)", "n dan m martagacha", "\\[0-9\\]{1,3}"],
            ],
            0,
          ),
          warn: "Regex ni bitta qoʻshtirnoqqa oling ('^root'): aks holda qobiq * va $ ni oʻzicha ochib yuborishi mumkin.",
        },
      ),
    ],
    examples: [
      group("log", "Jurnal tahlili", [
        wx("auth.log da nechta muvaffaqiyatsiz SSH paroli bor?", "grep -c \"Failed password\" /var/log/auth.log", "-c satrlarni emas, ularning sonini chiqaradi."),
        wx("«Failed» yoki «Invalid» qatnashgan satrlar", "grep -E \"Failed|Invalid\" /var/log/auth.log", "| — kengaytirilgan regex da «yoki»; -E shart."),
        wx("sshd_config ning izoh va boʻsh satrlarsiz haqiqiy sozlamalari", "grep -v '^#' /etc/ssh/sshd_config | grep -v '^$'", "Birinchi grep izohlarni, ikkinchisi boʻsh satrlarni olib tashlaydi."),
      ]),
      group("audit", "Kod auditi", [
        wx("Veb sayt kodida «password» soʻzi qaysi fayl va qatorda?", "grep -rn \"password\" /var/www/html/", "-r — barcha papkalar, -n — satr raqami.", "Kod ichiga yozib qoʻyilgan parollar — tez-tez uchraydigan zaiflik."),
        wx("/etc/passwd dan bash yoki zsh qobiqli foydalanuvchilar nomi", "grep -E '(bash|zsh)$' /etc/passwd | cut -d ':' -f 1", "$ — satr oxiri: qobiq 7-ustun, oxirida turadi.", "cut 1-ustunni (nomni) ajratadi."),
      ]),
    ],
    quiz: [
      q("Mos KELMAGAN satrlarni chiqaradi:", ["grep -v", "grep -i", "grep -c", "grep -w"], 0, "-v — invert match."),
      q("Satr raqamlarini koʻrsatadi:", ["grep -n", "grep -l", "grep -c", "grep -r"], 0, "-n — line number."),
      q("Faqat mos kelgan FAYL nomlari:", ["grep -l", "grep -n", "grep -h", "grep -o"], 0, "-l — files with matches."),
      q("«root» qidirilganda «rootkit» chiqmasligi uchun:", ["grep -w", "grep -i", "grep -x", "grep -v"], 0, "-w — butun soʻz."),
      q("Regex da ^ nimani bildiradi?", ["Satr boshini", "Satr oxirini", "Inkorni", "Istalgan belgini"], 0, "^root — root bilan boshlanadigan satrlar."),
      q("Wildcard da ? nimani bildiradi?", ["Aynan bitta belgi", "0 yoki koʻp belgi", "Satr oxiri", "Ixtiyoriy soʻz"], 0, "fayl?.txt → fayl1.txt."),
      q("Boʻsh satrlarni tashlab ketish:", ["grep -v '^$'", "grep '^$'", "grep -e ''", "grep -v '*'"], 0, "^$ — boshi va oxiri orasida hech narsa yoʻq."),
      q("| (yoki) operatori qaysi bayroq bilan ishlaydi?", ["-E", "-i", "-r", "-n"], 0, "Extended regex."),
    ],
    qa: [
      qa("Wildcard va regex ning farqi nimada?", "Wildcard — qobiq fayl NOMLARIga qoʻllaydi (ls *.log); regex — grep, sed, awk matn ICHIDA qidiradi. Masalan, * wildcard da «istalgan matn», regex da esa «oldingi belgi 0 yoki koʻp marta»."),
      qa("Kod ichidan maxfiy kalitlarni qanday qidirasiz?", "grep -rn bilan katalog boʻyicha rekursiv: grep -rn \"API_KEY\" /var/www yoki faqat fayl nomlari uchun grep -rl. -i qoʻshilsa, harf kattaligi farq qilmaydi."),
      qa("grep '^root' /etc/passwd va grep 'bash$' /etc/passwd nima chiqaradi?", "Birinchisi — root bilan BOSHLANADIGAN satrlar (root foydalanuvchi). Ikkinchisi — bash bilan TUGAYDIGAN satrlar (qobigʻi bash boʻlgan foydalanuvchilar)."),
    ],
  }),

  // ── LX-15 Matn tahlili ──
  "LX-15": techLesson({
    intro: "Linuxning haqiqiy kuchi kichik vositalarni quvur bilan birlashtirishda. Bu bekat oxirida server jurnalidan eng koʻp hujum qilgan 5 ta IP ni bir qatorda topamiz.",
    rules: [
      rule(
        "Sanash, tartiblash, takrorlar",
        "wc, sort, uniq",
        "[wc] satr (-l), soʻz (-w), bayt (-c) sanaydi. [sort] tartiblaydi: -n son boʻyicha, -r teskari, -u takrorsiz, -k ustun boʻyicha. [uniq] faqat [ketma-ket] kelgan bir xil satrlarni birlashtiradi: -c har biri necha marta, -d faqat takrorlanganlar, -u faqat bir martalar.",
        {
          warn: "uniq dan oldin albatta sort: aks holda bir-biridan uzoqdagi bir xil satrlar alohida sanaladi.",
        },
      ),
      rule(
        "Ustunlar: cut, tr, awk",
        "Columns",
        "[cut -d ':' -f 1,7] — «:» bilan ajratilgan 1- va 7-ustunlar. [tr] belgilarni almashtiradi yoki (-d) oʻchiradi. [awk] — kuchli ustun tili: $1 — 1-ustun, $NF — oxirgi ustun, $0 — butun satr; -F ajratuvchini beradi.",
        {
          formulas: [
            cmd("cut -d ':' -f 1,7 /etc/passwd", "foydalanuvchi va qobigʻi"),
            cmd("cat text.txt | tr 'a-z' 'A-Z'", "kichik harflarni kattaga"),
            cmd("awk -F ':' '{print $1, $3}' /etc/passwd", "nom va UID"),
          ],
        },
      ),
      rule(
        "sed: oqimda almashtirish",
        "Stream editor",
        "[sed 's/eski/yangi/'] faylni ochmasdan matnni almashtiradi. Oxiridagi bayroq: hech narsa — har satrdagi [1-moslik], [g] — barcha mosliklar, [2] — faqat 2-moslik. Satr oraligʻi: «3,7 s/a/b/g». [-i] faylning oʻzini oʻzgartiradi.",
        {
          formulas: [
            cmd("sed -i 's/PermitRootLogin yes/PermitRootLogin no/g' sshd_config", "sozlamani joyida oʻzgartirish"),
            cmd("sed '3,7 s/http/https/g' urls.txt > secure_urls.txt", "faqat 3–7-satrlarda"),
          ],
          tip: "-i dan oldin -i siz ishga tushirib natijani koʻring yoki zaxira oling: sed -i.bak … — eski nusxa .bak boʻlib qoladi.",
        },
      ),
      rule(
        "strings, diff, comm",
        "Binary text and comparing files",
        "[strings] ikkilik fayl ichidagi oʻqiladigan matnlarni ajratadi (URL, IP, parollarni topish uchun). [diff -u] ikki faylning farqini «+» va «-» bilan koʻrsatadi. [comm] tartiblangan ikki faylni uch ustunda solishtiradi: faqat 1-da, faqat 2-da, ikkalasida; -12 — faqat umumiylar.",
        {
          formulas: [
            cmd("strings shubhali.bin | grep http", "dastur ichiga yozilgan manzillar"),
            cmd("diff -u sshd_config.bak sshd_config", "nima oʻzgargan"),
            cmd("comm -12 <(sort list1.txt) <(sort list2.txt)", "ikkala roʻyxatda bor satrlar"),
          ],
        },
      ),
    ],
    examples: [
      group("top", "TOP-5 hujumchi IP", [
        wx("access.log ning 1-ustuni — IP. Eng koʻp soʻrov yuborgan 5 ta IP ni toping.", "awk '{print $1}' access.log | sort | uniq -c | sort -nr | head -n 5", "awk — faqat IP ustuni.", "sort — bir xil IP lar yonma-yon.", "uniq -c — har biri necha marta.", "sort -nr — son boʻyicha kamayish.", "head -n 5 — birinchi beshta."),
        wx("Muvaffaqiyatsiz SSH urinishlari qaysi IP lardan?", "grep \"Failed password\" auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr", "Satrda IP oxiridan 4-soʻz: $(NF-3).", "Qolgani — xuddi TOP-5 dagi zanjir."),
      ]),
      group("sed", "sed farqi", [
        wx("«admin admin admin» satriga sed 's/admin/root/2' qoʻllang", "admin root admin", "2 — faqat ikkinchi moslik almashadi."),
        wx("Xuddi shu satrga sed 's/admin/root/g'", "root root root", "g — barchasi."),
      ]),
    ],
    quiz: [
      q("Fayldagi satrlar sonini sanaydi:", ["wc -l", "wc -w", "wc -c", "nl -c"], 0, "-l — lines."),
      q("Nima uchun uniq dan oldin sort kerak?", ["uniq faqat ketma-ket takrorlarni birlashtiradi", "uniq sekin", "sort xatolarni oʻchiradi", "Kerak emas"], 0, "Bir xil satrlar yonma-yon turishi shart."),
      q("Sonlarni kamayish tartibida tartiblash:", ["sort -nr", "sort -r", "sort -u", "sort -k"], 0, "-n son, -r teskari."),
      q("«:» bilan ajratilgan 1-ustun:", ["cut -d ':' -f 1", "cut -f ':' -d 1", "awk 1", "tr ':' 1"], 0, "-d ajratuvchi, -f ustun."),
      q("awk da oxirgi ustun:", ["$NF", "$0", "$1", "$END"], 0, "$0 — butun satr."),
      q("sed 's/a/b/g' dagi g:", ["Barcha mosliklar", "Faqat birinchisi", "Global fayl", "Grep rejimi"], 0, "g siz — har satrdagi 1-moslik."),
      q("Faylni joyida oʻzgartiradigan sed bayrogʻi:", ["-i", "-e", "-n", "-r"], 0, "in-place."),
      q("Ikkilik fayldan oʻqiladigan matnni ajratadi:", ["strings", "cat -A", "file", "tr"], 0, "URL, IP, xabarlarni topish uchun."),
    ],
    qa: [
      qa("Nima uchun uniq buyrugʻidan oldin oqimni sort dan oʻtkazish kerak?", "uniq faqat KETMA-KET kelgan bir xil satrlarni birlashtiradi. sort bir xil satrlarni yonma-yon qoʻyadi — shundagina uniq -c ularni toʻgʻri sanaydi."),
      qa("«sed 's/admin/root/2' fayl.txt» va «sed 's/admin/root/g' fayl.txt» natijasi qanday farq qiladi?", "Birinchisi har satrda faqat IKKINCHI «admin» ni almashtiradi; ikkinchisi har satrdagi BARCHA «admin» larni almashtiradi."),
      qa("diff -u va comm ning farqi?", "diff -u ikki fayl orasidagi oʻzgarishlarni «+»/«-» bilan koʻrsatadi (qaysi satr qoʻshilgan, oʻchgan). comm tartiblangan ikki roʻyxatni uch ustunga ajratadi: faqat birinchida, faqat ikkinchida, ikkalasida."),
      qa("/etc/passwd dan foydalanuvchi nomi va UID ni qanday chiqarasiz?", "awk -F ':' '{print $1, $3}' /etc/passwd — 1-ustun nom, 3-ustun UID."),
    ],
  }),
};
