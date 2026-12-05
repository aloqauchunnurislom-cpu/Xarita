import type { StationLesson } from "../types.ts";
import { cmd, group, q, qa, rule, tbl, techLesson, wx } from "./build.ts";

/** Line 6 — Kompyuter tarmoqlari (6-bob): LX-28 … LX-34. */
export const tarmoq: Record<string, StationLesson> = {
  // ── LX-28 OSI va TCP/IP ──
  "LX-28": techLesson({
    intro: "Tarmoq — kiberxavfsizlikning jang maydoni. Ikki kompyuter maʼlumot almashganda hamma narsa qatʼiy pogʻonalar boʻyicha boradi; muammoni topish ham shu pogʻonalardan boshlanadi.",
    rules: [
      rule(
        "OSI: 7 pogʻona",
        "Open Systems Interconnection",
        "OSI — ISO ishlab chiqqan nazariy model: diagnostika va muammoni joylashtirish uchun. Yuqoridan pastga: Ilova, Taqdimot, Sessiya, Transport, Tarmoq, Kanal, Fizik.",
        {
          table: tbl(
            ["OSI pogʻonasi", "PDU", "TCP/IP", "Misollar"],
            [
              ["7 Application", "Data", "Application", "HTTP, DNS, SSH, FTP, SMTP, DHCP"],
              ["6 Presentation", "Data", "Application", "UTF-8, JSON, siqish, TLS shifrlash"],
              ["5 Session", "Data", "Application", "sessiyani ochish va yopish: RPC, NetBIOS"],
              ["4 Transport", "Segment / Datagram", "Transport", "TCP, UDP, portlar 0–65535"],
              ["3 Network", "Packet", "Internet", "IPv4, IPv6, ICMP; qurilma — router"],
              ["2 Data Link", "Frame", "Network Access", "Ethernet, Wi-Fi, ARP, MAC; qurilma — switch"],
              ["1 Physical", "Bit", "Network Access", "kabel, optika, radiotoʻlqin"],
            ],
            1,
          ),
        },
      ),
      rule(
        "TCP/IP modeli",
        "Four layers",
        "Amaliy internet [4 pogʻonali TCP/IP] (DoD) modeli bilan ishlaydi: OSI ning 5–7 pogʻonalari bitta [Application] ga, 1–2 pogʻonalari bitta [Network Access] ga birlashgan; Transport va Internet esa alohida.",
      ),
      rule(
        "Enkapsulyatsiya",
        "Encapsulation",
        "Maʼlumot yuqoridan pastga tushayotganda har pogʻona oʻz [sarlavhasini] (header) qoʻshadi: maʼlumot → TCP sarlavhasi (segment) → IP sarlavhasi (paket) → Ethernet sarlavhasi (kadr) → bitlar. Qabul qiluvchi tomonda teskari jarayon — [dekapsulyatsiya].",
        {
          tip: "Yodlash uchun PDU tartibi pastdan: Bit → Frame → Packet → Segment → Data.",
        },
      ),
    ],
    examples: [
      group("layer", "Qaysi pogʻona?", [
        wx("Kabel uzilgan — qaysi pogʻona muammosi?", "1 — Physical", "Signal umuman bormayapti."),
        wx("IP manzil notoʻgʻri berilgan — qaysi pogʻona?", "3 — Network", "Mantiqiy manzillash va marshrutlash."),
        wx("Port 443 yopiq — qaysi pogʻona?", "4 — Transport", "Portlar transport pogʻonasida."),
        wx("Sayt sertifikati (TLS) xato — OSI boʻyicha qaysi pogʻona?", "6 — Presentation", "Shifrlash taqdimot pogʻonasida (TCP/IP da — Application)."),
      ]),
    ],
    quiz: [
      q("OSI modelida nechta pogʻona bor?", ["7", "4", "5", "6"], 0, "TCP/IP da — 4."),
      q("3-pogʻonaning PDU si:", ["Packet", "Frame", "Segment", "Bit"], 0, "Network — paket."),
      q("Switch qaysi pogʻonada ishlaydi?", ["2 — Data Link", "3 — Network", "1 — Physical", "4 — Transport"], 0, "MAC manzillar bilan."),
      q("Router qaysi pogʻonada ishlaydi?", ["3 — Network", "2 — Data Link", "7 — Application", "4 — Transport"], 0, "IP manzillar bilan."),
      q("TCP segmenti qaysi pogʻonada?", ["Transport", "Network", "Session", "Data Link"], 0, "4-pogʻona."),
      q("Har pogʻona sarlavha qoʻshib borishi:", ["Enkapsulyatsiya", "Marshrutlash", "Fragmentatsiya", "Shifrlash"], 0, "Qabul qiluvchida — dekapsulyatsiya."),
      q("HTTP qaysi pogʻona protokoli?", ["Application", "Transport", "Network", "Session"], 0, "7-pogʻona."),
      q("ARP qaysi pogʻonaga tegishli?", ["Data Link", "Application", "Transport", "Physical"], 0, "IP → MAC."),
    ],
    qa: [
      qa("OSI modelining 7 ta pogʻonasini va PDU birliklarini sanab bering.", "7 Application, 6 Presentation, 5 Session — Data; 4 Transport — Segment (UDP da Datagram); 3 Network — Packet; 2 Data Link — Frame; 1 Physical — Bit."),
      qa("OSI va TCP/IP modellarining farqi?", "OSI — 7 pogʻonali nazariy model (diagnostika uchun), TCP/IP — 4 pogʻonali amaliy model: Application (OSI 5–7), Transport, Internet, Network Access (OSI 1–2)."),
      qa("Enkapsulyatsiya nima?", "Maʼlumot yuborilayotganda har pogʻona oʻz sarlavhasini qoʻshib, uni keyingi pogʻonaga uzatishi: data → segment → packet → frame → bits."),
    ],
  }),

  // ── LX-29 IP, subnet, CIDR ──
  "LX-29": techLesson({
    intro: "IP manzilning qaysi qismi tarmoq, qaysi qismi kompyuter ekanini maska aytadi. Bu bekatda subnet hisoblashni qoʻlda bajarishni oʻrganamiz.",
    rules: [
      rule(
        "IPv4 va oktetlar",
        "32-bit addresses",
        "IPv4 — [32 bitli] son, nuqta bilan ajratilgan 4 [oktet] (har biri 8 bit, 0–255): 192.168.1.10. Bayt ichidagi bit qiymatlari chapdan: [128 64 32 16 8 4 2 1] (yigʻindisi 255).",
      ),
      rule(
        "Subnet mask va CIDR",
        "Network and host bits",
        "[/24] — chapdan 24 bit tarmoq qismi, qolgan 32 − 24 = 8 bit xost qismi. Jami manzillar = 2^(xost bitlari), foydali xostlar = 2^(xost bitlari) − 2: birinchi manzil — [Network ID], oxirgisi — [Broadcast].",
        {
          table: tbl(
            ["CIDR", "Maska", "Jami", "Xostlar"],
            [
              ["/8", "255.0.0.0", "16 777 216", "16 777 214"],
              ["/16", "255.255.0.0", "65 536", "65 534"],
              ["/24", "255.255.255.0", "256", "254"],
              ["/25", "255.255.255.128", "128", "126"],
              ["/26", "255.255.255.192", "64", "62"],
              ["/27", "255.255.255.224", "32", "30"],
              ["/28", "255.255.255.240", "16", "14"],
              ["/30", "255.255.255.252", "4", "2"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Xususiy manzillar, NAT, IPv6, MAC",
        "RFC 1918",
        "Internetda marshrutlanmaydigan [xususiy] diapazonlar: 10.0.0.0/8, 172.16.0.0/12 (172.16 – 172.31), 192.168.0.0/16; [127.0.0.1] — loopback (localhost). Router [NAT] bilan ichki manzillarni bitta ommaviy IP ga oʻgiradi.\n[IPv6] — 128 bit, oʻn oltilik yozuv: fe80::1ff:fe23:4567:890a, loopback ::1.\n[MAC] — tarmoq kartasining 48 bitli fizik manzili (00:0c:29:4f:8e:1a): dastlabki 3 bayt — ishlab chiqaruvchi (OUI), qolgani — seriya.",
      ),
    ],
    examples: [
      group("calc", "Hisoblash", [
        wx("192.168.10.0/26 uchun maska, jami va foydali xostlar", "255.255.255.192 · 64 · 62", "Xost bitlari: 32 − 26 = 6.", "2^6 = 64 ta manzil; 64 − 2 = 62 ta xost.", "Oxirgi oktet: 11000000 = 128 + 64 = 192."),
        wx("192.168.10.0/26 tarmogʻining broadcast manzili", "192.168.10.63", "Tarmoq 64 ta manzil: 0 dan 63 gacha.", "Oxirgisi — broadcast; foydali: .1 – .62."),
        wx("Ikki router oʻrtasidagi ulanish uchun eng kichik tarmoq", "/30", "4 manzil: tarmoq, 2 ta xost, broadcast."),
      ]),
      group("priv", "Qaysi manzil?", [
        wx("172.20.5.9 xususiymi?", "Ha", "172.16.0.0/12 diapazoni 172.16 dan 172.31 gacha."),
        wx("172.40.1.1 xususiymi?", "Yoʻq — ommaviy", "172.31 dan katta."),
      ]),
    ],
    quiz: [
      q("IPv4 manzil necha bit?", ["32", "64", "128", "48"], 0, "IPv6 — 128, MAC — 48."),
      q("/24 da foydali xostlar soni:", ["254", "256", "255", "252"], 0, "2^8 − 2."),
      q("/27 maskasi:", ["255.255.255.224", "255.255.255.192", "255.255.255.240", "255.255.255.128"], 0, "11100000 = 224."),
      q("/28 da foydali xostlar:", ["14", "16", "30", "6"], 0, "2^4 − 2."),
      q("Xususiy diapazon emas:", ["172.32.0.0", "10.0.0.0", "192.168.0.0", "172.16.0.0"], 0, "172.16 – 172.31 xususiy."),
      q("Loopback manzili:", ["127.0.0.1", "0.0.0.0", "192.168.0.1", "255.255.255.255"], 0, "localhost."),
      q("Nima uchun foydali xostlar 2^n − 2?", ["Network ID va Broadcast band", "Router va switch uchun", "DNS uchun", "Loopback uchun"], 0, "Birinchi va oxirgi manzil."),
      q("MAC manzilning dastlabki 3 bayti:", ["Ishlab chiqaruvchi (OUI)", "Seriya raqami", "Tarmoq ID", "Port"], 0, "Masalan, VMware."),
    ],
    qa: [
      qa("192.168.10.0/26 tarmogʻi uchun subnet maska, umumiy IP soni va foydali xostlar sonini hisoblang.", "Maska 255.255.255.192; jami 2^6 = 64; foydali xostlar 62 (192.168.10.1 – .62), broadcast .63.", "Xost bitlari 32 − 26 = 6."),
      qa("NAT nima uchun kerak?", "Ichki xususiy IP lar internetda marshrutlanmaydi; router NAT bilan ularni provayder bergan bitta ommaviy IP ga oʻgiradi. Bu IPv4 manzillarini tejaydi va ichki tarmoqni tashqaridan bevosita koʻrinmas qiladi."),
      qa("/30 tarmoq qayerda ishlatiladi va nima uchun?", "Ikki router oʻrtasidagi nuqta-nuqta ulanishda: 4 manzildan faqat 2 tasi xostga kerak — manzil isrof boʻlmaydi."),
    ],
  }),

  // ── LX-30 Interfeyslar, marshrut, DHCP, ARP ──
  "LX-30": techLesson({
    intro: "Endi nazariyani terminalga koʻchiramiz: interfeyslar, IP berish, marshrut jadvali va qoʻshni qurilmalar.",
    rules: [
      rule(
        "ip: interfeyslar va manzillar",
        "iproute2",
        "Zamonaviy Linuxda tarmoqni [ip] buyrugʻi boshqaradi (eski ifconfig oʻrniga). Interfeyslar: lo — loopback, eth0 / ens33 — kabel, wlan0 — Wi-Fi.",
        {
          formulas: [
            cmd("ip -br addr show", "qisqa koʻrinish: interfeys, holat, IP"),
            cmd("sudo ip addr add 192.168.1.200/24 dev eth0", "qoʻlda (statik) IP qoʻshish"),
            cmd("sudo ip link set eth0 up", "interfeysni yoqish (down — oʻchirish)"),
          ],
          tip: "ip bilan qoʻshilgan manzil qayta yonishda yoʻqoladi. Doimiy sozlama — NetworkManager (nmcli) yoki tizim tarmoq fayllari orqali.",
        },
      ),
      rule(
        "Marshrutlash va shlyuz",
        "Routing table",
        "[ip route] marshrut jadvalini koʻrsatadi. [default via] — standart shlyuz (gateway): boshqa tarmoqlarga ketadigan hamma paket shu routerga yuboriladi.",
        {
          formulas: [cmd("ip route show", "default via 192.168.1.1 dev eth0 …\n192.168.1.0/24 dev eth0 … src 192.168.1.105")],
        },
      ),
      rule(
        "DHCP va ARP",
        "DORA, address resolution",
        "IP ikki yoʻl bilan olinadi: qoʻlda (statik) yoki [DHCP] dan avtomatik — 4 bosqich [DORA]: Discover → Offer → Request → Acknowledge.\nLokal tarmoqda IP maʼlum, lekin kadr yuborish uchun [MAC] kerak. [ARP] hammaga soʻraydi: «Who has 192.168.1.1? Tell 192.168.1.10» va javobni ARP keshida saqlaydi ([ip neigh]).",
        {
          formulas: [cmd("ip neigh show", "192.168.1.1 dev eth0 lladdr c8:3a:35:12:4b:01 REACHABLE")],
          warn: "ARP javoblari tekshirilmaydi — lokal tarmoqda soxta ARP javoblari bilan trafikni oʻzidan oʻtkazish hujumi (ARP spoofing, MITM) shunga asoslanadi. Belgisi: ARP jadvalida ikki xil IP bitta MAC ga ega boʻlib qolishi, ayniqsa shlyuz MAC i birdan oʻzgarishi.",
        },
      ),
      rule(
        "MAC manzilni oʻzgartirish",
        "macchanger",
        "[macchanger] tarmoq kartasining MAC manzilini vaqtincha oʻzgartiradi — masalan, ommaviy Wi-Fi da qurilmani kuzatilishdan himoyalash uchun. Interfeys avval oʻchiriladi.",
        {
          formulas: [cmd("sudo ip link set eth0 down\nsudo macchanger -r eth0\nsudo ip link set eth0 up", "-r tasodifiy MAC; -p asl manzilni qaytaradi")],
        },
      ),
    ],
    examples: [
      group("diag", "Diagnostika", [
        wx("Kompyuter IP oldi, lekin internet yoʻq. Birinchi nimani tekshirasiz?", "ip route show — default via bormi", "Shlyuz yoʻq boʻlsa, tashqi tarmoqqa yoʻl yoʻq.", "Keyin ping 192.168.1.1 (shlyuz) va ping 8.8.8.8."),
        wx("Shlyuzning MAC manzilini bilish", "ip neigh show 192.168.1.1", "Uni yozib qoʻying: keyinchalik oʻzgarsa — ARP spoofing belgisi boʻlishi mumkin."),
      ]),
      group("detect", "ARP spoofing ni aniqlash", [
        wx("ARP jadvalida bitta MAC bir nechta IP da koʻrinadimi?", "ip neigh | awk '{print $5}' | sort | uniq -d", "5-ustun — MAC.", "uniq -d faqat takrorlanganlarini chiqaradi: natija boʻsh boʻlmasa — tekshiring."),
      ]),
    ],
    quiz: [
      q("Barcha interfeyslar va IP larini qisqa koʻrsatadi:", ["ip -br addr show", "ip route", "ip neigh", "ss -t"], 0, "-br — brief."),
      q("Standart shlyuzni koʻrish:", ["ip route show", "ip link", "arp -s", "ip addr"], 0, "default via …"),
      q("DHCP ning 4 bosqichi:", ["Discover, Offer, Request, Acknowledge", "Send, Receive, Ack, Done", "SYN, SYN-ACK, ACK, FIN", "Query, Answer, Cache, TTL"], 0, "DORA."),
      q("IP manzil boʻyicha MAC manzilni topadigan protokol:", ["ARP", "DNS", "DHCP", "ICMP"], 0, "Address Resolution Protocol."),
      q("ARP keshini koʻrsatadi:", ["ip neigh show", "ip route show", "ip link show", "dig"], 0, "Eski usul: arp -a."),
      q("Interfeysni oʻchirish:", ["ip link set eth0 down", "ip addr del eth0", "ifdown -r", "ip neigh flush"], 0, "up — yoqish."),
      q("macchanger -r nima qiladi?", ["Tasodifiy MAC beradi", "Asl MAC ni tiklaydi", "IP ni oʻzgartiradi", "ARP ni tozalaydi"], 0, "-p — asl manzil."),
      q("ARP spoofing belgisi:", ["Bitta MAC bir nechta IP da", "Ping sekin", "DNS javob bermaydi", "IP yoʻq"], 0, "Ayniqsa shlyuz MAC i oʻzgarsa."),
    ],
    qa: [
      qa("DHCP ning DORA jarayonini tushuntiring.", "Discover — mijoz tarmoqqa DHCP serverni qidirib xabar tarqatadi; Offer — server IP taklif qiladi; Request — mijoz shu IP ni soʻraydi; Acknowledge — server tasdiqlaydi va IP ijaraga beriladi."),
      qa("ARP nima uchun kerak va u qanday zaiflikka ega?", "Lokal tarmoqda kadr yuborish uchun IP ga mos MAC ni topadi. ARP javoblari autentifikatsiyasiz — soxta javob bilan kesh zaharlanishi (ARP spoofing) mumkin; himoya: statik ARP yozuvlari muhim qurilmalar uchun, switchda Dynamic ARP Inspection, monitoring."),
      qa("ip addr add bilan berilgan IP qayta yonishdan keyin nima boʻladi?", "Yoʻqoladi — bu vaqtinchalik sozlama. Doimiy IP uchun nmcli yoki tizim tarmoq sozlamalari ishlatiladi."),
    ],
  }),

  // ── LX-31 TCP, UDP, portlar ──
  "LX-31": techLesson({
    intro: "Transport pogʻonasida ikki protokol ishlaydi: ishonchli TCP va tezkor UDP. Bitta serverda veb, SSH va pochta birga ishlashini esa portlar taʼminlaydi.",
    rules: [
      rule(
        "TCP va Three-Way Handshake",
        "Connection-oriented",
        "[TCP] — ulanishga asoslangan, ishonchli: har paket yetib borgani tekshiriladi, yoʻqolsa qayta yuboriladi. Maʼlumotdan oldin uch bosqichli qoʻl siqishish: [SYN] → [SYN-ACK] → [ACK], keyin holat ESTABLISHED.",
      ),
      rule(
        "UDP",
        "Connectionless",
        "[UDP] ulanish oʻrnatmaydi va tasdiq kutmaydi — tez, lekin yetkazishga kafolat yoʻq. DNS soʻrovlari, jonli video/ovoz, DHCP, onlayn oʻyinlar uchun.",
      ),
      rule(
        "Portlar",
        "0–65535",
        "Port dasturni ajratadi. [0–1023] — tizim (well-known), [1024–49151] — roʻyxatdan oʻtgan, [49152–65535] — dinamik (vaqtinchalik).",
        {
          table: tbl(
            ["Port", "Xizmat", "Izoh"],
            [
              ["20/21 TCP", "FTP", "shifrsiz; anonim kirish tekshiriladi"],
              ["22 TCP", "SSH, SCP, SFTP", "shifrlangan boshqaruv"],
              ["23 TCP", "Telnet", "eskirgan, shifrsiz — oʻchirib qoʻying"],
              ["25 TCP", "SMTP", "pochta yuborish"],
              ["53 UDP/TCP", "DNS", "TCP 53 — zona uzatish va katta javoblar"],
              ["67/68 UDP", "DHCP", "avtomatik IP"],
              ["80 / 443 TCP", "HTTP / HTTPS", "veb; 443 — TLS"],
              ["110 / 143 TCP", "POP3 / IMAP", "pochta qabul qilish"],
              ["123 UDP", "NTP", "vaqt sinxronizatsiyasi"],
              ["139, 445 TCP", "NetBIOS, SMB", "Windows fayl ulashish"],
              ["161 UDP", "SNMP", "qurilma monitoringi"],
              ["389 / 636 TCP", "LDAP / LDAPS", "katalog xizmati"],
              ["3306 / 5432 TCP", "MySQL / PostgreSQL", "maʼlumotlar bazalari"],
              ["3389 TCP", "RDP", "Windows masofaviy ish stoli"],
              ["8080 / 8443 TCP", "HTTP-Alt", "qoʻshimcha veb, proksi, boshqaruv panellari"],
            ],
            0,
          ),
          tip: "Himoya qoidasi: tashqariga faqat kerakli portlar ochiq boʻlsin. Baza (3306, 5432) va boshqaruv portlari internetga ochiq boʻlmasligi kerak.",
        },
      ),
    ],
    examples: [
      group("proto", "TCP yoki UDP?", [
        wx("Fayl yuklab olish — TCP mi, UDP mi?", "TCP", "Bitta bayt yoʻqolsa ham fayl buziladi — ishonchlilik kerak."),
        wx("Video qoʻngʻiroq — qaysi biri mos?", "UDP", "Kechikkan kadrni qayta yuborishdan koʻra tashlab ketish yaxshi."),
      ]),
      group("port", "Port boʻyicha", [
        wx("Serverda 23-port ochiq. Nima qilasiz?", "Telnet ni oʻchirib, SSH (22) ishlatish", "Telnet parolni ochiq matnda uzatadi."),
        wx("Oʻz serveringizda qaysi portlar tinglanayotganini koʻrish", "sudo ss -tulnp", "Keyingi bekatlarda batafsil (LX-33)."),
      ]),
    ],
    quiz: [
      q("TCP Three-Way Handshake tartibi:", ["SYN → SYN-ACK → ACK", "ACK → SYN → FIN", "SYN → ACK → SYN-ACK", "HELLO → OK → DATA"], 0, "Keyin ESTABLISHED."),
      q("Ulanishsiz, tasdiqsiz protokol:", ["UDP", "TCP", "SSH", "HTTP"], 0, "Tez, lekin kafolatsiz."),
      q("SSH porti:", ["22", "21", "23", "443"], 0, "21 — FTP, 23 — Telnet."),
      q("HTTPS porti:", ["443", "80", "8080", "8443"], 0, "80 — HTTP."),
      q("DNS odatda qaysi protokol va port?", ["UDP 53", "TCP 80", "UDP 67", "TCP 25"], 0, "Katta javob va zona uzatishda TCP 53."),
      q("Windows fayl ulashish (SMB) porti:", ["445", "3389", "139 faqat", "161"], 0, "3389 — RDP."),
      q("Tizim (well-known) portlari diapazoni:", ["0–1023", "1024–49151", "49152–65535", "0–65535"], 0, "Ularni ochish uchun root kerak."),
      q("PostgreSQL porti:", ["5432", "3306", "1433", "6379"], 0, "3306 — MySQL, 1433 — MSSQL."),
    ],
    qa: [
      qa("TCP Three-Way Handshake jarayoni qanday kechadi va UDP dan nimasi bilan farq qiladi?", "Mijoz SYN yuboradi, port ochiq boʻlsa server SYN-ACK qaytaradi, mijoz ACK bilan tasdiqlaydi — ulanish oʻrnatiladi. TCP har paketni nazorat qiladi va yoʻqolganini qayta yuboradi; UDP ulanish oʻrnatmaydi, tasdiq kutmaydi — tezroq, lekin kafolatsiz."),
      qa("Nima uchun Telnet va FTP xavfli hisoblanadi?", "Ular maʼlumotni, jumladan login va parolni shifrlamasdan uzatadi — tarmoqdagi trafikni tinglagan har kim ularni koʻradi. Oʻrniga SSH va SFTP ishlatiladi."),
      qa("Port diapazonlarini ayting.", "0–1023 — tizim (well-known), 1024–49151 — roʻyxatdan oʻtgan, 49152–65535 — dinamik / vaqtinchalik (mijoz tomonida)."),
    ],
  }),

  // ── LX-32 DNS ──
  "LX-32": techLesson({
    intro: "Odamlar nomlarni eslaydi, routerlar faqat IP ni tushunadi. Ularni DNS bogʻlaydi. Bu bekatda nom qanday IP ga aylanishini va DNS ni qanday tekshirishni oʻrganamiz.",
    rules: [
      rule(
        "Name Resolution: 7 bosqich",
        "How a name becomes an IP",
        "1) Brauzer va OT keshi. 2) [/etc/hosts] — yozuv bor boʻlsa, DNS ga soʻrov ham ketmaydi! 3) [/etc/resolv.conf] dagi rekursiv resolver (provayder, 8.8.8.8, 1.1.1.1). 4) Resolver ildiz serverdan («.») soʻraydi. 5) Ildiz — TLD server (.com, .uz) manzilini beradi. 6) TLD — domenning vakolatli (authoritative) NS serverini koʻrsatadi. 7) Vakolatli server IP ni qaytaradi, resolver uni mijozga yetkazadi va keshlaydi.",
        {
          warn: "/etc/hosts ga yozilgan soxta yozuv saytni boshqa IP ga burib yuboradi — zararli dasturlar shundan foydalanadi. Audit paytida bu faylni tekshiring.",
        },
      ),
      rule(
        "DNS yozuvlari",
        "Record types",
        "Domen zonasida turli yozuvlar bor.",
        {
          table: tbl(
            ["Yozuv", "Vazifasi"],
            [
              ["A", "domen → IPv4"],
              ["AAAA", "domen → IPv6"],
              ["CNAME", "taxallus: www.site.uz → site.uz"],
              ["MX", "domen pochtasini qaysi server qabul qiladi (ustuvorlik bilan)"],
              ["NS", "zonaning vakolatli DNS serverlari"],
              ["TXT", "erkin matn: SPF, DKIM, DMARC, egalik tasdigʻi"],
              ["PTR", "teskari: IP → nom"],
              ["SOA", "zona maʼlumoti: asosiy server, maʼmur, seriya, vaqtlar"],
            ],
            0,
          ),
        },
      ),
      rule(
        "dig bilan tekshirish va AXFR",
        "Zone transfer",
        "[dig] DNS soʻrovlarini yuboradi va javobni toʻliq koʻrsatadi.\n[Zone Transfer (AXFR)] — asosiy DNS server zonani zaxira (ikkilamchi) serverlarga koʻchiradi. Agar maʼmur AXFR ni faqat ikkilamchi serverlarga [cheklamagan] boʻlsa, har kim zonadagi barcha nomlarni — ichki xizmatlar nomlarini ham — olib ketadi. Shu sababli oʻz DNS serveringizda AXFR cheklanganini tekshirish muhim.",
        {
          formulas: [
            cmd("dig example.com A +short"),
            cmd("dig example.com MX +noall +answer"),
            cmd("dig axfr @ns1.sizning-domen.uz sizning-domen.uz", "oʻz serveringiz tekshiruvi: «Transfer failed» — toʻgʻri sozlangan"),
          ],
          tip: "BIND da himoya: allow-transfer { ikkilamchi_server_IP; }; — faqat zaxira serverga ruxsat.",
        },
      ),
    ],
    examples: [
      group("dig", "dig amaliyoti", [
        wx("Domenning pochta serverlari", "dig domen.uz MX +short", "Natija: ustuvorlik raqami va server nomi."),
        wx("Domen SPF qoidasi bormi?", "dig domen.uz TXT +short", "«v=spf1 …» satri pochta soxtalashtirilishiga qarshi."),
        wx("8.8.8.8 qaysi nomga tegishli?", "dig -x 8.8.8.8 +short", "-x — teskari (PTR) soʻrov: dns.google."),
      ]),
      group("hosts", "Lokal hal qilish", [
        wx("/etc/hosts ga «127.0.0.1 test.local» qoʻshildi. ping test.local qayerga boradi?", "127.0.0.1 ga", "hosts DNS dan oldin tekshiriladi."),
      ]),
    ],
    quiz: [
      q("DNS dan oldin tekshiriladigan lokal fayl:", ["/etc/hosts", "/etc/resolv.conf", "/etc/dns", "/etc/hostname"], 0, "Yozuv boʻlsa, soʻrov ketmaydi."),
      q("Resolver manzili yoziladigan fayl:", ["/etc/resolv.conf", "/etc/hosts", "/etc/nsswitch", "/etc/network"], 0, "nameserver 1.1.1.1."),
      q("Domen → IPv6:", ["AAAA", "A", "PTR", "CNAME"], 0, "A — IPv4."),
      q("Pochta serverini koʻrsatadigan yozuv:", ["MX", "NS", "TXT", "SOA"], 0, "Mail Exchange."),
      q("SPF va DKIM qaysi yozuvda?", ["TXT", "MX", "A", "PTR"], 0, "Pochta xavfsizligi."),
      q("IP boʻyicha nomni topish (teskari):", ["PTR", "CNAME", "NS", "AAAA"], 0, "dig -x."),
      q("Zona uzatish soʻrovi turi:", ["AXFR", "MX", "ANY", "SOA"], 0, "TCP 53 orqali."),
      q("AXFR ni toʻgʻri sozlash:", ["Faqat ikkilamchi serverlarga ruxsat", "Hammaga ochiq", "UDP ga oʻtkazish", "TTL ni oshirish"], 0, "allow-transfer."),
    ],
    qa: [
      qa("DNS Name Resolution jarayonining 7 bosqichi qanday? /etc/hosts fayli qachon tekshiriladi?", "1) kesh, 2) /etc/hosts, 3) resolv.conf dagi resolver, 4) ildiz server, 5) TLD server, 6) vakolatli NS, 7) javob mijozga. /etc/hosts DNS serverga soʻrov yuborilishidan OLDIN tekshiriladi — yozuv boʻlsa, soʻrov umuman ketmaydi."),
      qa("Zone Transfer notoʻgʻri sozlansa nima xavf bor va qanday himoyalanadi?", "Har kim zonadagi barcha nomlarni, jumladan ichki xizmatlar (vpn, dev-db) nomlari va IP larini oladi — hujumchiga tayyor xarita. Himoya: AXFR ni faqat ikkilamchi DNS server IP lariga ruxsat berish (allow-transfer)."),
      qa("CNAME va A yozuvining farqi?", "A nomni bevosita IPv4 ga bogʻlaydi; CNAME nomni boshqa NOMga yoʻnaltiradi (taxallus), IP esa oʻsha nomning A yozuvidan olinadi."),
    ],
  }),

  // ── LX-33 Diagnostika ──
  "LX-33": techLesson({
    intro: "Aloqa bormi, paket qayerda yoʻqolyapti, serverimda qaysi port ochiq, kabeldan nima oʻtyapti — bu bekat tarmoq diagnostikasining asosiy vositalari haqida. Skanerlash faqat oʻz laboratoriyangizda yoki yozma ruxsat bilan.",
    rules: [
      rule(
        "ping va traceroute",
        "Reachability",
        "[ping] ICMP Echo bilan nishon tirikligini, borib-kelish vaqtini (RTT) va TTL ni koʻrsatadi; [-c 4] — 4 ta paket. [traceroute] (yoki tracepath) paket yoʻlidagi har bir routerni (hop) koʻrsatadi.",
        {
          formulas: [cmd("ping -c 4 8.8.8.8"), cmd("traceroute google.com")],
          tip: "ping javob bermasa, bu har doim ham xost oʻchiq degani emas — firewall ICMP ni bloklagan boʻlishi mumkin.",
        },
      ),
      rule(
        "ss: oʻz kompyuterimdagi portlar",
        "Socket statistics",
        "[ss -tulnp] — tinglanayotgan (-l) TCP (-t) va UDP (-u) portlar, raqamda (-n), jarayon nomi bilan (-p). Himoyachining birinchi savoli: «menda nima ochiq va nega?»",
        {
          formulas: [cmd("sudo ss -tulnp", "0.0.0.0:22 — barcha interfeyslarda, 127.0.0.1:5432 — faqat lokal")],
          warn: "127.0.0.1 da tinglash — faqat shu kompyuterdan; 0.0.0.0 yoki ::  — tarmoqdan ham. Baza 0.0.0.0 da tinglayotgan boʻlsa, sozlamani tekshiring.",
        },
      ),
      rule(
        "nmap va netdiscover",
        "Network mapping",
        "[netdiscover] lokal tarmoqdagi tirik qurilmalarni ARP orqali topadi. [nmap] — tarmoq xaritachisi: -sn (faqat tirik xostlar), -sV (xizmat versiyalari), -O (OT), -p- (barcha portlar). Maʼmur uni oʻz serverini tashqaridan qanday koʻrinishini tekshirish uchun ishlatadi.",
        {
          formulas: [cmd("sudo netdiscover -i eth0 -r 192.168.56.0/24", "laboratoriya tarmogʻidagi qurilmalar"), cmd("nmap -sV 192.168.56.101", "oʻz lab mashinangizdagi xizmat versiyalari")],
          warn: "Begona tarmoq yoki serverni ruxsatsiz skanerlash qonunbuzarlik hisoblanadi.",
        },
      ),
      rule(
        "tcpdump",
        "Packet capture",
        "[tcpdump] interfeysdan oʻtayotgan paketlarni tutadi: -i interfeys, -n nomlarsiz, -w faylga (Wireshark da ochish uchun .pcap), -r fayldan oʻqish. Filtrlar: tcp port 80, host 10.0.0.5.",
        {
          formulas: [cmd("sudo tcpdump -i eth0 -n tcp port 80 -w http.pcap")],
          tip: "HTTP (80) trafikida login va parollar ochiq koʻrinadi — HTTPS nima uchun shart ekanini oʻz laboratoriyangizda shu bilan koʻrish mumkin.",
        },
      ),
    ],
    examples: [
      group("fix", "Muammoni topish", [
        wx("Saytga kirib boʻlmayapti. Tartib bilan nimalarni tekshirasiz?", "ping shlyuz → ping 8.8.8.8 → dig sayt → curl -I sayt", "Shlyuz javob bermasa — lokal tarmoq.", "8.8.8.8 ishlab, dig ishlamasa — DNS.", "dig ishlab, curl ishlamasa — veb-server yoki port."),
        wx("Serverda kutilmagan port ochiqmi?", "sudo ss -tulnp", "Har bir qatorni jarayon nomi bilan solishtiring; keraksiz xizmatni oʻchiring (LX-35)."),
      ]),
      group("cap", "Trafik", [
        wx("Oʻz serveringizga DNS soʻrovlarini tutib koʻrish", "sudo tcpdump -i eth0 -n udp port 53", "Har bir soʻrov va javob satri chiqadi."),
      ]),
    ],
    quiz: [
      q("ping qaysi protokoldan foydalanadi?", ["ICMP", "TCP", "UDP", "ARP"], 0, "Echo Request / Reply."),
      q("Paket yoʻlidagi routerlarni koʻrsatadi:", ["traceroute", "ping", "ss", "dig"], 0, "Har bir hop."),
      q("Oʻz kompyuteringizda tinglanayotgan portlar:", ["ss -tulnp", "nmap -sn", "ping -p", "ip route"], 0, "netstat ham."),
      q("ss natijasida 127.0.0.1:5432:", ["Faqat lokal ulanish mumkin", "Hammaga ochiq", "Port yopiq", "IPv6"], 0, "0.0.0.0 — barcha interfeyslar."),
      q("nmap da xizmat versiyalarini aniqlash:", ["-sV", "-sn", "-O", "-p-"], 0, "-O — OT."),
      q("nmap -sn nima qiladi?", ["Faqat tirik xostlarni topadi", "Barcha portlarni", "Versiyalarni", "OT ni"], 0, "Port skanersiz."),
      q("tcpdump natijasini faylga yozish:", ["-w", "-r", "-n", "-i"], 0, "-r — fayldan oʻqish."),
      q("Ruxsatsiz begona serverni skanerlash:", ["Qonunbuzarlik", "Har doim ruxsat", "Faqat tunda mumkin", "Faqat UDP mumkin"], 0, "Faqat lab yoki yozma ruxsat."),
    ],
    qa: [
      qa("ss -tulnp ning har bir harfi nimani bildiradi?", "t — TCP, u — UDP, l — faqat tinglanayotgan (listening) soketlar, n — nomlar oʻrniga raqamlar, p — qaysi jarayon (PID va nom)."),
      qa("Ping javob bermasa, xost oʻchiq deb aytish mumkinmi?", "Yoʻq. Firewall ICMP ni bloklagan boʻlishi mumkin; xost tirikligini boshqa yoʻllar bilan ham tekshirish kerak (masalan, ochiq bitta TCP portga ulanish)."),
      qa("Saytga ulanish muammosini qaysi tartibda tekshirasiz?", "Lokal tarmoq (shlyuzga ping), internet (8.8.8.8 ga ping), DNS (dig), keyin veb-server va port (curl -I)."),
    ],
  }),

  // ── LX-34 HTTP ──
  "LX-34": techLesson({
    intro: "Veb-ilovalar — eng koʻp hujum qilinadigan nishon. HTTP qanday ishlashini bilish ham dasturchiga, ham himoyachiga kerak: URL, metodlar, status kodlar va sarlavhalar.",
    rules: [
      rule(
        "URL qismlari",
        "Uniform Resource Locator",
        "https://admin@sub.example.com:8443/panel/users.php?role=auditor&id=42#tab — [sxema] (https), foydalanuvchi maʼlumoti (admin@), [xost] (sub.example.com — FQDN), [port] (8443; standart 80/443 yozilmaydi), [yoʻl] (/panel/users.php), [soʻrov qatori] (? dan keyin kalit=qiymat, & bilan), [fragment] (# — serverga yuborilmaydi).",
      ),
      rule(
        "Metodlar va status kodlar",
        "Methods, status codes",
        "Soʻrov: metod + sarlavhalar + (ixtiyoriy) tana. Javob: 3 xonali status kod + sarlavhalar + tana.",
        {
          table: tbl(
            ["Element", "Maʼnosi"],
            [
              ["GET", "maʼlumot olish; parametrlar URL da ochiq"],
              ["POST", "forma, login, fayl yuborish; maʼlumot tanada"],
              ["HEAD", "faqat sarlavhalar, tanasiz"],
              ["PUT / PATCH / DELETE", "almashtirish / qisman yangilash / oʻchirish"],
              ["OPTIONS", "qaysi metodlarga ruxsat bor"],
              ["2xx", "200 OK, 201 Created"],
              ["3xx", "301 doimiy koʻchirildi, 302 vaqtincha yoʻnaltirish"],
              ["4xx", "400 notoʻgʻri soʻrov, 401 autentifikatsiya kerak, 403 taqiqlangan, 404 topilmadi, 405 metod mumkin emas"],
              ["5xx", "500 server ichki xatosi, 502 Bad Gateway, 503 xizmat mavjud emas"],
            ],
            0,
          ),
        },
      ),
      rule(
        "Sarlavhalar va xavfsizlik sarlavhalari",
        "Headers",
        "Soʻrovda: [Host], User-Agent, Cookie, Authorization, Referer. Javobda: [Server] (versiyani oshkor qiladi!), Set-Cookie, Content-Type.\nXavfsizlik sarlavhalari: [Content-Security-Policy] — skriptlar qayerdan yuklanishini cheklaydi (XSS ga qarshi); [Strict-Transport-Security] (HSTS) — faqat HTTPS; X-Frame-Options — clickjacking ga qarshi; Referrer-Policy.",
        {
          tip: "Server sarlavhasidagi aniq versiyani yashirish (Apache: ServerTokens Prod) hujumchiga keraksiz maʼlumot bermaydi.",
        },
      ),
      rule(
        "curl va wget",
        "Command-line HTTP",
        "[curl -I] faqat sarlavhalarni oladi, [-v] butun muloqotni koʻrsatadi, [-X POST -H … -d …] soʻrov yuboradi. [wget -O nom url] faylni yuklab oladi.",
        {
          formulas: [
            cmd("curl -I https://example.com", "status kod va sarlavhalar"),
            cmd("curl -X POST https://lab.local/api/login \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"username\":\"test\",\"password\":\"test\"}'"),
            cmd("wget -O words.txt https://lab.local/files/words.txt"),
          ],
          tip: "Gobuster kabi vositalar serverdagi yashirin kataloglarni lugʻat bilan qidiradi; himoyachi uchun xulosa: zaxira fayllar (.bak) va boshqaruv panellari veb katalogda qolib ketmasin.",
        },
      ),
    ],
    examples: [
      group("status", "Status kodni oʻqish", [
        wx("/admin 403 qaytardi. Nima maʼno?", "Sahifa bor, lekin kirish taqiqlangan", "404 dan farqi: resurs mavjud."),
        wx("Login sahifasiga 302 bilan yoʻnaltirildingiz.", "Vaqtinchalik yoʻnaltirish — odatda avtorizatsiya kerak", "Location sarlavhasida yangi manzil."),
        wx("Forma yuborilganda 500 chiqdi.", "Server ichki xatosi", "Server kodi yoki baza xatosi — jurnallarda (error.log) sababini qidiring; xato matni foydalanuvchiga koʻrsatilmasligi kerak."),
      ]),
      group("hdr", "Sarlavhalar", [
        wx("Oʻz saytingizda HSTS va CSP bormi?", "curl -sI https://sayt.uz | grep -iE 'strict-transport|content-security'", "-s — jim, -I — sarlavhalar, grep -i — harf farqisiz."),
      ]),
    ],
    quiz: [
      q("URL dagi # dan keyingi qism:", ["Serverga yuborilmaydi", "Soʻrov parametri", "Port", "Yoʻl"], 0, "Fragment — faqat brauzerda."),
      q("Login va parolni tanada yuboradigan metod:", ["POST", "GET", "HEAD", "OPTIONS"], 0, "GET da parametrlar URL da ochiq."),
      q("Faqat sarlavhalarni oladigan metod:", ["HEAD", "GET", "PUT", "PATCH"], 0, "curl -I."),
      q("403 kodi:", ["Taqiqlangan — resurs bor, ruxsat yoʻq", "Topilmadi", "Server xatosi", "Yoʻnaltirish"], 0, "404 — topilmadi."),
      q("401 kodi:", ["Autentifikatsiya talab qilinadi", "Taqiqlangan", "Notoʻgʻri soʻrov", "Muvaffaqiyat"], 0, "Unauthorized."),
      q("Brauzerni faqat HTTPS ga majburlaydigan sarlavha:", ["Strict-Transport-Security", "Content-Type", "Server", "Referer"], 0, "HSTS."),
      q("XSS ga qarshi skript manbalarini cheklaydi:", ["Content-Security-Policy", "X-Powered-By", "Cookie", "Host"], 0, "CSP."),
      q("curl bilan faqat javob sarlavhalarini olish:", ["curl -I", "curl -O", "curl -d", "curl -L"], 0, "--head."),
    ],
    qa: [
      qa("HTTP 302, 401, 403, 404 va 500 status kodlari nimani anglatadi?", "302 — vaqtincha boshqa manzilga yoʻnaltirish; 401 — autentifikatsiya kerak; 403 — resurs bor, lekin kirish taqiqlangan; 404 — topilmadi; 500 — server ichki xatosi."),
      qa("GET va POST ning xavfsizlik nuqtai nazaridan farqi?", "GET parametrlari URL da — brauzer tarixi, server jurnallari va Referer da qoladi; maxfiy maʼlumot (parol) POST tanasida va faqat HTTPS orqali yuborilishi kerak."),
      qa("Server sarlavhasidagi versiya nima uchun xavfli?", "Aniq dastur versiyasi maʼlum zaifliklarni qidirishni osonlashtiradi; versiyani yashirish va dasturni yangilab turish kerak."),
    ],
  }),
};
