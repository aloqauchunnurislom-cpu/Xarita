import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, sx, tbl, techLesson, wx } from "./build.ts";

/**
 * Command stations of lines 2–3 (user request 2026-12-06: the commands' forms, grouped): LX-47 files and directories,
 * LX-48 viewing and filtering text, LX-49 find · xargs · sed · awk. In formulas `\\[ \\]` = an optional part.
 */
export const buyruqFayl: Record<string, StationLesson> = {
  // ── LX-47 Buyruqlar: kataloglar va fayllar ──
  "LX-47": techLesson({
    intro: "Bu bekat — maʼlumotnoma: fayl va kataloglar bilan ishlaydigan buyruqlarning toʻliq shakli, eng kerakli bayroqlari va tayyor misollari. Avval sintaksis qanday oʻqilishini oʻrganamiz — keyingi barcha «Buyruqlar» bekatlari shu yozuvda.",
    rules: [
      rule(
        "Sintaksisni oʻqish",
        "Reading a synopsis",
        "man sahifalari va bu darslar buyruq shaklini bir xil belgilar bilan yozadi. [\\[ \\]] ichidagi qism ixtiyoriy — yozmasangiz ham boʻladi. [...] — oldingi qism bir necha marta takrorlanishi mumkin. [KATTA HARF] — oʻrniga oʻz qiymatingizni qoʻyasiz (FAYL → notes.txt). [a|b] — ikkalasidan bittasini tanlang.\nQavslar, nuqtalar va katta harflarning oʻzi terminalga yozilmaydi.",
        {
          formulas: [
            sx("cp \\[-r\\] \\[-i\\] MANBA... MAQSAD"),
            cmd("cp -r ~/loyiha ~/zaxira", "MANBA = ~/loyiha, MAQSAD = ~/zaxira, -r yozildi, -i yozilmadi"),
          ],
          table: tbl(
            ["Belgi", "Maʼnosi", "Misol"],
            [
              ["\\[ \\]", "ixtiyoriy qism", "ls \\[YOʻL\\] → ls yoki ls /etc"],
              ["...", "bir nechta boʻlishi mumkin", "rm FAYL... → rm a.txt b.txt"],
              ["KATTA HARF", "oʻz qiymatingiz", "mkdir KATALOG → mkdir hisobot"],
              ["a|b", "bittasini tanlang", "tar -c|-x → tar -c yoki tar -x"],
              ["-x / --soʻz", "qisqa / uzun bayroq", "-a = --all"],
            ],
            0,
          ),
          tip: "«--» bayroqlar tugaganini bildiradi: rm -- -fayl.txt nomi chiziqcha bilan boshlanuvchi faylni oʻchiradi.",
        },
      ),
      rule(
        "pwd, cd, ls",
        "Where am I, moving, listing",
        "[pwd] joriy katalogni chiqaradi. [cd] argumentsiz uyga qaytaradi, «cd -» — oldingi katalogga. [ls] bayroqlari birlashtirib yoziladi: -la = -l -a.",
        {
          formulas: [sx("pwd \\[-P\\]"), sx("cd \\[YOʻL | - | ~ | ..\\]"), sx("ls \\[-l -a -h -t -S -r -R -i -d\\] \\[YOʻL\\]...")],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["-l", "uzun roʻyxat: ruxsat, havola soni, egasi, guruhi, hajmi, sana"],
              ["-a / -A", "yashirin fayllar ham / «.» va «..» dan tashqari"],
              ["-h", "hajm K, M, G da (faqat -l bilan)"],
              ["-t / -S", "vaqt / hajm boʻyicha tartib"],
              ["-r", "teskari tartib"],
              ["-R", "ichki kataloglar bilan (rekursiv)"],
              ["-d", "katalogning ichini emas, oʻzini koʻrsatadi"],
              ["-i", "inode raqami"],
            ],
            0,
          ),
          warn: "pwd -P havolalarni ochib haqiqiy yoʻlni beradi: ramziy havola orqali kirgan boʻlsangiz, oddiy pwd boshqa yoʻl koʻrsatishi mumkin.",
        },
      ),
      rule(
        "mkdir, rmdir, touch",
        "Creating",
        "[mkdir -p] butun yoʻlni yaratadi va katalog bor boʻlsa xato bermaydi. [rmdir] faqat boʻsh katalogni oʻchiradi. [touch] fayl yoʻq boʻlsa boʻsh fayl yaratadi, bor boʻlsa vaqtini yangilaydi.",
        {
          formulas: [
            sx("mkdir \\[-p\\] \\[-m REJIM\\] KATALOG..."),
            sx("rmdir \\[-p\\] KATALOG..."),
            sx("touch \\[-d SANA\\] \\[-r NAMUNA\\] FAYL..."),
            cmd("mkdir -m 700 ~/maxfiy", "faqat egasi kira oladigan katalog bir buyruqda"),
            cmd("touch -d '2026-01-01 09:00' eski.txt", "vaqt tamgʻasini qoʻlda qoʻyish"),
          ],
        },
      ),
      rule(
        "cp, mv, rm",
        "Copy, move, remove",
        "Oxirgi argument — [MAQSAD]: bir nechta manba boʻlsa, u albatta katalog boʻlishi kerak. Katalog nusxasi uchun [-r] shart. [mv] bitta disk ichida faqat nomni oʻzgartiradi, shuning uchun katta fayllarda ham bir zumda bajariladi.",
        {
          formulas: [sx("cp \\[-r -p -a -i -u -v\\] MANBA... MAQSAD"), sx("mv \\[-i -n -v\\] MANBA... MAQSAD"), sx("rm \\[-r -f -i -I -v\\] FAYL...")],
          table: tbl(
            ["Bayroq", "Qaysi buyruqda", "Vazifasi"],
            [
              ["-r", "cp, rm", "kataloglar bilan, ichidagisi ham"],
              ["-p / -a", "cp", "ruxsat, egasi, vaqtni saqlash / arxiv rejimi: -r + -p + havolalar"],
              ["-i", "cp, mv, rm", "har bir ustiga yozish yoki oʻchirishdan oldin soʻraydi"],
              ["-n", "mv, cp", "bor faylni hech qachon ustiga yozmaydi"],
              ["-u", "cp", "faqat yangiroq yoki yoʻq fayllarni nusxalaydi"],
              ["-f", "rm", "soʻramaydi, yoʻq fayl uchun xato bermaydi"],
              ["-v", "hammasida", "nima qilinganini satrma-satr aytadi"],
            ],
            0,
          ),
          warn: "rm -rf dan oldin oʻsha yoʻlni avval ls bilan koʻring. «rm -rf / tmp» (boʻsh joy bilan) butun tizimni oʻchirishga urinadi.",
        },
      ),
      rule(
        "ln, stat, file",
        "Links and metadata",
        "[ln] da tartib cp dagidek: avval mavjud [NISHON], keyin yangi [HAVOLA]. -s boʻlmasa qattiq havola yaratiladi. [stat] inode, ruxsat va uchta vaqtni koʻrsatadi, [file] — mazmunga qarab turini.",
        {
          formulas: [
            sx("ln \\[-s\\] \\[-f\\] NISHON HAVOLA"),
            sx("stat \\[-c FORMAT\\] FAYL..."),
            sx("file \\[-i\\] FAYL..."),
            cmd("ln -sf /opt/tool/v2/run ~/bin/run", "-f: eski havola boʻlsa, yangisiga almashtiradi"),
            cmd("stat -c '%n %s bayt %y' hisobot.md", "faqat nom, hajm va oʻzgartirilgan vaqt"),
          ],
        },
      ),
    ],
    examples: [
      group("read", "Sintaksisdan buyruqqa", [
        wx("«mkdir \\[-p\\] KATALOG...» shaklidan foydalanib, ~/lab/web va ~/lab/db ni bitta buyruqda yarating.", "mkdir -p ~/lab/web ~/lab/db", "-p — ~/lab hali yoʻq boʻlsa ham; KATALOG... — ikki argument."),
        wx("Uchta logni ~/arxiv ga nusxalang.", "cp app.log db.log web.log ~/arxiv/", "Bir nechta MANBA — oxirgi argument katalog boʻlishi shart."),
        wx("Nomi «-test.txt» boʻlgan faylni oʻchiring.", "rm -- -test.txt", "-- dan keyingi hamma narsa bayroq emas, argument."),
      ]),
      group("daily", "Kundalik vazifalar", [
        wx("/etc/nginx katalogini ruxsatlari bilan zaxiralang.", "sudo cp -a /etc/nginx /root/nginx.bak", "-a = -r + egalik, ruxsat va vaqtni saqlash."),
        wx("Katalogning ichini emas, oʻzining ruxsatini koʻring.", "ls -ld /var/www", "-d boʻlmasa, ls katalog ichidagi fayllarni chiqaradi."),
        wx("Faqat yangi fayllar nusxalansin.", "cp -ru ~/docs/* /mnt/usb/docs/", "-u — maqsadda eskirgan yoki yoʻq fayllar."),
      ]),
    ],
    quiz: [
      q("Sintaksisda [-r] nimani bildiradi?", ["-r ixtiyoriy: yozish shart emas", "-r majburiy", "-r ni qavs bilan yozish kerak", "-r faqat root uchun"], 0, "Kvadrat qavs — ixtiyoriy qism; qavslarning oʻzi yozilmaydi."),
      q("«rm FAYL...» dagi uch nuqta:", ["bir nechta fayl berish mumkin", "fayl nomi nuqta bilan tugaydi", "buyruq davom etadi", "yashirin fayl"], 0, "... — takrorlanishi mumkin."),
      q("Bir nechta faylni nusxalaganda oxirgi argument:", ["katalog boʻlishi shart", "fayl boʻlishi shart", "-r boʻlishi shart", "ahamiyatsiz"], 0, "cp a b c KATALOG/."),
      q("Katalogning oʻz ruxsatlarini koʻrsatadigan bayroq:", ["ls -ld", "ls -la", "ls -R", "ls -i"], 0, "-d — ichini ochmaydi."),
      q("ln -s da argumentlar tartibi:", ["avval nishon, keyin havola", "avval havola, keyin nishon", "farqi yoʻq", "faqat bitta argument"], 0, "cp dagidek: mavjud narsa birinchi."),
      q("Ruxsat va vaqtni saqlab katalogni nusxalash:", ["cp -a", "cp -i", "cp -n", "cp -v"], 0, "-a — arxiv rejimi."),
      q("mkdir -p ning ikkinchi foydasi:", ["Katalog bor boʻlsa xato bermaydi", "Ruxsatni 777 qiladi", "Yashirin katalog yaratadi", "Fayl ham yaratadi"], 0, "Skriptlarda qulay."),
      q("Nomi chiziqcha bilan boshlanuvchi faylni oʻchirish:", ["rm -- -fayl", "rm -f -fayl", "rm '-fayl'", "rm -r -fayl"], 0, "-- bayroqlarni tugatadi; qoʻshtirnoq yordam bermaydi, chunki chiziqcha qoladi."),
    ],
    qa: [
      qa("«ls \\[-a\\] \\[YOʻL\\]...» shaklidan qanday toʻgʻri buyruqlar chiqadi?", "ls, ls -a, ls /etc, ls -a /etc /var — bayroq ham, yoʻl ham ixtiyoriy, yoʻl esa bir nechta boʻlishi mumkin."),
      qa("cp -r va cp -a farqi nima?", "-r faqat ichidagisi bilan nusxalaydi; yangi fayllar sizniki boʻladi va vaqti hozirgi boʻladi. -a esa egalik, ruxsat, vaqt va ramziy havolalarni ham oʻzgarmagan holda saqlaydi — zaxira uchun aynan shu kerak."),
      qa("Nega mv katta faylni bir zumda «koʻchiradi», cp esa uzoq ishlaydi?", "Bitta fayl tizimi ichida mv maʼlumotni koʻchirmaydi: faqat katalogdagi nom yozuvini almashtiradi, inode oʻsha-oʻsha qoladi. cp esa har bir baytni yangi joyga yozadi."),
    ],
  }),

  // ── LX-48 Buyruqlar: matnni koʻrish va filtrlash ──
  "LX-48": techLesson({
    intro: "Jurnallar, sozlamalar, hisobotlar — Linuxda hammasi matn. Bu bekatda matnni oʻqish va saralash buyruqlarining toʻliq shakli: qaysi bayroq nima qiladi va ular quvurda qanday birlashadi.",
    rules: [
      rule(
        "cat, less, head, tail",
        "Viewing",
        "Qisqa faylni [cat], uzunini [less] bilan oʻqing. [head] boshidan, [tail] oxiridan N ta satr beradi (standart — 10). [tail -f] faylga yangi satr qoʻshilishini kutib turadi.",
        {
          formulas: [
            sx("cat \\[-n -A\\] FAYL..."),
            sx("less \\[-N -S\\] FAYL"),
            sx("head \\[-n N | -c N\\] FAYL..."),
            sx("tail \\[-n N | -n +N\\] \\[-f | -F\\] FAYL..."),
            cmd("tail -n +20 config.txt", "20-satrdan boshlab oxirigacha"),
          ],
          table: tbl(
            ["less ichida", "Vazifasi"],
            [
              ["/soʻz · ?soʻz", "pastga / yuqoriga qidirish"],
              ["n · N", "keyingi / oldingi topilgan"],
              ["g · G", "boshiga / oxiriga"],
              ["F", "tail -f kabi kuzatish (Ctrl+C — toʻxtatish)"],
              ["q", "chiqish"],
            ],
            0,
          ),
          tip: "tail -F jurnal aylantirilganda (logrotate) yangi faylni qayta ochadi — serverlarda -f dan ishonchliroq.",
        },
      ),
      rule(
        "grep",
        "Searching inside text",
        "[grep] har bir satrni NAQSH bilan solishtiradi va mos kelganlarini chiqaradi. Fayl berilmasa, kirishni quvurdan oʻqiydi. Naqshni doim bittalik qoʻshtirnoqqa oling — aks holda qobiq «*» va «$» ni oʻzi ochib yuboradi.",
        {
          formulas: [sx("grep \\[BAYROQLAR\\] 'NAQSH' \\[FAYL\\]..."), sx("BUYRUQ | grep \\[BAYROQLAR\\] 'NAQSH'"), cmd("grep -rn 'PermitRootLogin' /etc/ssh/", "katalog ichida, satr raqami bilan")],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["-i", "katta-kichik harfni farqlamaydi"],
              ["-v", "teskari: mos KELMAGAN satrlar"],
              ["-n", "satr raqami"],
              ["-c", "faqat mos satrlar soni"],
              ["-r / -R", "katalog ichida rekursiv / havolalarga ham kiradi"],
              ["-l", "faqat mos kelgan fayllar nomi"],
              ["-w", "faqat butun soʻz"],
              ["-o", "satrni emas, faqat topilgan qismni"],
              ["-E", "kengaytirilgan regex: +, ?, |, ( )"],
              ["-A N / -B N / -C N", "topilgandan keyin / oldin / ikki tomondan N satr"],
            ],
            0,
          ),
        },
      ),
      rule(
        "sort, uniq, wc",
        "Ordering and counting",
        "[sort] satrlarni tartiblaydi: standart — harf boʻyicha, [-n] — son boʻyicha, [-h] — 2K, 1G kabi hajmlar boʻyicha. [uniq] faqat KETMA-KET takrorlarni birlashtiradi, shuning uchun undan oldin deyarli doim sort turadi. [wc] satr, soʻz va baytlarni sanaydi.",
        {
          formulas: [
            sx("sort \\[-n -h -r -u\\] \\[-t BELGI\\] \\[-k N\\[,M\\]\\] \\[FAYL\\]..."),
            sx("uniq \\[-c -d -u -i\\] \\[KIRISH \\[CHIQISH\\]\\]"),
            sx("wc \\[-l -w -c -m\\] \\[FAYL\\]..."),
            cmd("sort -t: -k3 -n /etc/passwd", "«:» bilan ajratilgan 3-ustun (UID) boʻyicha, son sifatida"),
          ],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["sort -u", "tartiblab, takrorlarni olib tashlaydi"],
              ["sort -k N", "N-ustun boʻyicha"],
              ["uniq -c", "har satr oldiga necha marta takrorlangani"],
              ["uniq -d / -u", "faqat takrorlanganlar / faqat bir martalik"],
              ["wc -l", "faqat satrlar soni"],
            ],
            0,
          ),
        },
      ),
      rule(
        "cut, tr, paste",
        "Columns and characters",
        "[cut] har satrdan ustun yoki belgilar oraligʻini kesib oladi: -d — ajratgich, -f — maydon raqamlari. [tr] belgilarni almashtiradi yoki oʻchiradi; u fayl nomini olmaydi, faqat kirishdan oʻqiydi. [paste] fayllarni yonma-yon ustun qilib qoʻshadi.",
        {
          formulas: [
            sx("cut -d BELGI -f N\\[,M\\]\\[-K\\] \\[FAYL\\]..."),
            sx("cut -c N-M \\[FAYL\\]..."),
            sx("tr \\[-d -s\\] TOʻPLAM1 \\[TOʻPLAM2\\] < FAYL"),
            sx("paste \\[-d BELGI\\] FAYL1 FAYL2"),
            cmd("cut -d: -f1,7 /etc/passwd", "foydalanuvchi nomi va qobigʻi"),
            cmd("tr 'a-z' 'A-Z' < ism.txt", "kichik harflarni kattaga"),
          ],
          warn: "cut ning ajratgichi bitta belgi. Bir nechta boʻsh joy bilan ajratilgan ustunlar uchun awk qulayroq yoki avval tr -s ' ' bilan boʻsh joylarni siqing.",
        },
      ),
    ],
    examples: [
      group("logs", "Jurnalni tahlil qilish", [
        wx("auth.log dagi muvaffaqiyatsiz kirishlar sonini toping.", "sudo grep -c 'Failed password' /var/log/auth.log", "-c — satrlarni chiqarmay, sonini aytadi."),
        wx("Izoh va boʻsh satrlarsiz sozlamani koʻrsating.", "grep -vE '^(#|$)' /etc/ssh/sshd_config", "-v teskari; ^# — izoh, ^$ — boʻsh satr."),
        wx("Xatodan oldingi va keyingi 3 satrni koʻring.", "grep -C 3 'error' app.log", "-C 3 — kontekst bilan."),
      ]),
      group("count", "Sanash va saralash", [
        wx("Eng koʻp soʻrov yuborgan 5 ta IP.", "cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -n 5", "uniq -c dan oldin sort shart; oxirida son boʻyicha teskari tartib."),
        wx("Tizimda nechta foydalanuvchi bor?", "wc -l < /etc/passwd", "< bilan berilsa, wc fayl nomini chiqarmaydi."),
        wx("Katalogdagi eng katta 3 element.", "du -sh * | sort -rh | head -n 3", "-h — 2K, 300M, 1G ni toʻgʻri solishtiradi."),
      ]),
    ],
    quiz: [
      q("Faylning oxirgi 50 satri:", ["tail -n 50 fayl", "head -n 50 fayl", "tail -f 50 fayl", "cat -n 50 fayl"], 0, "tail — oxiridan."),
      q("grep da mos KELMAGAN satrlarni chiqaradigan bayroq:", ["-v", "-i", "-n", "-o"], 0, "invert."),
      q("grep -l nimani chiqaradi?", ["Faqat mos kelgan fayl nomlarini", "Satr raqamlarini", "Satrlar sonini", "Uzun roʻyxat"], 0, "Katta kataloglarda qulay."),
      q("Nega «sort | uniq -c» tartibida yoziladi?", ["uniq faqat ketma-ket takrorlarni birlashtiradi", "uniq sort siz ishlamaydi", "sort sanaydi", "Farqi yoʻq"], 0, "Tartiblanmagan matnda bir xil satrlar har joyda boʻladi."),
      q("«10K, 2M, 1G» kabi qiymatlarni toʻgʻri tartiblash:", ["sort -h", "sort -n", "sort -u", "sort -k"], 0, "-n faqat raqam qismiga qaraydi."),
      q("/etc/passwd dan faqat foydalanuvchi nomlari:", ["cut -d: -f1 /etc/passwd", "cut -f1 /etc/passwd", "cut -c1 /etc/passwd", "tr -d : /etc/passwd"], 0, "Ajratgich «:»."),
      q("tr fayl bilan qanday ishlaydi?", ["Faqat kirishdan: tr ... < fayl", "tr FAYL bilan", "tr -f FAYL bilan", "Hech qanday"], 0, "tr fayl nomini argument sifatida qabul qilmaydi."),
      q("Topilgan satrdan keyingi 2 satrni ham koʻrsatish:", ["grep -A 2", "grep -B 2", "grep -c 2", "grep -n 2"], 0, "After."),
    ],
    qa: [
      qa("tail -f va less +F farqi bormi?", "Ikkalasi ham faylga qoʻshilayotgan satrlarni kuzatadi. less +F da Ctrl+C bosib kuzatishni toʻxtatsangiz, oʻsha faylning ichida qolasiz va /soʻz bilan qidirishingiz mumkin; keyin F bilan kuzatish davom etadi."),
      qa("grep -o va oddiy grep farqi qanday?", "Oddiy grep butun satrni chiqaradi. -o faqat naqshga mos kelgan qismni, har topilganini alohida satrda chiqaradi — masalan, grep -oE '\\[0-9\\]+\\.\\[0-9\\]+\\.\\[0-9\\]+\\.\\[0-9\\]+' log dan faqat IP manzillarni ajratadi."),
      qa("Fayldagi soʻzlarning chastotasini qanday hisoblaysiz?", "tr -s ' ' '\\n' < matn.txt | sort | uniq -c | sort -rn — avval har bir soʻz alohida satrga oʻtadi, keyin tartiblanadi va sanaladi.", "tr -s ' ' '\\n' — boʻsh joylar yangi satrga almashadi.", "sort | uniq -c — bir xil soʻzlar yonma-yon tushadi va sanaladi.", "sort -rn — eng koʻp uchraganlari yuqorida."),
    ],
  }),

  // ── LX-49 Buyruqlar: find, xargs, sed, awk ──
  "LX-49": techLesson({
    intro: "Bu toʻrt buyruq oʻz ichida kichik tilga ega. Har birining tuzilishini bir marta tushunib olsangiz, bayroqlarni yodlash shart emas: find — yoʻl, shart, amal; sed — manzil va buyruq; awk — shart va amal.",
    rules: [
      rule(
        "find: yoʻl · shart · amal",
        "find expression",
        "find avval qayerdan qidirishni ([YOʻL]), keyin shartlarni ([testlar]) va oxirida nima qilishni ([amal]) oladi. Bir nechta shart yozilsa, ular «VA» bilan bogʻlanadi; «-o» — «YOKI», «!» — «EMAS». Amal yozilmasa, -print ishlaydi.",
        {
          formulas: [
            sx("find \\[YOʻL\\]... \\[SHART\\]... \\[AMAL\\]"),
            cmd("find /var/log -type f -name '*.log' -size +10M -mtime -7", "yoʻl · tur · nom · hajm · vaqt"),
            cmd("find /tmp -type f -mtime +30 -delete", "30 kundan eski fayllarni oʻchirish"),
            cmd("find . -name '*.sh' -exec chmod +x {} +", "{} — topilgan fayl; + — hammasini bitta chmod ga beradi"),
          ],
          table: tbl(
            ["Shart / amal", "Maʼnosi"],
            [
              ["-name / -iname NAQSH", "nom (harf kattaligi bilan / farqlamay)"],
              ["-type f | d | l", "oddiy fayl / katalog / ramziy havola"],
              ["-size +N / -N", "N dan katta / kichik: k, M, G"],
              ["-mtime -N / +N", "N kundan yangi / eski (oʻzgartirilgan)"],
              ["-user NOM · -perm -REJIM", "egasi · ruxsat bitlari"],
              ["-maxdepth N", "N pogʻonadan chuqur tushmaydi (shartlardan oldin yoziladi)"],
              ["-exec BUYRUQ {} \\; · {} +", "har fayl uchun alohida / hammasiga bir marta"],
              ["-delete · -print0", "oʻchirish · nomlarni nol bayt bilan ajratish"],
            ],
            0,
          ),
          warn: "Naqshni qoʻshtirnoqqa oling: find . -name '*.log'. Qoʻshtirnoqsiz qobiq *.log ni joriy katalogda oldindan ochib qoʻyadi va find boshqa narsani qidiradi.",
        },
      ),
      rule(
        "xargs va tee",
        "Building commands, splitting output",
        "[xargs] kirishdagi soʻzlarni boshqa buyruqqa argument qilib beradi — rm, chmod kabi quvurdan oʻqimaydigan buyruqlar uchun. Nomlarda boʻsh joy boʻlishi mumkin boʻlsa, find -print0 va xargs -0 juftini ishlating. [tee] chiqishni ham ekranga, ham faylga yozadi.",
        {
          formulas: [
            sx("BUYRUQ | xargs \\[-0\\] \\[-n N\\] \\[-I {}\\] \\[-p\\] BUYRUQ \\[ARG\\]..."),
            sx("BUYRUQ | tee \\[-a\\] FAYL..."),
            cmd("find . -name '*.tmp' -print0 | xargs -0 rm -v", "«eski fayl.tmp» kabi nomlar ham toʻgʻri"),
            cmd("cat xostlar.txt | xargs -I {} ping -c 1 {}", "-I {} — har satr {} oʻrniga qoʻyiladi"),
            cmd("echo 'nameserver 1.1.1.1' | sudo tee -a /etc/resolv.conf", "root fayliga qoʻshish: sudo echo > ishlamaydi"),
          ],
        },
      ),
      rule(
        "sed: manzil + buyruq",
        "Stream editor",
        "sed faylni satrma-satr oʻqiydi va har satrga buyruqni qoʻllaydi. Buyruq oldida [manzil] boʻlishi mumkin: satr raqami (5), oraliq (2,8) yoki naqsh (/error/). Natija ekranga chiqadi; faylning oʻzini faqat [-i] oʻzgartiradi.",
        {
          formulas: [
            sx("sed \\[-n\\] \\[-E\\] \\[-i\\[.bak\\]\\] 'MANZIL BUYRUQ' \\[FAYL\\]..."),
            cmd("sed 's/http:/https:/g' sayt.conf", "s/ESKI/YANGI/ — almashtirish; g — satrdagi hammasini"),
            cmd("sed -n '10,20p' katta.log", "faqat 10–20-satrlar (-n boshqasini chiqarmaydi)"),
            cmd("sed '/^#/d' config", "izoh satrlarini oʻchirib koʻrsatish"),
            cmd("sed -i.bak 's/^PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", "fayl oʻzgaradi, eski nusxa .bak boʻlib qoladi"),
          ],
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["s/ESKI/YANGI/\\[g i\\]", "almashtirish (g — hammasi, i — harf kattaligisiz)"],
              ["d", "satrni oʻchirish"],
              ["p", "chop etish (-n bilan)"],
              ["a MATN · i MATN", "satrdan keyin / oldin qoʻshish"],
            ],
            0,
          ),
          tip: "Yoʻllarni almashtirganda ajratgichni oʻzgartiring: sed 's|/var/www|/srv/www|g' — har «/» ni ekranlashdan qutulasiz.",
        },
      ),
      rule(
        "awk: shart { amal }",
        "Pattern and action",
        "awk har satrni [maydonlar]ga ajratadi: $1, $2, …, $0 — butun satr, NF — maydonlar soni, NR — satr raqami. Dastur «SHART { AMAL }» juftlaridan iborat: shart yozilmasa amal har satrga, amal yozilmasa satr butunligicha chiqadi. BEGIN va END — oʻqishdan oldin va keyin.",
        {
          formulas: [
            sx("awk \\[-F BELGI\\] \\[-v NOM=QIYMAT\\] 'SHART { AMAL }' \\[FAYL\\]..."),
            cmd("awk -F: '$3 >= 1000 { print $1 }' /etc/passwd", "UID 1000 va undan katta — oddiy foydalanuvchilar"),
            cmd("awk '{ s += $5 } END { print s }' hajmlar.txt", "5-ustun yigʻindisi"),
            cmd("awk 'NR % 2 == 0' fayl", "faqat juft satrlar (amal yoʻq — satr chiqadi)"),
          ],
          table: tbl(
            ["Belgi", "Maʼnosi"],
            [
              ["$1 … $NF", "birinchi … oxirgi maydon"],
              ["$0", "butun satr"],
              ["NR · NF", "satr raqami · maydonlar soni"],
              ["-F ':'", "ajratgich (standart — boʻsh joylar)"],
              ["BEGIN { } · END { }", "boshida bir marta · oxirida bir marta"],
            ],
            0,
          ),
        },
      ),
    ],
    examples: [
      group("find", "find va xargs", [
        wx("Uy katalogingizdagi 100 MB dan katta fayllarni toping.", "find ~ -type f -size +100M", "Shartlar orasida yashirin «VA» bor."),
        wx("Faqat joriy katalogda (ichkariga kirmay) .bak fayllarni oʻchiring.", "find . -maxdepth 1 -name '*.bak' -delete", "-maxdepth shartlardan oldin keladi."),
        wx("Boshqalar yoza oladigan fayllar bormi?", "find /srv -type f -perm -o+w", "-perm -o+w — «boshqalar uchun w biti oʻrnatilgan»."),
      ]),
      group("edit", "sed va awk", [
        wx("Sozlamadagi 8080 portini 8443 ga almashtiring, zaxira qoldiring.", "sed -i.bak 's/8080/8443/g' app.conf", "Avval -i siz ishlatib natijani koʻrib oling."),
        wx("access.log dan faqat IP va soʻralgan yoʻlni chiqaring.", "awk '{ print $1, $7 }' access.log", "Vergul — chiqishda boʻsh joy qoʻyadi."),
        wx("df chiqishidan 80 % dan toʻla disklarni ajrating.", "df -h | awk 'NR > 1 && $5+0 > 80'", "$5+0 — «85%» ni songa aylantiradi; NR > 1 sarlavhani tashlaydi."),
      ]),
    ],
    quiz: [
      q("find da shartlar orasida hech narsa yozilmasa, ular qanday bogʻlanadi?", ["VA (and)", "YOKI (or)", "EMAS (not)", "Xato beradi"], 0, "YOKI uchun -o yoziladi."),
      q("Faqat kataloglarni qidirish:", ["find . -type d", "find . -type f", "find . -dir", "find . -name d"], 0, "f — fayl, l — havola."),
      q("-exec ... {} + va -exec ... {} \\; farqi:", ["+ hamma fayllarni bitta buyruqqa beradi", "+ xato", "Farqi yoʻq", "\\; tezroq"], 0, "\\; har fayl uchun alohida jarayon ochadi."),
      q("Boʻsh joyli fayl nomlari uchun toʻgʻri juftlik:", ["find -print0 | xargs -0", "find | xargs", "find -print | xargs -n1", "ls | xargs"], 0, "Nol bayt nom ichida uchramaydi."),
      q("sed faylning oʻzini oʻzgartirishi uchun:", ["-i", "-n", "-e", "-E"], 0, "-i.bak — zaxira bilan."),
      q("sed -n '5p' fayl nima qiladi?", ["Faqat 5-satrni chiqaradi", "5-satrni oʻchiradi", "5 marta chiqaradi", "5 ta satr qoʻshadi"], 0, "-n — avtomatik chiqarishni oʻchiradi, p — chop etadi."),
      q("awk da oxirgi maydon:", ["$NF", "$0", "$NR", "$-1"], 0, "NF — maydonlar soni."),
      q("root fayliga matn qoʻshishning toʻgʻri yoʻli:", ["echo ... | sudo tee -a fayl", "sudo echo ... >> fayl", "echo ... >> sudo fayl", "sudo >> fayl echo ..."], 0, "Yoʻnaltirishni qobiq sizning huquqingiz bilan bajaradi; tee esa sudo bilan ishlaydi."),
    ],
    qa: [
      qa("Nega «sudo echo matn > /etc/fayl» ishlamaydi?", "«>» ni sudo emas, sizning qobigʻingiz bajaradi — u oddiy foydalanuvchi huquqi bilan faylni ochmoqchi boʻladi va rad etiladi. Toʻgʻrisi: echo matn | sudo tee /etc/fayl (qoʻshish uchun tee -a)."),
      qa("find . -name *.txt nega baʼzan «paths must precede expression» xatosini beradi?", "Qoʻshtirnoqsiz *.txt ni qobiq oldindan ochadi: joriy katalogda ikki .txt boʻlsa, find -name a.txt b.txt ni oladi va ortiqcha argumentdan adashadi. Yechim: find . -name '*.txt'."),
      qa("awk -F: '{ print $1 }' va cut -d: -f1 qachon farq qiladi?", "«:» bilan ajratilgan fayllarda natija bir xil. Lekin awk shart (masalan, $3 >= 1000), hisob-kitob va bir nechta boʻsh joyli ajratgich bilan ishlay oladi; cut esa faqat bitta belgini ajratgich qila oladi."),
    ],
  }),
};
