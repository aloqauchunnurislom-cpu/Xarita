import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 8 — Bash skripting va Python (10-bob): LX-41 … LX-46. Real brackets are written \\[ \\] (see build.ts). */
export const skript: Record<string, StationLesson> = {
  // ── LX-41 Muhit oʻzgaruvchilari va alias ──
  "LX-41": techLesson({
    intro: "«Biror amalni terminalda uch martadan koʻp qoʻlda takrorlagan boʻlsangiz — uni skriptga aylantirish vaqti kelgan.» Avtomatlashtirish qobiq oʻzgaruvchilari va sozlamalaridan boshlanadi.",
    rules: [
      rule(
        "Ikki turdagi oʻzgaruvchilar",
        "Shell vs environment",
        "[Qobiq (lokal) oʻzgaruvchilari] faqat joriy terminal ichida koʻrinadi — [set] bilan koʻriladi. [Muhit oʻzgaruvchilari] shu qobiqdan ishga tushgan barcha bola dasturlarga meros boʻlib oʻtadi — [env] yoki printenv bilan koʻriladi va [export] bilan yaratiladi. [unset] oʻzgaruvchini oʻchiradi.",
        {
          formulas: [cmd("export TARGET_IP=\"192.168.56.101\"\nping -c 2 $TARGET_IP\nunset TARGET_IP")],
        },
      ),
      rule(
        "Muhim oʻzgaruvchilar",
        "PATH and friends",
        "Eng muhimi — [$PATH]: terminalda «nmap» deb yozsangiz, qobiq dasturni shu roʻyxatdagi kataloglardan (« : » bilan ajratilgan) chapdan oʻngga qidiradi.",
        {
          table: tbl(
            ["Oʻzgaruvchi", "Qiymati"],
            [
              ["$PATH", "dasturlar qidiriladigan kataloglar"],
              ["$USER, $HOME", "foydalanuvchi nomi va uy katalogi"],
              ["$PWD, $OLDPWD", "joriy va oldingi katalog (cd - shu bilan ishlaydi)"],
              ["$SHELL", "standart qobiq (/bin/zsh, /bin/bash)"],
              ["$HISTFILE, $HISTSIZE", "buyruqlar tarixi fayli va hajmi"],
              ["$?", "oxirgi buyruq natija kodi: 0 — muvaffaqiyat, 1–255 — xato"],
            ],
            0,
          ),
          warn: "PATH ning boshiga yoki «.» (joriy katalog)ni qoʻshmang: boshqalar yozishi mumkin boʻlgan katalogdagi «ls» nomli fayl asl ls oʻrniga ishga tushib qolishi mumkin. Oʻz katalogingizni oxiriga qoʻshing.",
        },
      ),
      rule(
        "alias, .bashrc / .zshrc va source",
        "Making it permanent",
        "[alias] uzun buyruqqa qisqa nom beradi. Terminalda berilgan alias va export oyna yopilguncha yashaydi; doimiy boʻlishi uchun ular [~/.zshrc] (Kali) yoki ~/.bashrc oxiriga yoziladi va [source] bilan darhol kuchga kiritiladi.",
        {
          formulas: [
            cmd("echo 'export PATH=\"$PATH:$HOME/.local/bin\"' >> ~/.zshrc", "shaxsiy skriptlar katalogini PATH oxiriga"),
            cmd("echo \"alias ports='sudo ss -tulnp'\" >> ~/.zshrc\necho \"alias myip='ip -br a'\" >> ~/.zshrc\nsource ~/.zshrc"),
          ],
        },
      ),
    ],
    examples: [
      group("var", "Oʻzgaruvchilar", [
        wx("ls /yoq_katalog dan keyin echo $? nima chiqaradi?", "0 dan farqli son (masalan 2)", "Katalog yoʻq — buyruq xato bilan tugadi."),
        wx("Lokal oʻzgaruvchi bola dasturga oʻtadimi? X=5; bash -c 'echo $X'", "Boʻsh satr", "export qilinmagan oʻzgaruvchi bola jarayonga meros boʻlmaydi.", "export X=5 dan keyin 5 chiqadi."),
      ]),
      group("alias", "Qulayliklar", [
        wx("«ll» nomli alias yaratib, doimiy qiling.", "echo \"alias ll='ls -laht'\" >> ~/.zshrc && source ~/.zshrc", "source faylni joriy qobiqda qayta oʻqiydi."),
        wx("nmap qaysi katalogdan ishga tushyapti?", "which nmap (yoki command -v nmap)", "PATH boʻyicha birinchi topilgan nusxa."),
      ]),
    ],
    quiz: [
      q("Bola dasturlarga meros boʻladigan oʻzgaruvchi yaratish:", ["export", "set", "alias", "source"], 0, "export — muhit oʻzgaruvchisi."),
      q("Faqat muhit oʻzgaruvchilarini koʻrsatadi:", ["env", "set", "alias", "echo"], 0, "set — lokallarini ham."),
      q("$? = 0 nimani bildiradi?", ["Oxirgi buyruq muvaffaqiyatli", "Xato", "Root", "Fon jarayon"], 0, "1–255 — xato."),
      q("Dasturlar qidiriladigan kataloglar roʻyxati:", ["$PATH", "$HOME", "$SHELL", "$PWD"], 0, "« : » bilan ajratilgan, chapdan oʻngga qidiriladi."),
      q("Kali da qobiq sozlamalari fayli:", ["~/.zshrc", "~/.profile.d", "/etc/zsh", "~/.config/sh"], 0, "Kali standart qobigʻi — zsh."),
      q(".zshrc ni terminalni yopmasdan qayta oʻqish:", ["source ~/.zshrc", "reload ~/.zshrc", "exec .zshrc", "bash ~/.zshrc"], 0, "Fayl joriy qobiqda qayta oʻqiladi."),
      q("Oʻzgaruvchini oʻchirish:", ["unset", "export -d", "rm", "del"], 0, "Oʻzgaruvchi xotiradan oʻchadi."),
      q("PATH ga oʻz katalogingizni qayerga qoʻshish xavfsizroq?", ["Oxiriga", "Boshiga", "Oʻrtasiga", "Farqi yoʻq"], 0, "Tizim dasturlari ustun qoladi."),
    ],
    qa: [
      qa("$PATH muhit oʻzgaruvchisi qanday vazifani bajaradi va env bilan set oʻrtasidagi farq nimada?", "$PATH — qobiq buyruq nomi boʻyicha dasturni qidiradigan kataloglar roʻyxati (« : » bilan ajratilgan). env faqat muhit (export qilingan, bola dasturlarga oʻtadigan) oʻzgaruvchilarni koʻrsatadi; set — qobiqning barcha oʻzgaruvchilari va funksiyalarini ham."),
      qa("Nima uchun terminalda yozilgan alias ertasiga yoʻqoladi?", "U faqat joriy qobiq xotirasida yashaydi. Doimiy boʻlishi uchun ~/.zshrc yoki ~/.bashrc ga yozib, source bilan yuklash kerak."),
      qa("$? qachon foydali?", "Skriptda oldingi buyruq muvaffaqiyatli boʻldimi yoki yoʻqmi tekshirish uchun: 0 — muvaffaqiyat, boshqa son — xato kodi."),
    ],
  }),

  // ── LX-42 Bash asoslari ──
  "LX-42": techLesson({
    intro: "Bash skripti — ketma-ket bajariladigan buyruqlar, shartlar va sikllar yozilgan oddiy matn fayli. Bu bekatda birinchi toʻliq skriptni yozamiz.",
    rules: [
      rule(
        "Shebang va bajarish ruxsati",
        "#!",
        "Skriptning birinchi qatori — [shebang]: [#!/bin/bash]. U yadroga faylni qaysi interpretator bajarishini aytadi (Python uchun #!/usr/bin/env python3). Keyin [chmod +x] bilan bajarish ruxsati beriladi va ./skript.sh bilan ishga tushiriladi.",
      ),
      rule(
        "Oʻzgaruvchilar, $(…) va arifmetika",
        "Variables",
        "Qiymat berishda [« = » atrofida boʻsh joy boʻlmaydi]: name=\"Azamat\". Chaqirishda oldiga [$]. Buyruq natijasini olish — [$(buyruq)]. Arifmetika — [$(( … ))]. Oʻzgaruvchini har doim qoʻshtirnoqda yozing: \"$name\" — ichida boʻsh joy boʻlsa ham buzilmaydi.",
        {
          formulas: [cmd("CURRENT_DATE=$(date +\"%Y-%m-%d %H:%M\")\nKERNEL=$(uname -r)\nTOTAL=$((12 + 88))\necho \"Sana: $CURRENT_DATE | Yadro: $KERNEL | Jami: $TOTAL\"")],
          warn: "name = \"Ali\" (boʻsh joy bilan) — xato: qobiq «name» ni buyruq deb oʻylaydi.",
        },
      ),
      rule(
        "read va argumentlar",
        "Input",
        "[read -p] foydalanuvchidan maʼlumot soʻraydi, [-s] kiritilganini ekranda koʻrsatmaydi (parol uchun). Skript ./skript.sh 192.168.56.101 80 deb chaqirilsa: [$0] — skript nomi, [$1] [$2] — argumentlar, [$#] — ularning soni, [$@] — hammasi.",
        {
          formulas: [cmd("#!/bin/bash\nread -p \"Ismingiz: \" USER_NAME\nread -s -p \"PIN: \" PIN\necho \"\"\necho \"Salom $USER_NAME! Skript: $0 | IP: $1 | Port: $2 | Argumentlar: $#\"")],
        },
      ),
    ],
    examples: [
      group("first", "Birinchi skript", [
        wx("salom.sh yaratib, ishga tushiring.", "printf '#!/bin/bash\\necho \"Salom, $USER\"\\n' > salom.sh && chmod +x salom.sh && ./salom.sh", "Shebang + chmod +x + ./ bilan chaqirish."),
        wx("./info.sh a b c chaqirildi. $# va $2 nima?", "$# = 3, $2 = b", "$0 esa ./info.sh."),
        wx("echo $((7 * 6)) natijasi", "42", "$(( )) ichida $ siz ham oʻzgaruvchi yozish mumkin."),
      ]),
    ],
    quiz: [
      q("Bash skriptining birinchi qatori:", ["#!/bin/bash", "#bash", "!#/bin/bash", "//bash"], 0, "Shebang."),
      q("Skriptga bajarish ruxsatini berish:", ["chmod +x skript.sh", "chmod +r skript.sh", "exec skript.sh", "run skript.sh"], 0, "x — execute; keyin ./skript.sh."),
      q("Toʻgʻri qiymat berish:", ["name=\"Ali\"", "name = \"Ali\"", "$name=\"Ali\"", "set name \"Ali\""], 0, "= atrofida boʻsh joy yoʻq."),
      q("Buyruq natijasini oʻzgaruvchiga olish:", ["$(buyruq)", "${buyruq}", "$((buyruq))", "\"buyruq\""], 0, "Command substitution."),
      q("Arifmetika:", ["$(( a + b ))", "$( a + b )", "[ a + b ]", "${a+b}"], 0, "Ikki qavatli qavs."),
      q("Kiritilganini ekranda koʻrsatmay soʻrash:", ["read -s", "read -p", "read -n", "read -h"], 0, "Parol uchun."),
      q("Argumentlar soni:", ["$#", "$@", "$0", "$?"], 0, "$@ — hammasi."),
      q("$0 nimani saqlaydi?", ["Skript nomi", "1-argument", "Xato kodi", "PID"], 0, "$1 — birinchi argument."),
    ],
    qa: [
      qa("Shebang nima uchun kerak?", "U yadroga faylni qaysi interpretator bilan bajarishni koʻrsatadi: #!/bin/bash — Bash, #!/usr/bin/env python3 — Python. Usiz fayl joriy qobiq bilan bajariladi va kutilmagan xato berishi mumkin."),
      qa("Nima uchun oʻzgaruvchilarni \"$x\" qilib qoʻshtirnoqda yozish kerak?", "Qiymatda boʻsh joy yoki * kabi belgilar boʻlsa, qoʻshtirnoqsiz qobiq uni bir nechta soʻzga boʻladi yoki fayl nomlariga yoyadi — skript notoʻgʻri fayl bilan ishlab ketishi mumkin."),
      qa("$1, $@ va $# farqi?", "$1 — birinchi argument, $@ — barcha argumentlar (har biri alohida), $# — argumentlar soni."),
    ],
  }),

  // ── LX-43 Shartlar ──
  "LX-43": techLesson({
    intro: "Skript vaziyatga qarab qaror qabul qilishi kerak: fayl bormi, root bilan ishga tushirildimi, foydalanuvchi nimani tanladi. Buni if va case qiladi.",
    rules: [
      rule(
        "if / elif / else / fi",
        "Conditions",
        "Shart kvadrat qavsda yoziladi: [if \\[ shart \\]; then … elif … else … fi]. Qavsning ichki devorlari va oʻzgaruvchilar orasida [albatta boʻsh joy] boʻlishi shart. \\[\\[ … \\]\\] — Bash ning kengaytirilgan, xavfsizroq shakli.",
        {
          formulas: [cmd("if \\[ \"$EUID\" -ne 0 \\]; then\n    echo \"Skriptni sudo bilan ishga tushiring\"\n    exit 1\nfi", "root tekshiruvi: EUID 0 — root")],
        },
      ),
      rule(
        "Taqqoslash bayroqlari",
        "Test operators",
        "Sonlar, matnlar va fayllar uchun alohida bayroqlar.",
        {
          table: tbl(
            ["Turi", "Bayroq", "Maʼnosi"],
            [
              ["son", "-eq / -ne", "teng / teng emas"],
              ["son", "-gt / -ge", "katta / katta yoki teng"],
              ["son", "-lt / -le", "kichik / kichik yoki teng"],
              ["matn", "== / !=", "teng / teng emas"],
              ["matn", "-z / -n", "boʻsh / boʻsh emas"],
              ["fayl", "-e / -f / -d", "mavjud / oddiy fayl / katalog"],
              ["fayl", "-r / -w / -x / -s", "oʻqiladi / yoziladi / bajariladi / boʻsh emas"],
            ],
            1,
          ),
          warn: "Sonlarni < > bilan emas, -lt -gt bilan solishtiring: \\[ \\] ichida > — faylga yoʻnaltirish boʻlib qoladi.",
        },
      ),
      rule(
        "case — koʻp variantli tanlov",
        "case / esac",
        "Bitta qiymatni koʻp variant bilan solishtirish uchun [case … in … esac]: har variant «)» bilan boshlanib «;;» bilan tugaydi, [*)] — boshqa har qanday qiymat.",
        {
          formulas: [cmd("read -p \"1) Portlar  2) Disk  3) Chiqish: \" CHOICE\ncase $CHOICE in\n    1) ss -tulnp ;;\n    2) df -hT ;;\n    3) exit 0 ;;\n    *) echo \"Notoʻgʻri tanlov\" ;;\nesac")],
        },
      ),
    ],
    examples: [
      group("if", "Shart yozish", [
        wx("Skriptga argument berilmagan boʻlsa, foydalanishni koʻrsatib chiqing.", "if \\[ -z \"$1\" \\]; then echo \"Ishlatish: $0 <IP>\"; exit 1; fi", "-z — matn boʻsh."),
        wx("/var/log/auth.log bor va oʻqiladimi?", "if \\[ -r /var/log/auth.log \\]; then … fi", "-r — oʻqish mumkin; mavjud boʻlmasa ham false."),
        wx("Disk bandligi 85% dan oshsa ogohlantirish", "USE=$(df --output=pcent / | tail -1 | tr -dc '0-9'); if \\[ \"$USE\" -gt 85 \\]; then echo \"Disk toʻlmoqda: $USE%\"; fi", "tr -dc '0-9' faqat raqamlarni qoldiradi.", "-gt — sonli taqqoslash."),
      ]),
    ],
    quiz: [
      q("Sonlar tengligini tekshirish:", ["-eq", "==", "-is", "="], 0, "== — matnlar uchun."),
      q("«Katta» uchun bayroq:", ["-gt", "-lt", "-ge", "-ne"], 0, "Greater Than."),
      q("Matn boʻshligini tekshirish:", ["-z", "-n", "-e", "-s"], 0, "-n — boʻsh emas."),
      q("Katalog ekanini tekshirish:", ["-d", "-f", "-e", "-x"], 0, "-f — oddiy fayl."),
      q("if blokini yopuvchi soʻz:", ["fi", "end", "done", "esac"], 0, "case — esac, sikl — done."),
      q("case dagi har bir variant nima bilan tugaydi?", [";;", ";", "break", "fi"], 0, "case esac bilan yopiladi."),
      q("Qaysi shart toʻgʻri yozilgan?", ["[ \"$a\" -gt 10 ]", "[\"$a\" -gt 10]", "[ \"$a\" > 10 ]", "( $a -gt 10 )"], 0, "Qavs ichida boʻsh joy va -gt."),
      q("Skript root bilan ishlayotganini tekshirish:", ["[ \"$EUID\" -eq 0 ]", "[ \"$USER\" -eq 0 ]", "[ -r / ]", "[ $HOME == root ]"], 0, "EUID 0 — root."),
    ],
    qa: [
      qa("Bash skriptida \\[ $a -gt 10 \\] va \\[\\[ $str == 'admin' \\]\\] shartlari qanday ishlaydi?", "Birinchisi $a sonini 10 bilan solishtiradi: 10 dan katta boʻlsa — rost (0 kod). Ikkinchisi $str matni «admin» ga tengmi — tekshiradi; \\[\\[ \\]\\] Bash ning kengaytirilgan shakli boʻlib, boʻsh yoki boʻsh joyli oʻzgaruvchilarda xavfsizroq."),
      qa("Nima uchun \\[\"$a\" -gt 10\\] xato beradi?", "Qavs aslida «\\[» nomli buyruq; undan keyin va «\\]» dan oldin boʻsh joy boʻlmasa, qobiq uni tanimaydi."),
      qa("if va case qachon qoʻllaniladi?", "if — turli shartlar (sonlar, fayllar, matnlar) uchun; case — bitta qiymatni koʻp variant bilan solishtirish uchun (masalan, menyu tanlovi)."),
    ],
  }),

  // ── LX-44 Sikllar ──
  "LX-44": techLesson({
    intro: "Yuzlab IP, oʻnlab server, minglab jurnal satri — bularni qoʻlda emas, sikl bilan aylanib chiqamiz. Bu bekatda for va while bilan ikki amaliy skript yozamiz.",
    rules: [
      rule(
        "for sikli",
        "for … do … done",
        "[for] roʻyxatdagi har bir element uchun bir xil buyruqlarni bajaradi. Roʻyxat — soʻzlar, $(seq 1 254), {1..10} yoki fayllar (*.log).",
        {
          formulas: [cmd("for SVC in ssh apache2 cron; do\n    echo \"$SVC: $(systemctl is-active $SVC)\"\ndone", "xizmatlar holati")],
        },
      ),
      rule(
        "while va faylni satrma-satr oʻqish",
        "while read",
        "[while] shart rost ekan aylanadi. Faylni satrma-satr oʻqishning toʻgʻri shakli: [while IFS= read -r LINE; do … done < fayl].",
        {
          formulas: [cmd("while IFS= read -r U; do\n    id \"$U\" >/dev/null 2>&1 || echo \"$U — bunday user yoʻq\"\ndone < users.txt")],
        },
      ),
      rule(
        "Ping sweeper — laboratoriya tarmogʻi",
        "Live hosts",
        "Oʻz laboratoriya tarmogʻingizdagi tirik xostlarni topish: har bir IP ga bitta ping, [&] bilan parallel, oxirida [wait] hammasini kutadi.",
        {
          formulas: [cmd("#!/bin/bash\n# ./ping_sweep.sh 192.168.56\nif \\[ -z \"$1\" \\]; then echo \"Ishlatish: $0 <uch_oktet>\"; exit 1; fi\nfor H in $(seq 1 254); do\n    ping -c 1 -W 1 \"$1.$H\" >/dev/null 2>&1 && echo \"\\[+\\] $1.$H tirik\" &\ndone\nwait")],
          warn: "Faqat oʻzingizga tegishli yoki yozma ruxsat berilgan tarmoqda ishlating.",
        },
      ),
      rule(
        "Audit hisoboti skripti",
        "Log analysis",
        "Sikllar va quvurlar birga: auth.log dan eng koʻp xato parol terilgan IP lar hisobot fayliga yoziladi — maʼmur ertalab bitta faylni oʻqiydi.",
        {
          formulas: [cmd("REPORT=\"/tmp/audit_$(date +%F).txt\"\necho \"=== Audit $(date) ===\" > \"$REPORT\"\ngrep \"Failed password\" /var/log/auth.log | awk '{print $(NF-3)}' \\\n  | sort | uniq -c | sort -nr | head -n 10 >> \"$REPORT\"")],
        },
      ),
    ],
    examples: [
      group("loop", "Sikllar", [
        wx("1 dan 5 gacha sonlarni chiqaring.", "for i in {1..5}; do echo $i; done", "Yoki $(seq 1 5)."),
        wx("Joriy katalogdagi har bir .log faylning satrlar sonini chiqaring.", "for F in *.log; do echo \"$F: $(wc -l < \"$F\")\"; done", "wc -l < fayl — faqat son."),
        wx("Ping sweeper nega & va wait ishlatadi?", "254 ta ping parallel ketadi, wait ularning hammasi tugashini kutadi", "Ketma-ket boʻlsa, javob bermagan har bir IP 1 soniya oladi — 4 daqiqagacha."),
      ]),
    ],
    quiz: [
      q("for siklini yopuvchi soʻz:", ["done", "fi", "end", "esac"], 0, "if — fi, case — esac."),
      q("1 dan 254 gacha sonlar ketma-ketligi:", ["$(seq 1 254)", "$(range 1 254)", "[1-254]", "$(1..254)"], 0, "{1..254} ham."),
      q("Faylni satrma-satr oʻqish:", ["while IFS= read -r L; do … done < fayl", "for L in fayl", "cat fayl | for", "read fayl"], 0, "IFS= va -r satrni aynan oʻqiydi."),
      q("Fon vazifalarining hammasi tugashini kutish:", ["wait", "sleep", "jobs", "fg"], 0, "& bilan fonga ketganlarni kutadi."),
      q("while sikli qachon toʻxtaydi?", ["Shart yolgʻon boʻlganda", "10 martadan keyin", "Hech qachon", "Fayl tugaganda faqat"], 0, "Shart rost ekan aylanadi."),
      q("ping -W 1 nimani bildiradi?", ["Javobni 1 soniya kutish", "1 ta paket", "1 ms interval", "1-interfeys"], 0, "-c — paketlar soni."),
      q("Xizmat ishlayotganini qisqa tekshirish:", ["systemctl is-active ssh", "systemctl list ssh", "ps ssh", "service ssh"], 0, "active / inactive."),
      q("Ping sweeper ni qayerda ishlatish mumkin?", ["Oʻz yoki ruxsat berilgan tarmoqda", "Istalgan tarmoqda", "Faqat internetda", "Hech qayerda"], 0, "Begona tarmoqni ruxsatsiz skanerlash — qonunbuzarlik."),
    ],
    qa: [
      qa("for va while sikllarining farqi?", "for — oldindan maʼlum roʻyxat (IP lar, fayllar, sonlar) ustidan aylanadi; while — shart rost ekan aylanadi, masalan faylni satrma-satr oʻqishda yoki xizmat ishlamaguncha kutishda."),
      qa("Nima uchun while read da IFS= va -r ishlatiladi?", "IFS= satr boshi va oxiridagi boʻsh joylarni saqlaydi, -r teskari chiziq (\\) ni maxsus belgi sifatida emas, oddiy belgi sifatida oʻqiydi — satr aynan fayldagidek olinadi."),
      qa("auth.log dan eng koʻp xato parol terilgan IP larni qanday topasiz?", "grep \"Failed password\" bilan satrlarni ajratish → awk bilan IP ustunini olish → sort | uniq -c bilan sanash → sort -nr | head bilan eng koʻplarini chiqarish."),
    ],
  }),

  // ── LX-45 Xatolarni ushlash va yakuniy loyihalar ──
  "LX-45": techLesson({
    intro: "Oddiy skript oʻrtada bitta buyruq xato bersa ham ishlashda davom etadi — va notoʻgʻri maʼlumot ustida tizimga zarar yetkazishi mumkin. Professional skript xatoni darhol ushlaydi. Bekat oxirida — 15 ta yakuniy loyiha.",
    rules: [
      rule(
        "set -euo pipefail",
        "Strict mode",
        "[set -e] — biror buyruq 0 dan farqli kod qaytarsa, skript darhol toʻxtaydi. [set -u] — eʼlon qilinmagan oʻzgaruvchiga murojaat xato beradi. [set -o pipefail] — quvur ichidagi istalgan buyruq xatosi yashirilmaydi.",
        {
          formulas: [cmd("#!/bin/bash\nset -euo pipefail")],
          tip: "Xatosi kutilgan buyruqdan keyin «|| true» qoʻyilsa, set -e uni kechiradi.",
        },
      ),
      rule(
        "bash -x — qadamma-qadam",
        "Tracing",
        "[bash -x skript.sh] (yoki skript ichida set -x) har bir satrni bajarishdan oldin oʻzgaruvchilari ochilgan holda «+» bilan chiqaradi — mantiqiy xato qayerda ekani koʻrinadi.",
      ),
      rule(
        "trap — xato qopqoni",
        "trap … ERR",
        "[trap] signal yoki xato paytida funksiyani chaqiradi: skript nechanchi qatorda ([$LINENO]) va qaysi kod bilan uzilganini jurnalga yozadi, vaqtinchalik fayllarni tozalaydi.",
        {
          formulas: [cmd("LOG=\"/tmp/debug_$(date +%F).log\"\nerror_handler() {\n    echo \"\\[XATO\\] $1-qatorda toʻxtadi, kod: $2\" | tee -a \"$LOG\"\n    exit \"$2\"\n}\ntrap 'error_handler ${LINENO} $?' ERR\nTMP=$(mktemp)\ntrap 'rm -f \"$TMP\"' EXIT", "EXIT — skript qanday tugashidan qatʼi nazar tozalash")],
        },
      ),
      rule(
        "15 ta yakuniy loyiha",
        "Final projects",
        "Bilimni mustahkamlash uchun kamida 3 tasini Bash skripti qilib yozing (hammasi — oʻz serveringiz yoki laboratoriyangiz uchun):",
        {
          table: tbl(
            ["№", "Loyiha", "Talab"],
            [
              ["1", "Auto-Backup", "katalogni sana bilan .tar.gz ga arxivlash, cron bilan har tunda"],
              ["2", "Resurs monitori", "CPU, RAM, disk; disk 85% dan oshsa logga ogohlantirish"],
              ["3", "Ommaviy user yaratish", "users.txt dan hisoblar, tasodifiy parol, guruhga qoʻshish"],
              ["4", "Port tekshiruvchi", "oʻz tarmogʻingizdagi xostlarda 22, 80, 443, 3306 ochiqligi"],
              ["5", "SSH himoyachisi", "auth.log da 10 dan ortiq xato parol tergan IP larni bloklash"],
              ["6", "Fayl butunligi (FIM)", "/etc fayllarining SHA256 bazasi va oʻzgarishlarni topish"],
              ["7", "Ruxsatlar auditori", "777 fayllar va SUID/SGID dasturlarni standart roʻyxat bilan solishtirish"],
              ["8", "Veb holati", "saytlarga curl -I: status kod va javob vaqti jadvali"],
              ["9", "Log rotatsiya", "30 kundan eski, 50 MB dan katta fayllarni arxivlash yoki tozalash"],
              ["10", "Service watchdog", "is-active bilan tekshirib, oʻchgan xizmatni qayta yoqish"],
              ["11", "DNS hisobot", "oʻz domeningiz: A, AAAA, MX, NS, TXT va AXFR yopiqligi"],
              ["12", "Shifrlangan ombor", "papkani 7z yoki openssl (AES-256) bilan parolli shifrlash"],
              ["13", "ARP kuzatuvchi", "bitta MAC ikki IP da paydo boʻlsa ogohlantirish"],
              ["14", "Firewall profillari", "case menyu: ishchi / qattiq himoya / izolyatsiya rejimlari"],
              ["15", "Server pasporti", "OT, yadro, CPU/RAM/disk, tarmoq, portlar, userlar, cron — bitta hisobot"],
            ],
            1,
          ),
        },
      ),
    ],
    examples: [
      group("strict", "Xatoni ushlash", [
        wx("set -e bor. «grep xato fayl.log» hech narsa topmasa nima boʻladi?", "Skript toʻxtaydi", "grep topmasa 1 qaytaradi.", "Kutilgan holat boʻlsa: grep xato fayl.log || true."),
        wx("set -u bor. echo \"$TARGETT\" (harf xatosi bilan) nima beradi?", "«unbound variable» xatosi", "set -u siz boʻsh satr chiqib, xato sezilmay qolardi."),
        wx("Skript notoʻgʻri ishlayapti, qaysi qatorda?", "bash -x skript.sh", "Har bir satr «+» bilan, oʻzgaruvchilar qiymati bilan chiqadi."),
      ]),
    ],
    quiz: [
      q("Har qanday xatoda skriptni toʻxtatadi:", ["set -e", "set -u", "set -x", "set -o"], 0, "errexit."),
      q("Eʼlon qilinmagan oʻzgaruvchini xato deb biladi:", ["set -u", "set -e", "set -x", "set -n"], 0, "nounset."),
      q("Quvur ichidagi xatoni yashirmaydi:", ["set -o pipefail", "set -e", "set -x", "trap"], 0, "cmd1 | cmd2 da cmd1 xatosi ham ushlanadi."),
      q("Skriptni qadamma-qadam koʻrsatib bajarish:", ["bash -x skript.sh", "bash -e skript.sh", "bash -n skript.sh", "bash -v -q"], 0, "Har satr «+» bilan chiqadi."),
      q("Xato yuz bergan qator raqami:", ["$LINENO", "$?", "$#", "$LINE"], 0, "trap da error_handler ${LINENO}."),
      q("Xato paytida funksiyani chaqirish:", ["trap 'f' ERR", "catch f", "on error f", "set -t f"], 0, "ERR — xato bergan buyruqdan keyin."),
      q("Skript qanday tugashidan qatʼi nazar tozalash:", ["trap '…' EXIT", "trap '…' ERR", "set -e", "wait"], 0, "Vaqtinchalik fayllarni oʻchirish uchun."),
      q("set -e da xatosi kutilgan buyruqni kechirish:", ["buyruq || true", "buyruq && false", "buyruq ; exit", "! buyruq"], 0, "|| true xato kodini 0 ga aylantiradi."),
    ],
    qa: [
      qa("set -euo pipefail va trap … ERR mexanizmlari skript xavfsizligini qanday taʼminlaydi?", "-e xato bergan buyruqdan keyin skriptni toʻxtatadi — u notoʻgʻri natija ustida ishlab ketmaydi; -u harf xatosi bilan yozilgan oʻzgaruvchini (masalan rm -rf \"$DIRR/\") boʻsh qiymat deb bajarishga yoʻl qoʻymaydi; pipefail quvurdagi xatoni yashirmaydi. trap esa toʻxtagan joy ($LINENO) va kodni jurnalga yozadi va vaqtinchalik fayllarni tozalaydi."),
      qa("bash -x qachon kerak?", "Skript xato bermay, lekin notoʻgʻri ishlaganda: har bir satr qanday qiymatlar bilan bajarilganini koʻrib, mantiqiy xatoni topish uchun."),
      qa("SSH himoyachisi (5-loyiha) qanday qismlardan iborat boʻladi?", "auth.log dan xato parol satrlarini ajratish → IP boʻyicha sanash → chegaradan oshganlarni tanlash → har biri uchun iptables yoki ufw bloklash qoidasi (allaqachon bloklanganini tekshirib) → natijani jurnalga yozish → cron bilan muntazam ishga tushirish."),
    ],
  }),

  // ── LX-46 Python ──
  "LX-46": techLesson({
    intro: "Bash tayyor utilitalarni bogʻlash uchun ideal; Python esa noldan oʻz tarmoq dasturlaringiz, HTML tahlilchilar va socket mijozlarini yozish imkonini beradi.",
    rules: [
      rule(
        "Turlar va Type Casting",
        "Data types",
        "Python da [str] (matn), [int] (butun), [float] (kasr), [bool] (True / False). type() turini aytadi. Tashqi manbadan kelgan \"86\" va \"20\" matnlarini qoʻshsangiz \"8620\" chiqadi; sonlar kerak boʻlsa — [int(\"86\") + int(\"20\")] = 106.",
      ),
      rule(
        "Slicing va .index()",
        "String slicing",
        "Satrdan qism kesish: [satr\\[boshi:oxiri\\]] (oxiri kirmaydi). Chegaralarni [.index()] topadi.",
        {
          formulas: [cmd("tag = '<a href=\"https://example.com/blog\">Blog</a>'\nurl = tag\\[tag.index(\"http\"):tag.index('\">')\\]\nprint(url)", "https://example.com/blog")],
        },
      ),
      rule(
        "List, dict va fayllar",
        "Collections, files",
        "[list] elementlarni tartib bilan saqlaydi: ports = \\[21, 22, 80\\] (.append, .remove). [dict] — kalit:qiymat: user = {\"ism\": \"Ali\", \"rol\": \"admin\"}. Fayl bilan ishlash — [with open(…)] (fayl oʻzi yopiladi); \"w+\" — yozish va oʻqish; [f.seek(0)] kursorni boshiga qaytaradi, [f.truncate()] eski ortiqcha qismni kesadi.",
        {
          formulas: [cmd("with open(\"config.conf\", \"r+\") as f:\n    yangi = f.read().replace(\"password\", \"Kuchli_Parol_2026!\")\n    f.seek(0)\n    f.write(yangi)\n    f.truncate()")],
        },
      ),
      rule(
        "socket — TCP muloqot",
        "Sockets",
        "[socket.socket(AF_INET, SOCK_STREAM)] — IPv4 TCP soket. [.connect((IP, PORT))] ulanadi, [.recv(1024).decode()] oʻqiydi, [.send(matn.encode())] yuboradi, [settimeout] kutish chegarasi. connect_ex() xato oʻrniga kod qaytaradi: 0 — port ochiq.",
        {
          formulas: [cmd("#!/usr/bin/env python3\nimport socket\n\nfor port in \\[22, 80, 443\\]:\n    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n    s.settimeout(1.0)\n    holat = \"ochiq\" if s.connect_ex((\"127.0.0.1\", port)) == 0 else \"yopiq\"\n    print(port, holat)\n    s.close()", "oʻz kompyuteringizdagi portlarni tekshirish")],
          warn: "Faqat oʻz kompyuteringiz yoki ruxsat berilgan laboratoriya xostlarida.",
        },
      ),
    ],
    examples: [
      group("py", "Python amaliyoti", [
        wx("\"86\" + \"20\" va int(\"86\") + int(\"20\") natijalari", "\"8620\" va 106", "Birinchisi — matnlarni ulash, ikkinchisi — sonlarni qoʻshish."),
        wx("s = \"192.168.1.10\" dan oxirgi oktetni oling.", "s\\[s.rindex(\".\") + 1:\\] → \"10\"", "rindex oxirgi nuqtani topadi; boshidan +1."),
        wx("Nima uchun fayl yozilgandan keyin seek(0) kerak?", "Kursor fayl oxirida — oʻqish uchun boshiga qaytarish kerak", "Aks holda read() boʻsh satr qaytaradi."),
      ]),
    ],
    quiz: [
      q("int(\"86\") + int(\"20\") natijasi:", ["106", "8620", "\"106\"", "Xato"], 0, "Type casting."),
      q("\"86\" + \"20\" natijasi:", ["\"8620\"", "106", "Xato", "\"106\""], 0, "Matnlarni ulash."),
      q("s = \"kiber\"; s[1:3] natijasi:", ["\"ib\"", "\"ki\"", "\"ibe\"", "\"kib\""], 0, "1-indeks kiradi, 3 — kirmaydi."),
      q("Kalit:qiymat koʻrinishidagi tur:", ["dict", "list", "tuple", "str"], 0, "list — tartiblangan roʻyxat."),
      q("Fayl kursorini boshiga qaytarish:", ["f.seek(0)", "f.start()", "f.reset()", "f.truncate()"], 0, "Qayta oʻqish yoki ustidan yozish uchun."),
      q("Kursordan keyingi eski qismni kesish:", ["f.truncate()", "f.seek(0)", "f.cut()", "f.close()"], 0, "Yangi matn qisqa boʻlsa kerak."),
      q("IPv4 TCP soket:", ["AF_INET, SOCK_STREAM", "AF_INET6, SOCK_DGRAM", "AF_UNIX, SOCK_RAW", "AF_INET, SOCK_DGRAM"], 0, "SOCK_DGRAM — UDP."),
      q("connect_ex() 0 qaytarsa:", ["Port ochiq", "Port yopiq", "Xost yoʻq", "Vaqt tugadi"], 0, "Boshqa kod — yopiq yoki filtrlangan."),
    ],
    qa: [
      qa("Python da f.seek(0) va f.truncate() metodlari fayl bilan ishlashda nima uchun kerak?", "Yozish yoki oʻqishdan keyin kursor fayl oxirida qoladi; seek(0) uni boshiga qaytaradi — qayta oʻqish yoki ustidan yozish uchun. Yangi matn eskisidan qisqa boʻlsa, truncate() kursordan keyin qolgan eski qismni kesib tashlaydi."),
      qa("Bash va Python qachon ishlatiladi?", "Bash — tayyor Linux buyruqlarini bogʻlash, tizim maʼmuriyati, tez avtomatlashtirish uchun. Python — murakkab mantiq, maʼlumot tahlili, HTML/JSON bilan ishlash va oʻz tarmoq dasturlari (socket) uchun."),
      qa("Python socket bilan port holatini qanday tekshirasiz?", "socket.socket(AF_INET, SOCK_STREAM) yaratiladi, settimeout bilan kutish cheklanadi, connect_ex((IP, port)) chaqiriladi: 0 — ochiq, boshqa kod — yopiq yoki filtrlangan; keyin soket yopiladi."),
    ],
  }),
};
