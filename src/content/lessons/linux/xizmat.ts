import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 7 — Tarmoq xizmatlari va firewall (7-bob): LX-35 … LX-40. Written from the administrator's side. */
export const xizmat: Record<string, StationLesson> = {
  // ── LX-35 systemd ──
  "LX-35": techLesson({
    intro: "Har bir yoqilgan tarmoq xizmati — tashqi dunyoga ochilgan eshik. Avval xizmatlarni boshqarishni oʻrganamiz: yoqish, oʻchirish, avtomatik ishga tushirish va oʻz xizmatingizni yaratish.",
    rules: [
      rule(
        "Demonlar",
        "Daemons",
        "Foydalanuvchi aralashuvisiz fonda ishlaydigan dasturlar — [demonlar] yoki xizmatlar. Nomi koʻpincha «d» bilan tugaydi: sshd, httpd, crond, vsftpd.\nIkki avlod bor: eski [SysVinit] (skriptlar /etc/init.d/ da, 0–6 runlevel lar) va zamonaviy [systemd] (xizmatlarni parallel, tez yuklaydi; runlevel oʻrniga target).",
        {
          table: tbl(
            ["Runlevel", "systemd target", "Maqsadi"],
            [
              ["0", "poweroff.target", "oʻchirish"],
              ["1 (S)", "rescue.target", "tiklash: tarmoqsiz, faqat root"],
              ["2 / 3 / 4", "multi-user.target", "koʻp foydalanuvchili, tarmoqli, GUI siz (server)"],
              ["5", "graphical.target", "grafik ish stoli bilan"],
              ["6", "reboot.target", "qayta yoqish"],
            ],
            1,
          ),
        },
      ),
      rule(
        "systemctl",
        "Managing services",
        "[start / stop / restart] — hozir; [enable / disable] — tizim yonganda avtomatik ishga tushish; [status] — holat va oxirgi jurnal satrlari. Kalida tarmoq xizmatlari standart holatda oʻchiq — kerak boʻlganda oʻzingiz yoqasiz.",
        {
          formulas: [
            cmd("sudo systemctl start ssh\nsudo systemctl status ssh"),
            cmd("sudo systemctl enable ssh", "yonishda avtomatik"),
            cmd("sudo systemctl enable --now ssh", "yoqish va hozir ishga tushirish birga"),
            cmd("systemctl list-units --type=service --state=running", "ishlayotgan xizmatlar"),
          ],
          tip: "Keraksiz xizmatni toʻxtatish va disable qilish — eng arzon himoya: ishlamayotgan xizmatni buzib boʻlmaydi.",
        },
      ),
      rule(
        "Oʻz xizmatingiz: .service fayli",
        "Unit file",
        "Oʻz skriptingizni xizmatga aylantirish uchun [/etc/systemd/system/] da .service fayli yaratiladi: [Unit] — tavsif va qachon (After=network.target), [Service] — nima va kim nomidan, [Install] — qaysi target da yoqilsin.",
        {
          formulas: [
            cmd("\\[Unit\\]\nDescription=Ichki tarmoq monitoringi\nAfter=network.target\n\n\\[Service\\]\nType=simple\nUser=monitor\nExecStart=/usr/local/bin/sec_monitor.sh\nRestart=on-failure\nRestartSec=5\n\n\\[Install\\]\nWantedBy=multi-user.target", "/etc/systemd/system/sec-monitor.service"),
            cmd("sudo systemctl daemon-reload\nsudo systemctl enable --now sec-monitor.service"),
          ],
          warn: "Xizmatni root nomidan emas, alohida cheklangan foydalanuvchi (User=) nomidan ishga tushiring. ExecStart dagi skriptni oddiy userlar oʻzgartira olmasligi kerak.",
        },
      ),
    ],
    examples: [
      group("svc", "Xizmat boshqaruvi", [
        wx("Apache yonishda avtomatik ishga tushmasin, lekin hozir ishlab tursin.", "sudo systemctl disable apache2", "disable faqat avtomatik yuklanishni oʻchiradi; hozirgi jarayon toʻxtamaydi."),
        wx("Xizmat ishlamayapti. Sababni qayerdan koʻrasiz?", "systemctl status nomi va journalctl -u nomi", "status oxirgi xatolarni koʻrsatadi; batafsil — journalctl."),
        wx(".service faylini oʻzgartirdingiz, lekin oʻzgarish kuchga kirmadi.", "sudo systemctl daemon-reload && sudo systemctl restart nomi", "systemd unit fayllarni qayta oʻqishi kerak."),
      ]),
    ],
    quiz: [
      q("Grafik ish stoli rejimi (runlevel 5) systemd da:", ["graphical.target", "multi-user.target", "rescue.target", "default.target"], 0, "Serverlar odatda multi-user.target."),
      q("Xizmatni yonishda avtomatik ishga tushirish:", ["systemctl enable", "systemctl start", "systemctl status", "systemctl reload"], 0, "start — faqat hozir."),
      q("Yangi yoki oʻzgargan unit faylini systemd ga tanitish:", ["systemctl daemon-reload", "systemctl restart systemd", "reboot", "systemctl rescan"], 0, "Unit fayllar qayta oʻqiladi, keyin restart."),
      q("Shaxsiy unit fayllar katalogi:", ["/etc/systemd/system", "/etc/init.d", "/var/systemd", "/usr/units"], 0, "Paket unitlari /lib/systemd/system da."),
      q("Restart=on-failure nima qiladi?", ["Xizmat xato bilan tugasa qayta yoqadi", "Har kuni qayta yoqadi", "Hech qachon", "Faqat qoʻlda"], 0, "RestartSec — kutish vaqti."),
      q("Runlevel 1 ning systemd muqobili:", ["rescue.target", "poweroff.target", "reboot.target", "graphical.target"], 0, "Tiklash rejimi."),
      q("Demon nomlari koʻpincha qaysi harf bilan tugaydi?", ["d", "s", "x", "e"], 0, "sshd, crond."),
      q("Xizmatni hozir yoqib, avtomatik yuklanishga ham qoʻshish:", ["systemctl enable --now", "systemctl start --boot", "systemctl up", "service enable"], 0, "--now hozir ham ishga tushiradi."),
    ],
    qa: [
      qa("SysVinit Runlevels (0–6) va systemd Targets oʻrtasida qanday oʻxshashlik va farq bor?", "Oʻxshashlik: ikkalasi tizimning ish rejimini belgilaydi (0 — poweroff.target, 1 — rescue, 3 — multi-user, 5 — graphical, 6 — reboot). Farq: SysVinit xizmatlarni ketma-ket skriptlar bilan yuklaydi, systemd — parallel va bogʻliqliklarni hisobga olib; target lar runlevel dan moslashuvchanroq."),
      qa("start va enable farqi?", "start xizmatni hozir ishga tushiradi, lekin qayta yonganda u yoqilmaydi; enable yonishda avtomatik ishga tushishni yoqadi, lekin hozir ishga tushirmaydi (--now bilan ikkalasi)."),
      qa("Nima uchun keraksiz xizmatlarni oʻchirish xavfsizlikni oshiradi?", "Har bir ishlayotgan tarmoq xizmati hujum yuzasi: ochiq port va potentsial zaiflik. Ishlamayotgan xizmatdan foydalanib boʻlmaydi."),
    ],
  }),

  // ── LX-36 SSH ──
  "LX-36": techLesson({
    intro: "SSH — masofaviy serverlarni shifrlangan kanal orqali boshqarish standarti (22/TCP). Bu bekatda parol oʻrniga kalit bilan kirishni va serverni himoyalashni oʻrganamiz.",
    rules: [
      rule(
        "Kalit juftligi",
        "Asymmetric keys",
        "Kalitli autentifikatsiyada [ssh-keygen] ikki kalit yaratadi: [maxfiy kalit] (~/.ssh/id_ed25519) — hech kimga berilmaydi, ruxsati 600; [ochiq kalit] (~/.ssh/id_ed25519.pub) — serverdagi [~/.ssh/authorized_keys] ga qoʻyiladi.",
        {
          formulas: [
            cmd("ssh-keygen -t ed25519 -C \"ixlosbek@kali\"", "kalit yaratish (parol iborasi bilan himoyalang)"),
            cmd("ssh-copy-id -i ~/.ssh/id_ed25519.pub ixlosbek@192.168.1.50", "ochiq kalitni serverga qoʻyish"),
            cmd("ssh -i ~/.ssh/id_ed25519 -p 2222 ixlosbek@192.168.1.50", "nostandart port va aniq kalit bilan ulanish"),
          ],
        },
      ),
      rule(
        "sshd_config xavfsizligi",
        "Hardening",
        "Server sozlamasi — [/etc/ssh/sshd_config]. Uchta oltin qoida va oʻzgarishdan keyin xizmatni qayta yoqish.",
        {
          formulas: [
            cmd("PermitRootLogin no", "root nomidan bevosita kirish taqiqlanadi"),
            cmd("PasswordAuthentication no", "faqat kalit — parol terib koʻrish befoyda"),
            cmd("Port 2222", "avtomatik botlar shovqinini kamaytiradi (asosiy himoya emas)"),
            cmd("sudo sshd -t && sudo systemctl restart ssh", "-t sintaksisni tekshiradi"),
          ],
          warn: "PasswordAuthentication no dan oldin kalit bilan kirish ishlayotganini ALOHIDA sessiyada tekshiring — aks holda serverdan oʻzingizni qulflab qoʻyasiz.",
        },
      ),
      rule(
        "scp: xavfsiz nusxa",
        "Secure copy",
        "[scp] fayllarni SSH ustidan nusxalaydi. Port katta [-P] bilan (ssh da kichik -p), katalog uchun [-r].",
        {
          formulas: [
            cmd("scp -P 2222 hisobot.pdf ixlosbek@192.168.1.50:/home/ixlosbek/", "serverga yuborish"),
            cmd("scp -r ixlosbek@192.168.1.50:/var/log/apache2 ./apache_logs", "serverdan olish"),
          ],
          tip: "Skriptlarda parolni buyruqqa yozish (sshpass) oʻrniga kalit ishlating — parol tarix va jarayonlar roʻyxatida koʻrinib qoladi.",
        },
      ),
    ],
    examples: [
      group("key", "Kalit bilan", [
        wx("Kalit yaratib, ~/.ssh da qanday fayllar paydo boʻlganini koʻring.", "ssh-keygen -t ed25519 && ls -l ~/.ssh", "id_ed25519 (600) va id_ed25519.pub (644)."),
        wx("SSH «UNPROTECTED PRIVATE KEY FILE» deb kalitni rad etdi.", "chmod 600 ~/.ssh/id_ed25519", "Maxfiy kalitni boshqalar oʻqiy olsa, SSH uni ishlatmaydi."),
      ]),
      group("audit", "Server auditi", [
        wx("sshd ning amaldagi sozlamalarini koʻrish", "sudo sshd -T | grep -iE 'permitrootlogin|passwordauthentication'", "-T — fayl va standart qiymatlar birlashgan haqiqiy sozlama."),
        wx("authorized_keys da notanish kalit bormi?", "cat ~/.ssh/authorized_keys", "Har bir kalit oxiridagi izohga (user@host) qarang; notanishini oʻchiring — bu yashirin kirish yoʻli boʻlishi mumkin."),
      ]),
    ],
    quiz: [
      q("Maxfiy kalit uchun toʻgʻri ruxsat:", ["600", "644", "755", "777"], 0, "Faqat egasi."),
      q("Ochiq kalit serverda qaysi faylga qoʻyiladi?", ["~/.ssh/authorized_keys", "~/.ssh/id_ed25519", "/etc/ssh/keys", "~/.ssh/known_hosts"], 0, "known_hosts — serverlarning kalitlari."),
      q("Ochiq kalitni serverga qoʻyadigan buyruq:", ["ssh-copy-id", "scp-key", "ssh-add", "ssh-keyscan"], 0, "Ochiq kalitni authorized_keys ga qoʻshadi."),
      q("Root nomidan bevosita kirishni taqiqlash:", ["PermitRootLogin no", "RootLogin off", "DenyUsers *", "Port 0"], 0, "sshd_config da."),
      q("Faqat kalit bilan kirish:", ["PasswordAuthentication no", "PubkeyOnly yes", "KeyAuth force", "PermitEmptyPasswords yes"], 0, "Parol bilan kirish yopiladi."),
      q("scp da port bayrogʻi:", ["-P", "-p", "--port", "-o"], 0, "ssh da kichik -p."),
      q("sshd_config sintaksisini tekshirish:", ["sshd -t", "ssh -t", "sshd --check", "systemctl test ssh"], 0, "Xato boʻlsa, restart qilishdan oldin koʻrasiz."),
      q("Port 22 ni 2222 ga oʻzgartirish nima beradi?", ["Avtomatik botlar shovqinini kamaytiradi", "Toʻliq himoya", "Shifrlashni kuchaytiradi", "Parolni oʻchiradi"], 0, "Asosiy himoya — kalit va root taqiqi."),
    ],
    qa: [
      qa("Kalitli SSH autentifikatsiyasi paroldan nimasi bilan xavfsizroq?", "Kalitni terib topib boʻlmaydi (brute-force befoyda), maxfiy kalit tarmoq orqali yuborilmaydi; PasswordAuthentication no bilan parol hujumlari umuman yopiladi."),
      qa("sshd_config ni himoyalashning 3 oltin qoidasi?", "PermitRootLogin no; PasswordAuthentication no (faqat kalit); nostandart port (shovqinni kamaytirish uchun). Oʻzgarishdan keyin sshd -t va restart, kalit bilan kirishni alohida sessiyada tekshirish."),
      qa("ssh-keygen yaratgan ikki fayl nimasi bilan farq qiladi?", "id_ed25519 — maxfiy kalit, faqat sizda, 600 ruxsat bilan; id_ed25519.pub — ochiq kalit, serverlarga tarqatiladi."),
    ],
  }),

  // ── LX-37 FTP, Apache, http.server ──
  "LX-37": techLesson({
    intro: "Fayl uzatish va veb-sahifa joylash — eng koʻp uchraydigan xizmatlar. Bu bekatda FTP ning ikki rejimini, Apache ni va bir buyruqlik Python veb-serverini koʻramiz.",
    rules: [
      rule(
        "FTP: ikki kanal",
        "Control and data",
        "[FTP] ikki TCP kanal ishlatadi: [boshqaruv] (21-port — buyruqlar, login) va [maʼlumot] kanali (fayllar va roʻyxat).\n[Active] rejim: server oʻzining 20-portidan mijozga teskari ulanadi — mijoz firewall/NAT i buni koʻpincha bloklaydi. [Passive] rejim: server yuqori portlar oraligʻini (masalan 40000–50000) ochadi, mijozning oʻzi ikkala kanalga ulanadi.",
        {
          formulas: [cmd("anonymous_enable=NO", "/etc/vsftpd.conf: anonim kirishni yopish")],
          warn: "FTP parol va fayllarni shifrlamaydi. Iloji boricha SFTP (SSH ustida) yoki FTPS ishlating; vsftpd da anonim kirish yopiq boʻlishi kerak.",
        },
      ),
      rule(
        "Apache2",
        "Web server",
        "Toʻlaqonli veb-server: sahifalar [/var/www/html/] da, sozlamalar [/etc/apache2/] da. Xizmat — apache2 (systemctl).",
        {
          formulas: [cmd("sudo systemctl start apache2\ncurl -I http://localhost"), cmd("sudo tail -f /var/log/apache2/access.log", "kelayotgan soʻrovlar")],
        },
      ),
      rule(
        "python3 -m http.server",
        "Quick file sharing",
        "Laboratoriyada ikki mashina orasida fayl uzatish uchun Apache sozlash shart emas: istalgan papkada bitta buyruq [python3 -m http.server 8000] shu papkani HTTP orqali ulashadi.",
        {
          formulas: [cmd("cd ~/share && python3 -m http.server 8000 --bind 192.168.56.1"), cmd("wget http://192.168.56.1:8000/fayl.txt", "ikkinchi mashinadan")],
          warn: "U papkadagi HAMMA narsani autentifikatsiyasiz ulashadi. Faqat kerakli papkada, faqat ishonchli tarmoqda ishga tushiring (--bind bilan interfeysni cheklang) va ish tugashi bilan Ctrl + C bilan toʻxtating.",
        },
      ),
    ],
    examples: [
      group("ftp", "FTP", [
        wx("Mijoz FTP ga ulandi, lekin roʻyxat (ls) chiqmayapti, firewall bor.", "Passive rejimga oʻtish", "Active rejimda server mijozga teskari ulanadi — mijoz firewall i buni bloklaydi."),
        wx("vsftpd da anonim kirish yoqilganmi?", "grep anonymous_enable /etc/vsftpd.conf", "YES boʻlsa — NO qilib, xizmatni qayta yoqing."),
      ]),
      group("web", "Veb", [
        wx("Apache javob sarlavhalarini localhost da tekshirish", "curl -I http://localhost", "Server: sarlavhasida versiya koʻrinsa, ServerTokens Prod bilan qisqartiring."),
      ]),
    ],
    quiz: [
      q("FTP boshqaruv kanali porti:", ["21", "20", "22", "990"], 0, "20 — Active rejimdagi maʼlumot kanali."),
      q("Firewall muammosini hal qiladigan FTP rejimi:", ["Passive", "Active", "Binary", "ASCII"], 0, "Mijozning oʻzi ulanadi."),
      q("Active rejimda maʼlumot ulanishini kim boshlaydi?", ["Server (20-portdan)", "Mijoz", "Router", "DNS"], 0, "Shuning uchun mijoz firewall i bloklaydi."),
      q("vsftpd sozlama fayli:", ["/etc/vsftpd.conf", "/etc/ftp.conf", "/var/ftp/conf", "/etc/apache2/ftp"], 0, "anonymous_enable shu faylda."),
      q("Apache standart sahifalar katalogi:", ["/var/www/html", "/etc/apache2/www", "/srv/html", "/home/www"], 0, "Sozlamalar /etc/apache2 da."),
      q("Python bilan joriy papkani 8000-portda ulashish:", ["python3 -m http.server 8000", "python3 -m web 8000", "python3 serve 8000", "http.server -p 8000"], 0, "Joriy papka HTTP orqali ochiladi."),
      q("python http.server ning asosiy xavfi:", ["Papkani autentifikatsiyasiz ulashadi", "Juda sekin", "Faqat root ishlatadi", "Shifrlaydi"], 0, "Faqat ishonchli tarmoqda va qisqa vaqt."),
      q("FTP oʻrniga shifrlangan muqobil:", ["SFTP", "TFTP", "Telnet", "HTTP"], 0, "SSH ustida."),
    ],
    qa: [
      qa("Active FTP va Passive FTP rejimlarida 20 va 21-portlar qanday ishlaydi?", "Ikkalasida ham boshqaruv kanali — mijoz serverning 21-portiga ulanadi. Active da maʼlumot kanali server 20-portidan mijozga teskari ochiladi; Passive da server yuqori port ochadi va mijozning oʻzi unga ulanadi."),
      qa("Nima uchun FTP xavfsiz hisoblanmaydi?", "Login, parol va fayllar shifrlanmasdan uzatiladi; tarmoqni tinglagan har kim ularni koʻradi. SFTP yoki FTPS ishlatish kerak."),
      qa("python3 -m http.server dan xavfsiz foydalanish qoidalari?", "Faqat ulashiladigan fayllar turgan alohida papkada, faqat ishonchli tarmoqda (--bind bilan), qisqa muddat; ish tugashi bilan toʻxtatish."),
    ],
  }),

  // ── LX-38 Netcat va Socat ──
  "LX-38": techLesson({
    intro: "Netcat — «TCP/IP ning Shveytsariya pichogʻi»: port tekshirish, ikki kompyuter orasida muloqot, fayl uzatish. Bu bekatda uni maʼmur sifatida ishlatamiz va masofaviy qobiq tushunchasini himoyachi koʻzi bilan koʻramiz.",
    rules: [
      rule(
        "nc: tinglash va ulanish",
        "Listen and connect",
        "[nc -lvnp PORT] — portni tinglash (l — listen, v — batafsil, n — DNS siz, p — port). [nc IP PORT] — ulanish. [nc -zv IP PORT] — port ochiqligini tekshirish.",
        {
          formulas: [cmd("nc -lvnp 5555", "1-terminal: tinglash"), cmd("nc 127.0.0.1 5555", "2-terminal: ulanish — yozganlaringiz ikkinchi oynada chiqadi"), cmd("nc -zv 192.168.56.101 22", "22-port ochiqmi")],
        },
      ),
      rule(
        "Fayl uzatish",
        "File transfer",
        "Qabul qiluvchi tinglaydi va oqimni faylga yozadi, yuboruvchi faylni ulanishga beradi.",
        {
          formulas: [cmd("nc -lvnp 9000 > qabul.sql", "qabul qiluvchi"), cmd("nc 192.168.56.1 9000 < baza.sql", "yuboruvchi")],
          warn: "nc maʼlumotni shifrlamaydi va autentifikatsiya qilmaydi — faqat laboratoriyada. Real tizimlarda scp yoki sftp.",
        },
      ),
      rule(
        "Bind shell va reverse shell — himoyachi koʻzi bilan",
        "Remote shells",
        "Hujumchi serverni egallagach, unda buyruq qobigʻini masofadan olishning ikki usuli bor.\n[Bind shell] — nishon serverda port ochiladi va hujumchi unga [ulanadi]. Kiruvchi ulanishlarni bloklaydigan firewall buni toʻxtatadi.\n[Reverse shell] — nishon serverning oʻzi tashqaridagi hujumchiga [chiquvchi] ulanish ochadi. Koʻp tarmoqlar chiquvchi trafikni cheklamagani uchun bu usul keng tarqalgan.\nXulosa himoyachi uchun: faqat kiruvchi trafikni emas, [chiquvchi] trafikni ham cheklash (egress filtering) va serverdan kutilmagan tashqi ulanishlarni kuzatish kerak.",
        {
          formulas: [cmd("sudo ss -tnp state established", "serverdagi oʻrnatilgan ulanishlar: qaysi jarayon qayerga ulangan"), cmd("sudo ufw default deny outgoing", "chiquvchi trafikni ham faqat kerakli manzillarga ochish (39-bekat)")],
          tip: "Veb-server jarayoni (www-data) nomidan ochilgan qobiq yoki tashqi IP ga kutilmagan ulanish — darhol tekshiriladigan hodisa belgisi.",
        },
      ),
      rule(
        "socat va proxychains",
        "Advanced relays",
        "[socat] — nc ning kuchliroq vorisi: ikki istalgan oqimni (TCP, UDP, fayl, TLS) bogʻlaydi, port yoʻnaltirish uchun qulay. [proxychains] dastur trafikini proksi (masalan, Tor) zanjiri orqali oʻtkazadi.",
        {
          formulas: [cmd("socat TCP-LISTEN:8080,fork TCP:127.0.0.1:80", "8080 ga kelganni lokal 80-portga yoʻnaltirish")],
        },
      ),
    ],
    examples: [
      group("nc", "Laboratoriya", [
        wx("Ikki terminal oʻrtasida jonli muloqot qiling.", "1: nc -lvnp 5555 · 2: nc 127.0.0.1 5555", "Har bir terminalda yozilgan satr ikkinchisida chiqadi; Ctrl + C bilan tugatish."),
        wx("Lab mashinasining 80-porti ochiqmi?", "nc -zv 192.168.56.101 80", "-z — maʼlumot yubormay faqat tekshiradi."),
      ]),
      group("def", "Himoya", [
        wx("Serverdan tashqariga qaysi jarayonlar ulangan?", "sudo ss -tnp state established", "Har bir qatorda jarayon nomi va tashqi IP:port; notanish ulanishni tekshiring."),
        wx("Nima uchun faqat kiruvchi trafikni bloklash yetarli emas?", "Reverse shell chiquvchi ulanishdan foydalanadi", "Egress filtering: serverga faqat kerakli tashqi manzil va portlarga chiqishga ruxsat."),
      ]),
    ],
    quiz: [
      q("nc da portni tinglash bayroqlari:", ["-lvnp", "-zv", "-e", "-u"], 0, "l — listen."),
      q("Port ochiqligini maʼlumot yubormay tekshirish:", ["nc -zv IP PORT", "nc -l IP", "nc -e IP", "nc -k"], 0, "-z — zero-I/O."),
      q("nc bilan fayl qabul qilishda qaysi yoʻnaltirish?", ["> fayl", "< fayl", "| fayl", "2> fayl"], 0, "Yuboruvchi — < fayl."),
      q("Bind shell da kim kimga ulanadi?", ["Hujumchi nishondagi portga", "Nishon hujumchiga", "Ikkalasi routerga", "DNS orqali"], 0, "Nishonda port ochiladi; kiruvchi firewall toʻxtatadi."),
      q("Reverse shell ni toʻxtatishga qaysi choralar yordam beradi?", ["Chiquvchi trafikni cheklash va kuzatish", "Faqat kiruvchi portlarni yopish", "Port 22 ni oʻzgartirish", "Parolni uzaytirish"], 0, "Egress filtering."),
      q("Serverdagi oʻrnatilgan ulanishlarni jarayon bilan koʻrish:", ["ss -tnp state established", "ip route", "nc -l", "dig"], 0, "-p jarayonni, state established faol ulanishlarni koʻrsatadi."),
      q("nc trafigi:", ["Shifrlanmagan", "TLS bilan shifrlangan", "SSH ichida", "Faqat lokal"], 0, "Faqat laboratoriyada; real tizimda scp yoki sftp."),
      q("Port yoʻnaltirish uchun qulay vosita:", ["socat", "tar", "cron", "dig"], 0, "TCP-LISTEN … TCP:…"),
    ],
    qa: [
      qa("Bind Shell va Reverse Shell oʻrtasidagi farq nimada? Nima uchun reverse shell keng tarqalgan?", "Bind shell da nishonda port ochilib, hujumchi unga ulanadi; reverse shell da nishonning oʻzi hujumchiga chiquvchi ulanish ochadi. Koʻp tarmoqlar kiruvchi trafikni bloklaydi, lekin chiquvchini cheklamaydi — shuning uchun reverse shell oʻtib ketadi."),
      qa("Reverse shell dan qanday himoyalanasiz?", "Chiquvchi trafikni faqat kerakli manzil va portlarga ruxsat berish (egress filtering), serverlardagi tashqi ulanishlarni (ss, IDS, SIEM) kuzatish, xizmatlarni cheklangan foydalanuvchi nomidan ishlatish va zaifliklarni oʻz vaqtida yopish."),
      qa("nc bilan ikki kompyuter orasida fayl qanday uzatiladi?", "Qabul qiluvchida nc -lvnp 9000 > fayl, yuboruvchida nc <qabul_IP> 9000 < fayl. Trafik shifrlanmaydi — faqat lab uchun."),
    ],
  }),

  // ── LX-39 Firewall ──
  "LX-39": techLesson({
    intro: "Linuxda firewall yadroning ichida — Netfilter. Bu bekatda paketlar qaysi zanjirlardan oʻtishini, qanday qarorlar borligini va serverni UFW hamda iptables bilan yopishni oʻrganamiz.",
    rules: [
      rule(
        "Netfilter va zanjirlar",
        "Chains",
        "Paket filtrlashni yadrodagi [Netfilter] bajaradi; unga qoidalarni [iptables] (yoki nftables) va uning sodda interfeysi [UFW] yozadi. filter jadvalida uchta asosiy zanjir:\n[INPUT] — shu kompyuterning oʻziga kirayotgan paketlar. [OUTPUT] — undan chiqayotganlar. [FORWARD] — u orqali (router sifatida) boshqa tarmoqqa oʻtayotganlar.",
      ),
      rule(
        "Qarorlar va conntrack",
        "Targets",
        "Qoidaga mos paketga [-j] bilan qaror: [ACCEPT] — oʻtkazish; [REJECT] — toʻxtatib, yuboruvchiga «port yopiq» javobini qaytarish; [DROP] — javobsiz jimgina tashlab yuborish (skaner javob kutib vaqt yoʻqotadi va xost borligini bilolmaydi).\n[conntrack] ulanish holatini biladi: NEW, [ESTABLISHED], RELATED, INVALID — javob paketlarini alohida ochish shart emas.",
      ),
      rule(
        "UFW",
        "Uncomplicated Firewall",
        "Tez va xavfsiz boshlash: hamma kiruvchini yopib, faqat keraklisini ochish.",
        {
          formulas: [
            cmd("sudo ufw default deny incoming\nsudo ufw default allow outgoing"),
            cmd("sudo ufw allow 22/tcp", "SSH ni ochish — enable dan OLDIN"),
            cmd("sudo ufw allow from 192.168.1.105 to any port 3306 proto tcp", "bazaga faqat bitta IP dan"),
            cmd("sudo ufw enable && sudo ufw status numbered"),
          ],
          warn: "Masofaviy serverda SSH ga ruxsat bermay turib firewall ni yoqsangiz, ulanishingiz uziladi va serverga kira olmaysiz.",
        },
      ),
      rule(
        "iptables",
        "Professional rules",
        "Qoidalar tartib bilan tekshiriladi — birinchi mos kelgani ishlaydi. [-A] oxiriga qoʻshadi, [-I] boshiga, [-D] oʻchiradi, [-P] zanjirning standart siyosati. Qoidalar qayta yonishda yoʻqoladi — saqlash kerak.",
        {
          formulas: [
            cmd("sudo iptables -L -v -n --line-numbers", "qoidalar, hisoblagichlar, raqamlar"),
            cmd("sudo iptables -A INPUT -i lo -j ACCEPT\nsudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT"),
            cmd("sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT\nsudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT"),
            cmd("sudo iptables -A INPUT -s 185.220.101.45 -j DROP", "shubhali IP ni bloklash"),
            cmd("sudo iptables -P INPUT DROP", "qolganining hammasi — DROP"),
            cmd("sudo iptables-save | sudo tee /etc/iptables/rules.v4", "saqlash"),
          ],
        },
      ),
    ],
    examples: [
      group("rule", "Qoida yozish", [
        wx("10.0.0.50 dan keladigan ping (ICMP) ni jimgina tashlash", "sudo iptables -A INPUT -s 10.0.0.50 -p icmp -j DROP", "-s — manba, -p icmp — protokol."),
        wx("3-raqamli qoidani oʻchirish", "sudo iptables -D INPUT 3", "Raqamni --line-numbers bilan oldin koʻring."),
        wx("SSH ga parol terib koʻrayotgan IP ni bloklash (UFW)", "sudo ufw deny from 185.220.101.45", "IP ni auth.log dan topasiz (LX-15, LX-25)."),
      ]),
      group("order", "Tartib muhim", [
        wx("Avval «-A INPUT -j DROP», keyin «-A INPUT -p tcp --dport 22 -j ACCEPT» yozildi. SSH ishlaydimi?", "Yoʻq", "Birinchi mos kelgan qoida ishlaydi — hamma narsa DROP da toʻxtaydi.", "ACCEPT qoidasini -I bilan boshiga qoʻying."),
      ]),
    ],
    quiz: [
      q("Kompyuterning oʻziga kirayotgan paketlar zanjiri:", ["INPUT", "OUTPUT", "FORWARD", "PREROUTING"], 0, "OUTPUT — chiqayotganlar."),
      q("Kompyuter orqali tranzit oʻtayotgan paketlar:", ["FORWARD", "INPUT", "OUTPUT", "NAT"], 0, "Router vazifasida."),
      q("Javob bermasdan jimgina tashlash:", ["DROP", "REJECT", "ACCEPT", "LOG"], 0, "REJECT — rad javobi qaytaradi."),
      q("iptables qoidalari qanday tekshiriladi?", ["Tartib bilan, birinchi moslik ishlaydi", "Tasodifiy", "Oxiridan", "Hammasi birga"], 0, "Shuning uchun ACCEPT qoidalari DROP dan oldin turishi kerak."),
      q("Zanjirning standart siyosatini DROP qilish:", ["iptables -P INPUT DROP", "iptables -A INPUT DROP", "iptables -D INPUT", "iptables -F"], 0, "-P — policy."),
      q("Allaqachon oʻrnatilgan ulanishlarga ruxsat beradigan modul:", ["conntrack (ESTABLISHED,RELATED)", "multiport", "icmp", "owner"], 0, "Javob paketlari alohida ochilmaydi."),
      q("UFW da kiruvchi trafikni standart yopish:", ["ufw default deny incoming", "ufw deny all", "ufw block in", "ufw reset"], 0, "Keyin keraklilarini allow bilan oching."),
      q("Masofaviy serverda firewall ni yoqishdan oldin:", ["SSH portiga ruxsat berish", "Serverni oʻchirish", "Parolni oʻzgartirish", "Hech narsa"], 0, "Aks holda ulanish uziladi."),
    ],
    qa: [
      qa("iptables da REJECT va DROP harakatlarining hujumchi koʻzi bilan farqi qanday?", "REJECT darhol «port yopiq» javobini qaytaradi — hujumchi xost tirik ekanini va port yopiqligini biladi. DROP hech narsa qaytarmaydi — skaner javob kutib vaqt yoʻqotadi va xost bor-yoʻqligini aniq bilolmaydi."),
      qa("INPUT, OUTPUT va FORWARD zanjirlarini tushuntiring.", "INPUT — shu kompyuterga kirayotgan paketlar; OUTPUT — undan chiqayotgan paketlar; FORWARD — kompyuter router sifatida bir tarmoqdan boshqasiga oʻtkazayotgan paketlar."),
      qa("Serverni firewall bilan yopishning xavfsiz tartibi?", "Loopback va ESTABLISHED,RELATED ga ruxsat → kerakli portlar (avval SSH) → keyin standart siyosatni DROP (yoki ufw default deny incoming) → qoidalarni saqlash; yangi sessiyada SSH ishlashini tekshirish."),
    ],
  }),

  // ── LX-40 PostgreSQL, paket yig'ish, live-build ──
  "LX-40": techLesson({
    intro: "Kalini tayyor holicha ishlatishdan tashqari, uni moslashtirish ham mumkin: oʻz paketingiz, oʻz yadrongiz, oʻz ISO obrazingiz va yuzlab mashinani markaziy boshqarish.",
    rules: [
      rule(
        "PostgreSQL va pg_hba.conf",
        "Database access",
        "Kalidagi Metasploit va OpenVAS maʼlumotni [PostgreSQL] da saqlaydi. Bazaga kim va qanday usulda ulanishi [pg_hba.conf] da: [peer] (OT foydalanuvchisi), [scram-sha-256] / md5 (parol), [trust] — parolsiz.",
        {
          formulas: [cmd("sudo systemctl start postgresql\nsudo msfdb init", "Metasploit bazasini tayyorlash"), cmd("/etc/postgresql/<versiya>/main/pg_hba.conf")],
          warn: "trust usuli tarmoqdan ulanishlarga berilsa, har kim parolsiz bazaga kiradi. Tarmoq ulanishlari uchun scram-sha-256 ishlating.",
        },
      ),
      rule(
        "Paketni manbadan qayta yigʻish",
        "Rebuilding packages",
        "Vosita kodiga oʻz yamogʻingizni (patch) qoʻshish uchun: sources.list da [deb-src] qatorini yoqish → [apt source paket] → [apt build-dep paket] → oʻzgartirish → [debuild -us -uc -b] bilan oʻz .deb paketingiz.",
        {
          formulas: [cmd("sudo apt build-dep nmap -y\napt source nmap && cd nmap-*\ndebuild -us -uc -b")],
        },
      ),
      rule(
        "Yadroni kompilyatsiya qilish",
        "Custom kernel",
        "Maxsus drayver yoki modul uchun [linux-source] paketi olinadi, [make menuconfig] bilan parametrlar tanlanadi va [make deb-pkg] yangi yadroning .deb paketlarini yasaydi.",
      ),
      rule(
        "live-build, PXE va SaltStack",
        "Custom ISO, mass deployment",
        "[live-build] bilan oʻz skriptlaringiz, VPN kalitlaringiz va tanlangan grafik muhit oldindan oʻrnatilgan shaxsiy Kali ISO yigʻiladi. Katta laboratoriyalarda Kali tarmoq orqali ([PXE] + dnsmasq) oʻrnatiladi, yuzlab mashina esa [SaltStack] (salt-master va salt-minion) bilan bitta buyruqdan boshqariladi.",
        {
          formulas: [
            cmd("git clone https://gitlab.com/kalilinux/build-scripts/live-build-config.git\ncd live-build-config && ./build.sh --variant light --verbose"),
            cmd("salt '*' cmd.run 'apt update && apt full-upgrade -y'", "barcha minionlarda bir vaqtda"),
          ],
          tip: "salt-master — butun parkni boshqaradi: uni himoyalash (kirish, kalitlar) eng muhim vazifalardan biri.",
        },
      ),
    ],
    examples: [
      group("db", "Baza", [
        wx("Metasploit «database not connected» deyapti.", "sudo systemctl start postgresql && sudo msfdb init", "Avval PostgreSQL xizmati ishlashi, keyin baza yaratilishi kerak."),
        wx("pg_hba.conf da «host all all 0.0.0.0/0 trust» bor. Muammo?", "Ha — istalgan IP dan parolsiz kirish", "trust ni scram-sha-256 ga, manzilni kerakli tarmoqqa almashtiring va xizmatni qayta yoqing."),
      ]),
      group("build", "Yigʻish", [
        wx("nmap ning manba kodini olish uchun nima kerak?", "sources.list da deb-src qatori, keyin apt source nmap", "deb-src siz apt manba paketlarini topmaydi."),
      ]),
    ],
    quiz: [
      q("Metasploit maʼlumotlarini saqlaydigan baza:", ["PostgreSQL", "MySQL", "SQLite", "MongoDB"], 0, "OpenVAS ham."),
      q("PostgreSQL ga ulanish usullari sozlanadigan fayl:", ["pg_hba.conf", "postgresql.conf", "pg_ident.conf", "sources.list"], 0, "postgresql.conf — umumiy sozlamalar."),
      q("pg_hba.conf dagi eng xavfli usul:", ["trust", "scram-sha-256", "peer", "md5"], 0, "Parolsiz."),
      q("Manba paketini yuklab olish:", ["apt source paket", "apt get-src", "dpkg -s", "apt build"], 0, "deb-src yoqilgan boʻlishi kerak."),
      q("Yigʻish uchun bogʻliqliklarni oʻrnatish:", ["apt build-dep paket", "apt install-dev", "apt depends", "make deps"], 0, "Kompilyatsiya uchun kerakli kutubxonalar."),
      q("Yadro parametrlarini tanlash menyusi:", ["make menuconfig", "make deb-pkg", "make install", "modprobe"], 0, "deb-pkg — paket yasash."),
      q("Shaxsiy Kali ISO yasash vositasi:", ["live-build", "debuild", "dd", "cryptsetup"], 0, "build.sh bilan ISO yigʻiladi."),
      q("Yuzlab mashinani markaziy boshqarish:", ["SaltStack", "cron", "dnsmasq", "debuild"], 0, "salt-master va salt-minion."),
    ],
    qa: [
      qa("pg_hba.conf dagi peer, scram-sha-256 va trust usullarining farqi?", "peer — OT foydalanuvchi nomi baza nomiga mos boʻlsa kirish (lokal); scram-sha-256 — parol bilan, xavfsiz xesh almashinuvi; trust — umuman tekshiruvsiz, faqat toʻliq ishonchli lokal holatlarda."),
      qa("Paketni manbadan qayta yigʻish bosqichlari?", "deb-src ni yoqish va apt update → apt source paket → sudo apt build-dep paket → kodga oʻzgartirish → debuild -us -uc -b → hosil boʻlgan .deb ni dpkg -i bilan oʻrnatish."),
      qa("SaltStack nima uchun kerak va undagi asosiy xavf?", "Koʻp mashinani bitta markazdan sozlash va buyruq bajarish uchun. salt-master hammasini boshqargani uchun uning buzilishi butun parkning buzilishi demak — kirish va kalitlarni qattiq himoyalash kerak."),
    ],
  }),
};
