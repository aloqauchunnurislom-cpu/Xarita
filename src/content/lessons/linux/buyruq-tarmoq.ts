import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, sx, tbl, techLesson, wx } from "./build.ts";

/**
 * Command stations of lines 6–8 (user request 2026-12-06): LX-55 network, LX-56 services · SSH · firewall, LX-57 Bash
 * syntax. Written from the administrator's side; scanning only on one's own lab network. `\\[ \\]` = an optional part.
 */
export const buyruqTarmoq: Record<string, StationLesson> = {
  // ── LX-55 Buyruqlar: tarmoq ──
  "LX-55": techLesson({
    intro: "Tarmoq ishlamasa, tekshirish tartibi doim bir xil: interfeys va manzil → marshrut → nom (DNS) → port → xizmat javobi. Har bir qadamning buyrugʻi va uning toʻliq shakli shu bekatda.",
    rules: [
      rule(
        "ip: obyekt + amal",
        "iproute2",
        "ip buyrugʻi doim [OBYEKT] va [AMAL] oladi: addr (manzillar), link (interfeyslar), route (marshrutlar), neigh (ARP jadvali). Amal yozilmasa — show. Obyekt nomini qisqartirish mumkin: ip a, ip r, ip n.",
        {
          formulas: [
            sx("ip \\[-4 | -6\\] \\[-br\\] \\[-c\\] OBYEKT \\[show | add | del | set\\] \\[ARGUMENTLAR\\]"),
            cmd("ip -br -c addr", "har interfeys bitta satrda, rangli"),
            cmd("sudo ip addr add 192.168.56.10/24 dev eth1", "vaqtincha manzil qoʻshish (qayta yuklanguncha)"),
            cmd("sudo ip link set eth1 up", "interfeysni yoqish"),
            cmd("ip route get 8.8.8.8", "bu manzilga qaysi interfeys va shlyuz orqali boriladi"),
          ],
          table: tbl(
            ["Buyruq", "Eski muqobili", "Vazifasi"],
            [
              ["ip addr", "ifconfig", "IP manzillar"],
              ["ip link", "ifconfig", "interfeys holati, MAC"],
              ["ip route", "route -n", "marshrutlar, standart shlyuz"],
              ["ip neigh", "arp -n", "qoʻshni qurilmalar: IP ↔ MAC"],
            ],
            0,
          ),
        },
      ),
      rule(
        "ping va traceroute",
        "Reachability",
        "[ping] ICMP echo yuboradi; Linuxda u toʻxtamaydi, shuning uchun skriptlarda [-c] doim yoziladi. [traceroute] yoʻldagi har bir marshrutizatorni koʻrsatadi — paket qayerda yoʻqolayotganini topish uchun.",
        {
          formulas: [
            sx("ping \\[-c SON\\] \\[-i SEK\\] \\[-W SEK\\] \\[-s HAJM\\] XOST"),
            sx("traceroute \\[-n\\] \\[-I | -T\\] \\[-p PORT\\] XOST"),
            cmd("ping -c 4 -W 1 192.168.1.1", "4 ta paket, har biriga 1 soniya kutish"),
            cmd("traceroute -n example.com", "-n — nomlarni aniqlamaydi, tezroq"),
          ],
          tip: "ping javob bermasa, xost oʻchiq degani emas: firewall ICMP ni toʻsishi mumkin. Keyingi qadam — kerakli portni tekshirish.",
        },
      ),
      rule(
        "ss",
        "Sockets",
        "ss — mashinadagi ulanishlar va tinglayotgan portlar. Bayroqlar birlashtiriladi: [-t] TCP, [-u] UDP, [-l] faqat tinglayotganlar, [-n] raqamlar (nom emas), [-p] qaysi jarayon (root kerak).",
        {
          formulas: [
            sx("ss \\[-t -u -l -n -p -a -s\\] \\[state HOLAT\\] \\[FILTR\\]"),
            cmd("sudo ss -tulnp", "qaysi dastur qaysi portni tinglayapti"),
            cmd("ss -tn state established", "faqat oʻrnatilgan TCP ulanishlar"),
            cmd("ss -tn 'sport = :22'", "22-port boʻyicha ulanishlar"),
          ],
          table: tbl(
            ["Manzil ustunida", "Maʼnosi"],
            [
              ["0.0.0.0:22 · \\[::\\]:22", "barcha interfeyslarda tinglaydi — tarmoqdan ochiq"],
              ["127.0.0.1:5432", "faqat shu mashinadan"],
              ["192.168.1.5:80", "faqat shu interfeysda"],
            ],
            0,
          ),
        },
      ),
      rule(
        "dig va host",
        "DNS queries",
        "[dig] DNS serverga toʻgʻridan-toʻgʻri soʻrov yuboradi va javobni toʻliq koʻrsatadi. [@SERVER] — qaysi serverdan soʻrash, [TUR] — yozuv turi (A, AAAA, MX, NS, TXT, CNAME), [+short] — faqat javob.",
        {
          formulas: [
            sx("dig \\[@SERVER\\] NOM \\[TUR\\] \\[+short\\] \\[+trace\\]"),
            sx("dig -x IP \\[+short\\]"),
            sx("host \\[-t TUR\\] NOM \\[SERVER\\]"),
            cmd("dig @1.1.1.1 example.com MX +short", "pochta serverlari, Cloudflare DNS orqali"),
            cmd("dig -x 8.8.8.8 +short", "teskari soʻrov: IP → nom"),
          ],
        },
      ),
      rule(
        "curl va wget",
        "HTTP from the terminal",
        "[curl] HTTP soʻrovning har qismini boshqaradi: metod, sarlavha, tana. Natija ekranga chiqadi; [-o] — faylga. [wget] — oddiy yuklab olish, uzilsa davom ettirish ([-c]).",
        {
          formulas: [
            sx("curl \\[-I\\] \\[-L\\] \\[-s\\] \\[-o FAYL | -O\\] \\[-X METOD\\] \\[-H 'SARLAVHA: QIYMAT'\\] \\[-d MAʼLUMOT\\] URL"),
            sx("wget \\[-O FAYL\\] \\[-c\\] \\[-q\\] URL"),
            cmd("curl -I https://example.com", "faqat javob sarlavhalari"),
            cmd("curl -s -o /dev/null -w '%{http_code}\\n' https://example.com", "faqat status kod — monitoring uchun"),
            cmd("curl -X POST -H 'Content-Type: application/json' -d '{\"ism\":\"Ali\"}' http://localhost:8000/api", "JSON yuborish"),
          ],
          table: tbl(
            ["Bayroq", "Vazifasi"],
            [
              ["-I", "HEAD: faqat sarlavhalar"],
              ["-L", "yoʻnaltirishlarga (301, 302) ergashish"],
              ["-s / -v", "jim / batafsil (TLS va sarlavhalar)"],
              ["-o FAYL / -O", "faylga / URL dagi nom bilan"],
              ["-X METOD", "GET, POST, PUT, DELETE"],
              ["-H · -d", "sarlavha · soʻrov tanasi"],
            ],
            0,
          ),
        },
      ),
    ],
    examples: [
      group("diag", "Bosqichma-bosqich diagnostika", [
        wx("Interfeysda IP bormi?", "ip -br addr", "UP holati va manzil boʻlishi kerak."),
        wx("Standart shlyuz qaysi?", "ip route | grep default", "default via 192.168.1.1 dev eth0."),
        wx("Nom IP ga aylanyaptimi?", "dig example.com +short", "Javob boʻsh — muammo DNS da."),
        wx("Veb-server javob beryaptimi?", "curl -I http://192.168.56.10", "HTTP/1.1 200 OK — xizmat ishlayapti."),
      ]),
      group("own", "Oʻz serveringizni tekshirish", [
        wx("Serveringizda tashqariga ochiq portlarni koʻring.", "sudo ss -tulnp | grep -v 127.0.0.1", "0.0.0.0 va \\[::\\] — hamma tomondan ochiq."),
        wx("Sayt HTTPS ga yoʻnaltiryaptimi?", "curl -sI http://sayt.uz | grep -i location", "Location: https://… boʻlishi kerak."),
      ]),
    ],
    quiz: [
      q("IP manzillarni qisqa koʻrinishda chiqarish:", ["ip -br addr", "ip route", "ip neigh", "ip -s link"], 0, "-br — brief."),
      q("Standart shlyuzni koʻrish:", ["ip route", "ip addr", "ss -t", "dig"], 0, "default via …"),
      q("ping ni 3 ta paketdan keyin toʻxtatish:", ["ping -c 3", "ping -i 3", "ping -W 3", "ping -s 3"], 0, "count."),
      q("Tinglayotgan TCP va UDP portlar, jarayonlari bilan:", ["ss -tulnp", "ss -s", "ss -a", "ip -s"], 0, "t u l n p."),
      q("Faqat MX yozuvlarini soʻrash:", ["dig example.com MX", "dig -x example.com", "dig +mx example.com", "host -x example.com"], 0, "Tur nomdan keyin."),
      q("curl da yoʻnaltirishga ergashish:", ["-L", "-I", "-o", "-X"], 0, "location."),
      q("curl -I qanday soʻrov yuboradi?", ["HEAD", "GET", "POST", "OPTIONS"], 0, "Faqat sarlavhalar."),
      q("ss chiqishida 127.0.0.1:3306 nimani bildiradi?", ["Xizmat faqat shu mashinadan ochiq", "Tarmoqqa ochiq", "Port yopiq", "IPv6 da tinglaydi"], 0, "localhost."),
    ],
    qa: [
      qa("Sayt ochilmayapti. Qanday tartibda tekshirasiz?", "ip addr (manzil bormi) → ip route (shlyuz bormi) → ping shlyuz → dig sayt (nom aniqlanyaptimi) → curl -I sayt (xizmat javob beryaptimi). Qaysi qadamda toʻxtasangiz, muammo oʻsha qatlamda."),
      qa("ip addr add bilan qoʻshilgan manzil qayta yuklangandan keyin nega yoʻqoladi?", "ip buyrugʻi faqat yadrodagi joriy holatni oʻzgartiradi. Doimiy sozlama tarmoq menejerida saqlanadi: NetworkManager (nmcli), /etc/network/interfaces yoki netplan."),
      qa("curl -v nima uchun foydali?", "U soʻrov va javobning barcha sarlavhalarini, TLS sertifikati muzokarasini va ulanish manzilini koʻrsatadi — sertifikat, yoʻnaltirish yoki proksi muammosini aniqlashda birinchi qurol."),
    ],
  }),

  // ── LX-56 Buyruqlar: xizmatlar, SSH va firewall ──
  "LX-56": techLesson({
    intro: "Server administratorining asosiy toʻrt vositasi: systemctl (xizmatlar), ssh (masofaviy kirish), scp/rsync (fayl uzatish) va ufw (firewall). Har birining toʻliq shakli va xavfsiz odatlari.",
    rules: [
      rule(
        "systemctl",
        "Service control",
        "[start/stop/restart] — hozirgi holat, [enable/disable] — yuklanishda avtomatik ishga tushish. Ikkalasi alohida: «enable --now» ikkisini birga bajaradi. [reload] xizmatni toʻxtatmasdan sozlamani qayta oʻqitadi (agar xizmat buni qoʻllasa).",
        {
          formulas: [
            sx("systemctl start | stop | restart | reload | status UNIT..."),
            sx("systemctl enable | disable \\[--now\\] UNIT..."),
            sx("systemctl is-active | is-enabled | is-failed UNIT"),
            sx("systemctl list-units \\[--type=service\\] \\[--state=running | failed\\]"),
            cmd("sudo systemctl enable --now ssh", "hozir yoqish va har yuklanishda ishga tushirish"),
            cmd("systemctl --failed", "yiqilgan xizmatlar"),
          ],
          table: tbl(
            ["Buyruq", "Vazifasi"],
            [
              ["daemon-reload", "unit fayllarni qayta oʻqish (tahrirdan keyin)"],
              ["mask / unmask", "xizmatni umuman ishga tushirib boʻlmaydigan qilish"],
              ["cat UNIT", "unit faylning oʻzini koʻrsatish"],
              ["edit UNIT", "override fayl orqali xavfsiz tahrirlash"],
            ],
            0,
          ),
        },
      ),
      rule(
        "ssh va kalitlar",
        "Secure shell",
        "[ssh] sintaksisi: kim@qayerga, ixtiyoriy port va kalit. Oxiriga buyruq yozilsa, u masofada bajariladi va ulanish yopiladi. Kalit juftligi [ssh-keygen] bilan yaratiladi, ochiq qismi serverga [ssh-copy-id] bilan qoʻyiladi.",
        {
          formulas: [
            sx("ssh \\[-p PORT\\] \\[-i KALIT\\] \\[-L L_PORT:XOST:PORT\\] \\[-J SAKRASH\\] NOM@XOST \\[BUYRUQ\\]"),
            sx("ssh-keygen -t ed25519 \\[-C IZOH\\] \\[-f FAYL\\]"),
            sx("ssh-copy-id \\[-i KALIT.pub\\] \\[-p PORT\\] NOM@XOST"),
            cmd("ssh -p 2222 admin@192.168.56.10 'df -h /'", "masofada bitta buyruq"),
            cmd("ssh -L 8080:127.0.0.1:80 admin@server", "serverdagi ichki saytni localhost:8080 da ochish"),
          ],
          table: tbl(
            ["~/.ssh/config", "Maʼnosi"],
            [
              ["Host lab", "taxallus: endi «ssh lab» yetarli"],
              ["HostName 192.168.56.10", "haqiqiy manzil"],
              ["User admin · Port 2222", "foydalanuvchi · port"],
              ["IdentityFile ~/.ssh/lab_ed25519", "qaysi kalit"],
            ],
            0,
          ),
        },
      ),
      rule(
        "scp va rsync",
        "Copying over SSH",
        "Masofadagi yoʻl [NOM@XOST:YOʻL] koʻrinishida yoziladi; ikki nuqta boʻlmasa, bu mahalliy fayl. Diqqat: scp da port katta [-P], ssh da kichik -p. [rsync] faqat oʻzgargan qismlarni uzatadi va uzilsa davom etadi — katta yoki muntazam nusxalar uchun.",
        {
          formulas: [
            sx("scp \\[-P PORT\\] \\[-r\\] \\[-i KALIT\\] MANBA... \\[NOM@XOST:\\]MAQSAD"),
            sx("rsync -a \\[-v -z -P\\] \\[--delete\\] \\[-e 'ssh -p PORT'\\] MANBA \\[NOM@XOST:\\]MAQSAD"),
            cmd("scp -P 2222 hisobot.pdf admin@server:/tmp/", "mahalliy → server"),
            cmd("rsync -avz --delete ~/sayt/ admin@server:/var/www/sayt/", "oynani sinxronlash (manbada yoʻqlari oʻchadi)"),
          ],
          warn: "rsync da manba oxiridagi «/» muhim: «sayt/» — katalogning ICHINI, «sayt» — katalogning oʻzini nusxalaydi. --delete ni avval -n (sinov) bilan ishlating.",
        },
      ),
      rule(
        "ufw",
        "Uncomplicated firewall",
        "Avval standart siyosat: kiruvchini [deny], chiquvchini [allow]. Keyin faqat kerakli portlarni oching. SSH orqali ulangan boʻlsangiz, [enable] dan OLDIN SSH ga ruxsat bering.",
        {
          formulas: [
            sx("ufw default deny | allow incoming | outgoing"),
            sx("ufw allow | deny | limit \\[from IP\\[/PREFIKS\\]\\] \\[to any\\] \\[port\\] PORT\\[/tcp | /udp\\]"),
            sx("ufw status \\[verbose | numbered\\]"),
            sx("ufw delete N | QOIDA"),
            cmd("sudo ufw allow from 192.168.56.0/24 to any port 22 proto tcp", "SSH faqat laboratoriya tarmogʻidan"),
            cmd("sudo ufw limit 22/tcp", "30 soniyada 6 dan koʻp urinish — blok (parol terishga qarshi)"),
          ],
        },
      ),
    ],
    examples: [
      group("svc", "Xizmatlar", [
        wx("nginx sozlamasini tekshirib, toʻxtatmasdan qayta yuklang.", "sudo nginx -t && sudo systemctl reload nginx", "&& — tekshiruv oʻtsa, keyin reload."),
        wx("Hech qachon kerak boʻlmagan xizmatni butunlay yoping.", "sudo systemctl disable --now cups && sudo systemctl mask cups", "mask — boshqa xizmat ham uni yoqa olmaydi."),
      ]),
      group("ssh", "SSH va firewall", [
        wx("Yangi serverga parolsiz kirishni sozlang.", "ssh-keygen -t ed25519 && ssh-copy-id admin@server", "Keyin sshd_config da PasswordAuthentication no."),
        wx("Serverdagi /var/log/syslog ni oʻzingizga oling.", "scp admin@server:/var/log/syslog ./", "Manba masofada, maqsad — joriy katalog."),
        wx("Yangi server: firewall ni xavfsiz yoqing.", "sudo ufw default deny incoming && sudo ufw allow 22/tcp && sudo ufw enable", "SSH ruxsati enable dan oldin — aks holda ulanish uziladi."),
      ]),
    ],
    quiz: [
      q("Xizmatni hozir ishga tushirib, avtomatik yuklanishga ham qoʻshish:", ["systemctl enable --now", "systemctl start", "systemctl enable", "systemctl reload"], 0, "enable yolgʻiz hozir ishga tushirmaydi."),
      q("Unit faylni tahrirlagandan keyin:", ["systemctl daemon-reload", "systemctl reload-all", "systemctl status", "systemctl mask"], 0, "Keyin restart."),
      q("ssh da portni koʻrsatish:", ["-p", "-P", "-i", "-L"], 0, "scp da esa -P."),
      q("scp da port:", ["-P", "-p", "--port", "-o"], 0, "scp -p — vaqtlarni saqlaydi."),
      q("Masofadagi faylning toʻgʻri yozuvi:", ["admin@server:/tmp/a.txt", "admin@server/tmp/a.txt", "server:admin:/tmp", "/tmp/a.txt@server"], 0, "Ikki nuqta masofaviy yoʻlni bildiradi."),
      q("rsync ga «faqat sinov, hech narsa oʻzgartirma» bayrogʻi:", ["-n", "-a", "-z", "-P"], 0, "dry run."),
      q("ufw qoidalarini raqamlar bilan koʻrish:", ["ufw status numbered", "ufw list", "ufw show", "ufw status -n"], 0, "Raqam bilan oʻchirish uchun."),
      q("Parol terish hujumlarini sekinlashtirish uchun ufw:", ["ufw limit 22/tcp", "ufw deny 22/tcp", "ufw allow 22/tcp", "ufw reject 22"], 0, "Koʻp urinishli IP ni vaqtincha toʻsadi."),
    ],
    qa: [
      qa("enable va start farqini misol bilan tushuntiring.", "start — xizmatni hozir ishga tushiradi, qayta yuklangandan keyin u yoqilmaydi. enable — keyingi yuklanishlarda avtomatik ishga tushadi, lekin hozir yoqmaydi. Ikkalasi birga: systemctl enable --now."),
      qa("Masofadagi serverda ufw ni yoqishdan oldin nima qilish kerak va nega?", "ufw allow 22/tcp (yoki SSH porti) — ufw enable kiruvchi ulanishlarni darhol toʻsadi; SSH ruxsat etilmagan boʻlsa, siz serverdan uzilib qolasiz va faqat konsol orqali qaytasiz."),
      qa("~/.ssh/config qanday vaqt tejaydi?", "Uzun buyruq — ssh -p 2222 -i ~/.ssh/lab_ed25519 admin@192.168.56.10 — config dagi «Host lab» yozuvi bilan «ssh lab» ga aylanadi; scp va rsync ham shu taxallusni tushunadi."),
    ],
  }),

  // ── LX-57 Buyruqlar: Bash sintaksisi ──
  "LX-57": techLesson({
    intro: "Bash skriptdagi xatolarning koʻpi bitta boʻsh joy yoki qoʻshtirnoq tufayli. Bu bekat — Bash qurilmalarining aniq shakli: qayerda boʻsh joy shart, qayerda taqiqlangan, qaysi qavs nima qiladi.",
    rules: [
      rule(
        "Oʻzgaruvchi va qoʻshtirnoqlar",
        "Variables and quoting",
        "Tayinlashda [=] atrofida boʻsh joy BOʻLMAYDI. Qiymatni olishda [\"$NOM\"] — qoʻshtirnoq bilan, aks holda boʻsh joyli qiymat bir necha soʻzga boʻlinadi. Bittalik qoʻshtirnoq ichida hech narsa ochilmaydi. [$( )] — buyruq natijasini oladi.",
        {
          formulas: [
            sx("NOM=QIYMAT"),
            sx("\"$NOM\" · \"${NOM}_matn\" · '$NOM'"),
            sx("NOM=$(BUYRUQ)"),
            sx("${NOM:-STANDART} · ${#NOM} · ${NOM%.KENGAYTMA}"),
            cmd("sana=$(date +%F); cp app.log \"app-${sana}.log\"", "app-2026-12-06.log"),
          ],
          table: tbl(
            ["Yozuv", "Natija (fayl=hisobot.txt)"],
            [
              ["\"$fayl\"", "hisobot.txt"],
              ["'$fayl'", "$fayl (ochilmaydi)"],
              ["${fayl%.txt}", "hisobot (oxiridan kesish)"],
              ["${#fayl}", "11 (uzunlik)"],
              ["${yoq:-standart}", "standart (oʻzgaruvchi boʻsh boʻlsa)"],
            ],
            0,
          ),
          warn: "«nom = Ali» xato: Bash «nom» degan buyruqni «=» va «Ali» argumentlari bilan ishga tushirmoqchi boʻladi.",
        },
      ),
      rule(
        "Shartlar: test va qavslar",
        "test, single and double brackets",
        "[\\[] — aslida buyruq (test), shuning uchun uning ichida har tomonda boʻsh joy shart: «\\[ -f \"$f\" \\]». [\\[\\[ \\]\\]] — Bash ning kengaytirilgan shakli: oʻzgaruvchini qoʻshtirnoqsiz ham xavfsiz oladi, naqsh (==) va regex (=~) ni biladi. Sonli hisob uchun [(( ))].",
        {
          formulas: [
            sx("\\[ SHART \\]"),
            sx("\\[\\[ SHART \\]\\] · \\[\\[ $S == NAQSH* \\]\\] · \\[\\[ $S =~ REGEX \\]\\]"),
            sx("(( A > B )) · N=$(( A + B ))"),
            cmd("if \\[\\[ $fayl == *.log \\]\\]; then echo jurnal; fi", "naqsh qoʻshtirnoqsiz yoziladi"),
          ],
          table: tbl(
            ["Shart", "Maʼnosi"],
            [
              ["-f · -d · -e", "oddiy fayl · katalog · bor"],
              ["-r · -w · -x", "oʻqish · yozish · bajarish mumkin"],
              ["-z · -n", "satr boʻsh · boʻsh emas"],
              ["= · !=", "satrlar teng · teng emas"],
              ["-eq -ne -lt -le -gt -ge", "sonlar: = ≠ < ≤ > ≥"],
              ["! · && · ||", "emas · va · yoki"],
            ],
            0,
          ),
          warn: "\\[ $a > $b \\] solishtirmaydi — «>» yoʻnaltirish boʻlib, «$b» nomli fayl yaratadi. Sonlar uchun -gt yoki (( a > b )).",
        },
      ),
      rule(
        "Sikl va tanlov shakllari",
        "Loops and case",
        "Har bir blok oʻz kalit soʻzi bilan yopiladi: [if … fi], [for/while … done], [case … esac]. «;» yangi satr oʻrnini bosadi — bir satrda yozishda kerak.",
        {
          formulas: [
            sx("if SHART; then …; \\[elif SHART; then …;\\] \\[else …;\\] fi"),
            sx("for X in ROʻYXAT; do …; done"),
            sx("for (( i=0; i<N; i++ )); do …; done"),
            sx("while SHART; do …; done · until SHART; do …; done"),
            sx("while IFS= read -r QATOR; do …; done < FAYL"),
            sx("case \"$X\" in NAQSH1) …;; NAQSH2|NAQSH3) …;; *) …;; esac"),
            cmd("for f in *.log; do gzip \"$f\"; done", "har bir log alohida siqiladi"),
          ],
          tip: "break — sikldan chiqish, continue — keyingi aylanishga oʻtish.",
        },
      ),
      rule(
        "Funksiya, return va exit",
        "Functions",
        "Funksiya ishlatilishidan OLDIN eʼlon qilinadi. Argumentlar skriptdagidek: $1, $2, $#, \"$@\". [return N] funksiyadan, [exit N] butun skriptdan chiqadi; 0 — muvaffaqiyat, 1–255 — xato kodi. Funksiya ichidagi oʻzgaruvchilarni [local] bilan cheklang.",
        {
          formulas: [
            sx("NOM() { BUYRUQLAR; \\[return N\\]; }"),
            sx("NOM ARG1 ARG2"),
            sx("local OʻZGARUVCHI=QIYMAT"),
            sx("exit \\[N\\]"),
            cmd("bor() { command -v \"$1\" >/dev/null; }\nbor nmap || { echo 'nmap yoʻq' >&2; exit 1; }", "dastur oʻrnatilganini tekshirish"),
          ],
        },
      ),
    ],
    examples: [
      group("fix", "Xatoni toping", [
        wx("«if \\[$n -gt 5\\]; then» ishlamayapti.", "if \\[ \"$n\" -gt 5 \\]; then", "\\[ dan keyin va \\] dan oldin boʻsh joy shart; $n ni qoʻshtirnoqqa oling."),
        wx("«natija = $(whoami)» — «command not found».", "natija=$(whoami)", "= atrofida boʻsh joy boʻlmaydi."),
        wx("«for f in $(ls *.txt)» nomida boʻsh joyli fayllarni buzadi.", "for f in *.txt; do …; done", "Glob nomlarni toʻgʻri beradi; ls chiqishini boʻlmang."),
      ]),
      group("write", "Shakldan skriptga", [
        wx("Argument berilmasa, foydalanish qoidasini chiqarib, 1 kodi bilan chiqing.", "\\[ $# -eq 0 \\] && { echo \"Foydalanish: $0 FAYL\" >&2; exit 1; }", "$# — argumentlar soni, >&2 — xato oqimiga."),
        wx("Birinchi argumentga qarab start yoki stop ni bajaring.", "case \"$1\" in start) echo yoqildi;; stop) echo toʻxtatildi;; *) echo 'start|stop';; esac", "*) — qolgan hamma hol."),
      ]),
    ],
    quiz: [
      q("Toʻgʻri tayinlash:", ["nom=Ali", "nom = Ali", "$nom=Ali", "nom: Ali"], 0, "= atrofida boʻsh joy yoʻq."),
      q("'$HOME' (bittalik qoʻshtirnoq) nima chiqaradi?", ["$HOME", "/home/foydalanuvchi", "Boʻsh satr", "Xato"], 0, "Bittalik qoʻshtirnoq ichida hech narsa ochilmaydi."),
      q("Buyruq natijasini oʻzgaruvchiga olish:", ["x=$(date)", "x=$date", "x=${date}", "x=(date)"], 0, "$( ) — command substitution."),
      q("Sonlarni solishtirish uchun [ ] ichida:", ["-gt", ">", "=>", "gt"], 0, "> — yoʻnaltirish boʻlib qoladi."),
      q("case blokini yopadigan soʻz:", ["esac", "endcase", "done", "fi"], 0, "if — fi, for — done."),
      q("Funksiya ichidagi oʻzgaruvchini tashqariga chiqarmaslik:", ["local", "export", "readonly", "unset"], 0, "local — faqat funksiya ichida."),
      q("${fayl%.txt} nima qiladi (fayl=a.txt)?", ["Oxiridan .txt ni kesadi: a", "Boshidan kesadi", "Uzunligini beradi", "Xato"], 0, "% — oxiridan, # — boshidan."),
      q("Skriptni xato kodi bilan tugatish:", ["exit 1", "return 1", "break 1", "stop 1"], 0, "return — faqat funksiyadan."),
    ],
    qa: [
      qa("\\[ \\] va \\[\\[ \\]\\] ning amaliy farqlari qanday?", "\\[ — oddiy buyruq (test): oʻzgaruvchi qoʻshtirnoqsiz boʻlsa, boʻsh qiymatda sintaksis xatosi beradi; < va > yoʻnaltirish boʻladi. \\[\\[ \\]\\] — Bash kalit soʻzi: soʻzlarga boʻlmaydi, == bilan naqsh, =~ bilan regex, && va || ni ichida ishlatish mumkin. Faqat sh (POSIX) kerak boʻlsa — \\[."),
      qa("Nega \"$@\" ni qoʻshtirnoq bilan yozish kerak?", "\"$@\" har bir argumentni alohida, ichidagi boʻsh joylari bilan saqlaydi: «mening faylim.txt» bitta argument boʻlib qoladi. Qoʻshtirnoqsiz $@ uni ikki soʻzga boʻlib yuboradi."),
      qa("Skript oxirida exit kodini qanday tekshirasiz?", "Skriptdan keyin echo $? — 0 boʻlsa muvaffaqiyat. Boshqa skriptda: if ./skript.sh; then …; fi yoki ./skript.sh || echo 'xato'.", "Har bir buyruq oʻz kodini $? ga yozadi.", "Funksiyada return, skriptda exit bu kodni belgilaydi."),
    ],
  }),
};
