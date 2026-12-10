// Kibertəhlükəsizlik Akademiyası — Modul 5-8 (20 Tam Dərs, 3 Mərhələli Struktur)
window.ACADEMY_MODULES_PART2 = [
    {
        id: "mod_5",
        number: 5,
        icon: "📡",
        title: "Wi-Fi və Simsiz Şəbəkə Hücumları",
        subtitle: "WEP/WPA2/WPA3 fərqləri, Evil Twin, MITM, ARP Spoofing və ictimai Wi-Fi müdafiəsi",
        level: "Orta",
        lessons: [
            {
                id: "m5_l1",
                title: "WEP, WPA2 və WPA3 Simsiz Şifrələmə Standartlarının Fərqləri",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "Simsiz şəbəkələrdə məlumat paketləri kabel əvəzinə radio dalğaları ilə havada yayıldığı üçün fiziki əhatə dairəsində olan istənilən cihaz bu siqnalları tuta bilər. Buna görə Wi-Fi təhlükəsizliyinin təməli güclü radio-kanal şifrələmə standartına əsaslanır.",
                    "İlk standart olan **WEP** (Wired Equivalent Privacy) zəif RC4 axın şifrəsindən və qısa 24-bitlik Başlanğıc Vektorundan (IV) istifadə etdiyi üçün qısa müddətdə təkrarlanan açar zəifliyindən dolayı tamamilə yararsız hala düşdü. Onu əvəz edən **WPA2** isə güclü **AES-CCMP** blok şifrələməsi gətirdi, lakin ev şəbəkələrində işlədilən WPA2-PSK (Pre-Shared Key) rejimində 4-mərhələli əl sıxışma (4-Way Handshake) tutularaq zəif Wi-Fi şifrələrinə qarşı oflayn lüğət sınağı aparılması riski qalırdı.",
                    "Müasir **WPA3** standartı bu boşluğu **SAE** (Simultaneous Authentication of Equals — Dragonfly əl sıxışması) ilə bağlayır: oflayn şifrə təxminini bloklayır, **İrəli Məxfilik** (Forward Secrecy) təmin edir və İdarəetmə Çərçivələrinin Qorunmasını (**PMF / 802.11w**) məcburi edir."
                ],
                realCase: "Praktiki Nümunə: Köhnə barkod skanerləri üçün ofis routerində WEP rejimi açıq saxlanıldığı üçün bütün daxili şəbəkə risk altında qalmışdı; İT komandası köhnə avadanlıqları ayrı təcrid olunmuş VLAN-a keçirib əsas şəbəkəni WPA3-Personal/Enterprise standartına yüksəltdi.",
                importantNote: "Router tənzimləmələrində WEP və köhnə WPA-TKIP rejimini həmişə bağlı saxlayın; cihazlarınız dəstəkləyirsə WPA3 (və ya WPA2/WPA3-AES qarışıq rejimi) və WPS-in deaktiv edilməsi ən doğru seçimdir.",
                lab: {
                    title: "Simsiz Giriş Nöqtəsinin (Access Point) Təhlükəsizlik Auditi",
                    prompt: "Ofis Wi-Fi routerinin cari simsiz tənzimləmə çıxışını nəzərdən keçirin və ən zəif nöqtələri tapın:",
                    codeLabel: "WLAN CONFIG // AP-SECURITY-CHECK",
                    code: "SSID:             Office_Main_WiFi\nSecurity Mode:    WPA/WPA2-Mixed (TKIP + AES)\nWPS (PIN Mode):   ENABLED (8 rəqəmli statik PIN aktivdir)\nPMF (802.11w):    DISABLED\nPassphrase:       ofis2024",
                    question: "Bu konfiqurasiyada simsiz şəbəkəni dərhal zəiflədən əsas problemlər hansılardır?",
                    options: [
                        "WPS PIN rejiminin açıq olması, köhnə TKIP şifrələməsi, PMF-in bağlı qalması və çox qısa/sadə Wi-Fi parolu",
                        "SSID adında alt xətt (_) işarəsinin olması",
                        "AES dəstəyinin mövcud olması",
                        "Wi-Fi adının görünən olması"
                    ],
                    correct: 0,
                    explanation: "WPS 8 rəqəmli PIN rejimi qısa müddətdə təxmin edilə bilir, TKIP köhnəlib, 'ofis2024' isə lüğət sınağına davamsızdır. WPS söndürülməli, WPA3 (və ya yalnız WPA2-AES), PMF və uzun parol aktivləşdirilməlidir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Hansı Wi-Fi şifrələmə standartı kriptoqrafik cəhətdən tamamilə köhnəlmişdir və heç bir halda istifadə edilməməlidir?",
                        options: [
                            "WEP",
                            "WPA3-SAE",
                            "WPA2-Enterprise (802.1X)",
                            "WPA3-Enterprise"
                        ],
                        correct: 0,
                        explanation: "WEP-in 24-bitlik IV və RC4 tətbiqi fundamental riyazi zəifliyə malikdir."
                    },
                    {
                        type: "fill",
                        question: "WPA3 standartında oflayn parol sınaqlarının və köhnə sessiyaların açılmasının qarşısını alan əl sıxışma mexanizmi ______ adlanır.",
                        options: ["SAE", "WEP", "FTP", "POP3"],
                        correct: 0,
                        explanation: "SAE (Simultaneous Authentication of Equals) hər bağlantı üçün unikal sessiya açarı və İrəli Məxfilik yaradır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Routerdə WPS (Wi-Fi Protected Setup) PIN funksiyasını açıq saxlamaq güclü WPA2 şifrəniz olsa belə şəbəkəyə icazəsiz qoşulma riski yaradır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "WPS PIN mexanizmi 8 rəqəmli kodu iki hissədə yoxladığı üçün cəmi minlərlə kombinasiya ilə əsl Wi-Fi şifrəsini ifşa edə bilir."
                    },
                    {
                        type: "mcq",
                        question: "Böyük şirkətlərdə hamının eyni bir Wi-Fi şifrəsini işlətməsi əvəzinə hər əməkdaşın öz fərdi hesabı və sertifikatı ilə qoşulmasını hansı rejim təmin edir?",
                        options: [
                            "WPA2 / WPA3-Enterprise (802.1X / RADIUS)",
                            "Açıq Qonaq Şəbəkəsi",
                            "WEP Shared Key",
                            "Bluetooth Tethering"
                        ],
                        correct: 0,
                        explanation: "Enterprise (802.1X) rejimində hər istifadəçi RADIUS serveri üzərindən fərdi kimliklə doğrulanır; işdən çıxan şəxsin girişi hamının şifrəsini dəyişmədən bağlanır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Evinizdə yeni router quraşdırırsınız, lakin bəzi ağıllı ev cihazları yalnız WPA2 dəstəkləyir. Ən sağlam memarlıq hansıdır?",
                        options: [
                            "Əsas iş cihazları üçün WPA3 şəbəkəsi, IoT / ağıllı ev cihazları üçün isə əsas şəbəkədən təcrid olunmuş ayrı IoT/Qonaq Wi-Fi şəbəkəsi yaratmaq",
                            "Bütün şəbəkəni şifrəsiz açıq qoymaq",
                            "WEP rejiminə keçmək",
                            "Parolu '12345678' qoymaq"
                        ],
                        correct: 0,
                        explanation: "Ayrı Qonaq/IoT VLAN və ya SSID-si köhnə cihazları şəxsi noutbuk və telefonlarınızdan tamamilə təcrid edir."
                    },
                    {
                        type: "mcq",
                        question: "WPA3-də məcburi olan PMF (802.11w — Protected Management Frames) nədən qoruyur?",
                        options: [
                            "Saxta bağlantı kəsmə (deauthentication / disassociation) idarəetmə paketlərindən",
                            "Elektrik gərginliyinin düşməsindən",
                            "Ekranın cızılmasından",
                            "Printer kağızının bitməsindən"
                        ],
                        correct: 0,
                        explanation: "PMF Wi-Fi idarəetmə paketlərini kriptoqrafik imzalayaraq cihazların saxta siqnalla şəbəkədən qoparılmasının qarşısını alır."
                    }
                ]
            },
            {
                id: "m5_l2",
                title: "Saxta Giriş Nöqtələri (Evil Twin) və Tanınma Əlamətləri",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "**Evil Twin** (Şər Əkiz) qanuni bir Wi-Fi şəbəkəsinin adını (SSID) eynilə təqlid edən saxta simsiz giriş nöqtəsidir. Məsələn, hava limanındakı `Airport_Free_WiFi` şəbəkəsi ilə eyni adı daşıyan və daha güclü radio siqnalı yayan ikinci bir nöqtə yaradıla bilər.",
                    "İstifadəçi və ya avtomatik qoşulma funksiyası açıq olan smartfon bu saxta nöqtəyə qoşulduqda, qarşı tərəf saxta bir 'Giriş Portalı' (Captive Portal) göstərərək sosial şəbəkə şifrəsi, e-poçt və ya korporativ Wi-Fi parolunu daxil etməyi istəyə bilər.",
                    "Müdafiə üçün cihazlarda 'Açıq şəbəkələrə avtomatik qoşul' seçimi söndürülməli, korporativ mühitdə isə server sertifikatını doğrulayan **802.1X Enterprise** və simsiz müdaxilə aşkarlama sistemləri (**WIDS/WIPS**) tətbiq olunmalıdır."
                ],
                realCase: "Praktiki Nümunə: Konfrans zalında rəsmi Wi-Fi şifrəli olduğu halda eyni adlı şifrəsiz ikinci bir Wi-Fi peyda olub; qoşulanlardan 'Google hesabı ilə daxil olun' tələb edən saxta pəncərə məhz Evil Twin tələsi idi.",
                importantNote: "Əvvəllər şifrəli olan tanış bir Wi-Fi şəbəkəsi birdən-birə şifrəsiz görünürsə və ya brauzerdə qəfil Wi-Fi parolunuzu yenidən yazmağı tələb edən qəribə veb-səhifə açılırsa, dərhal bağlantını kəsin!",
                lab: {
                    title: "Simsiz Mühit Skanında Saxta Nöqtənin Aşkarlanması",
                    prompt: "Ofis binasında WIDS sensorunun qeydə aldığı iki Wi-Fi yayımını müqayisə edin və anomaliyanı tapın:",
                    codeLabel: "WIDS SENSOR // SSID-MONITOR",
                    code: "Qeyd #1 (Rəsmi Bazada Var):\n  SSID: CorpNet_HQ | BSSID: 00:1A:2B:44:55:01 | Şifrələmə: WPA3-Enterprise | Kanal: 36\n\nQeyd #2 (Yeni Aşkarlanıb):\n  SSID: CorpNet_HQ | BSSID: DE:AD:BE:99:11:02 | Şifrələmə: OPEN (Şifrəsiz)   | Kanal: 6",
                    question: "Qeyd #2-nin Evil Twin (saxta giriş nöqtəsi) olduğunu hansı göstəricilər təsdiqləyir?",
                    options: [
                        "Eyni SSID adını daşımasına baxmayaraq naməlum BSSID (MAC) ünvanına malik olması və WPA3-Enterprise əvəzinə OPEN (şifrəsiz) yayımlanması",
                        "Kanal 36-nın rəsmi bazada olması",
                        "SSID adında böyük hərflərin işlədilməsi",
                        "Rəsmi nöqtədə WPA3 olması"
                    ],
                    correct: 0,
                    explanation: "Rəsmi inventarda olmayan BSSID və şifrələmə səviyyəsinin OPEN-ə endirilməsi klassik Evil Twin əlamətidir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Evil Twin ssenarisinin əsas işləmə məntiqi nədir?",
                        options: [
                            "Qanuni Wi-Fi şəbəkəsinin adını (SSID) təqlid edən saxta giriş nöqtəsi ilə istifadəçi trafikini öz üzərindən keçirmək",
                            "Kompüterin prosessor fanını dayandırmaq",
                            "Faylları ZIP arxivinə yığmaq",
                            "Monitorun rəng kalibrləməsini dəyişmək"
                        ],
                        correct: 0,
                        explanation: "SSID adları unikal məcburiyyət daşımadığı üçün istənilən radio ötürücü eyni adla yayım edə bilər."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Smartfon və noutbuklarda 'Tanış/açıq Wi-Fi şəbəkələrinə avtomatik qoşul' funksiyasını söndürmək Evil Twin riskini əhəmiyyətli dərəcədə azaldır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Avtomatik qoşulma söndürüldükdə cihazınız sizin xəbəriniz olmadan eyni adlı saxta açıq şəbəkəyə birləşmir."
                    },
                    {
                        type: "fill",
                        question: "İctimai Wi-Fi-a qoşularkən avtomatik açılan və qeydiyyat/təsdiq istəyən giriş veb-səhifəsi ______ Portal adlanır.",
                        options: ["Captive", "Kernel", "Socket", "Binary"],
                        correct: 0,
                        explanation: "Captive Portal qanuni otel/hava limanlarında da olur, lakin saxta Evil Twin nöqtələrində şifrə toplamaq üçün təqlid edilir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Evdə öz Wi-Fi şəbəkəniz kəsildi və siyahıda eyni adlı ikinci bir ' şifrəsiz' şəbəkə yarandı; qoşulduqda 'Router yeniləməsi üçün Wi-Fi şifrənizi daxil edin' səhifəsi açıldı. Nə etməlisiniz?",
                        options: [
                            "Şifrəni qətiyyən yazmamaq, həmin saxta şəbəkədən dərhal çıxmaq və öz routerinizi kabel/rəsmi panel vasitəsilə yoxlamaq",
                            "Wi-Fi şifrənizi həmin səhifəyə yazmaq",
                            "Bank kartı məlumatlarınızı daxil etmək",
                            "Bütün cihazları həmin şifrəsiz şəbəkəyə qoşmaq"
                        ],
                        correct: 0,
                        explanation: "Heç bir standart ev routeri qəfil şifrəsiz klon şəbəkə açıb veb pəncərədə Wi-Fi şifrənizi istəmir — bu saxta Captive Portal tələsidir."
                    },
                    {
                        type: "mcq",
                        question: "Korporativ mühitdə cihazın yalnız həqiqi şirkət Wi-Fi şəbəkəsinə qoşulduğuna hansı mexanizm kriptoqrafik zəmanət verir?",
                        options: [
                            "802.1X EAP-TLS / RADIUS Server Sertifikatının cihaz tərəfindən məcburi doğrulanması",
                            "SSID adının gizlədilməsi",
                            "Wi-Fi adının uzun seçilməsi",
                            "Routerin rənginin dəyişdirilməsi"
                        ],
                        correct: 0,
                        explanation: "Server sertifikatı doğrulaması aktiv olduqda cihaz saxta Evil Twin nöqtəsinin etibarlı sertifikatı olmadığını görüb qoşulmanı rədd edir."
                    },
                    {
                        type: "mcq",
                        question: "Ofis ərazisində icazəsiz qurulmuş saxta Wi-Fi nöqtələrini davamlı izləyib xəbərdarlıq verən müdafiə sistemi hansıdır?",
                        options: [
                            "WIDS / WIPS (Simsiz Müdaxilənin Aşkarlanması və Qarşısının Alınması Sistemi)",
                            "Mətn prosessoru",
                            "Ekran qoruyucusu",
                            "Səs kartı drayveri"
                        ],
                        correct: 0,
                        explanation: "WIDS/WIPS efirdəki bütün BSSID və radio parametrlərini izləyərək yad (rogue) giriş nöqtələrini aşkarlayır."
                    }
                ]
            },
            {
                id: "m5_l3",
                title: "Ortadakı Müdaxilə (MITM) Mexanizmi və Kanal Qorunması",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "**Man-in-the-Middle (MITM)** — iki tərəf (məsələn, istifadəçi cihazı və veb-server) bir-biri ilə birbaşa danışdığını düşündüyü halda, rabitə axınının ortada dayanan icazəsiz üçüncü bir qovşaqdan keçməsi vəziyyətidir.",
                    "Əgər bağlantı şifrəsizdirsə (HTTP, FTP, Telnet), ortadakı qovşaq bütün ötürülən məlumatları passiv oxuya və ya aktiv dəyişdirə bilər. Bağlantı şifrəli (HTTPS / SSH) olduqda isə ortadakı qovşaq əsl serverin məxfi açarına sahib olmadığı üçün öz saxta sertifikatını təqdim etməyə məcbur qalır.",
                    "Məhz bu nöqtədə **TLS sertifikat doğrulaması**, **HSTS**, mobil tətbiqlərdə **Certificate Pinning** və SSH-da **Host Key yoxlaması** MITM müdaxiləsini ifşa edib bağlantını dərhal dayandırır."
                ],
                realCase: "Praktiki Nümunə: İctimai şəbəkədə mühəndis SSH ilə serverə qoşularkən terminalda `WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!` xəbərdarlığı çıxıb; mühəndis parol yazmadan bağlantını dayandırıb və şəbəkədə vasitəçi müdaxiləsi olduğunu aşkarlayıb.",
                importantNote: "Brauzerdə TLS sertifikat xətası və ya SSH-da `REMOTE HOST IDENTIFICATION HAS CHANGED` xəbərdarlığı gördükdə server özünüz tərəfindən yenidən qurulmayıbsa, qətiyyən təsdiqləyib davam etməyin!",
                lab: {
                    title: "SSH Host Key Uyğunsuzluğu Xəbərdarlığının Təhlili",
                    prompt: "Otel Wi-Fi şəbəkəsindən iş serverinə qoşularkən terminalda çıxan aşağıdakı mesajı analiz edin:",
                    codeLabel: "SSH CLIENT // HOST-KEY-WARNING",
                    code: "@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@\n@    WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!     @\n@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@\nIT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!\nGözlənilən ED25519 barmaq izi: SHA256:4kP9xL2m...88a\nQəbul edilən barmaq izi:        SHA256:9zR1qW0v...12f\nHost key verification failed.",
                    question: "Mühəndis serveri yenidən qurmayıbsa, bu xəbərdarlıq nəyi göstərir və nə edilməlidir?",
                    options: [
                        "Bağlantı yolunda MITM (ortadakı müdaxilə) və ya saxta server yönləndirməsi ola bilər — qoşulmamalı, etibarlı şəbəkədən/VPN-dən server admini ilə dəqiqləşdirməlidir",
                        "`known_hosts` faylını silib dərhal root şifrəsini yazmalıdır",
                        "Şifrəsiz Telnet protokoluna keçməlidir",
                        "Xəbərdarlığa məhəl qoymadan faylları göndərməlidir"
                    ],
                    correct: 0,
                    explanation: "SSH ilk qoşulmada serverin kriptoqrafik barmaq izini yadda saxlayır; bu izin qəfil dəyişməsi ortada başqa bir sistemin cavab verdiyinin ən güclü göstəricisidir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Man-in-the-Middle (MITM) riskinə qarşı ən fundamental müdafiə nədir?",
                        options: [
                            "Ucdan-uca və ya nəqliyyat qatında güclü şifrələmə (TLS 1.3 / HTTPS / SSH) və sertifikat/açar doğrulaması",
                            "Ekran parlaqlığını azaltmaq",
                            "Fayl adını dəyişmək",
                            "HTTP port 80 istifadə etmək"
                        ],
                        correct: 0,
                        explanation: "Güclü kriptoqrafik şifrələmə və qarşı tərəfin kimliyinin (sertifikatının) doğrulanması ortadakı qovşağın məlumatı oxumasını və dəyişməsini əngəlləyir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: İstifadəçi HTTPS sertifikat xəbərdarlığını öz əli ilə 'İstisna əlavə et / Yenə də davam et' basaraq keçərsə, MITM qorunmasını özü ləğv etmiş olur.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Sertifikat xətasına baxmayaraq davam etmək brauzerin ortadakı saxta açarla şifrələmə qurmasına razılıq vermək deməkdir."
                    },
                    {
                        type: "fill",
                        question: "İstifadəçini HTTPS əvəzinə şifrəsiz HTTP versiyasına endirməyə çalışan MITM texnikasının qarşısını ______ başlığı alır.",
                        options: ["HSTS", "MIME", "CORS", "UTF-8"],
                        correct: 0,
                        explanation: "HSTS (`Strict-Transport-Security`) brauzerin şifrəsiz HTTP bağlantısına düşməsinə icazə vermir."
                    },
                    {
                        type: "mcq",
                        question: "Mobil bank tətbiqinin yalnız bankın öz konkret sertifikat açarını qəbul edib digər bütün sertifikatları rədd etməsi necə adlanır?",
                        options: [
                            "Certificate Pinning (Sertifikat Sabitlənməsi)",
                            "Port Forwarding",
                            "Disk Partitioning",
                            "DNS Round-Robin"
                        ],
                        correct: 0,
                        explanation: "Certificate Pinning cihazda şübhəli kök sertifikat quraşdırılmış olsa belə saxta MITM sertifikatını rədd edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Yad bir kompüterdə və ya kafedə sizdən 'İnternetə çıxış üçün bu Kök Sertifikatı (Root CA) cihazınıza quraşdırın' tələb olunur. Nə etməlisiniz?",
                        options: [
                            "Qətiyyən quraşdırmamaq və şəbəkədən çıxmaq — yad Root CA quraşdırmaq bütün HTTPS trafikinizin deşifrə edilməsinə icazə verir",
                            "Dərhal quraşdırıb bank hesabınıza girmək",
                            "Sertifikatı bütün dostlarınıza göndərmək",
                            "Antivirusu silib quraşdırmaq"
                        ],
                        correct: 0,
                        explanation: "Cihazın etibarlı Root CA siyahısına yad sertifikat əlavə etmək həmin sertifikat sahibinə istənilən sayt üçün keçərli görünən saxta HTTPS sertifikatı kəsmək imkanı verir."
                    },
                    {
                        type: "mcq",
                        question: "Mesajlaşma tətbiqlərində xidmət serverinin özünün belə mesajları oxuya bilməməsini hansı arxitektura təmin edir?",
                        options: [
                            "End-to-End Encryption (E2EE — Ucdan-uca şifrələmə)",
                            "Sadə Base64 kodlaşdırması",
                            "Açıq HTTP ötürülməsi",
                            "Statik IP ünvanlama"
                        ],
                        correct: 0,
                        explanation: "E2EE zamanı mesaj yalnız göndərənin cihazında şifrələnir və yalnız alıcının cihazında açılır."
                    }
                ]
            },
            {
                id: "m5_l4",
                title: "Lokal Şəbəkədə Ünvan Uyğunluğu (ARP Spoofing) və Seqmentasiya",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Yerli şəbəkədə (LAN) cihazlar IP ünvanına paket göndərmək üçün həmin IP-nin hansı fiziki **MAC ünvanına** məxsus olduğunu **ARP** (Address Resolution Protocol) vasitəsilə öyrənirlər. Köhnə təməl protokol olan ARP daxili kriptoqrafik doğrulamaya malik deyil.",
                    "Eyni yerli şəbəkəyə qoşulmuş icazəsiz cihaz saxta ARP cavabları göndərərək (ARP Spoofing / ARP Poisoning) digər cihazların ARP cədvəlində özünü şlüz (Gateway/Router) kimi tanıtdıra və yerli trafiki öz üzərindən yönləndirməyə cəhd edə bilər.",
                    "Korporativ şəbəkələrdə bu risk idarə olunan kommutatorlarda (Managed Switches) **DHCP Snooping** və **Dynamic ARP Inspection (DAI)** aktivləşdirməklə, ictimai və qonaq Wi-Fi şəbəkələrində isə müştərilərin bir-birini görməsini tam bloklayan **Client Isolation (AP Isolation)** və **VLAN seqmentasiyası** ilə bağlanır."
                ],
                realCase: "Praktiki Nümunə: Oteldə eyni Wi-Fi-a qoşulmuş qonaq cihazların bir-birinə paket göndərə bildiyi aşkarlandıqdan sonra şəbəkə inzibatçısı Access Point-lərdə 'Client Isolation' rejimini aktivləşdirərək cihazlararası birbaşa Layer-2 əlaqəsini tam bağladı.",
                importantNote: "Qonaq və ictimai Wi-Fi şəbəkələrində 'Client / AP Isolation' mütləq aktiv olmalıdır ki, qoşulan cihazlar yalnız internet şlüzü ilə danışa bilsin, bir-birinə müraciət edə bilməsin.",
                lab: {
                    title: "İş Stansiyasının ARP Cədvəlində Anomaliya Aşkarlanması",
                    prompt: "Lokal şəbəkədə bağlantı yavaşladıqda çıxarılan `arp -a` cədvəlinə baxın və şübhəli uyğunsuzluğu tapın:",
                    codeLabel: "TERMINAL // ARP-CACHE-INSPECT",
                    code: "Interface: 192.168.1.45\n  İnternet Ünvanı (IP)    Fiziki Ünvan (MAC)      Növ\n  192.168.1.1 (Gateway)   00-50-79-66-68-09       dinamik\n  192.168.1.20 (Printer)  a4-c3-f0-12-88-11       dinamik\n  192.168.1.99 (Naməlum)  00-50-79-66-68-09       dinamik",
                    question: "Bu ARP cədvəlində hansı ciddi anomaliya görünür?",
                    options: [
                        "Şlüz (`192.168.1.1`) ilə naməlum cihaz (`192.168.1.99`) eyni fiziki MAC ünvanına (`00-50-79-66-68-09`) sahib görünür — ARP Spoofing əlamətidir!",
                        "Printerin IP ünvanının `192.168.1.20` olması",
                        "Cədvəldə 3 sətir olması",
                        "Ünvanların `192.168.1.x` ilə başlaması"
                    ],
                    correct: 0,
                    explanation: "İki fərqli cihazın (xüsusilə Gateway və başqa bir hostun) eyni MAC ünvanını göstərməsi lokal ARP cədvəlinin saxtalaşdırıldığının klassik göstəricisidir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "ARP protokolunun yerli şəbəkədə əsas vəzifəsi nədir?",
                        options: [
                            "Yerli IP ünvanına uyğun gələn fiziki MAC ünvanını tapmaq",
                            "Veb səhifələrin dizaynını render etmək",
                            "Parolları şifrələmək",
                            "Bulud ehtiyat nüsxəsi yaratmaq"
                        ],
                        correct: 0,
                        explanation: "ARP Layer-3 IP ünvanını Layer-2 Ethernet/Wi-Fi MAC ünvanı ilə əlaqələndirir."
                    },
                    {
                        type: "fill",
                        question: "Korporativ kommutatorlarda saxta ARP paketlərini etibarlı DHCP cədvəli əsasında avtomatik bloklayan müdafiə funksiyası Dynamic ARP ______ (DAI) adlanır.",
                        options: ["Inspection", "Compression", "Animation", "Translation"],
                        correct: 0,
                        explanation: "Dynamic ARP Inspection (DAI) DHCP Snooping bazası ilə uyğun gəlməyən saxta IP-MAC paketlərini dərhal düşürür."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: ARP Spoofing yalnız eyni yerli şəbəkə (LAN / eyni VLAN) seqmentinin daxilində işləyir, uzaq internetdən birbaşa göndərilə bilməz.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "ARP Layer-2 yayım (broadcast) protokoludur və router sərhədindən kənara marşrutlanmır."
                    },
                    {
                        type: "mcq",
                        question: "Eyni Wi-Fi nöqtəsinə qoşulmuş qonaq cihazların bir-biri ilə birbaşa əlaqə qurmasını əngəlləyən router funksiyası hansıdır?",
                        options: [
                            "Client Isolation (AP Isolation)",
                            "Port Forwarding",
                            "UPnP",
                            "WPS"
                        ],
                        correct: 0,
                        explanation: "Client Isolation eyni SSID-dəki cihazlar arasında birbaşa kadr mübadiləsini qadağan edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bir ofisdə mühasibatlıq serverləri, işçilərin noutbukları və qonaq Wi-Fi hamısı tək bir düz (flat) şəbəkədə yerləşir. Şəbəkə arxitektoru nə etməlidir?",
                        options: [
                            "Şəbəkəni ayrı VLAN-lara (Server VLAN, İşçi VLAN, Qonaq VLAN) bölməli və aralarında sərt firewall qaydaları qurmalıdır",
                            "Hamısına eyni statik IP verməlidir",
                            "Routerdə şifrələməni söndürməlidir",
                            "Bütün kabelləri tək kommutator portuna birləşdirməlidir"
                        ],
                        correct: 0,
                        explanation: "VLAN seqmentasiyası yayım domenlərini ayırır; qonaq şəbəkəsindəki cihaz mühasibatlıq VLAN-ındakı ARP trafikini heç vaxt görə bilmir."
                    },
                    {
                        type: "mcq",
                        question: "Lokal şəbəkədə ARP səviyyəli yönləndirmə baş versə belə, cihazınızın məlumatlarının oxunmasını hansı üst qat qoruyur?",
                        options: [
                            "HTTPS (TLS 1.3), SSH və ya şifrəli VPN tuneli",
                            "Açıq HTTP",
                            "Adi FTP",
                            "Telnet"
                        ],
                        correct: 0,
                        explanation: "Nəqliyyat qatı şifrəli və sertifikatla doğrulanmış olduqda Layer-2 yönləndirməsi paketin içindəki məzmunu aça bilmir."
                    }
                ]
            },
            {
                id: "m5_l5",
                title: "İctimai Wi-Fi Riskləri və Təhlükəsiz Bağlantı Protokolu",
                duration: "11 dəq",
                xpReward: 100,
                theory: [
                    "Kafelərdə, ticarət mərkəzlərində, otellərdə və hava limanlarında təqdim edilən ictimai Wi-Fi şəbəkələri rahat olsa da, nəzarətsiz mühit sayılır: eyni şəbəkədə kimlərin qoşulduğunu, routerin necə konfiqurasiya edildiyini və Client Isolation-ın aktiv olub-olmadığını bilmək mümkün deyil.",
                    "İctimai şəbəkəyə qoşularkən əməliyyat sistemində şəbəkə profili mütləq **'İctimai' (Public Network)** seçilməlidir ki, yerli fayl/qovluq paylaşımı (SMB), printer paylaşımı və uzaqdan giriş portları cihazın öz firewall-u tərəfindən bağlı saxlanılsın.",
                    "Həssas əməliyyatlar (internet bankçılıq, korporativ sistemlərə giriş) üçün ən etibarlı seçim telefonunuzun öz **Mobil Şəbəkəsi / Şəxsi Hotspot**-undan istifadə etmək və ya ictimai Wi-Fi üzərindən etibarlı **VPN** tuneli və yalnız **HTTPS** bağlantıları ilə işləməkdir."
                ],
                realCase: "Praktiki Nümunə: Səfərdə olan əməkdaş noutbukunda SMB fayl paylaşımını açıq unutduğu üçün açıq otel şəbəkəsində paylaşılan qovluq digər otaqlardakı cihazlara görünüb; Windows Firewall profilinin 'Public' seçilməsi bu portları dərhal bağlayır.",
                importantNote: "Həssas maliyyə və iş əməliyyatları zamanı tanımadığınız açıq Wi-Fi əvəzinə öz mobil internetinizdən (4G/5G Hotspot) istifadə etmək ən sadə və ən təhlükəsiz vərdişdir.",
                lab: {
                    title: "Səfər Noutbukunun İctimai Şəbəkə Yoxlama Siyahısı",
                    prompt: "Hava limanında işə başlamazdan əvvəl noutbukun cari bağlantı vəziyyətinə baxın və riskli bəndi müəyyən edin:",
                    codeLabel: "TRAVEL CHECKLIST // ENDPOINT-STATUS",
                    code: "- Şəbəkə Profili: 'Private / Ev Şəbəkəsi' (Fayl və Şəbəkə Kəşfi AÇIQ)\n- AirDrop / Yaxınlıq Paylaşımı: 'Hər Kəs (Everyone)' üçün açıq\n- Korporativ WireGuard VPN: Deaktiv\n- Brauzer HTTPS-Only Rejimi: Aktiv",
                    question: "İctimai məkanda işə başlamazdan əvvəl hansı düzəlişlər edilməlidir?",
                    options: [
                        "Şəbəkə profilini 'Public' etmək (fayl paylaşımını bağlamaq), AirDrop/yaxınlıq paylaşımını söndürmək və korporativ VPN-i aktivləşdirmək",
                        "Brauzerdə HTTPS-Only rejimini söndürmək",
                        "Cihazın ekran kilidini ləğv etmək",
                        "Bütün qovluqlara 'Everyone' oxuma/yazma icazəsi vermək"
                    ],
                    correct: 0,
                    explanation: "İctimai məkanda fayl kəşfi və 'Hər Kəs' üçün yaxınlıq paylaşımı bağlı olmalı, trafik isə VPN üzərindən qorunmalıdır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Windows və ya macOS/Linux cihazda yeni ictimai Wi-Fi-a qoşularkən şəbəkə profilini 'Public' (İctimai) seçmək nəyi təmin edir?",
                        options: [
                            "Cihazın şəbəkədə kəşf olunmasını və yerli fayl/printer paylaşımı portlarını avtomatik bağlayır",
                            "Wi-Fi sürətini 10 dəfə artırır",
                            "Şifrələri bütün şəbəkə ilə paylaşır",
                            "Firewall-u tamamilə söndürür"
                        ],
                        correct: 0,
                        explanation: "'Public' profil yerli şəbəkədəki digər cihazlara etibar etmir və daxil olan paylaşım portlarını bloklayır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: İctimai Wi-Fi-dan istifadə etdikdən sonra şəbəkə siyahısından 'Bu şəbəkəni unut' (Forget Network) etmək gələcəkdə eyni adlı saxta nöqtələrə avtomatik qoşulmanın qarşısını alır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Cihaz yaddaşında açıq SSID qaldıqda başqa məkanda eyni adlı Evil Twin nöqtəsinə özbaşına qoşula bilər."
                    },
                    {
                        type: "fill",
                        question: "Müasir brauzerlərdə bütün saytlara yalnız şifrəli qoşulmağa çalışan və şifrəsiz HTTP saytlarda xəbərdarlıq verən tənzimləmə ______-Only Mode adlanır.",
                        options: ["HTTPS", "FTP", "ARP", "WEP"],
                        correct: 0,
                        explanation: "HTTPS-Only rejimi istifadəçinin təsadüfən açıq HTTP bağlantısı qurmasının qarşısını alır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Kafedə təcili olaraq şirkət serverinə daxil olub maliyyə hesabatını təsdiqləməlisiniz. Yanınızda həm kafenin şifrəsiz Wi-Fi-ı, həm də öz 5G mobil internetiniz var. Ən təhlükəsiz seçim hansıdır?",
                        options: [
                            "Telefonunuzda WPA2/WPA3 şifrəli Şəxsi Hotspot açıb mobil internet və korporativ VPN ilə qoşulmaq",
                            "Kafenin açıq Wi-Fi şəbəkəsinə VPN-siz qoşulmaq",
                            "Yan masadakı tanımadığınız şəxsin noutbukundan hesabınıza girmək",
                            "Şifrənizi kafedəki ictimai kompüterdə yadda saxlamaq"
                        ],
                        correct: 0,
                        explanation: "Şəxsi mobil Hotspot + VPN kombinasiyası paylaşılan açıq Wi-Fi mühitindəki bütün lokal Layer-2 risklərindən yan keçir."
                    },
                    {
                        type: "mcq",
                        question: "İctimai yerlərdə ekranınıza arxadan və ya yandan baxılaraq məxfi məlumatların oxunması (Shoulder Surfing) riskini hansı fiziki aksesuar azaldır?",
                        options: [
                            "Məxfilik ekran filtri (Privacy Screen Filter)",
                            "Rəngli siçan altlığı",
                            "Səs ucaldan",
                            "USB uzadıcı kabel"
                        ],
                        correct: 0,
                        explanation: "Privacy Filter ekranı yalnız düz qarşıdan oturan istifadəçiyə göstərir, yan bucaqlardan isə ekran qara görünür."
                    },
                    {
                        type: "mcq",
                        question: "Hava limanında divardakı naməlum açıq USB portuna telefonunuzu birbaşa data kabeli ilə qoşmaq niyə risklidir (Juice Jacking)?",
                        options: [
                            "USB kabel həm enerji, həm də məlumat (data) ötürə bildiyi üçün — öz elektrik adapterinizdən, Powerbank-dan və ya data xətti bağlı 'USB Data Blocker' keçidindən istifadə edilməlidir",
                            "Telefonun ekran rəngini dəyişdiyi üçün",
                            "SIM kartın nömrəsini sildiyi üçün",
                            "Wi-Fi siqnalını gücləndirdiyi üçün"
                        ],
                        correct: 0,
                        explanation: "Standart USB portu məlumat pinlərinə malikdir; ictimai məkanda həmişə adi 220V elektrik yuvası və ya öz Powerbank-ınız daha təhlükəsizdir."
                    }
                ]
            }
        ]
    },
    {
        id: "mod_6",
        number: 6,
        icon: "🦠",
        title: "Zərərli Proqramlar (Malware Analizi)",
        subtitle: "Virus vs Worm, Trojan/RAT, Ransomware müdafiəsi, Spyware və Sandbox/EDR məntiqi",
        level: "Orta - İrəli",
        lessons: [
            {
                id: "m6_l1",
                title: "Virus və Worm (Qurd) Fərqi: Yayılma Mexanizmləri",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "**Malware** (Malicious Software) istifadəçinin razılığı olmadan sistemə zərər vuran, məlumat oğurlayan və ya resursları ələ keçirən bütün zərərli proqramların ümumi adıdır. Tarixən ən çox qarışdırılan iki növ **Virus** və **Worm** (Şəbəkə qurdu) anlayışlarıdır.",
                    "Bioloji virus kimi kompüter **Virusu** özbaşına yaşaya bilmir: o, sağlam bir daşıyıcı fayla (məsələn, icra olunan `.exe` faylına və ya makrolu sənədə) yapışır və yayılmaq üçün mütləq insan müdaxiləsinə — istifadəçinin həmin faylı açmasına və ya başqasına köçürməsinə ehtiyac duyur.",
                    "**Worm** isə heç bir daşıyıcı fayla və istifadəçi klikinə ehtiyac duymayan müstəqil proqramdır: bir kompüterə düşdükdən sonra şəbəkədəki digər cihazlarda yamalanmamış açıq servis boşluqlarını axtararaq avtomatik şəkildə özünü şəbəkə boyu çoxaldır."
                ],
                realCase: "Praktiki Nümunə: 2017-ci ildə qlobal miqyasda yayılan WannaCry həm şifrələyici, həm də Worm xüsusiyyəti daşıyırdı — lokal şəbəkədə yaması vurulmamış SMBv1 xidməti olan kompüterlərə heç kim heç nəyə klikləmədən öz-özünə keçirdi.",
                importantNote: "Worm növü zərərli proqramların zəncirvari yayılmasını dayandıran iki əsas divar var: vaxtında vurulmuş təhlükəsizlik yamaları (Patching) və ciddi şəbəkə seqmentasiyası.",
                lab: {
                    title: "Zərərli Proqram Davranışının Təsnifatı",
                    prompt: "Təcrid olunmuş test laboratoriyasında müşahidə edilən aşağıdakı iki nümunənin davranış hesabatını oxuyun:",
                    codeLabel: "MALWARE LAB // BEHAVIOR-REPORT",
                    code: "Nümunə A: İstifadəçi 'hesabat_makro.docm' faylını açıb makronu təsdiqləyənə qədər passiv qaldı; yalnız açıldıqdan sonra eyni qovluqdakı digər sənədlərə öz kodunu əlavə etdi.\n\nNümunə B: Heç bir fayla yapışmadan və istifadəçi toxunmadan lokal alt-şəbəkədəki (10.10.20.0/24) açıq portları yoxlayıb digər yamalanmamış test maşınlarına öz nüsxəsini ötürdü.",
                    question: "Nümunə A və Nümunə B müvafiq olaraq hansı sinfə aiddir?",
                    options: [
                        "Nümunə A — Virus (daşıyıcı fayl və istifadəçi işə salması tələb edir); Nümunə B — Worm (şəbəkə üzərindən müstəqil çoxalır)",
                        "Hər ikisi adi mətn faylıdır",
                        "Nümunə A — Firewall; Nümunə B — Antivirus",
                        "Nümunə A — Worm; Nümunə B — Cookie"
                    ],
                    correct: 0,
                    explanation: "Daşıyıcı sənədə yapışıb istifadəçi hərəkəti gözləyən Nümunə A Virusdur; şəbəkə üzərindən avtonom yayılan Nümunə B isə Worm-dur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Kompüter Worm-unu (Qurdunu) klassik Virusdan ayıran əsas xüsusiyyət nədir?",
                        options: [
                            "İstifadəçi müdaxiləsi və daşıyıcı fayl olmadan şəbəkə üzərindən müstəqil şəkildə özünü çoxalda bilməsi",
                            "Yalnız kağız üzərində yayılması",
                            "Heç vaxt yaddaş istifadə etməməsi",
                            "Yalnız şifrələri gücləndirməsi"
                        ],
                        correct: 0,
                        explanation: "Worm şəbəkə protokolları və açıq servis boşluqları vasitəsilə avtonom yayılır."
                    },
                    {
                        type: "fill",
                        question: "Öz kodunu başqa sağlam icra faylına və ya makrolu sənədə birləşdirərək istifadəçi həmin faylı açdıqda aktivləşən zərərli proqram ______ adlanır.",
                        options: ["Virus", "Router", "Switch", "Proxy"],
                        correct: 0,
                        explanation: "Klassik kompüter virusu yayılmaq üçün daşıyıcı (host) fayla və onun işə salınmasına möhtacdır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Microsoft Office sənədlərində naməlum mənbədən gələn fayllar üçün 'Makroları Aktivləşdir' (Enable Macros / Enable Content) düyməsini sıxmaq zərərli kodun icrasına yol aça bilər.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "VBA makroları sistem əmrləri çağıra bildiyi üçün naməlum sənədlərdə makrolar susmaya görə bloklanmalı və açılmamalıdır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Şirkətin bir filialındakı kompüterdə şəbəkə qurdu (Worm) aşkarlanıb. Digər filiallara və serverlərə keçməməsi üçün nə kömək edir?",
                        options: [
                            "Yoluxmuş seqmentin dərhal şəbəkədən təcrid edilməsi, VLAN seqmentasiyası və bütün sistemlərdə təhlükəsizlik yamalarının aktiv olması",
                            "Ekran qoruyucuların dəyişdirilməsi",
                            "Bütün kompüterlərin eyni açıq şəbəkəyə birləşdirilməsi",
                            "Firewall-ların söndürülməsi"
                        ],
                        correct: 0,
                        explanation: "Şəbəkə seqmentasiyası üfüqi yayılmanı (lateral movement) dayandırır, yamalar isə qurdun istifadə etdiyi qapını bağlayır."
                    },
                    {
                        type: "mcq",
                        question: "Yoluxmuş minlərlə cihazın mərkəzi şəkildə uzaqdan idarə olunaraq kütləvi spam və ya DDoS üçün istifadə edilən şəbəkəsi necə adlanır?",
                        options: [
                            "Botnet",
                            "Intranet",
                            "Ethernet",
                            "Subnet"
                        ],
                        correct: 0,
                        explanation: "Botnet zərərli proqramla yoluxdurulmuş və uzaqdan əmr qəbul edən cihazlar ('bot'lar) ordusudur."
                    },
                    {
                        type: "mcq",
                        question: "Ev və ofis IoT cihazlarının (kamera, router) Botnet-ə qoşulmasının ən birinci səbəbi nədir?",
                        options: [
                            "Zavoddan gələn standart parolların dəyişdirilməməsi və köhnəlmiş firmware",
                            "Cihazın rənginin ağ olması",
                            "Wi-Fi siqnalının zəif olması",
                            "Kabelin qısa olması"
                        ],
                        correct: 0,
                        explanation: "Mirai kimi IoT botnetləri məhz standart parollu və yenilənməmiş kameraları/routerləri hədəf alır."
                    }
                ]
            },
            {
                id: "m6_l2",
                title: "Gizli Giriş Vasitələri: Trojan və Uzaqdan İdarəetmə (RAT) Riskləri",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Qədim Troya atı əfsanəsindən adını götürən **Trojan** (Troya atı) özünü tamamilə faydalı, cəlbedici və ya zərərsiz bir tətbiq kimi təqdim edən (məsələn, pulsuz oyun, PDF çevirici, saxta sistem yeniləyicisi), lakin arxa planda gizli zərərli funksiyalar yerinə yetirən proqramdır.",
                    "Virus və Worm-dan fərqli olaraq Trojan öz-özünə çoxalmır — istifadəçini aldadaraq onu könüllü şəkildə endirib işə salmağa sövq edir. Onun ən təhlükəli növlərindən biri **RAT** (Remote Access Trojan) adlanır və yoluxmuş cihazdan kənara gizli əks-bağlantı quraraq icazəsiz uzaqdan giriş imkanı yaradır.",
                    "Trojan-lardan qorunmaq üçün proqramlar yalnız rəsmi tərtibatçı saytlarından və rəsmi mağazalardan endirilməli, rəqəmsal kod imzaları (**Code Signing**) və SHA-256 hash dəyərləri yoxlanmalı, sistemdə ikiqat uzantılı fayllara (`hesabat.pdf.exe`) diqqət yetirilməli və çıxan şəbəkə bağlantıları izlənməlidir."
                ],
                realCase: "Praktiki Nümunə: İstifadəçi axtarış sistemində çıxan sponsorlu saxta reklam saytından məşhur video montaj proqramı əvəzinə imzasız quraşdırıcı endirib; Windows SmartScreen-in 'Naməlum Naşir' xəbərdarlığına məhəl qoymadıqda arxa fonda məlumat oğurlayan Trojan işə düşüb.",
                importantNote: "Əməliyyat sistemində 'Fayl uzantılarını həmişə göstər' seçimini aktiv saxlayın ki, PDF ikonası daşıyan `faktura.pdf.exe` və ya `.scr` icra fayllarını dərhal görə biləsiniz!",
                lab: {
                    title: "Şübhəli Endirilmiş Faylın Metaverilənlərinin Yoxlanması",
                    prompt: "E-poçt əlavəsindən çıxan faylın xüsusiyyətlərini yoxlayın və onun Trojan daşıyıcısı olduğunu göstərən əlamətləri seçin:",
                    codeLabel: "FILE INSPECTOR // METADATA-AUDIT",
                    code: "Görünən İkona:        Adobe PDF Sənəd İkonası\nTam Fayl Adı:         Muqavile_2026_Imzali.pdf.exe\nFayl Tipi:            PE32+ Executable (Windows İcra Faylı)\nRəqəmsal İmza:        Yoxdur (Unsigned / Unknown Publisher)\nŞəbəkə Davranışı:     Naməlum xarici IP:4444 portuna çıxış cəhdi",
                    question: "Bu faylın sənəd deyil, təhlükəli Trojan olduğunu göstərən dəqiq faktlar hansılardır?",
                    options: [
                        "İkiqat uzantı (`.pdf.exe`), PE32+ icra faylı tipi, rəqəmsal imzanın olmaması və şübhəli xarici porta əlaqə cəhdi",
                        "Fayl adında '2026' rəqəminin olması",
                        "Fayl adında böyük hərflərin işlədilməsi",
                        "PDF sözünün 3 hərfdən ibarət olması"
                    ],
                    correct: 0,
                    explanation: "Əsl PDF sənədi `.exe` (PE32+ icra faylı) ola bilməz və özbaşına xarici TCP portuna çıxış bağlantısı açmır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Trojan (Troya atı) zərərli proqramının əsas fərqləndirici cəhəti nədir?",
                        options: [
                            "Özünü faydalı və ya qanuni proqram kimi maskalayaraq istifadəçini onu işə salmağa aldatması",
                            "Yalnız aparat klaviaturasında yaşaması",
                            "Öz-özünə bütün internetdəki serverləri yamaması",
                            "Şifrələmə açarlarını gücləndirməsi"
                        ],
                        correct: 0,
                        explanation: "Trojan sosial aldatma və saxta görünüş üzərindən istifadəçinin öz əli ilə quraşdırılmasına əsaslanır."
                    },
                    {
                        type: "fill",
                        question: "Proqramın həqiqətən rəsmi tərtibatçı tərəfindən buraxıldığını və dəyişdirilmədiyini kriptoqrafik təsdiqləyən mexanizm Code ______ (Rəqəmsal Kod İmzası) adlanır.",
                        options: ["Signing", "Folding", "Paging", "Sharding"],
                        correct: 0,
                        explanation: "Code Signing proqramın müəllifini və faylın yolda dəyişdirilmədiyini əməliyyat sistemi səviyyəsində təsdiqləyir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Windows-da 'Məlum fayl növləri üçün uzantıları gizlət' seçimi aktiv olduqda `sened.pdf.exe` faylı istifadəçiyə aldadıcı şəkildə `sened.pdf` kimi görünə bilər.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Uzantılar gizlədildikdə `.exe` hissəsi görünmür; buna görə fayl uzantılarının göstərilməsi həmişə açıq saxlanmalıdır."
                    },
                    {
                        type: "mcq",
                        question: "RAT (Remote Access Trojan) nə üçün xüsusilə təhlükəli hesab olunur?",
                        options: [
                            "Yoluxmuş cihaza uzaqdan gizli nəzarət və məlumat çıxarışı kanalı açdığı üçün",
                            "Yalnız şrift ölçüsünü 1 piksel böyütdüyü üçün",
                            "İnternet sürətini artırdığı üçün",
                            "Diskdəki boş yeri təmizlədiyi üçün"
                        ],
                        correct: 0,
                        explanation: "RAT arxa planda uzaqdan əmr qəbul edərək fayllara, ekrana və sessiyalara icazəsiz çıxış yarada bilir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Serverlərdən kənara gedən trafikə (Egress Traffic) heç bir məhdudiyyət qoyulmayıb. Təhlükəsizlik arxitektoru RAT və məlumat sızması riskini azaltmaq üçün nə təklif etməlidir?",
                        options: [
                            "Egress Filtering (Çıxış Trafiki Filtrləməsi) — serverlərin yalnız icazəli yeniləmə və iş ünvanlarına çıxışına icazə verib naməlum xarici bağlantıları bloklamaq",
                            "Bütün gələn portları da açmaq",
                            "Log yazılmasını dayandırmaq",
                            "Bütün proqramları root hüququ ilə işlətmək"
                        ],
                        correct: 0,
                        explanation: "Çox vaxt yalnız gələn trafik yoxlanır; Egress Filtering isə daxildən xaricə açılan icazəsiz əks-bağlantıları bloklayır."
                    },
                    {
                        type: "mcq",
                        question: "Açıq mənbəli rəsmi proqramı (məsələn, Linux ISO və ya quraşdırıcı) endirdikdən sonra faylın orijinallığını necə yoxlamaq olar?",
                        options: [
                            "Endirilmiş faylın yerli SHA-256 hash dəyərini hesablayıb rəsmi saytdakı SHA-256 dəyəri ilə qarşılaşdırmaq",
                            "Faylın adının uzunluğuna baxmaq",
                            "Faylın yaradılma saatına baxmaq",
                            "İkonanın rənginə güvənmək"
                        ],
                        correct: 0,
                        explanation: "SHA-256 yoxlaması faylda tək bir bit belə dəyişdirilibsə tamamilə fərqli nəticə çıxararaq saxtakarlığı dərhal aşkarlayır."
                    }
                ]
            },
            {
                id: "m6_l3",
                title: "Ransomware və Şantaj Mexanizmi: 3-2-1 Ehtiyat Nüsxə Strategiyası",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "**Ransomware** (Fidyə proqramı) cihazdakı və şəbəkə disklərindəki mühüm faylları güclü kriptoqrafik alqoritmlərlə sürətlə şifrələyərək əlçatmaz edən və açar qarşılığında fidyə tələb edən zərərli proqram növüdür. Müasir qruplar həmçinin şifrələməzdən əvvəl məlumatları kopyalayaraq sızdırmaqla hədələyən 'ikili şantaj' (double extortion) üsuluna əl atırlar.",
                    "Təhlükəsizlik qurumları fidyə ödəməməyi tövsiyə edir: ödəniş nə məlumatların qaytarılmasına, nə də təkrar hədəf seçilməməyə zəmanət verir və cinayət ekosistemini maliyyələşdirir.",
                    "Ransomware-ə qarşı ən sarsılmaz müdafiə profilaktika (MFA, yamalar, Least Privilege, makro/poçt filtri) ilə birlikdə **3-2-1-1 Ehtiyat Nüsxə (Backup) Qaydasıdır**: məlumatın azı **3** nüsxəsi, **2** fərqli mühitdə, **1** nüsxə uzaq məkanda və azı **1** nüsxə tamamilə oflayn (air-gapped) və ya silinməz (**Immutable Backup**) rejimdə saxlanmalıdır."
                ],
                realCase: "Praktiki Nümunə: Bir şirkətin əsas serverləri Ransomware ilə şifrələnsə də, şəbəkədən ayrılmış (immutable) ehtiyat nüsxələri toxunulmaz qaldığı üçün şirkət bir qəpik ödəmədən 6 saat ərzində bütün sistemini bərpa etdi.",
                importantNote: "Əgər ehtiyat nüsxə diskiniz əsas kompüterə həmişə adi yazma icazəli şəbəkə qovluğu (`Z:\\`) kimi qoşuludursa, Ransomware əsas fayllarla birlikdə ehtiyat nüsxənizi də şifrələyəcək! Backup mütləq təcrid və ya Immutable olmalıdır.",
                lab: {
                    title: "Ehtiyat Nüsxə (Backup) Arxitekturasının Dayanacaq Testi",
                    prompt: "Şirkətin cari ehtiyat nüsxə sxemini nəzərdən keçirin və Ransomware zamanı niyə uğursuz olacağını müəyyən edin:",
                    codeLabel: "BACKUP AUDIT // STORAGE-TOPOLOGY",
                    code: "Əsas Server:        10.0.1.10 (Fayl Serveri)\nBackup Diski:       10.0.1.11 (NAS qurğusu — Əsas serverə daimi 'Read/Write' SMB qovluğu kimi qoşulub)\nOflayn / Immutable: Yoxdur\nBərpa Testi:        Son 2 ildə heç vaxt yoxlanmayıb",
                    question: "Əsas serverə Ransomware düşərsə, bu backup sxemində nə baş verəcək?",
                    options: [
                        "NAS qurğusu daimi 'Read/Write' şəbəkə diski kimi qoşulu olduğu üçün Ransomware həm serveri, həm də backup fayllarını eyni anda şifrələyəcək",
                        "NAS qurğusu avtomatik özünü söndürüb qoruyacaq",
                        "SMB protokolu şifrələnmiş faylları qəbul etməyəcək",
                        "Heç bir fayl zərər görməyəcək"
                    ],
                    correct: 0,
                    explanation: "Daimi yazma (Read/Write) icazəsi ilə qoşulmuş şəbəkə diskləri yoluxmuş sistem tərəfindən adi qovluq kimi şifrələnir; backup ayrılmış kredensialla Pull rejimində və Immutable saxlanmalıdır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Ransomware CIA üçbucağının ilk növbədə hansı sütununu (ikili şantajda isə əlavə olaraq hansını) hədəf alır?",
                        options: [
                            "Əlçatanlığı və Tamlığı (ikili şantajda isə Məxfiliyi də)",
                            "Yalnız monitorun yenilənmə tezliyini",
                            "Yalnız klaviatura işığını",
                            "Heç birini"
                        ],
                        correct: 0,
                        explanation: "Faylların şifrələnib kilidlənməsi Əlçatanlığı kəsir, məlumatın oğurlanması isə Məxfiliyi pozur."
                    },
                    {
                        type: "fill",
                        question: "Müəyyən edilmiş müddət bitənə qədər hətta administrator hesabı ilə belə silinə və ya dəyişdirilə bilməyən ehtiyat nüsxə ______ Backup adlanır.",
                        options: ["Immutable", "Temporary", "Dynamic", "Volatile"],
                        correct: 0,
                        explanation: "Immutable (Dəyişməz / WORM — Write Once Read Many) saxlama hesab ələ keçirilsə belə köhnə nüsxələrin silinməsini bloklayır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Kompüterdə şübhəli kütləvi fayl şifrələnməsi (naməlum uzantılar peyda olması) başladıqda ilk addım digər şəbəkə disklərini qorumaq üçün cihazı dərhal şəbəkədən (Wi-Fi və Ethernet kabelindən) ayırmaqdır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Şəbəkə bağlantısını dərhal kəsmək şifrələmənin ortaq server qovluqlarına və digər cihazlara yayılmasını dayandırır."
                    },
                    {
                        type: "mcq",
                        question: "3-2-1 Ehtiyat Nüsxə qaydasının mənası nədir?",
                        options: [
                            "3 məlumat nüsxəsi, 2 fərqli daşıyıcı növü, 1 nüsxə kənar/uzaq məkanda (üstəgəl oflayn/immutable qoruma)",
                            "3 parol, 2 brauzer, 1 monitor",
                            "3 ildən bir 2 faylı 1 qovluğa köçürmək",
                            "3 firewall, 2 router, 1 kabel"
                        ],
                        correct: 0,
                        explanation: "3-2-1 strategiyası həm fiziki fəlakətə, həm disk sıradan çıxmasına, həm də kiber-şifrələməyə qarşı dayanıqlıq yaradır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Gündəlik sənəd işləri görən əməkdaş öz kompüterində yerli 'Administrator' əvəzinə adi 'Standard User' hesabı ilə işləyir. Bu, Ransomware riskini necə azaldır?",
                        options: [
                            "Zərərli proqram işə düşsə belə sistem xidmətlərini dəyişə, kölgə nüsxələrini (Shadow Copies) silə və digər istifadəçi sahələrinə keçə bilmir",
                            "Heç bir təsiri olmur",
                            "İnterneti tamamilə bağlayır",
                            "Bütün faylları gizlədir"
                        ],
                        correct: 0,
                        explanation: "Ən Az İmtiyaz (Least Privilege) prinsipi zərərli kodun sistem səviyyəli dağıdıcı əmrlər icra etməsinin qarşısını alır."
                    },
                    {
                        type: "mcq",
                        question: "Ehtiyat nüsxənin həqiqətən işlək olduğuna əmin olmaq üçün hansı addım mütləqdir?",
                        options: [
                            "Müntəzəm olaraq təcrid olunmuş mühitdə Bərpa Testi (Restore Drill) keçirmək",
                            "Yalnız faylın adına baxmaq",
                            "Backup diskini heç vaxt yoxlamamaq",
                            "Yalnız loqo şəklinə baxmaq"
                        ],
                        correct: 0,
                        explanation: "Bərpa olunub yoxlanmamış ehtiyat nüsxə zədəli və ya yarımçıq çıxa bilər; müntəzəm Restore testi vacibdir."
                    }
                ]
            },
            {
                id: "m6_l4",
                title: "İzləmə Proqramları: Spyware və Keylogger Müdafiəsi",
                duration: "11 dəq",
                xpReward: 95,
                theory: [
                    "Ransomware öz varlığını dərhal elan etdiyi halda, **Spyware** (Casus proqram) və **Infostealer** növləri mümkün qədər uzun müddət səssiz və görünməz qalmağa çalışır. Onların məqsədi sistemə zərər vurmadan istifadəçi fəaliyyətini, brauzerdə açıq saxlanmış sessiya tokenlərini və mübadilə buferini (clipboard) toplamaqdır.",
                    "**Keylogger** isə klaviaturada basılan hər bir düyməni qeydə alan proqram və ya fiziki USB keçid qurğusudur. İstifadəçi parol meneceri işlətməyib şifrəsini hər dəfə əllə yazdıqda və 2FA aktiv olmadıqda Keylogger həmin parolu asanlıqla ələ keçirə bilir.",
                    "Müdafiə üçün ictimai kompüterlərdə şəxsi hesablara daxil olmamaq, USB portlara naməlum aralıq keçidlər qoşulmadığına baxmaq, brauzerin şifrəsiz daxili parol yaddaşı əvəzinə şifrələnmiş Parol Meneceri və **FIDO2 / TOTP MFA** istifadə etmək, həmçinin avto-başlama (Startup) proseslərini müntəzəm yoxlamaq lazımdır."
                ],
                realCase: "Praktiki Nümunə: İnternet-klubdakı ümumi kompüterdə klaviatura kabelinin arxasına kiçik fiziki aparat keylogger taxılmışdı; yalnız birdəfəlik TOTP və FIDO2 açarı aktiv olan istifadəçinin hesabına giriş cəhdi uğursuz oldu.",
                importantNote: "Ümumi və ya etibar etmədiyiniz kompüterlərdə (internet-klub, kitabxana, lobbi) heç vaxt əsas e-poçt, bank və ya iş hesablarınıza şifrə yazaraq daxil olmayın!",
                lab: {
                    title: "Sistem Avto-Başlama (Startup) Siyahısının Yoxlanması",
                    prompt: "Kompüter açılarkən avtomatik işə düşən proqramların siyahısına baxın və şübhəli casus prosesi müəyyən edin:",
                    codeLabel: "PROCESS AUDIT // STARTUP-ENTRIES",
                    code: "1. Windows Security Notification   | Yol: C:\\Windows\\System32\\SecurityHealthSystray.exe | İmza: Microsoft Windows (Doğrulanıb)\n2. Audio Driver Helper             | Yol: C:\\Program Files\\Realtek\\Audio\\RtkAudUService64.exe | İmza: Realtek Semiconductor (Doğrulanıb)\n3. WinKeySync_Updater              | Yol: C:\\Users\\User\\AppData\\Local\\Temp\\svch0st_log.exe | İmza: YOXDUR | Aktivlik: Hər 5 dəqiqədən bir xarici IP-yə kiçik POST paketləri",
                    question: "3-cü sətirdəki prosesin şübhəli Spyware/Keylogger olduğunu hansı əlamətlər göstərir?",
                    options: [
                        "`Temp` qovluğundan işləməsi, sistem prosesini rəqəmlə təqlid etməsi (`svch0st`), imzasız olması və dövri olaraq xarici ünvana məlumat ötürməsi",
                        "`System32` qovluğunda Microsoft imzalı prosesin olması",
                        "`Program Files` qovluğunda səs drayverinin olması",
                        "Proses adında ingilis hərflərinin olması"
                    ],
                    correct: 0,
                    explanation: "Qanuni Windows `svchost.exe` yalnız `C:\\Windows\\System32` daxilində Microsoft imzası ilə işləyir; `Temp` qovluğunda `0` rəqəmi ilə adlandırılmış imzasız fayl klassik maskalanmadır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Keylogger-in əsas təhlükəsi nədir?",
                        options: [
                            "Klaviaturada yığılan şifrələri, mesajları və məxfi mətnləri gizlicə qeydə alması",
                            "Monitorun ölçüsünü kiçiltməsi",
                            "Printerin mürəkkəbini azaltması",
                            "Wi-Fi adını dəyişdirməsi"
                        ],
                        correct: 0,
                        explanation: "Keylogger istifadəçinin klaviatura daxiletmələrini sistem və ya aparat səviyyəsində izləyir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Keylogger həm proqram təminatı, həm də klaviatura kabeli ilə kompüter arasına taxılan kiçik fiziki aparat qurğusu şəklində ola bilər.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Fiziki USB keylogger-lər xüsusilə nəzarətsiz ictimai kompüterlərdə və açıq terminallarda risk yaradır."
                    },
                    {
                        type: "fill",
                        question: "İstifadəçidən xəbərsiz brauzerdə saxlanmış şifrələri, sessiya cookie-lərini və kriptovalyuta pulqabı fayllarını toplamağa yönəlmiş casus proqram növü ______ (Məlumat oğurlayıcı) adlanır.",
                        options: ["Infostealer", "Hypervisor", "Compiler", "Scheduler"],
                        correct: 0,
                        explanation: "Infostealer-lər quraşdırılan kimi brauzer yerli bazalarını oxuyub sessiya tokenlərini çıxarmağa çalışır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Cihazda gizli keylogger olsa belə, hansı autentifikasiya üsulu hücumçunun təkrar giriş etməsinin qarşısını alır?",
                        options: [
                            "Fiziki FIDO2 təhlükəsizlik açarı / Passkey və ya hər 30 saniyədə dəyişən birdəfəlik TOTP MFA",
                            "Şifrəni çox yavaş yazmaq",
                            "Şifrəni böyük hərflərlə yazmaq",
                            "Eyni şifrəni iki dəfə yazmaq"
                        ],
                        correct: 0,
                        explanation: "FIDO2 kriptoqrafik imzası klaviaturadan keçmir, TOTP kodu isə saniyələr sonra etibarsız olur."
                    },
                    {
                        type: "mcq",
                        question: "Mobil cihazlarda və noutbuklarda kamera və mikrofonun gizli casus proqram tərəfindən açılıb-açılmadığını necə nəzarətdə saxlamaq olar?",
                        options: [
                            "Əməliyyat sisteminin məxfilik indikatorlarına (kamera/mikrofon aktivlik işığına), tətbiq icazələrinə nəzarət etmək və fiziki kamera qapağından istifadə etmək",
                            "Ekran parlaqlığını maksimuma qaldırmaq",
                            "Səsi artırmaq",
                            "Divar kağızını dəyişmək"
                        ],
                        correct: 0,
                        explanation: "Tətbiq icazələrini məhdudlaşdırmaq və fiziki kamera örtüyü istifadə etmək icazəsiz görüntü izləməsini tam bağlayır."
                    },
                    {
                        type: "mcq",
                        question: "Parol menecerində şifrəni mübadilə buferinə (Clipboard / Kopyala) götürdükdən sonra hansı təhlükəsizlik funksiyası aktiv olmalıdır?",
                        options: [
                            "Mübadilə buferinin 15–30 saniyə sonra avtomatik təmizlənməsi",
                            "Buferin həmişəlik yaddaşda saxlanması",
                            "Şifrənin açıq fayla yazılması",
                            "Bildiriş pəncərəsində ucadan oxunması"
                        ],
                        correct: 0,
                        explanation: "Arxa fondakı tətbiqlər mübadilə buferini oxuya bildiyi üçün parol menecerləri buferi bir neçə saniyə sonra avtomatik sıfırlayır."
                    }
                ]
            },
            {
                id: "m6_l5",
                title: "Sandbox İzolyasiyası və Müasir Antivirus / EDR Məntiqi",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "Klassik Antivirus proqramları əsasən **İmza əsaslı** (Signature-based) üsulla işləyirdi: məlum zərərli faylların hash və bayt şablonları böyük bazada saxlanır və diskdəki fayllarla müqayisə olunurdu. Lakin zərərli faylın tək bir baytı dəyişdirildikdə onun hash imzası tamamilə dəyişir.",
                    "Buna görə müasir müdafiə sistemləri və **EDR** (Endpoint Detection and Response) platformaları **Evristik** və **Davranış Analizi** (Behavioral Analysis) tətbiq edir: faylın adına və ya hash-inə deyil, *nə etməyə çalışdığına* baxır (məsələn, birdən-birə yüzlərlə sənədi şifrələməyə başlaması və ya başqa prosesin yaddaşına müdaxilə etməsi).",
                    "Naməlum və şübhəli faylları yoxlamaq üçün isə **Sandbox** (Qum qutusu) texnologiyasından istifadə olunur: fayl əsas əməliyyat sistemindən və real şəbəkədən tam təcrid olunmuş virtual mühitdə işə salınır, davranışı müşahidə edilir və əsas sistemə heç bir zərər toxunmur."
                ],
                realCase: "Praktiki Nümunə: Korporativ poçt şlüzü yeni və bazada imzası olmayan əlavə faylı istifadəçiyə çatdırmazdan əvvəl avtomatik bulud Sandbox-da açıb; faylın arxa planda sistem qeydiyyatını dəyişməyə çalışdığı görülərək məktub bloklanıb.",
                importantNote: "Şübhəli bir faylı heç vaxt öz əsas iş və ya şəxsi əməliyyat sisteminizdə 'görüm nədir' deyə açmayın — analiz yalnız şəbəkəsi təcrid olunmuş Sandbox və ya Virtual Maşında aparılır!",
                lab: {
                    title: "EDR Davranış Xəbərdarlığının Qiymətləndirilməsi",
                    prompt: "EDR sisteminin imza bazasında olmayan yeni fayl barədə çıxardığı davranış telemetriyasına baxın:",
                    codeLabel: "EDR TELEMETRY // BEHAVIOR-ALERT",
                    code: "Fayl:                invoice_viewer.exe (Hash bazada yoxdur — Yeni fayl)\nValideyn Proses:     outlook.exe\nMüşahidə Olunan Hərəkətlər:\n  [1] 2 saniyə ərzində 'Documents' qovluğunda 180 faylı oxuyub yenidən yazmağa cəhd etdi\n  [2] Sistem bərpa nöqtələrini silmək əmri çağırdı\nEDR Qərarı:          Proses dərhal donduruldu və karantinə alındı.",
                    question: "Faylın hash imzası əvvəlcədən bazada olmadığı halda EDR onu necə dayandıra bildi?",
                    options: [
                        "Davranış Analizi (Behavioral Detection) vasitəsilə — kütləvi fayl dəyişdirmə və bərpa nöqtələrini silmə hərəkətini Ransomware davranışı kimi tanıdı",
                        "Faylın adının ingiliscə olmasına görə",
                        "Outlook proqramının rənginə görə",
                        "Təsadüfən bütün proqramları sildiyi üçün"
                    ],
                    correct: 0,
                    explanation: "Davranış əsaslı EDR faylın əvvəllər görülüb-görülməməsindən asılı olmayaraq dağıdıcı əməliyyat zəncirini real vaxtda bloklayır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "İmza əsaslı (Signature-based) antivirus yoxlamasının əsas məhdudiyyəti nədir?",
                        options: [
                            "Əvvəllər heç vaxt görülməmiş (yeni yaradılmış və ya dəyişdirilmiş hash-li) zərərli faylları təkbaşına tanıya bilməməsi",
                            "Məlum köhnə virusları tapa bilməməsi",
                            "Yalnız şəkil fayllarını yoxlaması",
                            "İnternetsiz işləyə bilməməsi"
                        ],
                        correct: 0,
                        explanation: "İmza bazası yalnız artıq məlum olan nümunələri tanıyır; yeni variantlar üçün evristik və davranış analizi şərtdir."
                    },
                    {
                        type: "fill",
                        question: "Şübhəli proqramın əsas sistemə və şəbəkəyə zərər vura bilməyəcəyi tam təcrid olunmuş sınaq mühiti ______ adlanır.",
                        options: ["Sandbox", "Backdoor", "Gateway", "Keyring"],
                        correct: 0,
                        explanation: "Sandbox (Qum qutusu) kodu izolyasiya olunmuş konteyner və ya virtual mühitdə təhlükəsiz müşahidə etməyə imkan verir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Müasir veb brauzerlər (Chrome, Firefox, Edge) hər bir açıq vərəqi (tab) öz Sandbox prosesində işlədir ki, bir saytdakı xəta bütün əməliyyat sisteminə keçə bilməsin.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Brauzer Sandbox arxitekturası veb səhifə kodunu əməliyyat sisteminin fayl və yaddaş sahəsindən təcrid edir."
                    },
                    {
                        type: "mcq",
                        question: "EDR (Endpoint Detection and Response) sistemini sadə klassik antivirusdan üstün edən nədir?",
                        options: [
                            "Cihazdakı proses ağacını və davranışları real vaxtda izləməsi, anomaliyanı dondurması və SOC komandasına cihazı uzaqdan təcrid etmək imkanı verməsi",
                            "Daha çox reklam göstərməsi",
                            "Yalnız ayda bir dəfə işləməsi",
                            "Firewall-u əvəz edib söndürməsi"
                        ],
                        correct: 0,
                        explanation: "EDR davamlı davranış telemetriyası və sürətli insident reaksiyası (izolyasiya, proses dayandırma) təmin edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Antivirus və ya EDR bir faylı karantinə (Quarantine) aldıqda həmin faylla nə baş verir?",
                        options: [
                            "Fayl icra oluna bilməyəcək şəkildə şifrələnib təcrid olunmuş təhlükəsiz qovluğa köçürülür ki, sistemə zərər vurmasın və lazım gələrsə təhlil edilsin",
                            "Fayl dərhal bütün şəbəkəyə göndərilir",
                            "Fayl avtomatik işə salınır",
                            "Fayl sistem qovluğuna kopyalanır"
                        ],
                        correct: 0,
                        explanation: "Karantin faylın icra icazəsini və strukturunu bağlayaraq onu zərərsizləşdirir, eyni zamanda yanlış pozitiv halı üçün bərpa imkanı saxlayır."
                    },
                    {
                        type: "mcq",
                        question: "Şirkət kompüterlərində yalnız əvvəlcədən təsdiqlənmiş rəsmi proqramların işə düşməsinə icazə verib bütün digər naməlum `.exe`/skriptləri bloklayan yüksək müdafiə qaydası necə adlanır?",
                        options: [
                            "Application Allowlisting (Tətbiq Ağ Siyahısı — məs. AppLocker / WDAC)",
                            "Open Relay",
                            "Port Mirroring",
                            "Auto-Play"
                        ],
                        correct: 0,
                        explanation: "Application Allowlisting naməlum və təsdiqsiz icra fayllarının işə düşməsini kökündən əngəlləyir."
                    }
                ]
            }
        ]
    },
    {
        id: "mod_7",
        number: 7,
        icon: "🕸️",
        title: "Veb Təhlükəsizliyinə Giriş",
        subtitle: "OWASP Top 10 anlayışı, SQL Injection məntiqi, XSS, CSRF və Cookie/Session təhlükəsizliyi",
        level: "İrəli",
        lessons: [
            {
                id: "m7_l1",
                title: "OWASP Top 10 Anlayışı və Veb Təhlükəsizlik Arxitekturası",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "Müasir dövrdə bankçılıqdan dövlət xidmətlərinə qədər əksər kritik sistemlər veb brauzer və API-lər üzərindən işləyir. Şəbəkə firewall-u 443 (HTTPS) portunu açıq saxlamağa məcbur olduğu üçün veb tətbiqin öz kodundakı məntiqi və memarlıq boşluqları ən əsas hədəf nöqtəsinə çevrilir.",
                    "**OWASP** (Open Worldwide Application Security Project) veb təhlükəsizliyini standartlaşdıran qlobal qeyri-kommersiya təşkilatıdır. Onun dərc etdiyi **OWASP Top 10** sənədi dünyada veb tətbiqlərdə ən kritik hesab olunan 10 risk kateqoriyasını (məsələn, Pozulmuş Giriş Nəzarəti / Broken Access Control, Kriptoqrafik Çatışmazlıqlar, İnjeksiya və Təhlükəsizlik Yanlış Konfiqurasiyaları) ümumiləşdirir.",
                    "Veb müdafiəsinin qızıl qaydası budur: **Müştəri tərəfdən (brauzerdən) gələn heç bir məlumata kor-koranə güvənmək olmaz**. JavaScript ilə frontend-də edilən yoxlama yalnız rahatlıq üçündür; əsl avtorizasiya və giriş validasiyası həmişə server tərəfdə icra edilməlidir."
                ],
                realCase: "Praktiki Nümunə: Bir tətbiqdə 'Sil' düyməsi adi istifadəçilər üçün sadəcə CSS ilə gizlədilmişdi, lakin arxadakı `/api/delete` endpoint-ində server tərəfli rol yoxlaması unudulmuşdu — bu, OWASP Top 10 siyahısında 1-ci yerdə dayanan Broken Access Control boşluğudur.",
                importantNote: "Frontend (HTML/CSS/JS) yoxlamaları istifadəçi tərəfindən brauzerdə dəyişdirilə və ya API sorğusu ilə tamamilə yan keçilə bilər; hər təhlükəsizlik qərarı mütləq backend serverdə yoxlanmalıdır!",
                lab: {
                    title: "API Giriş Nəzarəti (Access Control) Kodunun Auditi",
                    prompt: "Aşağıdakı server API kod parçasına baxın və OWASP Top 10 üzrə hansı əsas yoxlamanın çatışmadığını müəyyənləşdirin:",
                    codeLabel: "BACKEND ROUTE // INVOICE-ENDPOINT",
                    code: "app.get('/api/invoices/:invoiceId', authenticateUser, async (req, res) => {\n    // İstifadəçi sistemə daxil olub (req.user.id mövcuddur),\n    // lakin sənədin kimə aid olduğu yoxlanmadan birbaşa qaytarılır:\n    const invoice = await db.findInvoiceById(req.params.invoiceId);\n    return res.json(invoice);\n});",
                    question: "Bu kodda hansı boşluq var və necə düzəldilməlidir?",
                    options: [
                        "Broken Access Control (IDOR) — sənəd qaytarılmazdan əvvəl `invoice.ownerId === req.user.id` sahiblik yoxlaması aparılmalıdır",
                        "Şrift ölçüsü kiçikdir — CSS əlavə olunmalıdır",
                        "`async` açar sözü işlədilməməlidir",
                        "JSON əvəzinə XML qaytarılmalıdır"
                    ],
                    correct: 0,
                    explanation: "Təkcə istifadəçinin daxil olmasını (`authenticateUser`) yoxlamaq kifayət deyil; onun konkret həmin sənədə icazəsi (`authorization`) serverdə mütləq yoxlanmalıdır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "OWASP Top 10 sənədinin əsas məqsədi nədir?",
                        options: [
                            "Veb tətbiqlərdə ən kritik 10 təhlükəsizlik risk kateqoriyasını tanıtmaq və müdafiə standartı formalaşdırmaq",
                            "Ən sürətli 10 oyun kompüterini sıralamaq",
                            "Yeni proqramlaşdırma dili yaratmaq",
                            "İnternet provayderlərinin qiymətlərini müəyyən etmək"
                        ],
                        correct: 0,
                        explanation: "OWASP Top 10 tərtibatçılar və təhlükəsizlik mühəndisləri üçün qlobal veb risk bələdçisidir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: HTML formasında `<input maxlength='10' required>` yazmaq server tərəfdə məlumat yoxlamasına olan ehtiyacı tamamilə aradan qaldırır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Brauzerdən kənar birbaşa göndərilən HTTP sorğusu HTML atributlarını tamamilə nəzərə almaya bilər; server validasiyası mütləqdir."
                    },
                    {
                        type: "fill",
                        question: "Son OWASP Top 10 siyahısında 1-ci sırada yer alan, istifadəçilərin öz səlahiyyətlərindən kənar məlumat və əməliyyatlara çıxış əldə etməsi riski Broken ______ Control adlanır.",
                        options: ["Access", "Screen", "Audio", "Pixel"],
                        correct: 0,
                        explanation: "Broken Access Control (Pozulmuş Giriş Nəzarəti) müasir veb və API-lərdə ən geniş yayılmış kritik riskdir."
                    },
                    {
                        type: "mcq",
                        question: "İstehsalat (Production) mühitində açıq unudulmuş detallı sazlama (Debug / Stack Trace) xəta səhifələri hansı OWASP kateqoriyasına daxildir?",
                        options: [
                            "Security Misconfiguration (Təhlükəsizlik Yanlış Konfiqurasiyası)",
                            "Hardware Overheating",
                            "Optical Fiber Loss",
                            "Battery Drain"
                        ],
                        correct: 0,
                        explanation: "Açıq qalmış Debug rejimi daxili fayl yollarını, kitabxana versiyalarını və konfiqurasiya sirlərini kənara sızdırır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Yeni veb layihə hazırlayırsınız. Təhlükəsizliyi hansı mərhələdə əlavə etmək ən az xərcli və ən effektivdir?",
                        options: [
                            "Layihənin lap əvvəlindən — memarlıq və kodlaşdırma mərhələsindən (Secure by Design / Shift-Left yanaşması)",
                            "Sayt sındırıldıqdan 1 il sonra",
                            "Heç vaxt — yalnız dizayna fokuslanmaqla",
                            "Yalnız loqo dəyişəndə"
                        ],
                        correct: 0,
                        explanation: "Memarlıq mərhələsində qurulan təhlükəsizlik sonradan yamamaqdan dəfələrlə ucuz və etibarlıdır."
                    },
                    {
                        type: "mcq",
                        question: "Layihədə istifadə olunan üçüncü tərəf açıq mənbəli kitabxanalarda (npm, pip və s.) məlum boşluqları izləmək hansı riskdən qoruyur?",
                        options: [
                            "Vulnerable and Outdated Components (Zəif və Köhnəlmiş Komponentlər / Təchizat Zənciri riski)",
                            "Monitorun sönməsi",
                            "Klaviatura gecikməsi",
                            "Səs küy"
                        ],
                        correct: 0,
                        explanation: "Müasir tətbiqlər yüzlərlə hazır paketdən asılı olduğu üçün asılılıqların müntəzəm təhlükəsizlik yoxlaması (SCA) vacibdir."
                    }
                ]
            },
            {
                id: "m7_l2",
                title: "SQL Injection (SQLi) Məntiqi və Parametrləşdirilmiş Sorğular",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "**SQL Injection (SQLi)** veb tətbiqin istifadəçidən gələn yoxlanılmamış məlumatı birbaşa SQL sorğu mətninə (`+` və ya şablon sətirləri ilə) birləşdirməsi nəticəsində yaranan təhlükəli boşluqdur.",
                    "Kök səbəb çox aydındır: verilənlər bazası mühərriki sətir birləşdirildikdə hansı hissənin tərtibatçının yazdığı **SQL əmri**, hansı hissənin isə istifadəçinin göndərdiyi **adi məlumat (data)** olduğunu fərqləndirə bilmir. Xüsusi dırnaq və məntiqi operatorlar daxil olduqda sorğunun məntiqi strukturu dəyişə bilər.",
                    "SQLi-yə qarşı ən qəti və standart müdafiə **Prepared Statements (Parametrləşdirilmiş Sorğular)** istifadə etməkdir. Bu zaman əvvəlcə bazaya yalnız sabit SQL şablonu (`?` və ya `$1` yer tutucuları ilə) göndərilib kompilyasiya olunur, istifadəçi dəyəri isə tamamilə ayrı məlumat paketində ötürülür — beləliklə daxil edilən heç bir simvol SQL əmri kimi icra oluna bilmir."
                ],
                realCase: "Praktiki Nümunə: Köhnə axtarış modulunda sətir birləşdirməsi parametrləşdirilmiş sorğu (`cursor.execute('SELECT ... WHERE code = ?', (code,))`) ilə əvəz edildikdən sonra istənilən xüsusi simvol sadəcə adi axtarış mətni kimi emal olunaraq boşluq kökündən bağlandı.",
                importantNote: "Qara siyahı (blacklist) ilə tək-tək sözləri (`SELECT`, `DROP`) silməyə çalışmaq etibarlı müdafiə DEYİL; yeganə tam həll bütün baza sorğularında Prepared Statements (Parametrləşdirilmiş sorğular) tətbiq etməkdir!",
                lab: {
                    title: "Verilənlər Bazası Sorğu Kodunun Təhlükəsizlik Müqayisəsi",
                    prompt: "Aşağıdakı Python verilənlər bazası koduna baxın və təhlükəli sətirlə təhlükəsiz həlli müqayisə edin:",
                    codeLabel: "DB LAYER // QUERY-REVIEW",
                    code: "# Sətir 1 (Zəif Yanaşma):\nquery_bad = f\"SELECT id, email FROM users WHERE username = '{user_input}'\"\ncursor.execute(query_bad)\n\n# Sətir 2 (Təhlükəsiz Yanaşma):\ncursor.execute(\"SELECT id, email FROM users WHERE username = ?\", (user_input,))",
                    question: "Sətir 2 nə üçün SQL Injection riskini tamamilə aradan qaldırır?",
                    options: [
                        "Sorğu strukturunu əvvəlcədən sabitləyir və `user_input` dəyərini heç vaxt icra olunan SQL kodu kimi deyil, yalnız xalis parametr dəyəri kimi emal edir",
                        "Daha qısa göründüyü üçün",
                        "Verilənlər bazasını silib yenidən yaratdığı üçün",
                        "İstifadəçi adını ekranda gizlətdiyi üçün"
                    ],
                    correct: 0,
                    explanation: "Parametrləşdirilmiş sorğuda (`?`) SQL parseri əmr ağacını əvvəlcədən qurur; ötürülən parametr içində dırnaq işarəsi olsa belə əmr ağacını dəyişdirə bilmir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "SQL Injection boşluğunun yaranmasının əsas texniki kök səbəbi nədir?",
                        options: [
                            "İstifadəçi məlumatının (data) SQL əmri (code) ilə ayrılmadan birbaşa sorğu mətninə birləşdirilməsi",
                            "Cədvəldə çox sütun olması",
                            "Serverdə SSD disk işlədilməsi",
                            "Saytda şəkillərin çox olması"
                        ],
                        correct: 0,
                        explanation: "Kod və məlumatın eyni mətndə qarışması parserin məlumatı əmr kimi şərh etməsinə şərait yaradır."
                    },
                    {
                        type: "fill",
                        question: "SQL sorğusunda dəyişənləri `?` və ya `$1` yer tutucuları ilə ayıraraq təhlükəsiz icra edən mexanizm ______ Statements adlanır.",
                        options: ["Prepared", "Broken", "Floating", "Random"],
                        correct: 0,
                        explanation: "Prepared Statements (Parametrləşdirilmiş sorğular) SQLi-yə qarşı 1 nömrəli sənaye standartıdır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: ORM kitabxanaları (məsələn, Prisma, SQLAlchemy, Hibernate) standart metodlarından düzgün istifadə etdikdə arxa planda avtomatik olaraq parametrləşdirilmiş sorğular qurur.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Müasir ORM-lər standart sorğu metodlarında parametrləşdirmə tətbiq edir (lakin xam `raw SQL` yazarkən yenə parametr ötürülməlidir)."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Veb tətbiqinizin verilənlər bazasına qoşulmaq üçün işlətdiyi hesab `root / superuser` səlahiyyətinə malikdir. Ən Az İmtiyaz prinsipinə görə bu necə düzəldilməlidir?",
                        options: [
                            "Tətbiq üçün yalnız öz cədvəllərində lazımi `SELECT/INSERT/UPDATE` icazəsi olan ayrıca məhdud DB istifadəçisi yaratmaq (`DROP`, sistem fayl oxuma və digər bazalara çıxışı bağlamaq)",
                            "Superuser şifrəsini boş qoymaq",
                            "Bütün cədvəlləri silmək",
                            "DB portunu internetə açmaq"
                        ],
                        correct: 0,
                        explanation: "Məhdud DB hesabı hər hansı tətbiq xətası baş versə belə sistem səviyyəli əmrlərin və digər bazalara təsirin qarşısını alır."
                    },
                    {
                        type: "mcq",
                        question: "İstehsalat saytında istifadəçiyə xam SQL sintaksis xətalarını (`SQLSTATE[42000]...`) olduğu kimi ekranda göstərmək niyə təhlükəlidir?",
                        options: [
                            "Verilənlər bazasının növünü, cədvəl və sütun adlarını kənar şəxslərə açıq şəkildə sızdırdığı üçün",
                            "Şrift rəngi qırmızı olduğu üçün",
                            "Brauzerin səsini açdığı üçün",
                            "Ekran ölçüsünü dəyişdiyi üçün"
                        ],
                        correct: 0,
                        explanation: "Detallı texniki xətalar yalnız serverin daxili qorunan loquna yazılmalı, istifadəçiyə isə ümumi təhlükəsiz xəta mesajı göstərilməlidir."
                    },
                    {
                        type: "mcq",
                        question: "URL-də `id=42` kimi yalnız tam ədəd gözlənilən parametr gəldikdə Prepared Statement ilə yanaşı hansı əlavə qat tətbiq edilməlidir?",
                        options: [
                            "Ciddi Tip və Giriş Validasiyası (dəyərin müsbət tam ədəd olduğunu serverdə yoxlamaq)",
                            "Bütün rəqəmləri qadağan etmək",
                            "HTTPS-i söndürmək",
                            "Cookie-ləri silmək"
                        ],
                        correct: 0,
                        explanation: "Giriş validasiyası və parametrləşdirmə birlikdə Dərinləşdirilmiş Müdafiə (Defense in Depth) yaradır."
                    }
                ]
            },
            {
                id: "m7_l3",
                title: "Cross-Site Scripting (XSS) Növləri və Çıxış Kodlaşdırması",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "**Cross-Site Scripting (XSS)** veb tətbiqin təmizlənməmiş istifadəçi məlumatını HTML səhifəsinin daxilinə yerləşdirməsi nəticəsində başqa istifadəçilərin brauzerində icazəsiz JavaScript kodunun işə düşməsi boşluğudur.",
                    "XSS üç əsas formada rast gəlinir: **Stored XSS** (məsələn, şərh və ya profil sahəsi bazada saxlanır və həmin səhifəni açan hər kəsdə işləyir), **Reflected XSS** (URL parametrindəki dəyər server cavabında dərhal əks olunur) və **DOM-based XSS** (serverə getmədən müştəri tərəfdəki JavaScript-in təhlükəsiz olmayan `innerHTML` kimi metodlarla mətni DOM-a yazması).",
                    "Əsas müdafiə üçqatlıdır: (1) Mətni ekrana çıxararkən kontekstual **Output Encoding / Escaping** (`<`, `>`, `&`, `\"`, `'` simvollarını `&lt;`, `&gt;` HTML varlıqlarına çevirmək) və JS-də `innerHTML` əvəzinə **`textContent`** işlətmək, (2) Zəngin HTML lazımdırsa `DOMPurify` ilə təmizləmək, (3) Güclü **Content-Security-Policy (CSP)** başlığı və `HttpOnly` cookie bayrağı qurmaq."
                ],
                realCase: "Praktiki Nümunə: Rəy bölməsində tərtibatçı `div.innerHTML = userComment` əvəzinə `div.textContent = userComment` yazdıqda brauzer daxil edilən istənilən teqi kod kimi deyil, tamamilə zərərsiz adi yazı kimi göstərərək DOM XSS riskini bağladı.",
                importantNote: "İstifadəçidən gələn sadə mətni DOM-a əlavə edərkən heç vaxt `innerHTML` işlətməyin — həmişə `textContent` (və ya React/Vue kimi müasir freymvorkların standart avtomatik escape mexanizmini) istifadə edin!",
                lab: {
                    title: "Frontend DOM Render Kodunun Təhlükəsizlik Yoxlanması",
                    prompt: "Axtarış nəticəsini ekranda göstərən JavaScript funksiyasına baxın və təhlükəsiz düzəlişi seçin:",
                    codeLabel: "FRONTEND JS // DOM-SINK-AUDIT",
                    code: "const params = new URLSearchParams(window.location.search);\nconst query = params.get('q') || '';\n\n// Cari təhlükəli sətir:\ndocument.getElementById('searchTitle').innerHTML = 'Axtarış nəticəsi: ' + query;",
                    question: "Bu sətri DOM-based XSS riskindən tam qorumaq üçün necə dəyişmək lazımdır?",
                    options: [
                        "`innerHTML` əvəzinə `textContent` istifadə etmək: `document.getElementById('searchTitle').textContent = 'Axtarış nəticəsi: ' + query;`",
                        "Dəyişənin adını `q2` etmək",
                        "Şrift rəngini boz etmək",
                        "`var` açar sözündən istifadə etmək"
                    ],
                    correct: 0,
                    explanation: "`textContent` heç vaxt mətni HTML və ya JavaScript kimi parse etmir; bütün xüsusi simvolları təhlükəsiz adi mətn kimi göstərir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Verilənlər bazasında (məsələn, forum şərhində) yadda saxlanaraq səhifəyə daxil olan bütün ziyarətçilərə təsir edən XSS növü hansıdır?",
                        options: [
                            "Stored (Persistent) XSS",
                            "Ping Flood",
                            "ARP Spoofing",
                            "Disk Failure"
                        ],
                        correct: 0,
                        explanation: "Stored XSS bazada qalıcı saxlandığı üçün həmin məzmunu açan hər bir istifadəçinin brauzerinə çatdırılır."
                    },
                    {
                        type: "fill",
                        question: "`<` və `>` kimi xüsusi simvolların `&lt;` və `&gt;` şəklinə çevrilərək brauzerdə icra olunmasının qarşısının alınması Output ______ (Çıxış Kodlaşdırması) adlanır.",
                        options: ["Encoding", "Routing", "Paging", "Threading"],
                        correct: 0,
                        explanation: "Output Encoding brauzerə həmin simvolların HTML teqi deyil, adi mətn olduğunu bildirir."
                    },
                    {
                        type: "mcq",
                        question: "Brauzerə yalnız icazə verilmiş rəsmi mənbələrdən JavaScript yükləməyi əmr edən və sətirdaxili icazəsiz skriptləri bloklayan HTTP başlığı hansıdır?",
                        options: [
                            "Content-Security-Policy (CSP)",
                            "Accept-Encoding",
                            "Keep-Alive",
                            "Content-Length"
                        ],
                        correct: 0,
                        explanation: "CSP (Content-Security-Policy) XSS-ə qarşı ən güclü ikinci müdafiə qatıdır və icazəsiz inline skriptlərin icrasını bloklayır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Sessiya cookie-sinə `HttpOnly` bayrağı verildikdə səhifədəki JavaScript `document.cookie` vasitəsilə həmin sessiya cookie-sini oxuya bilmir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "`HttpOnly` bayrağı sessiya identifikatorunu JavaScript mühitindən gizlədərək cookie oğurluğu riskini kəskin azaldır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bloq platformasında müəlliflərə qalın/kursiv formatlı zəngin mətn yazmağa icazə verməlisiniz (`textContent` bütün formatı silir). Təhlükəsiz həll nədir?",
                        options: [
                            "Mətni ciddi ağ siyahı əsaslı HTML təmizləyici kitabxana (məs. DOMPurify) ilə sanitizasiya etmək və ya Markdown renderindən istifadə etmək",
                            "Heç bir yoxlama etmədən birbaşa `innerHTML` yazmaq",
                            "CSP başlığını söndürmək",
                            "Yalnız rəngləri silmək"
                        ],
                        correct: 0,
                        explanation: "DOMPurify bütün təhlükəli teqləri və hadisə atributlarını (`onload`, `onerror` və s.) təmizləyərək yalnız təhlükəsiz format teqlərini saxlayır."
                    },
                    {
                        type: "mcq",
                        question: "İstifadəçidən alınan profil linkində (`<a href='...'>`) yalnız `https://` və `http://` protokollarına icazə vermək nəyin qarşısını alır?",
                        options: [
                            "`javascript:` psevdo-protokolu vasitəsilə klik zamanı skript icra olunmasının",
                            "Şəklin gec yüklənməsinin",
                            "DNS sorğusunun",
                            "CSS animasiyasının"
                        ],
                        correct: 0,
                        explanation: "URL atributlarında protokol ağ siyahısı (`https:` / `http:`) yoxlanmadıqda `javascript:` sxemi XSS yarada bilər."
                    }
                ]
            },
            {
                id: "m7_l4",
                title: "CSRF Hücumları: Sorğu Mənşəyinin Doğrulanması",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "**CSRF** (Cross-Site Request Forgery — Saytlararası Sorğu Saxtakarlığı) brauzerlərin fundamental bir davranışından sui-istifadə edir: istifadəçi `bank.az` saytına daxil olduqdan sonra başqa bir vərəqdə kənar sayt açdıqda, kənar sayt `bank.az`-a arxa planda forma sorğusu göndərərsə, brauzer saxlanmış cookie-ləri həmin sorğuya avtomatik əlavə edə bilər.",
                    "Əgər server yalnız cookie-nin varlığına baxıb sorğunun həqiqətən öz interfeysindən bilərəkdən göndərildiyini yoxlamırsa, istifadəçinin xəbəri olmadan şifrə dəyişmə, e-poçt yeniləmə və ya köçürmə əməliyyatı icra oluna bilər.",
                    "CSRF-ə qarşı müdafiə üç mexanizmin birləşməsi ilə qurulur: (1) Hər sessiya/forma üçün təxmin edilməyən gizli **Anti-CSRF Token** tələb etmək, (2) Sessiya cookie-lərində **`SameSite=Lax`** və ya **`SameSite=Strict`** atributu təyin etmək və (3) Serverdə `Origin` / `Referer` başlıqlarını yoxlamaq və `GET` sorğuları ilə heç vaxt vəziyyət dəyişdirici əməliyyat aparmamaq."
                ],
                realCase: "Praktiki Nümunə: Köhnə bir forumda hesab silmə əməliyyatı sadə `GET /account/delete` linki ilə işləyirdi; mühəndislər onu yalnız `POST` metoduna keçirib unikal CSRF token və `SameSite=Strict` cookie əlavə edərək boşluğu bağladılar.",
                importantNote: "Məlumat dəyişdirən, silən və ya əməliyyat icra edən heç bir funksiya `GET` sorğusu ilə işləməməlidir — `GET` yalnız oxumaq üçündür!",
                lab: {
                    title: "E-poçt Yeniləmə Formunun CSRF Müdafiəsi Auditi",
                    prompt: "Aşağıdakı HTML formasına və cookie tənzimləməsinə baxaraq niyə CSRF-ə qarşı həssas olduğunu müəyyən edin:",
                    codeLabel: "WEB FORM & COOKIE // CSRF-CHECK",
                    code: "Set-Cookie: session_id=98a7f6d5...; Secure; HttpOnly; SameSite=None\n\n<form action=\"/api/user/change-email\" method=\"POST\">\n    <input type=\"email\" name=\"new_email\" required>\n    <button type=\"submit\">Yenilə</button>\n</form>\n// Qeyd: Serverdə heç bir CSRF token və ya Origin yoxlaması yoxdur.",
                    question: "Bu formanı CSRF-dən qorumaq üçün hansı iki əsas dəyişiklik edilməlidir?",
                    options: [
                        "Formaya server tərəfdən doğrulanacaq kriptoqrafik gizli `csrf_token` əlavə etmək və cookie-də `SameSite=Lax` və ya `SameSite=Strict` təyin etmək",
                        "Metodu `POST`-dan `GET`-ə dəyişmək",
                        "`HttpOnly` bayrağını silmək",
                        "Düymənin rəngini qırmızı etmək"
                    ],
                    correct: 0,
                    explanation: "`SameSite=None` kənar saytlardan cookie göndərilməsinə icazə verir, CSRF tokenin olmaması isə serverin sorğu mənşəyini ayırd edə bilməməsinə səbəb olur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "CSRF ssenarisində hücumçu nədən yararlanır?",
                        options: [
                            "İstifadəçinin hədəf saytda artıq açıq olan sessiyasından və brauzerin cookie-ni sorğuya avtomatik əlavə etməsindən",
                            "Serverin prosessor temperaturundan",
                            "Monitorun piksel sıxlığından",
                            "Fayl sisteminin formatından"
                        ],
                        correct: 0,
                        explanation: "CSRF cookie-ni oğurlamır; brauzeri aldadaraq mövcud cookie ilə istifadəçinin adından icazəsiz sorğu göndərdirir."
                    },
                    {
                        type: "fill",
                        question: "Kənar saytlardan başladılan sorğularda sessiya cookie-sinin göndərilməsini məhdudlaşdıran müasir cookie atributu ______ adlanır.",
                        options: ["SameSite", "MaxWidth", "AutoPlay", "TabIndex"],
                        correct: 0,
                        explanation: "`SameSite=Strict` və `SameSite=Lax` saytlararası icazəsiz sorğularda cookie göndərilməsini əngəlləyir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Kənar bir sayt Same-Origin Policy (SOP) sayəsində sizin bank səhifənizdəki gizli Anti-CSRF Token dəyərini oxuya bilmir, ona görə saxta sorğuya düzgün token əlavə edə bilmir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Brauzerin Same-Origin Policy qaydası kənar domenin sizin səhifənizin DOM-unu və CSRF tokenini oxumasını qadağan edir."
                    },
                    {
                        type: "mcq",
                        question: "HTTP standartlarına və təhlükəsizlik arxitekturasına görə `GET` sorğuları necə olmalıdır?",
                        options: [
                            "Yalnız məlumat oxumaq üçün olmalı, serverdə heç bir vəziyyət dəyişikliyi (pul köçürmə, silmə, şifrə dəyişmə) etməməlidir",
                            "Bütün bazanı silmək üçün istifadə edilməlidir",
                            "Şifrələri URL-də açıq daşımalıdır",
                            "Yalnız şifrəsiz işləməlidir"
                        ],
                        correct: 0,
                        explanation: "`GET` sorğuları təhlükəsiz (idempotent / read-only) olmalıdır; dəyişiklik edən əməliyyatlar `POST/PUT/DELETE` + CSRF qoruması tələb edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Tətbiqinizdə həm Anti-CSRF token var, həm də səhifədə Stored XSS boşluğu mövcuddur. Stored XSS CSRF qorumasına təsir edə bilərmi?",
                        options: [
                            "Bəli! Eyni domendə işləyən XSS skripti səhifədəki Anti-CSRF tokeni oxuyub istənilən sorğunu göndərə bilər — buna görə həm XSS, həm CSRF birlikdə bağlanmalıdır",
                            "Xeyr, CSRF token XSS-i tamamilə dayandırır",
                            "Heç bir əlaqəsi yoxdur",
                            "XSS yalnız şəkillərə təsir edir"
                        ],
                        correct: 0,
                        explanation: "XSS skripti hədəf domenin öz kontekstində işlədiyi üçün Same-Origin Policy-dən yan keçib formadakı CSRF tokeni oxuya bilir."
                    },
                    {
                        type: "mcq",
                        question: "Mühüm əməliyyatlarda (məsələn, hesabın silinməsi və ya böyük köçürmə) CSRF tokenlə yanaşı hansı əlavə addım təhlükəsizliyi maksimuma çatdırır?",
                        options: [
                            "Yenidən doğrulama (Cari şifrəni, Passkey və ya 2FA kodunu təkrar tələb etmək)",
                            "Düyməni böyütmək",
                            "Səhifəni yeniləmək",
                            "Tarixçəni silmək"
                        ],
                        correct: 0,
                        explanation: "Re-authentication (təkrar təsdiq) həm CSRF-ə, həm də açıq unudulmuş fiziki ekrana qarşı əlavə qoruma verir."
                    }
                ]
            },
            {
                id: "m7_l5",
                title: "Cookie və Session Oğurluğu: Təhlükəsiz Sessiya İdarəetməsi",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "HTTP mahiyyətcə 'yaddaşsız' (stateless) protokoldur; istifadəçi parolla daxil olduqdan sonra hər yeni səhifədə yenidən parol yazmaması üçün server kriptoqrafik təsadüfi **Session ID** (və ya imzalanmış token) yaradır və adətən brauzerdə **Cookie** daxilində saxlayır.",
                    "Deməli, aktiv Session ID müvəqqəti olaraq parol qədər dəyərlidir: əgər bu identifikator ələ keçirilərsə (**Session Hijacking**), parolu bilmədən belə açıq sessiyaya daxil olmaq mümkün olar. Buna görə Session ID yüksək entropiyalı təsadüfi generatorla yaradılmalı və URL-də (`?sid=...`) heç vaxt daşınmamalıdır.",
                    "Təhlükəsiz sessiya cookie-si üç məcburi bayraqla qurulur: **`HttpOnly`** (JavaScript oxuya bilməsin), **`Secure`** (yalnız şifrəli HTTPS üzərindən göndərilsin) və **`SameSite=Lax/Strict`** (CSRF qorunması). Bundan əlavə, istifadəçi giriş etdikdə köhnə sessiya ID ləğv edilib yenisi verilməli (Session Fixation qorunması) və çıxış (`Logout`) zamanı token serverdə dərhal etibarsız edilməlidir."
                ],
                realCase: "Praktiki Nümunə: Bir portalda `Logout` düyməsi yalnız brauzerdəki cookie-ni silir, amma server bazasında sessiyanı açıq saxlayırdı; sessiya idarəetməsi yenilənərək server tərəfli ləğvetmə (invalidation) və 15 dəqiqəlik hərəkətsizlik limiti əlavə olundu.",
                importantNote: "Həssas sessiya tokenlərini brauzerin `localStorage` yaddaşında deyil, `HttpOnly; Secure; SameSite=Strict` bayraqlı server cookie-sində saxlamaq XSS zamanı token oğurluğuna qarşı qat-qat təhlükəsizdir.",
                lab: {
                    title: "Set-Cookie Başlığının Təhlükəsizlik Yoxlanması",
                    prompt: "İki fərqli serverin göndərdiyi `Set-Cookie` başlıqlarını müqayisə edin və zəiflikləri müəyyənləşdirin:",
                    codeLabel: "HTTP HEADER // COOKIE-AUDIT",
                    code: "# Server A:\nSet-Cookie: sid=user_1042; Path=/\n\n# Server B:\nSet-Cookie: __Host-sid=7f9c4e1b82a0d3f591c6e8b4a209d7e1; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=1800",
                    question: "Server A-nın sessiya idarəetməsində hansı kritik səhvlər var?",
                    options: [
                        "Təxmin edilə bilən ardıcıl ID (`user_1042`) işlədir, həmçinin `Secure`, `HttpOnly`, `SameSite` və vaxt limiti (`Max-Age`) bayraqlarının heç biri yoxdur",
                        "`Path=/` yazılması səhvdir",
                        "Cookie adı qısadır",
                        "Server B daha təhlükəlidir"
                    ],
                    correct: 0,
                    explanation: "Təxmin edilən `user_1042` istənilən hesaba keçməyə imkan verərdi; bayraqların olmaması isə həm HTTP dinləməsinə, həm JS oxumasına, həm də CSRF-ə yol açır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Cookie üzərində `Secure` atributu nəyi təmin edir?",
                        options: [
                            "Cookie-nin brauzer tərəfindən yalnız şifrələnmiş HTTPS bağlantıları üzərindən göndərilməsini (şifrəsiz HTTP-də göndərilməməsini)",
                            "Parolun uzunluğunu artırır",
                            "Səhifənin şriftini böyüdür",
                            "Serverin RAM-ını təmizləyir"
                        ],
                        correct: 0,
                        explanation: "`Secure` bayrağı aktiv olduqda brauzer həmin cookie-ni açıq HTTP kanalında heç vaxt ötürmür."
                    },
                    {
                        type: "fill",
                        question: "İstifadəçi uğurla giriş (Login) etdiyi anda köhnə sessiya ID-nin dəyişdirilərək yeni təsadüfi ID verilməsi Session ______ hücumunun qarşısını alır.",
                        options: ["Fixation", "Compression", "Rendering", "Scaling"],
                        correct: 0,
                        explanation: "Session Fixation hücumunda əvvəlcədən məlum ID sırıdıldığı üçün giriş anında Session ID mütləq yenilənməlidir (regenerate)."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Sessiya identifikatorunun URL ünvanında (`https://site.az/profil?session_id=abc123`) daşınması təhlükəsizdir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! URL-dəki sessiya ID brauzer tarixçəsində, server access loqlarında, ekran paylaşımlarında və `Referer` başlıqlarında sızır."
                    },
                    {
                        type: "mcq",
                        question: "JavaScript vasitəsilə `document.cookie` oxunmasının qarşısını alan atribut hansıdır?",
                        options: [
                            "HttpOnly",
                            "Domain",
                            "Expires",
                            " Priority"
                        ],
                        correct: 0,
                        explanation: "`HttpOnly` sessiya cookie-sini müştəri tərəfli skriptlərdən təcrid edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: İstifadəçi hesab şifrəsini dəyişdirdi və ya 'Bütün cihazlardan çıxış et' düyməsini sıxdı. Backend server nə etməlidir?",
                        options: [
                            "Server bazasında/keşində həmin istifadəçiyə aid bütün əvvəlki aktiv sessiya və refresh tokenlərini dərhal etibarsız (invalidate/revoke) etməlidir",
                            "Yalnız cari vərəqi bağlamalıdır",
                            "Köhnə sessiyaları 30 gün açıq saxlamalıdır",
                            "Heç bir baza qeydini yeniləməməlidir"
                        ],
                        correct: 0,
                        explanation: "Şifrə dəyişikliyi çox vaxt şübhəli hal zamanı edildiyi üçün bütün əvvəlki aktiv sessiyalar serverdə dərhal ləğv olunmalıdır."
                    },
                    {
                        type: "mcq",
                        question: "İnternet bankçılıq tətbiqlərində istifadəçi 10–15 dəqiqə heç bir hərəkət etmədikdə sessiyanın avtomatik bağlanması nə üçündür?",
                        options: [
                            "Açıq və nəzarətsiz unudulmuş cihaz üzərindən icazəsiz istifadə pəncərəsini minimuma endirmək üçün (Idle Session Timeout)",
                            "Rəngləri qorumaq üçün",
                            "Disk həcminə qənaət üçün",
                            "DNS sürəti üçün"
                        ],
                        correct: 0,
                        explanation: "Idle Timeout həssas tətbiqlərdə açıq qalmış sessiyanın risk müddətini məhdudlaşdırır."
                    }
                ]
            }
        ]
    },
    {
        id: "mod_8",
        number: 8,
        icon: "💻",
        title: "Praktiki Terminal və Müdafiə Addımları",
        subtitle: "Linux təhlükəsizlik əmrləri, chmod/chown, şəbəkə auditi, log analizi və insidentə ilk reaksiya",
        level: "Peşəkar",
        lessons: [
            {
                id: "m8_l1",
                title: "Əsas Linux Təhlükəsizlik Əmrləri və Sistem Auditi",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "Dünyadakı veb-serverlərin, bulud infrastrukturunun və konteynerlərin böyük əksəriyyəti **Linux** əməliyyat sistemi üzərində işləyir. Təhlükəsizlik mühəndisi üçün terminal əmrləri sistemdə kimin daxil olduğunu, hansı proseslərin işlədiyini və hansı xidmətlərin aktiv qaldığını saniyələr içində görməyə imkan verir.",
                    "İlkin sistem yoxlamasında **`whoami`** və **`id`** cari istifadəçini və qrup hüquqlarını, **`w`** və **`last`** sistemə hazırda və əvvəl daxil olmuş sessiyaları, **`ps aux`** işləyən bütün prosesləri və onların hansı istifadəçi adı altında çalışdığını, **`systemctl list-units --type=service --state=running`** isə aktiv sistem xidmətlərini göstərir.",
                    "Linux müdafiəsində əsas prinsip gündəlik işləri `root` (tam səlahiyyətli super-istifadəçi) hesabı ilə görməmək, zərurət olduqda yalnız tək-tək əmrlər üçün **`sudo`** işlətmək və lazımsız servisləri dayandırıb söndürməkdir."
                ],
                realCase: "Praktiki Nümunə: Sistem inzibatçısı rutin `ps aux` və `crontab -l` yoxlaması zamanı veb istifadəçisi (`www-data`) adından işləyən naməlum arxa plan prosesini vaxtında aşkar edib təcrid etdi.",
                importantNote: "Serverlərdə birbaşa `root` istifadəçisi ilə uzaqdan SSH şifrə girişi (`PermitRootLogin no`) bağlı saxlanmalı, inzibatçılar fərdi hesab + SSH açarı + `sudo` ilə işləməlidir.",
                lab: {
                    title: "Linux Proses Siyahısında (`ps aux`) Anomaliya Yoxlaması",
                    prompt: "Veb-serverdə alınmış `ps aux` çıxışını nəzərdən keçirin və qeyri-adi prosesi müəyyən edin:",
                    codeLabel: "LINUX TERMINAL // PS-AUX-AUDIT",
                    code: "USER       PID  %CPU %MEM COMMAND\nroot         1   0.0  0.2 /sbin/init\nroot       612   0.0  0.4 /usr/sbin/sshd -D\nwww-data  1140   0.1  1.2 nginx: worker process\nwww-data  8841  96.5  4.8 /tmp/.cache_upd/sys_worker --pool=stratum+tcp://198.51.100.88:3333",
                    question: "PID 8841 nömrəli proses haqqında hansı nəticə doğrudur?",
                    options: [
                        "`/tmp` gizli qovluğundan `www-data` istifadəçisi ilə işləyən, 96.5% CPU sərf edən icazəsiz kriptomayner / zərərli prosesdir — araşdırılıb dayandırılmalıdır",
                        "Standart Nginx veb-server prosesidir",
                        "Rəsmi Linux nüvə yeniləməsidir",
                        "SSH xidmətinin normal hissəsidir"
                    ],
                    correct: 0,
                    explanation: "Qanuni sistem xidmətləri `/tmp` daxilində gizli nöqtəli qovluqdan işləmir və `stratum+tcp` ünvanına 96% CPU ilə qoşulmur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Linux terminalında cari istifadəçinin UID, GID və daxil olduğu bütün qrupları hansı əmr göstərir?",
                        options: [
                            "`id`",
                            "`clear`",
                            "`mkdir`",
                            "`touch`"
                        ],
                        correct: 0,
                        explanation: "`id` əmri istifadəçi identifikatorunu (məs. `uid=1000`) və `sudo`, `docker` kimi qrup üzvlüklərini göstərir."
                    },
                    {
                        type: "fill",
                        question: "Linux-da adi istifadəçiyə `root` hesabına tam keçmədən tək bir inzibati əmri səlahiyyətli və loqlanmış şəkildə icra etməyə imkan verən mexanizm ______ adlanır.",
                        options: ["sudo", "echo", "nano", "grep"],
                        correct: 0,
                        explanation: "`sudo` hər inzibati əmri istifadəçi adı ilə audit loquna yazır və Least Privilege prinsipini qoruyur."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Veb-server proqramını (məsələn, Node.js və ya Python veb tətbiqini) birbaşa `root` istifadəçisi altında işlətmək tövsiyə edilən təhlükəsizlik qaydasıdır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Veb tətbiq `root` ilə işləyərsə, tətbiqdəki hər hansı boşluq bütün server üzərində tam `root` hakimiyyəti verər; tətbiq məhdud servis istifadəçisi ilə işləməlidir."
                    },
                    {
                        type: "mcq",
                        question: "Sistemdə müəyyən vaxt cədvəli üzrə avtomatik işə düşən planlaşdırılmış tapşırıqları yoxlamaq üçün hara baxılır?",
                        options: [
                            "`crontab -l`, `/etc/crontab` və `/etc/cron.*` qovluqlarına (həmçinin systemd timers)",
                            "`/etc/hostname` faylına",
                            "Ekran parlaqlığı menyusuna",
                            "Yalnız `/home` qovluğunun adına"
                        ],
                        correct: 0,
                        explanation: "Planlaşdırılmış tapşırıqlar (`cron` və `systemd timers`) davamlılıq (persistence) yoxlamasında ilk baxılan nöqtələrdəndir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: `/etc/ssh/sshd_config` faylını möhkəmləndirirsiniz (SSH Hardening). Ən doğru iki tənzimləmə hansıdır?",
                        options: [
                            "`PermitRootLogin no` və `PasswordAuthentication no` (yalnız SSH açarları ilə girişə icazə vermək)",
                            "`PermitRootLogin yes` və boş şifrələrə icazə vermək",
                            "SSH-ı şifrəsiz Telnet ilə əvəz etmək",
                            "Bütün istifadəçilərə eyni açarı paylamaq"
                        ],
                        correct: 0,
                        explanation: "`root` girişini və parol sınaqlarını bağlayıb yalnız kriptoqrafik SSH açarlarına icazə vermək brute-force riskini sıfıra endirir."
                    },
                    {
                        type: "mcq",
                        question: "Sistemə son daxil olmuş istifadəçilərin tarixçəsini və IP mənbələrini yoxlamaq üçün hansı əmr işlədilir?",
                        options: [
                            "`last`",
                            "`pwd`",
                            "`cal`",
                            "`uname`"
                        ],
                        correct: 0,
                        explanation: "`last` əmri `/var/log/wtmp` qeydlərini oxuyaraq uğurlu giriş sessiyalarının siyahısını və vaxtını çıxarır."
                    }
                ]
            },
            {
                id: "m8_l2",
                title: "Fayl İcazələri və Sahiblik Hüquqları: chmod və chown",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "Linux-da hər bir fayl və qovluğun təhlükəsizliyi üç subyekt üzrə idarə olunur: **Sahib (Owner / User)**, **Qrup (Group)** və **Digərləri (Others)**. Hər subyekt üçün üç hüquq mövcuddur: Oxumaq (**`r` = 4**), Yazmaq (**`w` = 2**) və İcra etmək (**`x` = 1**).",
                    "Bu rəqəmlərin cəmi 3 rəqəmli oktal icazə kodunu yaradır. Məsələn, **`chmod 600 id_ed25519`** yalnız faylın sahibinə oxuma+yazma (`4+2=6`) icazəsi verir, qrup və digər bütün istifadəçilərə isə sıfır (`0`, `0`) hüquq saxlayır — məxfi açarlar və `.env` şifrə faylları məhz belə qorunmalıdır.",
                    "Əksinə, təcrübəsiz istifadəçilərin xətanı tez keçmək üçün yazdığı **`chmod 777`** sistemdəki *istənilən* hesabın həmin faylı oxumasına, dəyişdirməsinə və icra etməsinə icazə verdiyi üçün ciddi təhlükəsizlik boşluğu yaradır. Faylın sahibini və qrupunu təyin etmək üçün isə **`chown user:group fayl`** əmrindən istifadə olunur."
                ],
                realCase: "Praktiki Nümunə: Veb serverdə verilənlər bazası şifrələrini saxlayan `.env` faylına səhvən `644` (hamı oxuya bilər) icazəsi verilmişdi; `chown appuser:appgroup .env` və `chmod 600 .env` tətbiq edilərək kənar yerli proseslərin oxuma çıxışı bağlandı.",
                importantNote: "Heç vaxt icazə xətasını həll etmək üçün `chmod 777` yazmayın! Məxfi konfiqurasiya və SSH açarları üçün `600`, adi fayllar üçün `640`/`644`, qovluqlar üçün `750`/`755` prinsipinə əməl edin.",
                lab: {
                    title: "`ls -la` Fayl İcazələrinin Təhlükəsizlik Yoxlanması",
                    prompt: "Serverdəki tətbiq qovluğunun `ls -la` çıxışına baxın və təhlükəli icazəyə malik faylı müəyyən edin:",
                    codeLabel: "LINUX TERMINAL // LS-LA-PERMISSIONS",
                    code: "drwxr-x--- 4 appuser appgroup 4096 Nov 28 10:00 .\n-rw-r--r-- 1 appuser appgroup 2140 Nov 28 10:00 server.js\n-rwxrwxrwx 1 appuser appgroup  412 Nov 28 10:00 .env\n-rw------- 1 appuser appgroup 1679 Nov 28 10:00 deploy_key",
                    question: "Yuxarıdakı siyahıda hansı faylın icazəsi kritik risk yaradır və necə düzəldilməlidir?",
                    options: [
                        "`.env` faylı `-rwxrwxrwx` (777) icazəsindədir — `chmod 600 .env` edilərək yalnız `appuser` üçün oxuma/yazma saxlanmalıdır",
                        "`deploy_key` faylı `-rw-------` (600) olduğu üçün təhlükəlidir",
                        "`server.js` faylının ölçüsü 2140 bayt olduğu üçün",
                        "Qovluğun `appuser`-ə aid olması səhvdir"
                    ],
                    correct: 0,
                    explanation: "API və DB sirlərini saxlayan `.env` faylının `777` (`-rwxrwxrwx`) olması serverdəki istənilən prosesə onu oxumaq və dəyişdirmək imkanı verir; `chmod 600 .env` olmalıdır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Linux oktal icazə sistemində `r` (oxuma), `w` (yazma) və `x` (icra) uyğun olaraq hansı rəqəm dəyərlərinə bərabərdir?",
                        options: [
                            "r = 4, w = 2, x = 1",
                            "r = 1, w = 2, x = 3",
                            "r = 10, w = 20, x = 30",
                            "r = 8, w = 4, x = 2"
                        ],
                        correct: 0,
                        explanation: "İkili məntiqə əsasən `r=4`, `w=2`, `x=1` toplanaraq 0-dan 7-yə qədər oktal rəqəmi əmələ gətirir (`4+2+1=7`)."
                    },
                    {
                        type: "fill",
                        question: "Məxfi SSH açar faylına (`~/.ssh/id_ed25519`) yalnız sahibinin oxuyub-yaza bilməsi üçün `chmod ______` əmri verilməlidir.",
                        options: ["600", "777", "666", "000"],
                        correct: 0,
                        explanation: "SSH müştərisi məxfi açar başqaları tərəfindən oxuna bilən (`644` və ya `777`) olduqda təhlükəsizlik naminə açarı işlətməkdən imtina edir; `600` (və ya `400`) tələb olunur."
                    },
                    {
                        type: "mcq",
                        question: "Faylın və ya qovluğun sahibini (owner) və qrupunu dəyişdirən Linux əmri hansıdır?",
                        options: [
                            "`chown`",
                            "`ping`",
                            "`cat`",
                            "`uname`"
                        ],
                        correct: 0,
                        explanation: "`chown istifadəçi:qrup fayl` faylın sahiblik atributlarını yeniləyir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: `-rwxr-xr-x` simvolik icazəsi oktal rəqəmlə `755` ifadəsinə uyğundur.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Sahib: `rwx` (`4+2+1=7`), Qrup: `r-x` (`4+0+1=5`), Digərləri: `r-x` (`4+0+1=5`) → `755`."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: İcra faylı üzərində xüsusi SUID biti (`-rwsr-xr-x`, sahibi `root`) təyin olunub. Təhlükəsizlik auditində niyə bütün SUID fayllar diqqətlə yoxlanılır?",
                        options: [
                            "Çünki SUID biti olan proqram adi istifadəçi tərəfindən işə salınsa belə öz sahibinin (`root`) səlahiyyətləri ilə işləyir — lazımsız SUID fayllar imtiyaz artırma (Privilege Escalation) riski yarada bilər",
                            "Çünki SUID fayllar diskdə rəngli görünür",
                            "Çünki SUID interneti kəsir",
                            "Çünki SUID fayllar oxuna bilmir"
                        ],
                        correct: 0,
                        explanation: "Lazımsız və ya köhnə icra fayllarında `root` SUID bitinin qalması Linux sistemlərində ən ciddi imtiyaz artırma risklərindəndir."
                    },
                    {
                        type: "mcq",
                        question: "`/etc/shadow` (parol hash-ləri saxlanan sistem faylı) adi istifadəçilər tərəfindən oxuna bilməlidirmi?",
                        options: [
                            "Xeyr, qətiyyən — `/etc/shadow` yalnız `root` (və lazımi sistem `shadow` qrupu) üçün əlçatan olmalı, digərləri üçün `0` icazə daşımalıdır",
                            "Bəli, hamı oxuya bilməlidir (`644`)",
                            "Hər kəs yaza bilməlidir (`777`)",
                            "Silinməlidir"
                        ],
                        correct: 0,
                        explanation: "`/etc/passwd` ümumi hesab məlumatlarını saxladığı halda, parol hash-ləri qorunan `/etc/shadow` faylında saxlanılır."
                    }
                ]
            },
            {
                id: "m8_l3",
                title: "Şəbəkə Yoxlaması: ping, netstat/ss və İcazəli Nmap Auditi",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "Müdafiə mühəndisi öz serverində hansı qapıların açıq olduğunu həm daxildən, həm də xaricdən dəqiq bilməlidir. Əlçatanlığı yoxlamaq üçün **`ping`** (ICMP Echo sorğusu) əsas şəbəkə əlaqəsinin işlək olub-olmadığını və gecikmə müddətini göstərir.",
                    "Serverin öz daxilində hansı portların açıq dinlədiyini (`LISTEN`) və həmin portu konkret hansı prosesin açdığını görmək üçün müasir Linux-da **`ss -tulnp`** (və ya klassik **`netstat -tulnp`**) əmri əvəzedilməzdir. Burada `127.0.0.1:5432` yalnız lokal dinləməni, `0.0.0.0:5432` isə bütün şəbəkə interfeyslərində açıq dinləməni bildirir.",
                    "Xaricdən görünən hücum səthini yoxlamaq üçün isə şəbəkə inzibatçıları yalnız öz təşkilatlarına aid serverlər üzərində icazəli **Nmap** inventarizasiyası apararaq firewall-un gözlənilməz portları bağladığını təsdiqləyirlər."
                ],
                realCase: "Praktiki Nümunə: `ss -tulnp` yoxlaması zamanı sınaq üçün qurulmuş Redis xidmətinin `127.0.0.1` əvəzinə `0.0.0.0:6379` ünvanında şifrəsiz dinlədiyi aşkar edildi və konfiqurasiya dərhal yalnız localhost-a bağlandı.",
                importantNote: "Şəbəkə port yoxlama alətləri (məs. Nmap) yalnız özünüzə məxsus və ya rəsmi yazılı audit icazəsi verilmiş infrastruktur üzərində müdafiə inventarizasiyası məqsədilə işlədilməlidir!",
                lab: {
                    title: "`ss -tulnp` Dinləyən Portlar Cədvəlinin Təhlili",
                    prompt: "İstehsalat veb-serverində alınmış `sudo ss -tulnp` çıxışını oxuyun və təhlükəli şəbəkə ekspozisiyasını tapın:",
                    codeLabel: "LINUX TERMINAL // SS-TULNP",
                    code: "Netid  State   Local Address:Port   Peer Address:Port  Process\ntcp    LISTEN  0.0.0.0:443          0.0.0.0:*          users:((\"nginx\",pid=1020))\ntcp    LISTEN  127.0.0.1:5432       0.0.0.0:*          users:((\"postgres\",pid=940))\ntcp    LISTEN  0.0.0.0:6379         0.0.0.0:*          users:((\"redis-server\",pid=2110))\ntcp    LISTEN  10.0.5.12:22         0.0.0.0:*          users:((\"sshd\",pid=610))",
                    question: "Bu cədvəldə hansı daxili xidmət səhvən bütün xarici interfeyslərə açıq qalıb?",
                    options: [
                        "`redis-server` (`0.0.0.0:6379`) — keş bazası bütün interfeyslərə açıqdır; `127.0.0.1:6379`-a bağlanmalı və autentifikasiya aktivləşdirilməlidir",
                        "`postgres` (`127.0.0.1:5432`) — çünki yalnız localhost-da dinləyir",
                        "`nginx` (`0.0.0.0:443`) — çünki HTTPS portudur",
                        "`sshd` (`10.0.5.12:22`) — çünki daxili idarəetmə IP-sindədir"
                    ],
                    correct: 0,
                    explanation: "Redis kimi daxili yaddaş bazasının `0.0.0.0:6379` üzərində bütün şəbəkələrə açıq qalması məlumat sızması və icazəsiz girişə səbəb olur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Linux serverinin daxilində hansı TCP/UDP portlarının `LISTEN` vəziyyətində olduğunu və hansı PID prosesinə aid olduğunu hansı əmr göstərir?",
                        options: [
                            "`ss -tulnp` (və ya `netstat -tulnp`)",
                            "`mkdir -p`",
                            "`chmod +x`",
                            "`df -h`"
                        ],
                        correct: 0,
                        explanation: "`ss -tulnp` TCP (`-t`), UDP (`-u`), dinləyən (`-l`), rəqəmsal port (`-n`) və proses (`-p`) məlumatını birlikdə çıxarır."
                    },
                    {
                        type: "fill",
                        question: "Qovşağın şəbəkədə əlçatan olub-olmadığını ICMP Echo paketləri ilə yoxlayan klassik diaqnostika əmri ______ adlanır.",
                        options: ["ping", "chown", "grep", "tar"],
                        correct: 0,
                        explanation: "`ping` ICMP Echo Request göndərib Echo Reply cavabının vaxtını ölçür."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Bir server `ping` sorğusuna cavab vermirsə, bu onun 100% sönülü olduğu deməkdir (heç bir veb portu açıq ola bilməz).",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Bir çox bulud firewall-u ICMP (`ping`) paketlərini blokladığı halda TCP 443 (HTTPS) portunu işlək saxlayır."
                    },
                    {
                        type: "mcq",
                        question: "`ss -tulnp` çıxışında xidmətin `127.0.0.1:8000` ünvanında dinləməsi nə deməkdir?",
                        options: [
                            "Xidmət yalnız həmin kompüterin öz daxilindən (loopback / məs. Nginx reverse proxy tərəfindən) əlçatandır, kənar şəbəkədən birbaşa qoşulmaq mümkün deyil",
                            "Xidmət bütün dünyaya açıqdır",
                            "Xidmət sönülüdür",
                            "Xidmət yalnız Wi-Fi ilə işləyir"
                        ],
                        correct: 0,
                        explanation: "Backend tətbiqləri `127.0.0.1`-ə bağlayıb önündə yalnız Nginx/Caddy HTTPS (443) saxlamaq ən təmiz produksiya arxitekturasıdır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Öz şirkətinizin yeni qurulmuş serverində firewall qaydalarının düzgün işlədiyini kənar baxış bucağından yoxlamaq istəyirsiniz. Düzgün yanaşma hansıdır?",
                        options: [
                            "Şirkət rəhbərliyinin/İT-nin rəsmi qaydası çərçivəsində yalnız öz serverinizin IP-sinə qarşı port inventarizasiyası aparıb yalnız gözlənilən portların (məs. 443) açıq olduğunu təsdiqləmək",
                            "İnternetdə təsadüfi başqa şirkətlərin IP-lərini yoxlamaq",
                            "Firewall-u söndürüb belə saxlamaq",
                            "Bütün portları açmaq"
                        ],
                        correct: 0,
                        explanation: "Öz aktivlərinizin xarici perimetr auditi firewall səhvlərini vaxtında tapır; başqasının infrastrukturunu icazəsiz skan etmək isə qadağandır."
                    },
                    {
                        type: "mcq",
                        question: "Linux-da sadə və effektiv host firewall-u qurmaq üçün Ubuntu/Debian serverlərdə ən çox işlədilən alət hansıdır?",
                        options: [
                            "`ufw` (Uncomplicated Firewall — nftables/iptables üzərində)",
                            "`nano`",
                            "`zip`",
                            "`curl`"
                        ],
                        correct: 0,
                        explanation: "`ufw default deny incoming` və `ufw allow 443/tcp` ilə saniyələr içində Default Deny host müdafiəsi qurulur."
                    }
                ]
            },
            {
                id: "m8_l4",
                title: "Sistem və Təhlükəsizlik Loglarının Analizi",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "Loglar (hadisə qeydləri) sistemin 'qara qutusu'dur: kim nə vaxt daxil oldu, hansı şifrə səhv yığıldı, hansı `sudo` əmri icra edildi və veb-serverə hansı şübhəli sorğular gəldi — hamısı loqlarda iz buraxır.",
                    "Debian/Ubuntu Linux sistemlərində autentifikasiya hadisələri **`/var/log/auth.log`** faylında (RHEL/Rocky sistemlərində `/var/log/secure` və müasir sistemlərdə **`journalctl -u ssh`**), veb sorğuları isə `/var/log/nginx/access.log` daxilində saxlanılır. **`grep`**, **`tail -f`** və **`awk`** kimi əmrlər milyonlarla sətir arasından anomaliyaları sürətlə süzməyə kömək edir.",
                    "Mühüm müdafiə qaydası **Mərkəzləşdirilmiş Log Toplama** (SIEM / uzaq log serveri) qurmaqdır: əgər serverə müdaxilə baş verərsə, yerli fayllar silinməyə cəhd edilsə belə ayrılmış log serverindəki dəlillər toxunulmaz qalır."
                ],
                realCase: "Praktiki Nümunə: SOC analitiki `auth.log` faylında yüzlərlə `Failed password` cəhdindən dərhal sonra eyni IP-dən tək bir `Accepted password` sətrini görərək komprometasiya olunmuş test hesabını 3 dəqiqə ərzində blokladı.",
                importantNote: "Loqları yalnız hadisə baş verəndən sonra oxumaq gec ola bilər — kritik xəbərdarlıqlar (ardıcıl uğursuz girişlər, yeni admin yaradılması, gecə saatlarında qeyri-adi `sudo`) avtomatik siqnal (alert) verməlidir.",
                lab: {
                    title: "`/var/log/auth.log` Qeydlərində Hücum və Giriş İzi",
                    prompt: "Aşağıdakı Linux autentifikasiya loqu parçasına diqqətlə baxın və nə baş verdiyini müəyyən edin:",
                    codeLabel: "AUTH.LOG // SSH-TIMELINE",
                    code: "Dec 05 03:14:02 srv01 sshd[4101]: Failed password for invalid user test from 198.51.100.73 port 51204 ssh2\nDec 05 03:14:04 srv01 sshd[4103]: Failed password for backup_svc from 198.51.100.73 port 51218 ssh2\nDec 05 03:14:06 srv01 sshd[4105]: Accepted password for backup_svc from 198.51.100.73 port 51230 ssh2\nDec 05 03:14:19 srv01 sudo: backup_svc : TTY=pts/0 ; USER=root ; COMMAND=/usr/sbin/useradd -m -G sudo syshelper",
                    question: "Bu 4 sətirlik xronologiya hansı kritik hadisəni göstərir?",
                    options: [
                        "`198.51.100.73` ünvanından şifrə sınağı nəticəsində `backup_svc` hesabına daxil olunub və dərhal `sudo` ilə `syshelper` adlı gizli yeni admin hesabı yaradılıb!",
                        "Bütün cəhdlər uğursuz olub, heç kim daxil ola bilməyib",
                        "Adi ehtiyat nüsxə faylı sıxılıb",
                        "Server sadəcə yenidən başladılıb"
                    ],
                    correct: 0,
                    explanation: "`Failed password` sətirlərindən sonra `Accepted password` uğurlu girişi, `useradd -G sudo syshelper` isə sistemdə qalıcı arxa qapı hesabı yaradıldığını sübut edir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Ubuntu/Debian Linux serverlərində SSH girişləri və `sudo` əmrləri standart olaraq hansı log faylında qeydə alınır?",
                        options: [
                            "`/var/log/auth.log`",
                            "`/tmp/notes.txt`",
                            "`/etc/motd`",
                            "`/home/readme.md`"
                        ],
                        correct: 0,
                        explanation: "`/var/log/auth.log` bütün autentifikasiya, SSH və `sudo` səlahiyyət hadisələrini saxlayır."
                    },
                    {
                        type: "fill",
                        question: "Mətn və log fayllarının içərisindən müəyyən açar sözə (məsələn, `'Failed password'`) uyğun sətirləri süzüb çıxaran Linux əmri ______ adlanır.",
                        options: ["grep", "mkdir", "chmod", "reboot"],
                        correct: 0,
                        explanation: "`grep` sətir axtarışı və filtrləmə üçün ən sürətli fundamental terminal alətidir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Loqların ayrı, yalnız-əlavə-edilən (append-only) mərkəzi SIEM / Log serverinə ötürülməsi yoluxmuş serverdə yerli izlərin silinməsinə qarşı qoruma yaradır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Uzaq mərkəzi log serverindəki qeydlər komprometasiya olunmuş veb-serverdən silinə bilmədiyi üçün kriminalistik araşdırmanı qoruyur."
                    },
                    {
                        type: "mcq",
                        question: "Log faylının sonuna yeni yazılan sətirləri canlı (real vaxtda) ekranda izləmək üçün hansı əmr işlədilir?",
                        options: [
                            "`tail -f /var/log/auth.log`",
                            "`rm -rf`",
                            "`ls -l`",
                            "`whoami`"
                        ],
                        correct: 0,
                        explanation: "`tail -f` (follow) fayla yeni sətir düşdükcə dərhal terminalda göstərir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Serverlərinizdən birinin saatı 2 saat geri qalıb, digəri isə fərqli saat qurşağındadır. İnsident zamanı bu hansı problemi yaradır və necə həll olunur?",
                        options: [
                            "Müxtəlif serverlərin loqlarını xronoloji ardıcıllıqla tutuşdurmaq mümkünsüzləşir — bütün serverlərdə NTP sinxronizasiyası və vahid UTC vaxt standartı tətbiq edilməlidir",
                            "Heç bir problem yaratmır",
                            "Loqları tamamilə söndürmək lazımdır",
                            "Saatı əllə təsadüfi rəqəmə qoymaq lazımdır"
                        ],
                        correct: 0,
                        explanation: "Dəqiq NTP vaxt sinxronizasiyası və UTC standartı olmadan çoxserverli insident xronologiyasını bərpa etmək mümkün olmur."
                    },
                    {
                        type: "mcq",
                        question: "SSH loqlarında ardıcıl uğursuz şifrə cəhdləri edən IP-ləri avtomatik olaraq host firewall-da müvəqqəti bloklayan məşhur müdafiə xidməti hansıdır?",
                        options: [
                            "`Fail2ban` (və ya `CrowdSec`)",
                            "`Apache`",
                            "`GIMP`",
                            "`VLC`"
                        ],
                        correct: 0,
                        explanation: "`Fail2ban` loqları izləyərək müəyyən həddi keçən uğursuz giriş mənbələrini firewall qaydası ilə avtomatik bloklayır."
                    }
                ]
            },
            {
                id: "m8_l5",
                title: "İnsidentə İlk Reaksiya: İzolyasiya, Sübut Qorunması və Bərpa",
                duration: "13 dəq",
                xpReward: 110,
                theory: [
                    "Ən güclü müdafiə sistemlərində belə təhlükəsizlik hadisəsi baş verə bilər; peşəkarlığı müəyyən edən məqam xaos yaratmadan əvvəlcədən hazırlanmış **İnsidentə Cavab Planı (Incident Response Plan)** üzrə hərəkət etməkdir.",
                    "Beynəlxalq NIST standartına görə insidentin idarə edilməsi məntiqi mərhələlərlə gedir: **1. Hazırlıq** (loqlar, ehtiyat nüsxələr, əlaqə siyahısı) → **2. Aşkarlama və Analiz** (hadisəni təsdiqləmək) → **3. Məhdudlaşdırma / İzolyasiya** (yayılmanı dayandırmaq üçün şəbəkədən təcrid etmək) → **4. Təmizləmə** (kök səbəbi və arxa qapıları aradan qaldırmaq) → **5. Bərpa** (təmiz ehtiyat nüsxədən qaytarıb izləmək) → **6. Çıxarılan Dərslər**.",
                    "İlk reaksiyada ən kritik texniki qayda budur: şübhəli serveri panikaya düşüb dərhal elektrikdən çəkməyin və ya formatlamayın! Əvvəlcə onu **şəbəkədən təcrid edin (Containment)** — çünki kompüteri söndürdükdə operativ yaddaşdakı (RAM) aktiv proseslər, açıq şəbəkə bağlantıları və şifrələmə izləri həmişəlik itir."
                ],
                realCase: "Praktiki Nümunə: Şübhəli fəaliyyət görən komanda serveri formatlamaq əvəzinə əvvəlcə EDR/kommutator üzərindən şəbəkədən təcrid etdi və yaddaş/log nüsxəsini götürdü; nəticədə müdaxilənin hansı köhnə API açarından girdiyi dəqiq tapıldı və eyni boşluğun təkrarlanması önləndi.",
                importantNote: "Kök səbəbi (Root Cause) tapıb bağlamadan sadəcə serveri formatlayıb eyni köhnə konfiqurasiya ilə yenidən açsanız, eyni müdaxilə saatlar içində yenidən təkrarlanacaq!",
                lab: {
                    title: "Aktiv İnsident Zamanı İlk 15 Dəqiqə Qərarı",
                    prompt: "Növbətçi mühəndis kimi aşağıdakı insident xəbərdarlığını aldınız. Düzgün ardıcıllığı seçin:",
                    codeLabel: "SOC ALERT // CRITICAL-CONTAINMENT",
                    code: "Vaxt: 21:40 | Sistem: Daxili Sənəd Serveri (SRV-DOC-02)\nSiqnal: Serverdən naməlum xarici ünvana qeyri-adi böyük həcmdə arxiv ötürülməsi davam edir.\nStatus: Server hazırda açıqdır və daxili VLAN-a qoşuludur.",
                    question: "İnsidentə cavab protokoluna uyğun ən düzgün ilk addım hansıdır?",
                    options: [
                        "Məhdudlaşdırma (Containment): Serveri dərhal şəbəkədən təcrid etmək (elektriki söndürmədən sızmanı kəsmək), RAM/log dəlillərini qorumaq və İnsident Cavab komandasını məlumatlandırmaq",
                        "Serverin elektrik fişini çəkib diski dərhal formatlamaq ki, heç bir log qalmasın",
                        "Səhərə qədər gözləyib ötürülmənin bitməsinə baxmaq",
                        "Həmin serverdən bütün şəxsi parollarınızla daxil olub yoxlamaq"
                    ],
                    correct: 0,
                    explanation: "Şəbəkə izolyasiyası məlumat sızmasını saniyələr içində kəsir, cihazı sönmədən saxlamaq isə RAM və proses dəlillərini kriminalistik kök-səbəb analizi üçün qoruyur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Aktiv kiber-insident təsdiqləndikdə yayılmanı və məlumat çıxışını dərhal dayandıran mərhələ necə adlanır?",
                        options: [
                            "Containment (Məhdudlaşdırma və Şəbəkə İzolyasiyası)",
                            "Defraqmentasiya",
                            "Kompilyasiya",
                            "Reklam Kampaniyası"
                        ],
                        correct: 0,
                        explanation: "Containment mərhələsinin hədəfi zərərin böyüməsini və digər sistemlərə keçməsini dərhal saxlamaqdır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Yoluxmuş serverin elektrik enerjisini dərhal kəsmək operativ yaddaşdakı (RAM) uçucu dəlillərin və aktiv şəbəkə cədvəlinin itməsinə səbəb olur.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "RAM uçucu (volatile) yaddaşdır; enerji kəsildiyi anda aktiv proseslər və açıq soket dəlilləri silinir."
                    },
                    {
                        type: "fill",
                        question: "İnsident tam bağlandıqdan sonra komandanın toplaşaraq 'Nə baş verdi və gələcəkdə necə önləyək?' sualını sənədləşdirdiyi son mərhələ ______ Learned (Çıxarılan Dərslər / Post-Mortem) adlanır.",
                        options: ["Lessons", "Packets", "Frames", "Tokens"],
                        correct: 0,
                        explanation: "Lessons Learned (Post-Incident Review) hər insidenti müdafiə arxitekturasını gücləndirən təcrübəyə çevirir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Serverdə zərərli proses tapıb sildiniz, lakin müdaxilənin hansı zəiflikdən və ya sızmış açardan girdiyini tapmadan serveri yenidən internetə açdınız. Risk nədir?",
                        options: [
                            "İlkin giriş boşluğu və gizli qalıcı mexanizmlər (persistence) açıq qaldığı üçün sistem çox qısa müddətdə yenidən komprometasiya olunacaq",
                            "Server əvvəlkindən daha sürətli işləyəcək",
                            "Bütün zəifliklər öz-özünə bağlanacaq",
                            "Heç bir risk qalmır"
                        ],
                        correct: 0,
                        explanation: "Eradication (Təmizləmə) mərhələsində həm qalıcı arxa qapılar, həm də ilkin kök zəiflik (root cause) mütləq bağlanmalı və bütün sirlər/açarlar yenilənməlidir."
                    },
                    {
                        type: "mcq",
                        question: "Bərpa (Recovery) mərhələsində sistemi təmiz ehtiyat nüsxədən qaytardıqdan sonra nəyə diqqət edilməlidir?",
                        options: [
                            "Ehtiyat nüsxənin özünün yoluxmadan əvvəlki təmiz tarixə aid olmasını yoxlamaq, yamaları vurmaq, şifrə/API açarlarını dəyişmək və sistemi gücləndirilmiş monitorinqdə saxlamaq",
                            "Köhnə sızmış şifrələri olduğu kimi saxlamaq",
                            "Monitorinqi və loqları söndürmək",
                            "Yeniləmələri ləğv etmək"
                        ],
                        correct: 0,
                        explanation: "Yoluxmadan sonrakı nüsxəni qaytarmaq və ya köhnə açarları saxlamaq insidenti yenidən dirildir; yamama + açar rotasiyası + yaxın monitorinq şərtdir."
                    },
                    {
                        type: "mcq",
                        question: "İnsident zamanı hansı əlaqə vasitəsindən istifadə etmək təhlükəli ola bilər?",
                        options: [
                            "Artıq sızmış və qarşı tərəfin oxuya biləcəyi komprometasiya olunmuş daxili poçt/çat sistemi üzərindən müdafiə planını müzakirə etmək (əvəzində müstəqil out-of-band kanal işlədilməlidir)",
                            "Əvvəlcədən təyin olunmuş təhlükəsiz müstəqil rabitə kanalı",
                            "Rəsmi insident əlaqə siyahısı",
                            "Fiziki iclas otağı"
                        ],
                        correct: 0,
                        explanation: "Korporativ poçt komprometasiya olunubsa, cavab addımlarını həmin poçtda yazmaq qarşı tərəfi məlumatlandırır; müstəqil (out-of-band) əlaqə kanalı vacibdir."
                    }
                ]
            }
        ]
    }
];
