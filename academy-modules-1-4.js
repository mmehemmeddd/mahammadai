// Kibertəhlükəsizlik Akademiyası — Modul 1-4 (20 Tam Dərs, 3 Mərhələli Struktur)
window.ACADEMY_MODULES_PART1 = [
    {
        id: "mod_1",
        number: 1,
        icon: "🛡️",
        title: "Kibertəhlükəsizliyin Təməlləri",
        subtitle: "CIA üçbucağı, hücumçu profilləri, risk modeli, kriptoqrafiya və rəqəmsal gigiyena",
        level: "Başlanğıc",
        lessons: [
            {
                id: "m1_l1",
                title: "CIA Üçbucağı: Məxfilik, Tamlıq və Əlçatanlıq",
                duration: "12 dəq",
                xpReward: 90,
                theory: [
                    "İnformasiya təhlükəsizliyinin bünövrəsi üç əsas sütun üzərində qurulur: Məxfilik (Confidentiality), Tamlıq (Integrity) və Əlçatanlıq (Availability). Məxfilik məlumatın yalnız səlahiyyətli şəxslər və ya sistemlər tərəfindən oxuna bilməsini təmin edir.",
                    "Tamlıq məlumatın saxlanma və ötürülmə zamanı icazəsiz dəyişdirilmədiyinə və təhrif olunmadığına zəmanət verir. Hətta məlumat məxfi qalsa belə, onun məzmununun gizlicə dəyişdirilməsi maliyyə və tibbi sistemlərdə ciddi fəsadlar törədə bilər.",
                    "Əlçatanlıq isə sistemlərin və məlumatların səlahiyyətli istifadəçilər üçün ehtiyac duyulan anda fasiləsiz işlək olmasını ifadə edir. Yaxşı müdafiə arxitekturası bu üç prinsipi biznes ehtiyaclarına uyğun balanslaşdırır."
                ],
                realCase: "Praktiki Nümunə: Bir xəstəxana sistemində pasiyent qeydlərinin şifrələnməsi məxfiliyi, qan qrupu məlumatının dəyişdirilməzdən qorunması tamlığı, təcili yardım həkiminin sistemə dərhal girə bilməsi isə əlçatanlığı təmsil edir.",
                importantNote: "CIA sütunlarından hər hansı birinin pozulması təhlükəsizlik insidenti sayılır; məsələn, xidmətin dayandırılması məlumat oğurluğu olmasa belə Əlçatanlıq pozuntusudur.",
                lab: {
                    title: "İnsident Qeydinin CIA Təsnifatı",
                    prompt: "Aşağıdakı sistem hadisə qeydini nəzərdən keçirin və CIA üçbucağının hansı prinsipinin birbaşa pozulduğunu müəyyən edin:",
                    codeLabel: "AUDIT LOG // INCIDENT-01",
                    code: "[2026-11-18 09:14:22] ALERT: Maliyyə ödəniş faylı (payroll_nov.csv) oxunmayıb, lakin ötürülmə zamanı yoxlama cəmi (checksum) dəyişib.\nGözlənilən SHA-256: 8f9c2a...41b\nQəbul edilən SHA-256: 1d4e7b...99c\nNəticə: Ödəniş məbləğlərində uyğunsuzluq aşkarlandı.",
                    question: "Bu hadisədə əsas hansı təhlükəsizlik prinsipi pozulub?",
                    options: [
                        "Tamlıq (Integrity) — məlumat ötürülmə zamanı icazəsiz dəyişdirilib",
                        "Əlçatanlıq (Availability) — server tamamilə sönüb",
                        "Məxfilik (Confidentiality) — ehtiyat nüsxə silinib",
                        "Heç biri — bu normal şəbəkə gecikməsidir"
                    ],
                    correct: 0,
                    explanation: "Checksum (hash) dəyərinin dəyişməsi faylın məzmununa müdaxilə edildiyini, yəni məlumatın Tamlığının (Integrity) pozulduğunu göstərir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "CIA üçbucağında 'Confidentiality' nəyi təmin edir?",
                        options: [
                            "Serverin 24/7 açıq qalmasını",
                            "Məlumata yalnız icazəli şəxslərin çıxış əldə etməsini",
                            "Disk həcminin avtomatik artırılmasını",
                            "Şəbəkə sürətinin yüksəldilməsini"
                        ],
                        correct: 1,
                        explanation: "Məxfilik (Confidentiality) həssas məlumatları icazəsiz oxunmadan qoruyur."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Veb-saytın həddindən artıq yüklənərək istifadəçilər üçün açılmaması Əlçatanlıq (Availability) prinsipinin pozulmasıdır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Xidmətin dayanması səlahiyyətli istifadəçilərin sistemə çıxışını əngəllədiyi üçün Əlçatanlıq pozuntusudur."
                    },
                    {
                        type: "fill",
                        question: "Məlumatın icazəsiz dəyişdirilmədiyini doğrulayan CIA prinsipi ______ adlanır.",
                        options: ["Tamlıq", "Məxfilik", "Marşrutlama", "Kompressiya"],
                        correct: 0,
                        explanation: "Tamlıq (Integrity) məlumatın dəqiqliyini və dəyişməzliyini qoruyur."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bank müştərilərinin hesab çıxarışları yanlış konfiqurasiya ucbatından açıq qovluqda indeks olunub. Hansı tədbir birbaşa Məxfiliyi bərpa edir?",
                        options: [
                            "Qovluğa giriş icazəsini bağlamaq və autentifikasiya tələb etmək",
                            "Serverin rəng temasını dəyişmək",
                            "Yalnız serverin RAM həcmini artırmaq",
                            "Fayl adlarını böyük hərflə yazmaq"
                        ],
                        correct: 0,
                        explanation: "İcazəsiz oxunmanın qarşısını almaq üçün girişə nəzarət (access control) və autentifikasiya tətbiq edilməlidir."
                    },
                    {
                        type: "mcq",
                        question: "Aşağıdakı mexanizmlərdən hansı əsasən Əlçatanlığı (Availability) qorumaq üçün qurulur?",
                        options: [
                            "Yük paylayıcılar (Load Balancers) və ehtiyat serverlər",
                            "Fayl gizlətmə atributu",
                            "Ekran qoruyucu şifrəsi",
                            "Klaviatura düzümü dəyişikliyi"
                        ],
                        correct: 0,
                        explanation: "Ehtiyat server klasterləri və yük paylayıcılar xidmətin fasiləsiz işləməsini təmin edir."
                    },
                    {
                        type: "mcq",
                        question: "Rəqəmsal imzalar və kriptoqrafik hash yoxlamaları ilk növbədə hansı prinsipi təsdiqləyir?",
                        options: [
                            "Tamlıq (Integrity)",
                            "Elektrik qənaəti",
                            "Ekran parlaqlığı",
                            "Provayder sürəti"
                        ],
                        correct: 0,
                        explanation: "Rəqəmsal imza və hash funksiyaları məlumatın yolda dəyişdirilmədiyini sübut edir."
                    }
                ]
            },
            {
                id: "m1_l2",
                title: "Hücumçu Profilləri və Motivasiyalar",
                duration: "12 dəq",
                xpReward: 90,
                theory: [
                    "Kibertəhlükəsizlikdə müdafiə strategiyası qurmaq üçün qarşı tərəfin motivasiyasını və resurs səviyyəsini anlamaq vacibdir. Təhdid aktorları maliyyə qazancı güdən mütəşəkkil qruplardan, siyasi/sosial məqsədli haktivistlərdən və yüksək resurslu kibercasusluq qruplarından ibarət ola bilər.",
                    "Digər tərəfdən, Etik Tədqiqatçılar (White Hat / Pentesterlər) təşkilatın rəsmi icazəsi və müəyyən edilmiş hüdudları (scope) daxilində sistemləri yoxlayaraq boşluqları cinayətkarlardan əvvəl tapıb aradan qaldırmağa kömək edirlər.",
                    "Daxili təhdidlər (Insider Threats) də xüsusi diqqət tələb edir: bunlar qəsdən məlumat çıxaran narazı əməkdaşlar və ya sadəcə təhlükəsizlik qaydalarını bilmədən səhvə yol verən işçilər ola bilər."
                ],
                realCase: "Praktiki Nümunə: Bir çox texnologiya şirkəti rəsmi Bug Bounty proqramları açaraq müstəqil təhlükəsizlik tədqiqatçılarına aşkar etdikləri boşluqları məsuliyyətli şəkildə bildirdikləri üçün mükafat ödəyir.",
                importantNote: "Etik təhlükəsizlik testini qanunsuz müdaxilədən ayıran tək və ən qəti sərhəd rəsmi yazılı icazə (authorization) və razılaşdırılmış əhatə dairəsidir (scope).",
                lab: {
                    title: "Təhdid Aktorunun Müəyyənləşdirilməsi",
                    prompt: "Aşağıdakı insident xülasəsini oxuyun və hansı təhdid kateqoriyasına uyğun gəldiyini seçin:",
                    codeLabel: "SOC BRIEF // CASE-104",
                    code: "Hadisə: Şirkətin keçmiş podratçısının bağlanmamış VPN hesabı vasitəsilə gecə saat 02:30-da daxili müştəri siyahısı endirilib.\nGiriş mənbəyi: Qüvvədə qalmış daxili istifadəçi sertifikatı.\nZəiflik: İşdən çıxan əməkdaşın icazələrinin vaxtında ləğv edilməməsi.",
                    question: "Bu insident hansı təhdid növünə nümunədir?",
                    options: [
                        "Daxili təhdid (Insider Threat) və icazə ləğvi boşluğu",
                        "Təsadüfi avadanlıq nasazlığı",
                        "Rəsmi razılaşdırılmış pentest",
                        "Fiziki elektrik kəsintisi"
                    ],
                    correct: 0,
                    explanation: "Keçmiş və ya mövcud əməkdaş hesablarından qaynaqlanan icazəsiz çıxışlar Daxili Təhdid kateqoriyasına daxildir və Offboarding prosesi ilə önlənməlidir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Sistem sahiblərinin rəsmi icazəsi ilə təhlükəsizlik boşluqlarını tapıb hesabat verən mütəxəssislər necə adlanır?",
                        options: [
                            "White Hat (Etik Tədqiqatçı)",
                            "Black Hat",
                            "Spam Bot",
                            "Hardware Broker"
                        ],
                        correct: 0,
                        explanation: "White Hat mütəxəssislər qanuni icazə çərçivəsində müdafiəni gücləndirmək üçün çalışırlar."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Təşkilatın öz əməkdaşının ehtiyatsızlıqdan məxfi sənədi açıq linklə paylaşması daxili risk (unintentional insider threat) sayılır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Daxili risklər həm qəsdən, həm də məlumatsızlıq və ehtiyatsızlıq səbəbindən baş verə bilər."
                    },
                    {
                        type: "fill",
                        question: "Etik təhlükəsizlik yoxlamasına başlamazdan əvvəl mütləq rəsmi ______ və əhatə dairəsi (scope) alınmalıdır.",
                        options: ["icazə", "reklam", "domen", "monitor"],
                        correct: 0,
                        explanation: "Rəsmi icazə (authorization) olmadan hər hansı sistemi yoxlamaq qanunsuzdur."
                    },
                    {
                        type: "mcq",
                        question: "Hazır alətlərin iş prinsipini anlamadan kor-koranə istifadə edən təcrübəsiz hücumçular necə adlanır?",
                        options: [
                            "Script Kiddie",
                            " Baş Kriptoqraf",
                            "SOC Analitiki",
                            "Sistem Arxitektoru"
                        ],
                        correct: 0,
                        explanation: "Script Kiddie termini dərin texniki anlayışı olmadan hazır skriptlərdən istifadə edən şəxsləri ifadə edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bir veb-saytda təsadüfən təhlükəsizlik boşluğu gördünüz. Etik qaydalara uyğun düzgün addım hansıdır?",
                        options: [
                            "Boşluğu istismar etmədən şirkətin rəsmi təhlükəsizlik ünvanına məsuliyyətli bildiriş (Responsible Disclosure) göndərmək",
                            "Bazadakı məlumatları endirib sosial şəbəkədə paylaşmaq",
                            "Saytın fəaliyyətini dayandırmaq",
                            "Boşluğu başqalarına satmaq"
                        ],
                        correct: 0,
                        explanation: "Məsuliyyətli bildiriş (Responsible Disclosure) sistemə zərər vurmadan sahibinə məlumat verməyi tələb edir."
                    },
                    {
                        type: "mcq",
                        question: "Daxili təhdid riskini azaltmaq üçün hansı prinsip ən effektivdir?",
                        options: [
                            "Ən Az İmtiyaz (Least Privilege) və işdən çıxanların hesablarının dərhal bağlanması",
                            "Bütün işçilərə tam administrator hüququ vermək",
                            "Ortaq bir şifrədən istifadə etmək",
                            "Audit loglarını söndürmək"
                        ],
                        correct: 0,
                        explanation: "Hər kəsə yalnız işi üçün lazım olan minimum səlahiyyət vermək daxili riskləri kəskin azaldır."
                    }
                ]
            },
            {
                id: "m1_l3",
                title: "Təhdid, Zəiflik və Risk Arxitekturası",
                duration: "11 dəq",
                xpReward: 90,
                theory: [
                    "Gündəlik danışıqda 'təhdid', 'zəiflik' və 'risk' sözləri bəzən eyni mənada işlədilsə də, kibertəhlükəsizlikdə onların hər biri fərqli anlayışdır. Zəiflik (Vulnerability) sistemdə, kodda və ya prosesdə mövcud olan daxili boşluqdur — məsələn, yenilənməmiş server proqramı.",
                    "Təhdid (Threat) həmin zəiflikdən yararlanaraq zərər vura biləcək xarici və ya daxili hadisə, yaxud aktordur. Zəiflik açıq qalmış pəncərədirsə, təhdid o pəncərədən içəri girməyə çalışan oğrudur.",
                    "Risk (Risk) isə təhdidin mövcud zəiflikdən istifadə etmə ehtimalı ilə vuracağı potensial zərərin birləşməsidir (Risk = Ehtimal × Təsir). Müdafiə komandaları bütün riskləri sıfırlaya bilməsə də, yeniləmələr və nəzarət mexanizmləri ilə riski qəbul edilən səviyyəyə endirirlər."
                ],
                realCase: "Praktiki Nümunə: İnternetə açıq olmayan, tam təcrid edilmiş laboratoriya kompüterində köhnə proqramın olması zəiflikdir, lakin xarici şəbəkə çıxışı olmadığı üçün uzaqdan müdaxilə riski açıq veb-serverə nisbətən xeyli aşağıdır.",
                importantNote: "Təhdidləri tamamilə yox etmək mümkün deyil, lakin sistemdəki zəiflikləri vaxtında yamamaqla (patching) riski birbaşa idarə etmək öz əlimizdədir.",
                lab: {
                    title: "Risk Qiymətləndirmə Cədvəlinin Təhlili",
                    prompt: "Aşağıdakı aktiv vəziyyətini analiz edib Zəiflik, Təhdid və Risk elementlərini düzgün uyğunlaşdırın:",
                    codeLabel: "RISK REGISTER // ASSET-07",
                    code: "Aktiv: Müştəri Portalı Verilənlər Bazası\nFakt A: Verilənlər bazası köhnə versiyadadır və məlum təhlükəsizlik yaması quraşdırılmayıb.\nFakt B: İnternetdə avtomatlaşdırılmış botlar açıq bazaları hədəfləyir.\nFakt C: Müştəri məlumatlarının sızması və 500,000 AZN maliyyə/reputasiya itkisi ehtimalı.",
                    question: "Yuxarıdakı qeyddə 'Fakt A' nəyi ifadə edir?",
                    options: [
                        "Zəiflik (Vulnerability)",
                        "Təhdid (Threat)",
                        "Maliyyə sığortası",
                        "Kriptoqrafik açar"
                    ],
                    correct: 0,
                    explanation: "Yamanın quraşdırılmaması sistemin daxili boşluğu, yəni Zəiflikdir (Vulnerability). Botlar təhdidi, potensial itki isə riski göstərir."
                },
                questions: [
                    {
                        type: "fill",
                        question: "Sistemdəki proqram və ya konfiqurasiya boşluğu texniki dildə ______ adlanır.",
                        options: ["zəiflik", "firewall", "protokol", "sertifikat"],
                        correct: 0,
                        explanation: "Zəiflik (Vulnerability) qorunma mexanizmindəki çatışmazlıq və ya kod boşluğudur."
                    },
                    {
                        type: "mcq",
                        question: "Risk düsturu konseptual olaraq necə qiymətləndirilir?",
                        options: [
                            "Hadisənin başvermə ehtimalı × Potensial təsir (zərər)",
                            "Monitor ölçüsü × İnternet sürəti",
                            "İstifadəçi sayı + Qovluq sayı",
                            "Disk həcmi ÷ Fayl sayı"
                        ],
                        correct: 0,
                        explanation: "Risk həm hücumun başvermə ehtimalından, həm də baş verərsə vuracağı zərərin miqyasından asılıdır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Sistemdə zəiflik olsa belə, əlavə müdafiə qatları (məsələn, şəbəkə izolyasiyası və giriş məhdudiyyəti) ümumi riski azalda bilər.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Kompensasiyaedici nəzarətlər (Compensating Controls) hücum ehtimalını azaltmaqla riski aşağı salır."
                    },
                    {
                        type: "mcq",
                        question: "İstehsalçı tərəfindən hələ yaması (patch) çıxmamış yeni aşkar edilən boşluq necə adlanır?",
                        options: [
                            "Zero-Day (Sıfırıncı gün zəifliyi)",
                            "Open-Source lisenziya",
                            "DNS keşləmə",
                            "Statik marşrut"
                        ],
                        correct: 0,
                        explanation: "Zero-day istehsalçının düzəliş buraxmaq üçün 'sıfır günü' olduğu, hələ yaması mövcud olmayan boşluqdur."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: İki zəiflik tapılıb: (1) İnternetə açıq ödəniş serverində kritik giriş boşluğu, (2) İnternetsiz test kompüterində kiçik interfeys xətası. Hansı birinci aradan qaldırılmalıdır?",
                        options: [
                            "İnternetə açıq ödəniş serverindəki boşluq — çünki həm ehtimal, həm də təsir dərəcəsi ən yüksəkdir",
                            "İnternetsiz test kompüterindəki interfeys xətası",
                            "Heç biri düzəldilməməlidir",
                            "Yalnız şrift ölçüsü dəyişdirilməlidir"
                        ],
                        correct: 0,
                        explanation: "Risk əsaslı prioritetləşdirmədə açıq hücum səthinə və yüksək təsirə malik kritik aktivlər dərhal yamalanır."
                    },
                    {
                        type: "mcq",
                        question: "Proqram təminatındakı məlum zəiflikləri bağlamaq üçün ən müntəzəm müdafiə prosesi hansıdır?",
                        options: [
                            "Patch Management (Yamaların və yeniləmələrin vaxtında tətbiqi)",
                            " Kompüteri yenidən rəngləmək",
                            "Bütün loqları silmək",
                            " Parolu ekrana yapışdırmaq"
                        ],
                        correct: 0,
                        explanation: "Müntəzəm Patch Management məlum zəiflikləri bağlayaraq avtomatlaşdırılmış hücumların qarşısını alır."
                    }
                ]
            },
            {
                id: "m1_l4",
                title: "Şifrələmə Məntiqi: Simmetrik və Asimmetrik Kriptoqrafiya",
                duration: "13 dəq",
                xpReward: 95,
                theory: [
                    "Kriptoqrafiya oxuna bilən açıq mətni (plaintext) riyazi alqoritmlər və açarlar vasitəsilə anlaşılmaz şifrəli mətnə (ciphertext) çevirərək məlumatın məxfiliyini və bütövlüyünü qoruyur. Şifrələmə əsasən iki böyük yanaşmaya bölünür: Simmetrik və Asimmetrik.",
                    "Simmetrik şifrələmədə (məsələn, AES) məlumatı şifrələmək və yenidən oxumaq üçün eyni bir gizli açardan istifadə olunur. Bu üsul çox sürətlidir və böyük həcmli disklərin, verilənlər bazalarının şifrələnməsi üçün idealdır, lakin açarın qarşı tərəfə təhlükəsiz ötürülməsi çətinlik yaradır.",
                    "Asimmetrik şifrələmədə (məsələn, RSA, ECC) isə riyazi olaraq bağlı iki açar yaradılır: hamıya açıq olan Açıq Açar (Public Key) və yalnız sahibində qalan Məxfi Açar (Private Key). Açıq açarla şifrələnən məlumatı yalnız uyğun məxfi açar aça bilir; müasir HTTPS bağlantıları hər iki üsulu birlikdə istifadə edir."
                ],
                realCase: "Praktiki Nümunə: Brauzeriniz banka qoşularkən əvvəlcə asimmetrik kriptoqrafiya ilə təhlükəsiz şəkildə ortaq sessiya açarı razılaşdırılır, daha sonra bütün sürətli məlumat mübadiləsi həmin simmetrik AES açarı ilə davam edir.",
                importantNote: " Kodlaşdırma (Base64 kimi Encoding) şifrələmə DEYİL! Base64 gizli açar tələb etmir və istənilən şəxs tərəfindən dərhal geri çevrilə bilir.",
                lab: {
                    title: "Kriptoqrafik Açar Mübadiləsinin Təhlili",
                    prompt: "Aşağıdakı sxemdə Əli Nərgizə internet üzərindən məxfi sənəd göndərmək istəyir. Konfiqurasiyaya baxıb doğru qaydanı seçin:",
                    codeLabel: "CRYPTO CONFIG // KEY-EXCHANGE",
                    code: "Nərgizin Açar Cütü:\n  - Nergiz_Public.pem  (Açıq açar — hər kəsə paylana bilər)\n  - Nergiz_Private.key (Məxfi açar — yalnız Nərgizin cihazında saxlanır)\n\nTapşırıq: Əli sənədi elə şifrələməlidir ki, onu yalnız Nərgiz aça bilsin.",
                    question: "Əli sənədi şifrələmək üçün hansı açardan istifadə etməlidir?",
                    options: [
                        "Nergiz_Public.pem (Nərgizin açıq açarı ilə şifrələməlidir ki, yalnız Nərgizin məxfi açarı aça bilsin)",
                        "Nergiz_Private.key (Nərgiz öz məxfi açarını Əliyə e-poçtla göndərməlidir)",
                        "Base64 çeviricisi (açar istifadə etmədən)",
                        "Sadə mətn faylı (.txt)"
                    ],
                    correct: 0,
                    explanation: "Asimmetrik kriptoqrafiyada məxfi açar heç vaxt paylaşılmır; göndərən qarşı tərəfin Açıq Açarı ilə şifrələyir, alan isə öz Məxfi Açarı ilə deşifrə edir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Simmetrik şifrələmənin əsas xüsusiyyəti nədir?",
                        options: [
                            "Şifrələmə və deşifrələmə üçün eyni gizli açardan istifadə edilməsi",
                            "Heç bir açar tələb etməməsi",
                            "Yalnız kağız sənədlərdə işləməsi",
                            "Şifrələnmiş məlumatın geri qaytarıla bilməməsi"
                        ],
                        correct: 0,
                        explanation: "Simmetrik alqoritmlərdə (məs. AES) hər iki əməliyyat üçün eyni ortaq gizli açar işlədilir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Base64 ilə çevrilmiş mətn şifrələnmiş sayılır və açarsız oxuna bilməz.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Base64 sadəcə məlumat formatını çevirən kodlaşdırmadır (encoding), məxfilik təmin etmir."
                    },
                    {
                        type: "fill",
                        question: "Asimmetrik şifrələmədə heç kimlə paylaşılmamalı olan açar ______ açar adlanır.",
                        options: ["məxfi (private)", "açıq (public)", "ümumi", "qonaq"],
                        correct: 0,
                        explanation: "Private Key (Məxfi Açar) sahibin rəqəmsal kimliyini və deşifrələmə qabiliyyətini qoruyur."
                    },
                    {
                        type: "mcq",
                        question: "Aşağıdakılardan hansı müasir və etibarlı simmetrik şifrələmə standartıdır?",
                        options: [
                            "AES (məsələn, AES-256)",
                            "ASCII",
                            "HTML5",
                            "HTTP"
                        ],
                        correct: 0,
                        explanation: "AES (Advanced Encryption Standard) dünyada ən geniş qəbul olunmuş güclü simmetrik şifrələmə standartıdır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Noutbukunuz oğurlanarsa, içindəki sənədlərin oxunmaması üçün hansı qorunma əvvəlcədən aktiv olmalıdır?",
                        options: [
                            "Tam Disk Şifrələməsi (Full Disk Encryption — məs. BitLocker, FileVault, LUKS)",
                            "Brauzer tarixçəsinin təmizlənməsi",
                            "Masaüstü divar kağızının dəyişdirilməsi",
                            "Wi-Fi-ın söndürülməsi"
                        ],
                        correct: 0,
                        explanation: "Tam disk şifrələməsi fiziki disk çıxarılsa belə açar olmadan məlumatların oxunmasını mümkünsüz edir."
                    },
                    {
                        type: "mcq",
                        question: "Niyə HTTPS həm asimmetrik, həm də simmetrik şifrələməni birlikdə istifadə edir?",
                        options: [
                            "Asimmetrik üsulla açarı təhlükəsiz paylaşmaq, simmetrik üsulla isə məlumatı yüksək sürətlə ötürmək üçün",
                            "Səhifənin ölçüsünü böyütmək üçün",
                            "Şəkillərin rəngini yaxşılaşdırmaq üçün",
                            "DNS ünvanlarını silmək üçün"
                        ],
                        correct: 0,
                        explanation: "Hibrid yanaşma asimmetrik açar mübadiləsinin təhlükəsizliyini simmetrik şifrələmənin yüksək sürəti ilə birləşdirir."
                    }
                ]
            },
            {
                id: "m1_l5",
                title: "Rəqəmsal Gigiyena və Hücum Səthinin Azaldılması",
                duration: "11 dəq",
                xpReward: 95,
                theory: [
                    "Hücum səthi (Attack Surface) bir sistemə daxil olmaq üçün istifadə edilə biləcək bütün açıq nöqtələrin — işlək portların, quraşdırılmış tətbiqlərin, brauzer əlavələrinin, aktiv istifadəçi hesablarının və bulud paylaşım linklərinin məcmusudur.",
                    "Rəqəmsal gigiyena gündəlik vərdişlərlə bu hücum səthini kiçiltmək deməkdir: istifadə olunmayan proqram və servisləri söndürmək, əməliyyat sistemini avtomatik yeniləmək, naməlum USB qurğuları qoşmamaq və yalnız rəsmi mənbələrdən proqram yükləmək.",
                    "Müdafiədə 'Dərinləşdirilmiş Müdafiə' (Defense in Depth) yanaşması tətbiq edilir: tək bir qoruyucuya güvənmək əvəzinə cihaz şifrələməsi, güclü autentifikasiya, firewall, yeniləmələr və ehtiyat nüsxələr üst-üstə qatlar şəklində qurulur."
                ],
                realCase: "Praktiki Nümunə: Bir çox uğurlu kiber-müdaxilə mürəkkəb üsullarla deyil, illər əvvəl test üçün açılıb unudulmuş köhnə bir alt-domen və ya brauzerdə quraşdırılmış şübhəli pulsuz əlavə (extension) üzərindən baş verir.",
                importantNote: "İstifadə etmədiyiniz hər bir açıq xidmət, port və ya brauzer əlavəsi potensial risk nöqtəsidir — lazım olmayanı bağlamaq ən təmiz müdafiədir.",
                lab: {
                    title: "İş Stansiyasının Təhlükəsizlik Auditi",
                    prompt: "Əməkdaşın noutbukunun cari tənzimləmə hesabatına baxın və ən ciddi gigiyena riskini müəyyən edin:",
                    codeLabel: "ENDPOINT CHECK // WORKSTATION-19",
                    code: "- OS Yeniləmələri: Aktiv (Son yoxlama: Bu gün)\n- Disk Şifrələməsi: BitLocker Aktiv\n- Brauzer Əlavələri: 14 ədəd naməlum mənbədən quraşdırılmış pulsuz PDF/VPN əlavəsi ('Bütün saytlardakı məlumatları oxu və dəyişdir' icazəsi ilə)\n- Ekran Kilidi: 3 dəqiqə hərəkətsizlikdən sonra avtomatik",
                    question: "Bu hesabatda hansı bənd dərhal aradan qaldırılmalı hücum səthi yaradır?",
                    options: [
                        "Geniş icazəli 14 naməlum brauzer əlavəsi — sessiya və forma məlumatlarını oxuya bilər",
                        "BitLocker disk şifrələməsinin aktiv olması",
                        "Avtomatik OS yeniləmələrinin işləməsi",
                        "3 dəqiqəlik avtomatik ekran kilidi"
                    ],
                    correct: 0,
                    explanation: "'Bütün saytları oxu və dəyişdir' icazəsinə malik təsdiqlənməmiş brauzer əlavələri daxil olduğunuz bütün hesabların məlumatlarını ələ keçirə bilər."
                },
                questions: [
                    {
                        type: "fill",
                        question: "Sistemdə hücuma məruz qala biləcək bütün açıq giriş nöqtələrinin cəmi hücum ______ adlanır.",
                        options: ["səthi", "kabeli", "ekranı", "batareyası"],
                        correct: 0,
                        explanation: "Hücum səthi (Attack Surface) nə qədər kiçik olarsa, sistemi qorumaq bir o qədər asanlaşır."
                    },
                    {
                        type: "mcq",
                        question: "'Defense in Depth' (Dərinləşdirilmiş Müdafiə) nə deməkdir?",
                        options: [
                            "Bir neçə müstəqil təhlükəsizlik qatını birlikdə tətbiq etmək ki, biri keçilsə digəri qorusun",
                            "Yalnız antivirus yazıb bütün digər tədbirləri söndürmək",
                            "Serveri yalnız zirzəmidə saxlamaq",
                            "Bütün parolları eyni etmək"
                        ],
                        correct: 0,
                        explanation: "Çoxqatlı müdafiə tək nöqtəli uğursuzluğun (single point of failure) qarşısını alır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Küçədə və ya konfransda tapılmış naməlum USB yaddaş kartını iş kompüterinə taxıb içini yoxlamaq təhlükəsizdir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Naməlum USB qurğular özünü klaviatura kimi tanıdaraq saniyələr içində zərərli əmrlər işlədə bilər."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Kafe və ya hava limanında kompüterinizin yanından 2 dəqiqəlik uzaqlaşırsınız. İlk etməli olduğunuz hərəkət nədir?",
                        options: [
                            "Ekranı dərhal kilidləmək (Win+L / Ctrl+Cmd+Q)",
                            "Sadəcə brauzer pəncərəsini aşağı salmaq",
                            "Ekran parlaqlığını azaltmaq",
                            "Heç nə etməmək"
                        ],
                        correct: 0,
                        explanation: "Fiziki çıxışı olan şəxs açıq qalmış sessiyadan saniyələr ərzində istifadə edə bilər; ekran həmişə kilidlənməlidir."
                    },
                    {
                        type: "mcq",
                        question: "Mobil tətbiq quraşdırarkən hansı icazə tələbi şübhə doğurmalıdır?",
                        options: [
                            "Sadə kalkulyator tətbiqinin SMS, Kontaktlar və Mikrofon icazəsi istəməsi",
                            "Xəritə tətbiqinin naviqasiya zamanı məkan icazəsi istəməsi",
                            "Səs yazıcının mikrofon icazəsi istəməsi",
                            "Kamera tətbiqinin kamera icazəsi istəməsi"
                        ],
                        correct: 0,
                        explanation: "Tətbiqin funksiyası ilə əlaqəsi olmayan həddindən artıq icazələr məlumat toplama və ya zərərli fəaliyyət əlamətidir."
                    },
                    {
                        type: "mcq",
                        question: "Məlumat itkisindən son sığorta qatı hansı hesab olunur?",
                        options: [
                            "Müntəzəm yoxlanılan və əsas şəbəkədən təcrid olunmuş ehtiyat nüsxələr (Backups)",
                            "Böyük monitor",
                            "Rəngli klaviatura",
                            "Sürətli siçan"
                        ],
                        correct: 0,
                        explanation: "Təcrid olunmuş və test edilmiş ehtiyat nüsxələr həm texniki qəza, həm də kiber-insident zamanı bərpanı təmin edir."
                    }
                ]
            }
        ]
    },
    {
        id: "mod_2",
        number: 2,
        icon: "🔐",
        title: "Parol Təhlükəsizliyi və Autentifikasiya",
        subtitle: "Hash və Salt, parol hücumlarından qorunma, parol menecerləri, MFA və Passkeys",
        level: "Başlanğıc - Orta",
        lessons: [
            {
                id: "m2_l1",
                title: "Hash və Salt Mexanizmi",
                duration: "13 dəq",
                xpReward: 95,
                theory: [
                    "Peşəkar sistemlər istifadəçi parollarını heç vaxt verilənlər bazasında açıq mətn (plaintext) və ya geri çevrilə bilən şifrə kimi saxlamır. Bunun əvəzinə birtərəfli kriptoqrafik Hash funksiyalarından istifadə edilir: parol sabit uzunluqlu xülasəyə çevrilir və bu xülasədən əsl parolu riyazi olaraq geri hesablamaq mümkün olmur.",
                    "Lakin iki fərqli istifadəçi eyni parolu seçdikdə onların adi hash dəyərləri də eyni olur. Hücumçular əvvəlcədən hesablanmış nəhəng 'Rainbow Table' cədvəlləri ilə sürətli alqoritmlərdə (məsələn, köhnəlmiş MD5 və ya SHA-1) bu hash-ləri qarşılaşdıra bilirlər.",
                    "Bu riski aradan qaldırmaq üçün hər istifadəçinin paroluna hash-lənməzdən əvvəl unikal təsadüfi sətir — 'Salt' (duz) əlavə edilir və müasir, qəsdən ləngidilmiş parol alqoritmləri (Argon2id, bcrypt, scrypt) tətbiq olunur."
                ],
                realCase: "Praktiki Nümunə: Verilənlər bazası sızması baş verdikdə, parolları Argon2id və unikal Salt ilə qorunan şirkətlərdə istifadəçilərin güclü parolları açılmadan qalır, MD5 işlədən köhnə sistemlərdə isə milyonlarla zəif parol dəqiqələr ərzində bərpa edilir.",
                importantNote: "Ümumi sürətli hash-lər (MD5, SHA-1, adi SHA-256) fayl bütövlüyü üçündür; parol saxlamaq üçün mütləq Argon2id və ya bcrypt istifadə edilməlidir.",
                lab: {
                    title: "Verilənlər Bazasında Parol Saxlama Kodunun Auditi",
                    prompt: "Aşağıdakı iki fərqli qeydiyyat yanaşmasını müqayisə edin və niyə B variantının təhlükəsiz olduğunu müəyyənləşdirin:",
                    codeLabel: "BACKEND AUTH // PASSWORD-STORAGE",
                    code: "// Variant A (Təhlükəli):\nconst hashA = crypto.createHash('md5').update(password).digest('hex');\n\n// Variant B (Təhlükəsiz):\nconst saltRounds = 12;\nconst hashB = await bcrypt.hash(password, saltRounds);",
                    question: "Variant B hansı iki mühüm üstünlüyü təmin edir?",
                    options: [
                        "Avtomatik unikal Salt əlavə edir və hesablama xərcini (work factor) tənzimləyərək təxmin sürətini kəskin azaldır",
                        "Parolu istənilən vaxt adminə açıq mətn kimi göstərir",
                        "Verilənlər bazasında sıfır bayt yer tutur",
                        "İnternet bağlantısını söndürür"
                    ],
                    correct: 0,
                    explanation: "bcrypt hər parol üçün unikal təsadüfi salt yaradır və saltRounds (cost factor) sayəsində kütləvi parol yoxlama cəhdlərini çox baha başa gətirir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Kriptoqrafik Hash funksiyasını şifrələmədən ayıran əsas fərq nədir?",
                        options: [
                            "Hash birtərəflidir — nəticədən ilkin mətni geri açmaq üçün açar mövcud deyil",
                            "Hash yalnız rəqəmlərlə işləyir",
                            "Hash məlumatı həmişə 10 dəfə böyüdür",
                            "Hash yalnız oflayn rejimdə işləyir"
                        ],
                        correct: 0,
                        explanation: "Şifrələmə açarla geri qaytarılır (ikitərəfli), hash isə yalnız doğrulama üçün birtərəfli xülasə yaradır."
                    },
                    {
                        type: "fill",
                        question: "Eyni parolların eyni hash yaratmasının və Rainbow Table cədvəllərinin qarşısını almaq üçün parola unikal ______ əlavə edilir.",
                        options: ["Salt (duz)", "Cookie", "Port", "HTML"],
                        correct: 0,
                        explanation: "Unikal Salt sayəsində eyni parolu seçən iki istifadəçinin bazadakı hash dəyəri tamamilə fərqli olur."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Müasir veb tətbiqlərdə istifadəçi parollarını MD5 ilə saxlamaq təhlükəsiz standart sayılır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! MD5 çox sürətli olduğu və toqquşma zəiflikləri daşıdığı üçün parol saxlanmasında qəti qadağandır."
                    },
                    {
                        type: "mcq",
                        question: "Aşağıdakılardan hansı parolların bazada saxlanması üçün ən müasir və tövsiyə olunan alqoritmdir?",
                        options: [
                            "Argon2id (və ya bcrypt)",
                            "Base64",
                            "MD5",
                            "ROT13"
                        ],
                        correct: 0,
                        explanation: "Argon2id həm CPU, həm də yaddaş xərcini tənzimləyərək GPU/ASIC əsaslı sınaqlara qarşı yüksək müqavimət göstərir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bir saytda 'Şifrəmi unutdum' düyməsini sıxdıqda sayt sizə köhnə şifrənizi olduğu kimi e-poçtla göndərdi. Bu nədən xəbər verir?",
                        options: [
                            "Sayt parolları düzgün hash-ləmir, açıq mətn və ya geri açılan şifrə kimi saxlayır — ciddi təhlükəsizlik riskidir",
                            "Sayt çox yüksək təhlükəsizlik standartına malikdir",
                            "Sayt Argon2id istifadə edir",
                            "Bu tamamilə normal və tövsiyə edilən haldır"
                        ],
                        correct: 0,
                        explanation: "Düzgün hash-lənmiş sistem özü belə istifadəçinin parolunu bilə bilməz; yalnız yeni parol sıfırlama linki göndərə bilər."
                    },
                    {
                        type: "mcq",
                        question: "İstifadəçi sistemə daxil olarkən parol necə yoxlanılır?",
                        options: [
                            "Daxil edilən parol eyni salt və alqoritmlə yenidən hash-lənir və bazadakı hash ilə müqayisə olunur",
                            "Bazadakı hash geri deşifrə edilir",
                            "Parolun yalnız ilk 2 hərfi yoxlanılır",
                            "Brauzer tarixçəsinə baxılır"
                        ],
                        correct: 0,
                        explanation: "Server heç vaxt hash-i geri çevirmir; yeni daxiletməni eyni qayda ilə hash-ləyib nəticələri sabit-zamanlı müqayisə edir."
                    }
                ]
            },
            {
                id: "m2_l2",
                title: "Avtomatlaşdırılmış Parol Sınaqları və Rate-Limiting Müdafiəsi",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Autentifikasiya sistemlərinə qarşı yönələn avtomatlaşdırılmış cəhdlər bir neçə formada olur: bütün simvol kombinasiyalarını yoxlayan Brute-Force, ən çox işlədilən şifrələr siyahısını yoxlayan Dictionary (Lüğət) yanaşması və bir çox hesaba tək bir məşhur parolu yoxlayan Password Spraying.",
                    "Ən təhlükəli üsullardan biri də Credential Stuffing-dir: istifadəçi başqa bir platformada sızmış eyni e-poçt və parol cütlüyünü bank və ya iş hesabında təkrar işlətdikdə, avtomatlaşdırılmış botlar həmin cütlüklə birbaşa daxil ola bilir.",
                    "Müdafiə tərəfində sistem mühəndisləri ardıcıl uğursuz girişləri məhdudlaşdıran Rate Limiting, eksponensial gözləmə müddəti (backoff), şübhəli IP və cihaz davranışının analizi, sızmış parolların qadağan edilməsi və çoxfaktorlu doğrulama tətbiq edirlər."
                ],
                realCase: "Praktiki Nümunə: Bir e-ticarət platformasında hər hansı kod boşluğu olmadığı halda minlərlə hesaba giriş qeydə alınıb; araşdırma göstərib ki, istifadəçilər illər əvvəl başqa forumda sızmış eyni parolları burada da işlədiblər.",
                importantNote: "Tək bir parolu onlarla müxtəlif saytda təkrar işlətmək, ən zəif qorunan sayt sızdıqda bütün digər hesablarınızı təhlükəyə atır.",
                lab: {
                    title: "Giriş Endpoint-ində Müdafiə Konfiqurasiyası",
                    prompt: "Aşağıdakı autentifikasiya loglarını nəzərdən keçirin və hansı müdafiə mexanizminin çatışmadığını tapın:",
                    codeLabel: "AUTH LOG // LOGIN-MONITOR",
                    code: "14:02:01.110 POST /api/login user=admin@corp.az status=401 ip=198.51.100.44\n14:02:01.145 POST /api/login user=admin@corp.az status=401 ip=198.51.100.44\n... (1 dəqiqə ərzində eyni IP-dən 4,800 sorğu, hamısına dərhal cavab verilib) ...\n14:02:58.902 POST /api/login user=admin@corp.az status=401 ip=198.51.100.44",
                    question: "Bu serverdə ilk növbədə hansı qorunma mexanizmi tətbiq edilməlidir?",
                    options: [
                        "Rate Limiting (sorğu limiti), müvəqqəti gecikdirmə (exponential backoff) və MFA",
                        "401 status kodunu 200 ilə əvəz etmək",
                        "Parol uzunluğu tələbini 4 simvola endirmək",
                        "HTTPS-i söndürmək"
                    ],
                    correct: 0,
                    explanation: "1 dəqiqədə minlərlə sorğunun maneəsiz qəbul edilməsi Rate Limiting və giriş sürəti məhdudiyyətinin olmadığını göstərir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Başqa bir saytdan sızmış e-poçt və parol cütlüklərinin digər saytlarda yoxlanılması necə adlanır?",
                        options: [
                            "Credential Stuffing",
                            "Disk Defraqmentasiyası",
                            "DNS Keşləmə",
                            "Load Balancing"
                        ],
                        correct: 0,
                        explanation: "Credential Stuffing istifadəçilərin eyni parolu müxtəlif saytlarda təkrar işlətməsi vərdişini hədəfləyir."
                    },
                    {
                        type: "fill",
                        question: "Müəyyən vaxt ərzində bir IP və ya hesab üzrə edilə biləcək giriş cəhdlərinin sayını məhdudlaşdıran müdafiə ______ Limiting adlanır.",
                        options: ["Rate", "Color", "Font", "Audio"],
                        correct: 0,
                        explanation: "Rate Limiting avtomatlaşdırılmış yüksək sürətli sorğuların qarşısını alır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Hesab kilidləmə (Account Lockout) tətbiq edərkən bütün hesabları həmişəlik bağlamaq əvəzinə artan gözləmə müddəti və MFA işlətmək xidmətdən imtina (DoS) riskini azaldır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Sərt həmişəlik kilidləmə bədniyyətli şəxslərə başqalarının hesablarını qəsdən bloklamaq imkanı verə bilər; tədrici gecikmə (backoff) daha dayanıqlıdır."
                    },
                    {
                        type: "mcq",
                        question: "Hesab kilidlənməsindən yayınmaq üçün minlərlə fərqli istifadəçi adına yalnız 1-2 geniş yayılmış parolun yoxlanılması hansı üsuldur?",
                        options: [
                            "Password Spraying",
                            "Tam Disk Şifrələməsi",
                            "Statik Kod Analizi",
                            "Paket Sıxılma"
                        ],
                        correct: 0,
                        explanation: "Password Spraying hər hesaba cəmi bir neçə cəhd etdiyi üçün sadə hesab-əsaslı kilidləmədən yayına bilir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Təşkilatda əməkdaşların 'Bahar2026!' kimi sadə mövsümi parollar seçməsinin qarşısını necə almaq olar?",
                        options: [
                            "Qeydiyyat və şifrə dəyişmə zamanı məşhur və sızmış parollar siyahısına qarşı avtomatik yoxlama və minimum uzunluq tətbiq etmək",
                            "Hər ay bütün işçilərə eyni parolu paylamaq",
                            "Parolları maksimum 6 simvolla məhdudlaşdırmaq",
                            "Yalnız rəqəmlərdən ibarət PIN istifadə etmək"
                        ],
                        correct: 0,
                        explanation: "NIST standartları məlum zəif və sızmış parolların avtomatik rədd edilməsini və uzun parol ifadələrini tövsiyə edir."
                    },
                    {
                        type: "mcq",
                        question: "Credential Stuffing cəhdlərinə qarşı istifadəçi tərəfində ən güclü iki müdafiə nədir?",
                        options: [
                            "Hər sayt üçün unikal parol + Çoxfaktorlu Autentifikasiya (MFA)",
                            "Eyni parolun sonuna '1' əlavə etmək",
                            "Brauzeri gizli rejimdə açmaq",
                            " Parolu tərsinə yazmaq"
                        ],
                        correct: 0,
                        explanation: "Unikal parollar zəncirvari sızmanı dayandırır, MFA isə parol bilinsə belə icazəsiz girişi bloklayır."
                    }
                ]
            },
            {
                id: "m2_l3",
                title: "Parol Menecerləri və Entropiya Məntiqi",
                duration: "11 dəq",
                xpReward: 90,
                theory: [
                    "Parolun gücü onun təxminedilməzlik dərəcəsi — yəni Entropiyası ilə ölçülür. Entropiya simvol dəstinin genişliyindən və ən əsası parolun uzunluğundan asılıdır. 'P@ssw0rd1' kimi əvəzləmələr insan üçün mürəkkəb görünsə də, müasir lüğət alqoritmləri bu şablonları saniyədə milyonlarla dəfə yoxlayır.",
                    "Əksinə, 16-20 simvolluq təsadüfi sətirlər və ya bir-biri ilə əlaqəsiz 4-5 təsadüfi sözdən ibarət uzun parol ifadələri (passphrases) riyazi kombinatorikanı eksponensial dərəcədə böyüdür.",
                    "İnsan yaddaşı yüzlərlə fərqli xidmət üçün 20 simvolluq təsadüfi parolu yadda saxlaya bilməz. Etibarlı Parol Menecerləri (məsələn, Bitwarden, KeePassXC, 1Password) bütün parolları AES-256 kimi güclü şifrələmə ilə yerli və ya sıfır-bilik (zero-knowledge) seyfində saxlayır; siz yalnız bir güclü Ana Parolu (Master Password) yadda saxlayırsınız."
                ],
                realCase: "Praktiki Nümunə: Parol menecerlərinin avtomatik doldurma (auto-fill) funksiyası yalnız həqiqi domenlərdə işlədiyi üçün istifadəçini oxşar görünən saxta fişinq saytlarına şifrə yazmaqdan da qoruyur.",
                importantNote: "Parol uzunluğu mürəkkəblikdən daha həlledicidir: hər əlavə təsadüfi simvol mümkün kombinasiyaların sayını onlarla dəfə vuraraq artırır.",
                lab: {
                    title: "Parol Entropiyasının Müqayisəsi",
                    prompt: "Aşağıdakı 4 parol namizədini təhlükəsizlik və entropiya baxımından müqayisə edin:",
                    codeLabel: "POLICY ENGINE // ENTROPY-TEST",
                    code: "Namizəd 1: Baki2026!\nNamizəd 2: Qwerty12345#\nNamizəd 3: k9$vM2!pL8@xR4&zQ7#nW5\nNamizəd 4: Admin@123",
                    question: "Hansı namizəd avtomatlaşdırılmış sınaqlara qarşı ən yüksək riyazi müqavimətə (entropiyaya) malikdir?",
                    options: [
                        "Namizəd 3 — 22 simvolluq şablonsuz, yüksək entropiyalı təsadüfi sətir",
                        "Namizəd 1 — şəhər adı və il ehtiva etdiyi üçün",
                        "Namizəd 2 — klaviatura ardıcıllığı olduğu üçün",
                        "Namizəd 4 — xüsusi simvol olduğu üçün"
                    ],
                    correct: 0,
                    explanation: "Şəhər adı, il, 'Admin' və 'Qwerty' kimi ifadələr lüğətlərdə ilk yoxlanılan şablonlardır; 22 simvolluq təsadüfi sətir isə astronomik kombinasiya fəzasına malikdir."
                },
                questions: [
                    {
                        type: "fill",
                        question: "Parolun təsadüfilik və təxminedilməzlik ölçüsü kriptoqrafiyada ______ adlanır.",
                        options: ["entropiya", "tezlilik", "gecikmə", "keşləmə"],
                        correct: 0,
                        explanation: "Yüksək entropiya mümkün açar fəzasının böyüklüyünü və təxmin edilməsinin çətinliyini ifadə edir."
                    },
                    {
                        type: "mcq",
                        question: "'Zero-Knowledge' (Sıfır-Bilik) arxitekturalı parol meneceri nə deməkdir?",
                        options: [
                            "Seyf istifadəçinin öz cihazında şifrələnir; xidmət təminatçısının serveri belə Ana Parolu və açıq parolları görə bilmir",
                            "Tətbiq heç bir parolu yadda saxlamır",
                            "Parollar açıq mətn faylında saxlanır",
                            "Yalnız 4 rəqəmli PIN dəstəklənir"
                        ],
                        correct: 0,
                        explanation: "Zero-knowledge arxitekturasında şifrələmə/deşifrələmə yalnız müştəri cihazında (client-side) Ana Parolla baş verir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Parol menecerinin avtomatik doldurma (auto-fill) xüsusiyyəti saxta domenli fişinq saytlarını ayırd etməyə kömək edir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Parol meneceri şifrəni saxlanılmış dəqiq domenlə (məs. bank.az) uyğunlaşdırır və saxta (məs. bank-giris.xyz) domendə avtomatik doldurmur."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Parol meneceri istifadə edirsiniz. Ən kritik qorunmalı nöqtə nədir?",
                        options: [
                            "Güclü, unikal Ana Parol (Master Password) seçmək və parol meneceri hesabında mütləq 2FA/MFA aktivləşdirmək",
                            "Ana Parolu '123456' qoymaq",
                            "Ana Parolu sosial şəbəkə profilində yazmaq",
                            "Bütün saytlarda yenə eyni şifrəni saxlamaq"
                        ],
                        correct: 0,
                        explanation: "Seyfin təhlükəsizliyi birbaşa Ana Parolun gücündən və hesabın MFA qorunmasından asılıdır."
                    },
                    {
                        type: "mcq",
                        question: "Müasir NIST parol tövsiyələrinə görə hansı qayda artıq effektiv hesab EDİLMİR?",
                        options: [
                            "Heç bir sızma olmadan istifadəçiləri hər 30 gündən bir məcburi parol dəyişməyə vadar etmək (bu, zəif ardıcıl şifrələrə səbəb olur)",
                            "Minimum 12-15 simvol uzunluq tələb etmək",
                            "Sızmış parolları bloklamaq",
                            "Parol menecerlərinə icazə vermək"
                        ],
                        correct: 0,
                        explanation: "Tez-tez məcburi şifrə dəyişikliyi insanların 'Parol1', 'Parol2' kimi proqnozlaşdırılan şablonlar seçməsinə gətirib çıxarır."
                    },
                    {
                        type: "mcq",
                        question: "İnsan tərəfindən yadda saxlanmalı olan Ana Parol üçün ən əlverişli üsul hansıdır?",
                        options: [
                            "Bir-biri ilə əlaqəsiz 4-5 təsadüfi sözdən və ayırıcılardan ibarət uzun parol ifadəsi (Passphrase)",
                            "Doğum tarixi və telefon nömrəsi",
                            "Öz adınız və cari il",
                            "6 simvolluq tək söz"
                        ],
                        correct: 0,
                        explanation: "Təsadüfi sözlərdən qurulmuş uzun Passphrase həm yüksək entropiyaya malikdir, həm də insan yaddaşında asan qalır."
                    }
                ]
            },
            {
                id: "m2_l4",
                title: "Çoxfaktorlu Autentifikasiya (2FA / MFA) Arxitekturası",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Çoxfaktorlu Autentifikasiya (MFA) istifadəçinin kimliyini təsdiqləmək üçün üç müstəqil kateqoriyadan ən azı ikisini tələb edir: (1) Bildiyiniz bir şey (parol, PIN), (2) Sahib olduğunuz bir şey (authenticator tətbiqi, fiziki təhlükəsizlik açarı) və (3) Olduğunuz bir şey (barmaq izi, üz biometrikası).",
                    "Bütün 2FA növləri eyni təhlükəsizlik səviyyəsinə malik deyil. SMS vasitəsilə göndərilən kodlar heç olmamaqdan daha yaxşı olsa da, SIM-kartın dublikatının çıxarılması (SIM Swapping) və ya rabitə yönləndirməsi risklərinə qarşı həssasdır.",
                    "Daha etibarlı alternativlər cihazda internet olmadan zamana əsaslanan birdəfəlik kod yaradan TOTP tətbiqləri (məsələn, Aegis, Ente Auth, Google Authenticator) və ən yüksək səviyyədə isə fişinqə davamlı aparat təhlükəsizlik açarlarıdır (FIDO2 / YubiKey)."
                ],
                realCase: "Praktiki Nümunə: İstifadəçinin iş parolu sızsa belə, hesabda TOTP və ya fiziki FIDO2 açarı aktiv olduqda hücumçu ikinci faktoru təqdim edə bilmədiyi üçün giriş cəhdi uğursuz olur.",
                importantNote: "İki fərqli parol istəmək 2FA DEYİL — çünki hər ikisi eyni faktor kateqoriyasına ('bildiyiniz bir şey') aiddir!",
                lab: {
                    title: "MFA Faktorlarının Doğrulanması",
                    prompt: "Təşkilatın yeni giriş sisteminin tənzimləmələrini yoxlayın və hansı kombinasiyanın həqiqi ikifaktorlu autentifikasiya (2FA) olduğunu seçin:",
                    codeLabel: "IAM POLICY // MFA-AUDIT",
                    code: " Kombinasiya A: Şifrə + Ana qızlıq soyadı (gizli sual)\n Kombinasiya B: Şifrə + 4 rəqəmli əlavə PIN kod\n Kombinasiya C: Şifrə + Smartfondakı TOTP tətbiqinin 30 saniyəlik dinamik kodu",
                    question: "Hansı kombinasiya həqiqi 2FA şərtini ödəyir?",
                    options: [
                        "Kombinasiya C — 'Bildiyiniz faktor' (şifrə) ilə 'Sahib olduğunuz faktor' (cihazdakı TOTP toxumu) birləşir",
                        "Kombinasiya A — hər ikisi yaddaş məlumatıdır",
                        "Kombinasiya B — şifrə və PIN fərqli faktor sayılır",
                        "Hamısı eyni dərəcədə 2FA sayılır"
                    ],
                    correct: 0,
                    explanation: "Şifrə, PIN və gizli sualın üçü də 'bildiyiniz faktor'dur. Yalnız C variantı iki fərqli kateqoriyanı birləşdirir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Autentifikasiya faktorlarının 3 əsas kateqoriyası hansılardır?",
                        options: [
                            "Bildiyiniz, Sahib olduğunuz və Olduğunuz (biometrik) faktorlar",
                            "Rəng, Şrift və Ölçü",
                            "TCP, UDP və ICMP",
                            "RAM, CPU və SSD"
                        ],
                        correct: 0,
                        explanation: "Həqiqi MFA bu üç müstəqil kateqoriyadan azı ikisinin təsdiqini tələb edir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Cihazda işləyən TOTP Authenticator tətbiqi SMS əsaslı kodlardan daha təhlükəsizdir, çünki SIM Swapping hücumundan təsirlənmir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "TOTP kodları mobil operator şəbəkəsindən keçmir, birbaşa cihazın daxilində kriptoqrafik açarla hesablanır."
                    },
                    {
                        type: "fill",
                        question: "Hər 30 saniyədən bir yenilənən zamana əsaslanan birdəfəlik doğrulama kodu standartı ______ adlanır.",
                        options: ["TOTP", "HTTP", "SMTP", "DHCP"],
                        correct: 0,
                        explanation: "TOTP (Time-based One-Time Password) ortaq gizli açar və cari vaxt əsasında 6 rəqəmli kod yaradır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Telefonunuza siz giriş etmədiyiniz halda ard-arda 'Girişi təsdiqləyirsinizmi?' MFA Push bildirişləri gəlir. Nə baş verir və nə etməlisiniz?",
                        options: [
                            "Bu 'MFA Fatigue' cəhdidir — qətiyyən təsdiqləməyin, rədd edin və dərhal hesab şifrənizi dəyişin",
                            "Bildirişlər dayansın deyə 'Təsdiqlə' düyməsini sıxın",
                            "Telefonu söndürüb şifrəni olduğu kimi saxlayın",
                            "MFA funksiyasını hesabdan silin"
                        ],
                        correct: 0,
                        explanation: "Özünüz başlatmadığınız Push bildirişi parolunuzun artıq bilindiyini göstərir; rədd edib dərhal parolu yeniləmək lazımdır."
                    },
                    {
                        type: "mcq",
                        question: "Telefonunuz itdikdə 2FA qorunan hesablarınıza çıxışı itirməmək üçün quraşdırma zamanı nəyi təhlükəsiz yerdə saxlamalısınız?",
                        options: [
                            "Birdəfəlik Bərpa Kodlarını (Backup / Recovery Codes)",
                            "Brauzer keşini",
                            "Ekran şəklini açıq sosial mediada",
                            "Wi-Fi parolunu"
                        ],
                        correct: 0,
                        explanation: "Bərpa kodları cihaz itirildikdə hesaba yenidən giriş imkanı verən təcili ehtiyat açarlardır."
                    },
                    {
                        type: "mcq",
                        question: "Aşağıdakı MFA üsullarından hansı saxta veb-saytlara (fişinqə) qarşı kriptoqrafik olaraq ən yüksək müdafiəni verir?",
                        options: [
                            "FIDO2 / WebAuthn əsaslı fiziki təhlükəsizlik açarları və Passkeys",
                            "SMS kodu",
                            "E-poçta gələn rəqəm",
                            "Doğum ili sualı"
                        ],
                        correct: 0,
                        explanation: "FIDO2 standartı kriptoqrafik imzanı brauzerdəki həqiqi domen adına bağladığı üçün saxta domendə işləmir."
                    }
                ]
            },
            {
                id: "m2_l5",
                title: "Parolsuz Gələcək: Passkeys və Asimmetrik Giriş",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "Ənənəvi parol modelinin ən böyük zəifliyi 'paylaşılan sirr' olmasıdır: parolu həm siz bilirsiniz, həm də yoxlamaq üçün server qəbul edir; üstəlik insan aldadılaraq həmin parolu saxta sayta yaza bilir.",
                    "FIDO2 və WebAuthn standartlarına əsaslanan Passkeys bu modeli asimmetrik kriptoqrafiya ilə əvəz edir. Hesab yaradılarkən cihazınız həmin sayt üçün unikal Açıq/Məxfi açar cütü yaradır: serverdə yalnız Açıq Açar saxlanır, Məxfi Açar isə cihazınızın təhlükəsiz çipindən (TPM / Secure Enclave) heç vaxt çıxmır.",
                    "Daxil olarkən server təsadüfi bir sınaq sətiri (challenge) göndərir, cihazınız barmaq izi və ya PIN təsdiqinizdən sonra bu sətiri Məxfi Açarla və cari domenin adı ilə imzalayır. Serverdə oğurlanacaq parol olmur, brauzer isə saxta fişinq domenini dərhal tanıdığı üçün imzanı göndərmir."
                ],
                realCase: "Praktiki Nümunə: Böyük texnologiya platformaları Passkey dəstəyinə keçdikdən sonra həm giriş sürətinin dəfələrlə artdığını, həm də parol fişinqi uğurlarının həmin hesablarda sıfıra yaxınlaşdığını qeydə alıblar.",
                importantNote: "Passkey istifadə edərkən barmaq iziniz və ya üz görüntünüz veb-serverə GÖNDƏRİLMİR — biometrika yalnız öz cihazınızın daxilindəki Məxfi Açarı açmaq üçün yerli olaraq yoxlanır.",
                lab: {
                    title: "WebAuthn / Passkey Giriş Axınının Yoxlanması",
                    prompt: "Aşağıdakı Passkey autentifikasiya loqunu oxuyun və fişinq cəhdinin niyə bloklandığını tapın:",
                    codeLabel: "WEBAUTHN ENGINE // ORIGIN-CHECK",
                    code: "Qeydiyyatdan keçmiş RP ID (Həqiqi Domen): mybank.az\nCari Brauzer Ünvanı (Saxta Sayt):        mybank-login.com\n\nWebAuthn Yoxlaması: origin ('https://mybank-login.com') !== rpId ('mybank.az')\nQərar: Kriptoqrafik imza YARADILMADI. Cihazdan heç bir məlumat göndərilmədi.",
                    question: "Passkey bu ssenaridə istifadəçini necə qorudu?",
                    options: [
                        "Brauzer kriptoqrafik açarı yalnız qeydiyyatdan keçdiyi dəqiq domen ('mybank.az') üçün işlədir, saxta domendə imza yaratmaqdan imtina edir",
                        "İstifadəçidən daha uzun şifrə yazmasını istədi",
                        "Saxta sayta SMS kodu göndərdi",
                        "Serverdəki MD5 hash-i sildi"
                    ],
                    correct: 0,
                    explanation: "Passkeys domendən asılı (origin-bound) kriptoqrafiya işlədir; insan vizual olaraq aldansa belə brauzer domen fərqini yanılmaz şəkildə tutur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Passkey ilə qeydiyyatdan keçdikdə veb-saytın serverində nə saxlanılır?",
                        options: [
                            "Yalnız Açıq Açar (Public Key) — sızsa belə hesaba girmək üçün istifadə oluna bilməz",
                            "İstifadəçinin barmaq izi şəkli",
                            "Məxfi Açar (Private Key)",
                            "Açıq mətnli Ana Parol"
                        ],
                        correct: 0,
                        explanation: "Server yalnız Açıq Açarı saxlayır; ona görə server bazası sızsa belə hücumçunun əlinə keçəcək parol və ya məxfi açar yoxdur."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Passkey ilə giriş zamanı barmaq izi məlumatınız veb-saytın serverinə yüklənir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Biometrik təsdiq yalnız öz telefonunuzun və ya kompüterinizin təhlükəsizlik çipində yerli olaraq baş verir."
                    },
                    {
                        type: "fill",
                        question: "Passkey texnologiyası veb brauzerlərdə FIDO2 və ______ açıq standartları üzərində işləyir.",
                        options: ["WebAuthn", "Telnet", "FTP", "POP3"],
                        correct: 0,
                        explanation: "WebAuthn brauzerlərin FIDO2 parolsuz autentifikasiya aparmasını təmin edən W3C veb standartıdır."
                    },
                    {
                        type: "mcq",
                        question: "Niyə Passkeys fişinq hücumlarına qarşı tam davamlı (phishing-resistant) sayılır?",
                        options: [
                            "Çünki istifadəçinin kopyalayıb saxta sayta yaza biləcəyi heç bir kod yoxdur və brauzer yalnız əsl domen üçün imza yaradır",
                            "Çünki yalnız gecə saatlarında işləyir",
                            "Çünki e-poçtu söndürür",
                            "Çünki şifrəni hər gün dəyişir"
                        ],
                        correct: 0,
                        explanation: "İnsan amili dövrədən çıxarılır; protokolu brauzer birbaşa həqiqi TLS domeninə bağlayır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bir xidmətdə Passkey aktivləşdirdiniz, lakin həmin hesabda köhnə zəif parol və SMS bərpası da açıq qalıb. Hücum səthini necə bağlamalısınız?",
                        options: [
                            "Zəif bərpa yollarını (SMS) söndürmək, parolu yüksək entropiyalı etmək (və ya parolsuz rejimi seçmək) və ehtiyat ikinci Passkey/açar əlavə etmək",
                            "Parolu '123456' saxlamaq, çünki Passkey var",
                            "Bütün cihazlardan çıxış edib açarları silmək",
                            "Heç bir dəyişiklik etməmək"
                        ],
                        correct: 0,
                        explanation: "Sistem ən zəif giriş qapısı qədər güclüdür; əlavə ehtiyat Passkey qeydiyyata salınmalı və zəif alternativ giriş üsulları bağlanmalıdır."
                    },
                    {
                        type: "mcq",
                        question: "Passkey eyni anda neçə autentifikasiya faktorunu əvəz edə bilir?",
                        options: [
                            "İki faktoru birdən: Cihaza sahib olma (Məxfi Açar) + Cihaz kilidini açma (Biometrika və ya cihaz PIN-i)",
                            "Heç bir faktoru",
                            "Yalnız istifadəçi adını",
                            "Yalnız CAPTCHA yoxlamasını"
                        ],
                        correct: 0,
                        explanation: "Cihazdakı kriptoqrafik açar ('sahib olduğunuz') və yerli biometrik/PIN təsdiq ('olduğunuz/bildiyiniz') tək addımda çoxfaktorlu zəmanət verir."
                    }
                ]
            }
        ]
    },
    {
        id: "mod_3",
        number: 3,
        icon: "🎣",
        title: "Sosial Mühəndislik və Fişinq",
        subtitle: "Spear/Whaling fişinqi, URL analizi, e-poçt başlıqları, Pretexting və müdafiə vərdişləri",
        level: "Orta",
        lessons: [
            {
                id: "m3_l1",
                title: "Fişinq Kateqoriyaları: Kütləvi, Spear və Whaling",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Sosial mühəndislik texniki sistemlərdən çox insan psixologiyasını — tələskənlik, qorxu, maraq və ya səlahiyyətə itaət hissini hədəf alan manipulyasiya üsuludur. Onun ən geniş yayılmış forması olan Fişinq (Phishing) etibarlı qurum adından saxta mesajlar göndərərək məlumat və ya təsdiq almağa çalışır.",
                    "Kütləvi fişinq milyonlarla insana eyni şablonla (' Bağlamanız gömrükdə qalıb') göndərildiyi halda, Spear Phishing (Hədəfli Fişinq) konkret bir şəxs və ya şöbə haqqında açıq mənbələrdən toplanmış məlumatlarla fərdiləşdirilir.",
                    "Whaling isə birbaşa şirkət rəhbərlərini (CEO, CFO) və ya yüksək səlahiyyətli maliyyə məsullarını hədəf alır; məsələn, təcili müqavilə ödənişi və ya məxfi hüquqi sənəd bəhanəsi ilə böyük məbləğli köçürmələr tələb olunur. Telefon zəngi ilə edilən növü Vishing, SMS ilə edilən növü isə Smishing adlanır."
                ],
                realCase: "Praktiki Nümunə: Maliyyə şöbəsinə baş direktorun adından 'Məxfi satınalma üzrə təcili 15 dəqiqə ərzində fakturanı ödəyin' məzmunlu saxta məktub göndərilir; telefonla əks-təsdiq proseduru olan şirkət bu Whaling/BEC cəhdini dərhal dayandırır.",
                importantNote: "Mesajda adınızın, vəzifənizin və ya son iştirak etdiyiniz tədbirin düzgün çəkilməsi onun həqiqi olduğunu sübut etmir — bu məlumatlar sosial şəbəkələrdən açıq toplanmış ola bilər.",
                lab: {
                    title: "Hədəfli E-poçt Ssenarisinin Təsnifatı",
                    prompt: "Aşağıdakı şübhəli məktubu oxuyun və hansı fişinq növünə və psixoloji tətikləyiciyə əsaslandığını müəyyən edin:",
                    codeLabel: "MAIL QUARANTINE // MSG-882",
                    code: "Kimə: Baş Maliyyə Direktoru (CFO)\nMövzu: TƏCİLİ: Audit Komitəsi — Beynəlxalq Köçürmə Təsdiqi\nMətn: 'Hörmətli Leyla xanım, hazırda səfərdə iclasdayam, zəng etməyin. Əlavədəki hüquq firmasının yeni bank rekvizitlərinə 85,000 EUR məbləği saat 17:00-dək köçürün.'",
                    question: "Bu cəhd hansı kateqoriyaya daxildir və ən düzgün müdafiə addımı nədir?",
                    options: [
                        "Whaling / BEC (Rəhbər hədəfli dələduzluq) — e-poçtdan kənar rəsmi daxili rabitə kanalı ilə birbaşa təsdiq alınmalıdır",
                        "Sadə reklam bülleteni — ödənişi dərhal etmək lazımdır",
                        "Avadanlıq xətası — kompüteri formatlamaq lazımdır",
                        "Smishing — SMS ilə cavab yazmaq lazımdır"
                    ],
                    correct: 0,
                    explanation: "Yüksək vəzifəli maliyyə rəhbərini hədəf alan təcili ödəniş tələbi Whaling / Business Email Compromise nümunəsidir; hər hansı rekvizit dəyişikliyi müstəqil səsli/daxili kanalla təsdiqlənməlidir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Konkret bir şəxs və ya təşkilat haqqında xüsusi araşdırma aparılaraq fərdiləşdirilmiş fişinq növü necə adlanır?",
                        options: [
                            "Spear Phishing",
                            "Port Scanning",
                            "Disk Caching",
                            "Packet Switching"
                        ],
                        correct: 0,
                        explanation: "Spear Phishing ümumi kütləyə deyil, seçilmiş konkret hədəfə yönəlmiş fərdiləşdirilmiş aldatma cəhdidir."
                    },
                    {
                        type: "fill",
                        question: "Telefon zəngi və səsli rabitə vasitəsilə həyata keçirilən sosial mühəndislik cəhdi ______ adlanır.",
                        options: ["Vishing", "Hashing", "Routing", "Patching"],
                        correct: 0,
                        explanation: "Voice Phishing (Vishing) səsli zənglər üzərindən bank və ya texniki dəstək adından məlumat almağa çalışır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: 'Təcili 10 dəqiqəyə təsdiqləməsəniz hesabınız silinəcək!' kimi süni vaxt təzyiqi fişinq mesajlarının ən klassik əlamətlərindəndir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Süni tələskənlik və qorxu insanın analitik yoxlama vərdişini söndürüb ani qərar verməsinə hesablanır."
                    },
                    {
                        type: "mcq",
                        question: "Şirkətin yüksək səviyyəli rəhbərlərini (CEO, CFO) hədəf alan fişinq necə adlanır?",
                        options: [
                            "Whaling",
                            "Defragging",
                            "Subnetting",
                            "Compiling"
                        ],
                        correct: 0,
                        explanation: "Whaling yüksək səlahiyyətə və maliyyə təsdiqinə malik üst rəhbərliyi hədəf alır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: SMS-lə 'Kargo çatdırılmadı, ünvanı yeniləmək üçün qısa linkə daxil olun və 1 AZN rüsum ödəyin' mesajı gəlib. Nə etməlisiniz?",
                        options: [
                            "Linkə toxunmadan kargo şirkətinin rəsmi tətbiqini və ya rəsmi saytını özünüz açıb izləmə kodunu yoxlamaq",
                            "1 AZN kiçik məbləğ olduğu üçün kart məlumatlarını yazmaq",
                            "SMS-ə şəxsiyyət vəsiqənizin şəklini göndərmək",
                            "Linki bütün qohumlarınıza yönləndirmək"
                        ],
                        correct: 0,
                        explanation: "Bu klassik Smishing ssenarisidir; kiçik rüsum bəhanəsi ilə bank kartı məlumatlarını və 3D-Secure kodunu ələ keçirməyə çalışır."
                    },
                    {
                        type: "mcq",
                        question: "Maliyyə rekvizitlərinin dəyişdirilməsi barədə e-poçt gəldikdə hansı daxili qayda şirkəti qoruyur?",
                        options: [
                            "Out-of-Band Verification (Əvvəlcədən məlum olan rəsmi telefon nömrəsi ilə qarşı tərəflə birbaşa danışaraq təsdiqləmək)",
                            "Həmin e-poçta 'Doğrudurmu?' deyə cavab yazmaq",
                            "Yalnız şriftin rənginə baxmaq",
                            "Məktubda imza şəkli varsa güvənmək"
                        ],
                        correct: 0,
                        explanation: "E-poçt hesabı ələ keçirilmiş ola biləcəyi üçün təsdiq mütləq fərqli, əvvəlcədən qeydiyyatda olan rabitə kanalı ilə aparılmalıdır."
                    }
                ]
            },
            {
                id: "m3_l2",
                title: "URL Strukturu və Domen Saxtakarlığının Analizi",
                duration: "13 dəq",
                xpReward: 95,
                theory: [
                    "Linkin təhlükəsiz olub-olmadığını anlamaq üçün URL-in anatomiyasını düzgün oxumaq lazımdır. Brauzer hər zaman domenin sahibini ilk tək ukoş xəttdən (`/`) əvvəlki nöqtələrlə ayrılmış son iki hissəyə — Qeydiyyatlı Domenə (eTLD+1) görə müəyyən edir.",
                    "Məsələn, `https://mybank.az.təsdiq-merkezi.net/login` ünvanında həqiqi domen `mybank.az` DEYİL, ilk `/` işarəsindən dərhal əvvəl gələn **`təsdiq-merkezi.net`** domenidir! `mybank.az` hissəsi sadəcə aldadıcı alt-domendir (subdomain).",
                    "Digər geniş yayılmış üsullar hərf sürüşdürməsi olan Typosquatting (`paypa1.com`, `arnazon.com`) və kiril/yunan əlifbasındakı oxşar görünüşlü hərflərlə qurulan IDN Homograph domenləridir. Həmçinin yadda saxlamaq lazımdır ki, URL-in `https://` və qıfıl işarəsi ilə başlaması yalnız rabitə kanalının şifrəli olduğunu göstərir, sayt sahibinin dürüst olduğuna zəmanət vermir!"
                ],
                realCase: "Praktiki Nümunə: İstifadəçilər saxta portalda yaşıl qıfıl (HTTPS) işarəsini görüb güvəniblər, halbuki pulsuz TLS sertifikatı saxta `login-gov-panel.xyz` domeni üçün avtomatik alınmışdı.",
                importantNote: "URL-i həmişə sağdan sola — ilk tək `/` işarəsindən əvvəlki əsas domen adına baxaraq oxuyun və HTTPS qıfılını 'etibarlı şirkət' möhürü ilə qarışdırmayın!",
                lab: {
                    title: "Şübhəli URL-lərin Domen Auditi",
                    prompt: "Aşağıdakı 4 URL ünvanını diqqətlə oxuyun və hansının həqiqətən rəsmi `e-gov.az` domeninə aid olduğunu müəyyən edin:",
                    codeLabel: "URL INSPECTOR // DOMAIN-PARSE",
                    code: "Link 1: https://e-gov.az.verify-session.org/auth\nLink 2: https://portal.e-gov.az/services/login\nLink 3: https://e-gov-az.com/portal\nLink 4: https://auth-service.net/redirect?next=e-gov.az",
                    question: "Hansı link həqiqətən `e-gov.az` rəsmi domen zonasının daxilindədir?",
                    options: [
                        "Link 2 — əsas domen ilk '/' işarəsindən əvvəl 'e-gov.az', 'portal' isə onun rəsmi alt-domenidir",
                        "Link 1 — çünki əvvəlində 'e-gov.az' yazılıb",
                        "Link 3 — çünki defislə eyni söz yazılıb",
                        "Link 4 — çünki sonunda 'e-gov.az' var"
                    ],
                    correct: 0,
                    explanation: "Link 1 `verify-session.org`, Link 3 `e-gov-az.com`, Link 4 isə `auth-service.net` domeninə məxsusdur. Yalnız Link 2-də kök domen `e-gov.az`-dır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "`https://login.apple.com.account-check.info/reset` ünvanında brauzer hansı əsas domenə qoşulur?",
                        options: [
                            "account-check.info",
                            "apple.com",
                            "login.apple.com",
                            "reset.com"
                        ],
                        correct: 0,
                        explanation: "Protokoldan (`https://`) sonra ilk `/` işarəsinə qədər olan hissənin ən sağdakı kök domeni `account-check.info`-dur."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Veb-saytın ünvan sətrində HTTPS və qıfıl işarəsi varsa, həmin saytın fişinq olması qeyri-mümkündür.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Saxta domen sahibləri də öz saxta domenləri üçün pulsuz TLS/HTTPS sertifikatı ala bilirlər."
                    },
                    {
                        type: "fill",
                        question: "Məşhur brend adlarında bir hərfi bilərəkdən dəyişərək (`g00gle.com`, `micosoft.com`) oxşar domen qeydiyyatdan keçirmək ______ adlanır.",
                        options: ["Typosquatting", "Virtualizasiya", "Şaxələnmə", "Sinxronizasiya"],
                        correct: 0,
                        explanation: "Typosquatting istifadəçilərin sürətli oxuma və ya klaviatura səhvlərindən sui-istifadə edir."
                    },
                    {
                        type: "mcq",
                        question: "Fərqli əlifbalardakı (məsələn, kiril və latın) vizual olaraq eyni görünən hərflərlə qurulan aldadıcı domenlər necə tanınır?",
                        options: [
                            "Brauzerlər onları 'xn--...' (Punycode) prefiksi ilə göstərərək ifşa edir",
                            "Rəngi yaşıl olur",
                            "Yalnız mobil telefonda açılır",
                            "Port nömrəsi 21 olur"
                        ],
                        correct: 0,
                        explanation: "IDN Homograph domenləri DNS səviyyəsində `xn--` Punycode formatına çevrilir və müasir brauzerlər şübhəli qarışıq əlifbaları xəbərdar edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Mesajda qısaldılmış link (`bit.ly/...` kimi) göndərilib və bank hesabınıza aid olduğu iddia edilir. Ən təhlükəsiz davranış hansıdır?",
                        options: [
                            "Qısaldılmış linkə klikləməmək, brauzeri açıb bankın rəsmi ünvanını əllə yazmaq və ya əvvəlcədən yadda saxlanmış əlfəcindən (bookmark) girmək",
                            "Dərhal klikləyib şifrəni daxil etmək",
                            "Linki iş kompüterində açmaq",
                            "Antivirusu söndürüb yoxlamaq"
                        ],
                        correct: 0,
                        explanation: "Mühüm hesablar üçün heç vaxt mesajlardakı yönləndirici linklərdən istifadə edilməməli, birbaşa rəsmi əlfəcin işlədilməlidir."
                    },
                    {
                        type: "mcq",
                        question: "HTML e-poçtda linkin üzərində `https://bank.az` yazılması onun həqiqətən həmin ünvana getdiyini göstərirmi?",
                        options: [
                            "Xeyr, görünən mətnlə arxadakı `href` ünvanı fərqli ola bilər; kursoru üzərinə gətirib (hover) həqiqi hədəf URL-i yoxlamaq lazımdır",
                            "Bəli, HTML-də görünən mətn həmişə həqiqi ünvandır",
                            "Yalnız şrift qalındırsa doğrudur",
                            "Yalnız şəkil varsa təhlükəsizdir"
                        ],
                        correct: 0,
                        explanation: "`<a href='https://saxta.xyz'>https://bank.az</a>` nümunəsində olduğu kimi görünən yazı tamamilə aldadıcı ola bilər."
                    }
                ]
            },
            {
                id: "m3_l3",
                title: "E-poçt Başlıqları və Göndərən Doğrulaması (SPF, DKIM, DMARC)",
                duration: "13 dəq",
                xpReward: 100,
                theory: [
                    "Ənənəvi e-poçt protokolu (SMTP) yaradılarkən göndərən ünvanının həqiqiliyini yoxlayan daxili mexanizmə malik deyildi; kağız məktub zərfinin üzərinə istənilən əks-ünvan yazmaq mümkün olduğu kimi, e-poçtun 'From' sahəsi də saxtalaşdırıla (Email Spoofing) bilirdi.",
                    "Bunun qarşısını almaq üçün üç müasir DNS əsaslı doğrulama standartı birlikdə işləyir. **SPF** (Sender Policy Framework) hansı IP serverlərin həmin domen adından məktub göndərməyə səlahiyyətli olduğunu elan edir. **DKIM** (DomainKeys Identified Mail) isə hər məktuba domenin kriptoqrafik rəqəmsal imzasını əlavə edir ki, məktubun həm həqiqi domendən çıxdığı, həm də yolda dəyişdirilmədiyi təsdiqlənsin.",
                    "**DMARC** isə SPF və DKIM nəticələrini birləşdirərək qəbul edən poçt serverinə qəti siyasət bildirir: əgər doğrulama uğursuz olarsa, məktubu karantinə at (`p=quarantine`) və ya tamamilə rədd et (`p=reject`)."
                ],
                realCase: "Praktiki Nümunə: Öz domenində DMARC siyasətini `p=reject` səviyyəsinə qaldıran bank, müştərilərinə bankın rəsmi `@bank.az` ünvanı saxtalaşdırılaraq göndərilən saxta məktubların böyük əksəriyyətini poçt qutusuna çatmadan bloklatdırır.",
                importantNote: "E-poçt proqramında görünən 'Göndərən Adı' (Display Name) sadəcə mətndir; həmişə tam ünvana və texniki başlıqdakı `Authentication-Results` (SPF/DKIM/DMARC) sətirinə baxın.",
                lab: {
                    title: "E-poçt Texniki Başlığının (Header) Analizi",
                    prompt: "Aşağıdakı e-poçt texniki başlığını nəzərdən keçirin və məktubun saxta (spoofed) olduğunu sübut edən əlamətləri tapın:",
                    codeLabel: "RAW EMAIL HEADER // AUTH-RESULTS",
                    code: "From: \"IT Dəstək Xidməti\" <support@company.az>\nReply-To: helpdesk.collect@external-mail.xyz\nReceived: from unknown-vps.net (203.0.113.77)\nAuthentication-Results: mx.company.az;\n    spf=fail (203.0.113.77 company.az üçün icazəli deyil);\n    dkim=none;\n    dmarc=fail action=quarantine",
                    question: "Bu başlıqda məktubun saxta olduğunu göstərən əsas texniki faktlar hansılardır?",
                    options: [
                        "SPF və DMARC yoxlamalarının 'fail' olması, DKIM imzasının olmaması və 'Reply-To' ünvanının yad domenə ('external-mail.xyz') yönəlməsi",
                        "Məktubda 'IT Dəstək Xidməti' sözünün yazılması",
                        "Poçt serverinin 'mx.company.az' adlanması",
                        "IP ünvanında nöqtələrin olması"
                    ],
                    correct: 0,
                    explanation: "SPF=fail, DKIM=none, DMARC=fail və fərqli `Reply-To` domeni məktubun icazəsiz xarici serverdən saxta göndərən adı ilə göndərildiyini dəqiq sübut edir."
                },
                questions: [
                    {
                        type: "mcq",
                        question: " Domen adından hansı poçt serveri IP-lərinin e-poçt göndərməyə icazəli olduğunu DNS-də elan edən standart hansıdır?",
                        options: [
                            "SPF (Sender Policy Framework)",
                            "CSS",
                            "MP4",
                            "USB"
                        ],
                        correct: 0,
                        explanation: "SPF qeydi domen sahibinin rəsmi göndərən IP siyahısını DNS-də dərc edir."
                    },
                    {
                        type: "fill",
                        question: "E-poçtun başlığına kriptoqrafik rəqəmsal imza əlavə edərək göndərəni və məzmun tamlığını doğrulayan standart ______ adlanır.",
                        options: ["DKIM", "HTML", "PING", "JPEG"],
                        correct: 0,
                        explanation: "DKIM asimmetrik kriptoqrafiya ilə məktubu imzalayır, alan server isə DNS-dəki açıq açarla imzanı yoxlayır."
                    },
                    {
                        type: "mcq",
                        question: "SPF və DKIM uğursuz olduqda saxta məktubun rədd edilməsi (`reject`) və ya spama atılması qaydasını hansı protokol müəyyən edir?",
                        options: [
                            "DMARC",
                            "ARP",
                            "ICMP",
                            "VGA"
                        ],
                        correct: 0,
                        explanation: "DMARC domen sahibinə uğursuz doğrulanan məktublarla necə davranılacağını (`none`, `quarantine`, `reject`) təyin etməyə imkan verir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: E-poçtda 'From' ünvanı tanış görünsə də, 'Reply-To' sahəsi cavabınızı tamamilə başqa bir xarici ünvana yönləndirə bilər.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Cavab verərkən poçt proqramı `From` deyil, `Reply-To` sahəsindəki ünvanı alıcı kimi seçir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Yeni qurduğunuz şirkətin domen adından müştərilərə saxta məktublar göndərilməsinin qarşısını almaq istəyirsiniz. Sistem inzibatçısı nə etməlidir?",
                        options: [
                            "DNS-də düzgün SPF və DKIM qeydlərini qurmalı, ardınca DMARC siyasətini tədricən `p=reject` rejiminə keçirməlidir",
                            "Saytın rəngini dəyişməlidir",
                            "Bütün gələn məktubları silməlidir",
                            "Şirkət loqosunu kiçiltməlidir"
                        ],
                        correct: 0,
                        explanation: "SPF + DKIM + DMARC (`p=reject`) üçlüyü domen adından edilən e-poçt saxtakarlığını (spoofing) standart olaraq bağlayır."
                    },
                    {
                        type: "mcq",
                        question: "Hücumçu öz oxşar domenini (məs. `c0mpany.az`) alıb onun üçün SPF və DKIM qurarsa, texniki yoxlama `pass` çıxa bilərmi?",
                        options: [
                            "Bəli, öz saxta domeni üçün `pass` çıxa bilər — buna görə həm doğrulamaya, həm də domenin dəqiq yazılışına birlikdə baxmaq lazımdır",
                            "Xeyr, DNS oxşar domenlərə icazə vermir",
                            "Yalnız şənbə günləri `pass` çıxır",
                            "SPF bütün oxşar sözləri avtomatik silir"
                        ],
                        correct: 0,
                        explanation: "SPF/DKIM yalnız göndərənin *həmin* domenin sahibi olduğunu təsdiqləyir; lookalike domenlərə qarşı diqqətli domen yoxlaması və FIDO2 vacibdir."
                    }
                ]
            },
            {
                id: "m3_l4",
                title: "Psixoloji Manipulyasiya: Pretexting və Baiting",
                duration: "11 dəq",
                xpReward: 90,
                theory: [
                    "Sosial mühəndislər həmişə saxta link göndərmirlər; bəzən inandırıcı bir rol və hekayə uyduraraq (Pretexting) hədəfin etibarını qazanırlar. Məsələn, özünü İT dəstək mütəxəssisi, bank təhlükəsizlik əməkdaşı, yeni işə düzəlmiş həmkar və ya kuryer kimi təqdim edib 'sistem yeniləməsi üçün ekrana gələn kodu deyin' deyə bilərlər.",
                    "Baiting (Yemləmə) isə qorxudan çox insanın maraq və ya pulsuz qazanc istəyindən yararlanır. Ofis dayanacağına üzərində 'Əməkdaş Maaşları 2026 — Məxfi' yazılmış USB yaddaş buraxmaq və ya internetdə 'Ödənişli proqramın pulsuz tam versiyası' adı altında zərərli quraşdırıcı yaymaq klassik Baiting nümunələridir.",
                    "Fiziki mühitdə Tailgating (icazə kartı olan əməkdaşın arxasınca qapıdan icazəsiz içəri keçmək) və Quid Pro Quo ('kiçik hədiyyə və ya saxta İT köməyi qarşılığında məlumat almaq') də eyni psixoloji zəifliklərdən istifadə edir."
                ],
                realCase: "Praktiki Nümunə: Həqiqi İT şöbəsi heç bir zaman istifadəçidən parolunu və ya telefonuna gələn 2FA təsdiq kodunu soruşmur; bu tək qaydanı bilən əməkdaş telefonla edilən Pretexting cəhdini dərhal dayandırıb.",
                importantNote: "Heç bir bank, dövlət qurumu və ya İT inzibatçısı sizdən telefonla şifrənizi və ya SMS/Authenticator birdəfəlik kodunuzu İSTƏMİR!",
                lab: {
                    title: "Telefon Dialoqunda Sosial Mühəndislik Analizi",
                    prompt: "Aşağıdakı zəng transkriptini oxuyun və hansı manipulyasiya texnikasının işlədildiyini tapın:",
                    codeLabel: "CALL TRANSCRIPT // DESK-12",
                    code: "Zəng edən: 'Salam, mən baş ofisin İT Təhlükəsizlik şöbəsindən Orxanam. Hazırda hesabınızda şübhəli giriş görürük. Hesabınızı qorumaq üçün indi telefonunuza 6 rəqəmli kod göndərdim, zəhmət olmasa dərhal mənə oxuyun ki, bloklayaq.'",
                    question: "Burada hansı üsul tətbiq olunur və əməkdaş nə etməlidir?",
                    options: [
                        "Pretexting / Vishing — kodu qətiyyən deməməli, zəngi sonlandırıb daxili korporativ nömrə ilə rəsmi İT şöbəsinə məlumat verməlidir",
                        "Normal İT proseduru — 6 rəqəmli kodu dərhal oxumalıdır",
                        "Yalnız parolun yarısını deməlidir",
                        "Telefonu zəng edən şəxsə poçtla göndərməlidir"
                    ],
                    correct: 0,
                    explanation: "Uydurma İT ssenarisi (Pretexting) ilə hədəfdən real giriş zamanı yaranan 2FA kodunu ələ keçirməyə çalışırlar."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "İnandırıcı rol və uydurma ssenari quraraq qarşı tərəfdən məxfi məlumat almaq texnikası necə adlanır?",
                        options: [
                            "Pretexting",
                            "Overclocking",
                            "Virtualizasiya",
                            "Kompilyasiya"
                        ],
                        correct: 0,
                        explanation: "Pretexting saxta kimlik və uydurma vəziyyət üzərində qurulan sosial mühəndislik texnikasıdır."
                    },
                    {
                        type: "fill",
                        question: "İnsanın maraq hissindən istifadə edərək şübhəli USB və ya 'pulsuz hədiyyə/lisenziya' faylı təqdim etmək ______ adlanır.",
                        options: ["Baiting", "Hashing", "Bridging", "Paging"],
                        correct: 0,
                        explanation: "Baiting (Yemləmə) hədəfi cəlbedici bir 'yem' ilə tələyə çəkir."
                    },
                    {
                        type: "mcq",
                        question: "Əlində ağır qutular tutmuş yad bir şəxsin nəzakət naminə kart oxutmadan sizinlə birlikdə turniketdən ofisə keçməsi nədir?",
                        options: [
                            "Tailgating (Fiziki icazəsiz giriş)",
                            "Load Balancing",
                            "Two-Factor Auth",
                            "Port Forwarding"
                        ],
                        correct: 0,
                        explanation: "Tailgating insanların nəzakət və kömək etmək istəyindən yararlanaraq fiziki təhlükəsizlik qapısından keçməkdir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Əgər zəng edən şəxs sizin tam adınızı, şöbənizi və iş e-poçtunuzu bilirsə, deməli o mütləq həqiqi İT əməkdaşıdır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Bu məlumatlar LinkedIn və ya şirkət saytından asanlıqla toplana bilər."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Ofis girişində kartı işləmədiyini deyən tanımadığınız bir nəfər qapını onun üçün açıq saxlamağınızı xahiş edir. Düzgün davranış hansıdır?",
                        options: [
                            "Nəzakətlə şirkət qaydasını xatırladıb onu qeydiyyat masasına (Reception / Mühafizə) yönləndirmək",
                            "Öz kartınızı ona vermək",
                            "Qapını açıq qoyub getmək",
                            "Server otağının kodunu ona demək"
                        ],
                        correct: 0,
                        explanation: "Fiziki təhlükəsizlikdə hər bir ziyarətçi rəsmi qeydiyyatdan keçməli və öz buraxılış kartını istifadə etməlidir."
                    },
                    {
                        type: "mcq",
                        question: "İnternetdən 'sındırılmış / crack olunmuş' ödənişli proqram yükləmək niyə Baiting tələsinin ən yayğın nümunəsidir?",
                        options: [
                            "Çünki istifadəçi onu quraşdırarkən öz əli ilə antivirus xəbərdarlığını söndürür və inzibatçı (Admin) hüququ verir",
                            "Çünki proqramın rəngi solğun olur",
                            "Çünki monitor tez köhnəlir",
                            "Çünki yalnız şriftləri silir"
                        ],
                        correct: 0,
                        explanation: "Qeyri-rəsmi 'crack' paketləri zərərli proqram (Trojan/Infostealer) yaymaq üçün ən çox istifadə olunan yemdir."
                    }
                ]
            },
            {
                id: "m3_l5",
                title: "Korporativ Sosial Mühəndislik Ssenariləri və Müdafiə Protokolu",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "Müasir sosial mühəndislik tək bir mesajla məhdudlaşmır; çoxkanallı (multi-channel) ssenarilərdə hədəfə əvvəlcə e-poçt, ardınca mesajlaşma tətbiqində bildiriş və ya təcili zəng gələ bilər. Həmçinin açıq yerlərdə yapışdırılmış saxta QR kodlar (Quishing) istifadəçiləri telefon brauzerində kiçik ünvan sətri olan saxta giriş səhifələrinə yönləndirə bilir.",
                    "Təşkilati müdafiənin ən güclü sütunu cəzalandırıcı mühit deyil, açıq və sürətli **İnsident Bildirişi Mədəniyyətidir**. Əgər əməkdaş səhvən şübhəli linkə kliklədikdə qorxmadan ilk 2 dəqiqə ərzində SOC / İT komandasına xəbər verərsə, sessiya dərhal sıfırlanır və zərər böyümədən qarşısı alınır.",
                    "Texniki nəzarətlər (FIDO2/Passkeys, DMARC, e-poçt filtri, ikili maliyyə təsdiqi) və insan sayıqlığı ('Dayan — Yoxla — Müstəqil Təsdiqlə') birlikdə işlədikdə sosial mühəndislik zənciri qırılır."
                ],
                realCase: "Praktiki Nümunə: Əməkdaş şübhəli sənədi açdığını fərq edən kimi 1 dəqiqə ərzində 'Report Phishing' düyməsini sıxıb və şəbəkə kabelini ayırıb; SOC komandası sessiya tokenini ləğv edərək insidenti sıfır itki ilə bağlayıb.",
                importantNote: "Səhvən şübhəli linkə klikləmisinizsə və ya şifrə yazmısınızsa, bunu gizlətmək ən böyük riskdir — dərhal şifrəni yeniləyin, sessiyaları bağlayın və təhlükəsizlik komandasına bildirin!",
                lab: {
                    title: "Şübhəli Hadisəyə İlk Reaksiya Qərarı",
                    prompt: "Aşağıdakı iş vəziyyətini qiymətləndirin və ən doğru addımlar ardıcıllığını seçin:",
                    codeLabel: "INCIDENT DRILL // USER-RESPONSE",
                    code: "Vəziyyət: İş e-poçtunuza gələn 'Təqvim Dəvəti' linkinə klikləyib korporativ şifrənizi yazdınız.\n5 saniyə sonra səhifənin boş xəta ekranına yönləndiyini və ünvanın 'calendar-corp-sync.top' olduğunu gördünüz.",
                    question: "İlk 3 dəqiqə ərzində hansı addımı atmalısınız?",
                    options: [
                        "Dərhal rəsmi portaldan şifrəni dəyişmək, aktiv sessiyaları sonlandırmaq və İT/Təhlükəsizlik komandasına açıq məlumat vermək",
                        "Heç nə olmamış kimi pəncərəni bağlayıb işi davam etdirmək",
                        "Şübhəli linkə yenidən girib yoxlamaq",
                        "Həmkarınıza da linki göndərib onda açılıb-açılmadığını soruşmaq"
                    ],
                    correct: 0,
                    explanation: "Sürətli şifrə yeniləməsi, aktiv sessiyaların ləğvi və dərhal SOC/İT bildirişi oğurlanmış məlumatın istifadə olunmasına vaxt qoymur."
                },
                questions: [
                    {
                        type: "fill",
                        question: "Saxta QR kodlar vasitəsilə istifadəçiləri zərərli və ya saxta giriş səhifələrinə yönləndirmək ______ adlanır.",
                        options: ["Quishing", "Caching", "Trunking", "Mirroring"],
                        correct: 0,
                        explanation: "QR Phishing (Quishing) kamera ilə oxunan QR kodun arxasındakı URL-in əvvəlcədən görünməməsindən yararlanır."
                    },
                    {
                        type: "mcq",
                        question: "Sosial mühəndisliyə qarşı 'Zero Trust' (Sıfır Güvən) vərdişi insan davranışında nə deməkdir?",
                        options: [
                            "Görünən ada və ya təcili tona görə deyil, hər həssas sorğunu müstəqil və rəsmi qayda ilə doğrulamaq",
                            "Heç bir həmkarla danışmamaq",
                            "Bütün e-poçtları oxumadan silmək",
                            "Kompüteri heç vaxt yandırmamaq"
                        ],
                        correct: 0,
                        explanation: "'Heç vaxt kor-koranə güvənmə, həmişə doğrula' prinsipi sosial manipulyasiyanı neytrallaşdırır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Şübhəli linki 'yoxlamaq olsun deyə' başqa həmkarınıza çatla göndərib onda necə açıldığını soruşmaq təhlükəsiz üsuldur.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! Şübhəli linki başqasına göndərmək ikinci bir cihazın və hesabın təhlükəyə düşməsinə səbəb olur; yalnız təhlükəsizlik komandasına bildirilməlidir."
                    },
                    {
                        type: "mcq",
                        question: "Sosial şəbəkələrdə açıq paylaşılan hansı məlumat Spear Phishing hazırlayanlar üçün ən faydalı xammaldır?",
                        options: [
                            "İş vəsiqəsinin yaxın fotosu (barkod, daxili sistem ekranı və həmkar siyahısı görünən şəkildə)",
                            "Təbiət mənzərəsi",
                            "Ümumi kitab tövsiyəsi",
                            "Hava proqnozu"
                        ],
                        correct: 0,
                        explanation: "İş vəsiqələri və arxa fondakı monitor görüntüləri daxili proqram adlarını və kart formatlarını açıq şəkildə sızdırır (OSINT riski)."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Dayanacaq ödəniş terminalının üzərinə sonradan yapışdırılmış şübhəli QR stiker görürsünüz. Nə etməlisiniz?",
                        options: [
                            "Yapışdırılmış QR kodu skan etmədən rəsmi mobil tətbiqdən və ya rəsmi terminal interfeysindən ödəniş etmək",
                            "QR kodu skan edib kart CVV kodunu yazmaq",
                            "Stikerdəki sayta şəxsi parolunuzu daxil etmək",
                            "Telefonun ekran kilidini söndürmək"
                        ],
                        correct: 0,
                        explanation: "İctimai yerlərdə orijinal lövhənin üzərinə yapışdırılan saxta QR stikerlər ödəniş kartı məlumatlarını oğurlamaq üçün işlədilir."
                    },
                    {
                        type: "mcq",
                        question: "Təşkilatda fişinq riskini həm insan, həm də texniki səviyyədə ən güclü azaldan ikili kombinasiya hansıdır?",
                        options: [
                            "Fişinqə davamlı autentifikasiya (Passkeys/FIDO2) + Müntəzəm praktiki maarifləndirmə və sürətli bildiriş düyməsi",
                            "Parolları hər həftə dəyişmək + İnterneti kəsmək",
                            "Yalnız şifahi xəbərdarlıq etmək",
                            "E-poçt ünvanlarını gizlətmək"
                        ],
                        correct: 0,
                        explanation: "Texniki zireh (FIDO2 + DMARC) və hazırlıqlı insan davranışı bir-birini tamamlayan ən dayanıqlı müdafiə sistemidir."
                    }
                ]
            }
        ]
    },
    {
        id: "mod_4",
        number: 4,
        icon: "🌐",
        title: "Şəbəkə Təhlükəsizliyi və Protokollar",
        subtitle: "IP/MAC və Portlar, TCP/UDP, DNS müdafiəsi, HTTPS/TLS və VPN/Firewall arxitekturası",
        level: "Orta",
        lessons: [
            {
                id: "m4_l1",
                title: "IP, MAC Ünvanları və Servis Portları",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Şəbəkədə cihazların bir-birini tapması iki fərqli ünvan səviyyəsi ilə işləyir. **MAC ünvanı** şəbəkə kartına aid olan və yalnız eyni yerli şəbəkə (LAN) seqmentində cihazları fərqləndirən fiziki identifikator, **IP ünvanı** isə paketlərin müxtəlif şəbəkələr və internet üzərindən marşrutlanmasını təmin edən məntiqi ünvandır.",
                    "Bir serverdə eyni vaxtda həm veb-sayt, həm e-poçt, həm də uzaqdan idarəetmə xidməti işləyə bilər. Gələn paketin hansı proqrama çatacağını **Port nömrələri** (0–65535) müəyyən edir: IP ünvanı binanın ünvanıdırsa, port nömrəsi həmin binadakı mənzilin qapısıdır.",
                    "Standart portlara misal olaraq HTTP (80), HTTPS (443), SSH (22), DNS (53) və RDP (3389) göstərilə bilər. Təhlükəsizlik baxımından internetə açıq qoyulmuş hər bir lazımsız port birbaşa hücum səthini genişləndirir."
                ],
                realCase: "Praktiki Nümunə: Bulud serveri qurularkən verilənlər bazası portu (məs. 5432 və ya 3306) səhvən bütün internetə (`0.0.0.0/0`) açıq unudulub; şəbəkə mühəndisi onu yalnız daxili tətbiq serverinə məhdudlaşdıraraq riski dərhal bağlayıb.",
                importantNote: "Verilənlər bazası və inzibati idarəetmə portları (SSH 22, RDP 3389, DB portları) heç vaxt birbaşa ümumi internetə açıq buraxılmamalı, yalnız VPN və ya icazəli IP siyahısı arxasında saxlanmalıdır.",
                lab: {
                    title: "Serverin Açıq Port Siyahısının Auditi",
                    prompt: "Veb-serverin xarici interfeysində açıq görünən port siyahısını yoxlayın və təhlükəli konfiqurasiyanı tapın:",
                    codeLabel: "FIREWALL AUDIT // PUBLIC-INTERFACE",
                    code: "PORT      XİDMƏT       GİRİŞ İCAZƏSİ\n80/tcp    HTTP         0.0.0.0/0 (HTTPS-ə yönləndirir)\n443/tcp   HTTPS        0.0.0.0/0 (İctimai veb trafik)\n3389/tcp  RDP          0.0.0.0/0 (Bütün internetə açıq uzaqdan masaüstü)\n5432/tcp  PostgreSQL   127.0.0.1 (Yalnız lokal server daxilində)",
                    question: "Hansı port qaydası dərhal dəyişdirilməli olan kritik risk yaradır?",
                    options: [
                        "3389/tcp (RDP) portunun `0.0.0.0/0` ilə bütün internetə açıq qoyulması",
                        "443/tcp (HTTPS) portunun açıq olması",
                        "5432/tcp portunun yalnız `127.0.0.1` (localhost) üzərində dinləməsi",
                        "80/tcp portunun HTTPS-ə yönləndirmə etməsi"
                    ],
                    correct: 0,
                    explanation: "RDP (3389) uzaqdan idarəetmə portunun bütün internetə açıq olması fasiləsiz avtomatlaşdırılmış giriş cəhdlərinə və istismar riskinə yol açır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "Bir IP ünvanına gələn şəbəkə trafikinin konkret hansı proqram və ya xidmətə aid olduğunu nə müəyyən edir?",
                        options: [
                            "Port nömrəsi (0–65535)",
                            "Ekran ölçüsü",
                            "Fayl uzantısı",
                            "Klaviatura dili"
                        ],
                        correct: 0,
                        explanation: "Port nömrələri eyni cihaz üzərində işləyən müxtəlif şəbəkə xidmətlərini bir-birindən ayırır."
                    },
                    {
                        type: "fill",
                        question: "Şifrələnmiş veb trafik olan HTTPS standart olaraq ______ nömrəli TCP portundan istifadə edir.",
                        options: ["443", "21", "23", "25"],
                        correct: 0,
                        explanation: "HTTPS standart olaraq 443, şifrəsiz HTTP isə 80 portunda işləyir."
                    },
                    {
                        type: "mcq",
                        question: "Uzaqdan təhlükəsiz şifrəli terminal bağlantısı üçün işlədilən SSH protokolu standart olaraq hansı portdadır?",
                        options: [
                            "22",
                            "80",
                            "110",
                            "8080"
                        ],
                        correct: 0,
                        explanation: "SSH (Secure Shell) standart olaraq 22/tcp portundan istifadə edir və şifrəsiz Telnet (23) protokolunu əvəz edib."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: MAC ünvanı paketlərin bütün qlobal internet marşrutlayıcıları boyunca uzaq qitələrə çatdırılması üçün əsas ünvan kimi dəyişməz ötürülür.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! MAC ünvanı yalnız yerli şəbəkə (Data Link qatı / hop-by-hop) daxilində işləyir; qlobal şəbəkələrarası marşrutlama IP ünvanı ilə aparılır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Veb tətbiqiniz və MySQL bazanız eyni bir serverdə işləyir. Bazaya kənardan qoşulmağa ehtiyac yoxdur. Ən təhlükəsiz şəbəkə tənzimləməsi hansıdır?",
                        options: [
                            "MySQL xidmətini yalnız `127.0.0.1` (localhost) interfeysinə bağlamaq və xarici firewall-da 3306 portunu bağlı saxlamaq",
                            "3306 portunu bütün dünyaya açmaq",
                            "MySQL şifrəsini boş qoyub portu açmaq",
                            "HTTPS-i 3306 portuna köçürmək"
                        ],
                        correct: 0,
                        explanation: "`127.0.0.1` loopback interfeysinə bağlanan xidmət xarici şəbəkə kartından gələn heç bir paketi qəbul etmir."
                    },
                    {
                        type: "mcq",
                        question: "`192.168.x.x` və `10.x.x.x` kimi IP diapazonları hansı növ ünvanlardır?",
                        options: [
                            "Özəl (Private) daxili şəbəkə IP ünvanları — birbaşa internetdə marşrutlanmır, NAT arxasında işləyir",
                            "Qlobal kök DNS serverləri",
                            "Yalnız peyk ünvanları",
                            "MAC ünvan formatları"
                        ],
                        correct: 0,
                        explanation: "RFC 1918 standartına görə `10.0.0.0/8`, `172.16.0.0/12` və `192.168.0.0/16` daxili yerli şəbəkələr üçün ayrılmış özəl IP diapazonlarıdır."
                    }
                ]
            },
            {
                id: "m4_l2",
                title: "Nəqliyyat Qatı: TCP və UDP Fərqləri",
                duration: "11 dəq",
                xpReward: 90,
                theory: [
                    "Şəbəkədə məlumat paketlərinin ünvana necə çatdırılacağını Nəqliyyat qatının iki əsas protokolu idarə edir: **TCP** (Transmission Control Protocol) və **UDP** (User Datagram Protocol).",
                    "TCP etibarlı və bağlantı yönümlüdür: məlumat göndərməzdən əvvəl qarşı tərəflə 3 mərhələli əl sıxışma (**SYN → SYN-ACK → ACK**) qurur, itən paketləri yenidən göndərir və ardıcıllığı qoruyur. Veb səhifələr (HTTPS), fayl ötürülməsi və e-poçt bir bayt belə itməməsi üçün TCP üzərində işləyir.",
                    "UDP isə bağlantısız və sürət yönümlüdür: əvvəlcədən əl sıxışma aparmadan paketləri birbaşa göndərir. Canlı video/səs zəngləri, onlayn oyunlar və standart DNS sorğuları minimum gecikmə tələb etdiyi üçün UDP-yə üstünlük verir."
                ],
                realCase: "Praktiki Nümunə: Canlı səsli konfrans zamanı 0.5 saniyə əvvəl itmiş səs paketini yenidən gözləmək danışığı dondurardı (TCP), ona görə sistem UDP istifadə edərək axını gecikməsiz davam etdirir.",
                importantNote: "TCP dəqiqlik və tam çatdırılma zəmanəti verir; UDP isə aşağı gecikmə və yüksək sürət təmin edir.",
                lab: {
                    title: "TCP 3-Mərhələli Əl Sıxışma (Three-Way Handshake) Analizi",
                    prompt: "Paket analizatorunda qeydə alınmış sağlam bağlantı qurma ardıcıllığına baxın və boş buraxılmış 2-ci addımı tamamlayın:",
                    codeLabel: "PACKET TRACE // TCP-HANDSHAKE",
                    code: "Addım 1: Müştəri ──[ SYN ]──────────► Server  ('Bağlantı qurmaq istəyirəm')\nAddım 2: Müştəri ◄─[ ??? ]─────────── Server  ('Qəbul edirəm və mən də hazıram')\nAddım 3: Müştəri ──[ ACK ]──────────► Server  ('Təsdiqləndi, məlumat axını başlayır')",
                    question: "Addım 2-də server müştəriyə hansı TCP bayraq paketini göndərir?",
                    options: [
                        "SYN-ACK",
                        "FIN-RST",
                        "HTTP-404",
                        "UDP-PING"
                    ],
                    correct: 0,
                    explanation: "Standart TCP bağlantısı həmişə SYN → SYN-ACK → ACK üçlüyü ilə qurulur."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "TCP protokolunun UDP-dən əsas üstünlüyü nədir?",
                        options: [
                            "Paketlərin itkisiz və düzgün ardıcıllıqla çatdırılmasına zəmanət verməsi",
                            "Heç bir başlıq məlumatı daşımaması",
                            "Əl sıxışma olmadan işləməsi",
                            "Yalnız simsiz şəbəkədə işləməsi"
                        ],
                        correct: 0,
                        explanation: "TCP təsdiqləmə (ACK) və yenidən göndərmə mexanizmi ilə etibarlı ötürülməni təmin edir."
                    },
                    {
                        type: "fill",
                        question: "TCP bağlantısının qurulması `SYN`, `SYN-ACK` və ______ mərhələlərindən ibarətdir.",
                        options: ["ACK", "DNS", "ARP", "MAC"],
                        correct: 0,
                        explanation: "Üçüncü addımda müştəri `ACK` göndərərək əl sıxışmanı tamamlayır."
                    },
                    {
                        type: "mcq",
                        question: "Aşağıdakı tətbiqlərdən hansı minimum gecikmə üçün adətən UDP protokoluna üstünlük verir?",
                        options: [
                            "Canlı səs/video zəngləri (VoIP) və real-zamanlı striminq",
                            "Bank müqaviləsi PDF faylının endirilməsi",
                            "Mənbə kodunun Git ilə göndərilməsi",
                            "Verilənlər bazası tranzaksiyası"
                        ],
                        correct: 0,
                        explanation: "Real-zamanlı səs və görüntü axınında ani sürət köhnə paketin təkrar göndərilməsindən daha önəmlidir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: UDP bağlantısız olduğu üçün göndərilən paketdə mənbə IP ünvanının yoxlanmadan saxtalaşdırılması (IP Spoofing) TCP əl sıxışmasına nisbətən daha asandır.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "TCP-də 3-mərhələli əl sıxışma qarşı tərəfin cavabı almasını tələb edir, UDP-də isə ilkin əl sıxışma olmadığı üçün şəbəkə səviyyəsində mənbə filtrləməsi vacibdir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Serverdə tam açılmamış yarımçıq TCP bağlantı növbələrinin dolmaması üçün sistem mühəndisi hansı müdafiəni aktivləşdirir?",
                        options: [
                            "SYN Cookies və şəbəkə səviyyəli Rate Limiting / DDoS qorunması",
                            "Bütün TCP portlarını UDP-yə çevirmək",
                            "Disk şifrələməsini silmək",
                            "Parol uzunluğunu azaltmaq"
                        ],
                        correct: 0,
                        explanation: "SYN Cookies əl sıxışma tamamlanana qədər server yaddaşında növbə resursu ayırmadan sorğunu kriptoqrafik yoxlayır."
                    },
                    {
                        type: "mcq",
                        question: "Yeni nəsil HTTP/3 protokolu sürətli və şifrəli bağlantı üçün hansı nəqliyyat bazası üzərində işləyir?",
                        options: [
                            "QUIC (UDP üzərində qurulmuş müasir şifrəli nəqliyyat protokolu)",
                            "Telnet",
                            "FTP",
                            "SMTP"
                        ],
                        correct: 0,
                        explanation: "HTTP/3 gecikməni azaltmaq üçün UDP üzərində TLS 1.3 şifrələməsini birləşdirən QUIC protokolundan istifadə edir."
                    }
                ]
            },
            {
                id: "m4_l3",
                title: "DNS Arxitekturası və Saxta Yönləndirmədən Qorunma",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "DNS (Domain Name System) internetin ünvan kitabçasıdır: insanların yadda saxladığı domen adlarını (`mahammad.az`) kompüterlərin anladığı IP ünvanlarına (`203.0.113.10`) çevirir. Standart DNS sorğuları tarixən şifrəsiz və rəqəmsal imzasız göndərilirdi.",
                    "Əgər lokal şəbəkədə və ya keş serverində DNS cavabı saxtalaşdırılarsa (DNS Spoofing / Cache Poisoning), istifadəçi brauzerdə tamamilə düzgün domen adını yazsa belə saxta bir IP serverə yönləndirilə bilər.",
                    "Bu riskə qarşı üç əsas müdafiə qatı işləyir: **DNSSEC** DNS qeydlərini kriptoqrafik rəqəmsal imza ilə təsdiqləyir ki, saxta IP qəbul edilməsin; **DoH** (DNS over HTTPS) və **DoT** (DNS over TLS) DNS sorğularını şifrələyir; veb tərəfdə isə brauzerin HTTPS sertifikat doğrulaması saxta serveri ifşa edir."
                ],
                realCase: "Praktiki Nümunə: Ev və ya kiçik ofis marşrutlayıcısının (router) standart `admin/admin` parolu dəyişdirilmədikdə, onun daxilindəki DNS ünvanları saxta serverə dəyişdirilir və bütün qoşulan cihazlar saxta xəbərdarlıq səhifələrinə yönləndirilir.",
                importantNote: "Routerinizin standart inzibatçı parolunu mütləq dəyişin və etibarlı, şifrələnmiş DNS (DoH / DoT) xidmətlərindən istifadə edin.",
                lab: {
                    title: "Router DNS Konfiqurasiyasının Yoxlanması",
                    prompt: "Ofis marşrutlayıcısının şəbəkə tənzimləmələrini yoxlayın və şübhəli anomaliyanı müəyyən edin:",
                    codeLabel: "ROUTER CONFIG // WAN-DNS",
                    code: "Router Admin Şifrəsi: admin (Standart zavod şifrəsi)\nƏvvəlki DNS Serverləri: 1.1.1.1, 8.8.8.8\nCari DNS Serveri:       185.199.xxx.xx (Naməlum xarici özəl server — gecə 03:12-də dəyişdirilib)\nDoH / DNSSEC:           Deaktiv",
                    question: "Bu vəziyyətdə ən doğru müdafiə və bərpa addımı hansıdır?",
                    options: [
                        "Routerin firmware-ni yeniləmək, güclü unikal admin şifrəsi qoymaq, DNS-i etibarlı DoH/DNSSEC dəstəkli serverə qaytarmaq və uzaqdan WAN idarəetməsini bağlamaq",
                        "Yalnız kompüterin ekranını söndürüb yandırmaq",
                        "Brauzerdə HTTPS xəbərdarlıqlarını ləğv etmək",
                        "Bütün cihazlarda firewall-u söndürmək"
                    ],
                    correct: 0,
                    explanation: "Zavod şifrəli routerlərdə DNS dəyişdirilməsi (DNS Hijacking) bütün lokal şəbəkə trafikini yönləndirə bilər; admin girişi möhkəmləndirilməli və DNS bərpa olunmalıdır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "DNS sisteminin əsas vəzifəsi nədir?",
                        options: [
                            "Domen adlarını (məs. example.com) uyğun IP ünvanlarına çevirmək",
                            "Faylları ZIP formatında sıxmaq",
                            "Prosessorun temperaturunu ölçmək",
                            "Parolları bcrypt ilə hash-ləmək"
                        ],
                        correct: 0,
                        explanation: "DNS insan-oxunaqlı domen adlarını şəbəkə marşrutlaması üçün IP ünvanlarına həll edir."
                    },
                    {
                        type: "fill",
                        question: "DNS cavablarının yolda dəyişdirilmədiyini kriptoqrafik rəqəmsal imza ilə doğrulayan texnologiya ______ adlanır.",
                        options: ["DNSSEC", "HTML", "DHCP", "JPEG"],
                        correct: 0,
                        explanation: "DNSSEC (DNS Security Extensions) DNS qeydlərinin həqiqiliyini və tamlığını rəqəmsal imza ilə qoruyur."
                    },
                    {
                        type: "mcq",
                        question: "DNS sorğularının yerli şəbəkədə açıq mətn kimi görünməməsi üçün hansı müasir protokol istifadə edilir?",
                        options: [
                            "DoH (DNS over HTTPS) və ya DoT (DNS over TLS)",
                            "Açıq FTP",
                            "Telnet",
                            "HTTP/1.0"
                        ],
                        correct: 0,
                        explanation: "DoH və DoT DNS sorğularını şifrəli TLS kanalı daxilində göndərərək dinləmə və müdaxilədən qoruyur."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: DNS cavabı saxtalaşdırılsa belə, istifadəçi sayta HTTPS ilə qoşulduqda brauzer saxta serverin TLS sertifikatının uyğunsuz olduğunu aşkar edib xəbərdarlıq göstərəcək.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "Saxta IP serveri əsl domenin etibarlı TLS məxfi açarına sahib olmadığı üçün brauzer sərt sertifikat xəbərdarlığı çıxarır."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Bankınızın ünvanını düzgün yazdığınız halda brauzer tam ekran qırmızı 'Bağlantınız məxfi deyil / Sertifikat etibarsızdır' xəbərdarlığı çıxarır. Nə etməlisiniz?",
                        options: [
                            "Xəbərdarlığı keçməmək ('İrəli -> Yenə də davam et' basmamaq), bağlantını kəsib başqa etibarlı şəbəkədən yoxlamaq",
                            "'Yenə də davam et' düyməsini sıxıb şifrənizi yazmaq",
                            "Kompüterin tarixini 10 il geriyə çəkmək",
                            "Brauzerin təhlükəsizlik yoxlamasını söndürmək"
                        ],
                        correct: 0,
                        explanation: "TLS sertifikat xətası şəbəkədə DNS yönləndirməsi və ya ortadakı müdaxilə (MITM) olduğunun ən ciddi siqnalı ola bilər."
                    },
                    {
                        type: "mcq",
                        question: "Kompüterin öz daxilində DNS-dən əvvəl yoxladığı və zərərli proqramlar tərəfindən dəyişdirilməməli olan lokal ünvan faylı hansıdır?",
                        options: [
                            "`hosts` faylı (`/etc/hosts` və ya `C:\\Windows\\System32\\drivers\\etc\\hosts`)",
                            "`readme.txt`",
                            "`wallpaper.png`",
                            "`calc.exe`"
                        ],
                        correct: 0,
                        explanation: "Əməliyyat sistemi DNS sorğusu göndərməzdən əvvəl lokal `hosts` faylını yoxlayır; ona görə bu fayl yalnız inzibatçı icazəsi ilə qorunur."
                    }
                ]
            },
            {
                id: "m4_l4",
                title: "HTTP vs HTTPS və TLS Əl Sıxışması (Handshake)",
                duration: "12 dəq",
                xpReward: 95,
                theory: [
                    "Adi **HTTP** protokolunda brauzerlə server arasındakı bütün məlumatlar — daxil edilən parollar, sessiya cookie-ləri və mesajlar şəbəkə üzərindən açıq mətn (plaintext) şəklində ötürülür. Eyni şəbəkə marşrutu üzərində olan hər hansı vasitəçi nöqtə bu məlumatı həm oxuya, həm də dəyişdirə bilər.",
                    "**HTTPS** isə HTTP protokolunun **TLS** (Transport Layer Security — əvvəlki adı ilə SSL) kriptoqrafik qatı üzərində işləməsidir. TLS üç mühüm təminat verir: (1) Şifrələmə (məxfilik), (2) Məlumat tamlığı (yolda dəyişdirilməmə) və (3) Sertifikat Mərkəzi (CA) tərəfindən imzalanmış rəqəmsal sertifikat vasitəsilə serverin həqiqiliyinin doğrulanması.",
                    "İstifadəçinin ilk sorğunu səhvən `http://` ilə göndərməsi riskini də bağlamaq üçün serverlər **HSTS** (`Strict-Transport-Security`) başlığı göndərir ki, brauzer həmin domenə həmişə birbaşa HTTPS ilə qoşulsun."
                ],
                realCase: "Praktiki Nümunə: Köhnə bir sayt yalnız giriş səhifəsini HTTPS edib qalan səhifələri HTTP saxlamışdı; nəticədə şifrə qorunsa da, girişdən sonrakı sessiya cookie-si açıq HTTP sorğusunda göründüyü üçün sessiya risk altında qalırdı.",
                importantNote: "Təkcə giriş səhifəsi deyil, veb-tətbiqin bütün səhifələri və API sorğuları istisnasız olaraq TLS 1.2 / TLS 1.3 üzərindən HTTPS və HSTS ilə qorunmalıdır.",
                lab: {
                    title: "Veb Server TLS Başlıqlarının Auditi",
                    prompt: "Veb serverin HTTP cavab başlıqlarını nəzərdən keçirin və əlaqəni həmişə HTTPS-ə məcbur edən başlığı müəyyən edin:",
                    codeLabel: "HTTP RESPONSE // SECURITY-HEADERS",
                    code: "HTTP/2 200 OK\nServer: nginx\nStrict-Transport-Security: max-age=31536000; includeSubDomains; preload\nX-Content-Type-Options: nosniff\nContent-Type: text/html; charset=utf-8",
                    question: "Buradakı `Strict-Transport-Security` (HSTS) başlığı nə iş görür?",
                    options: [
                        "Brauzerə 1 il ərzində bu domenə və bütün alt-domenlərinə heç vaxt açıq HTTP ilə qoşulmamağı, yalnız HTTPS istifadə etməyi əmr edir",
                        "Şəkillərin ölçüsünü kiçildir",
                        "Serverin IP ünvanını gizlədir",
                        "JavaScript kodlarını silir"
                    ],
                    correct: 0,
                    explanation: "HSTS başlığı brauzerin yaddaşında saxlanır və şifrəsiz HTTP-yə endirmə (SSL Stripping) cəhdlərinin qarşısını alır."
                },
                questions: [
                    {
                        type: "mcq",
                        question: "TLS protokolu HTTPS bağlantısında hansı üç təhlükəsizlik xüsusiyyətini təmin edir?",
                        options: [
                            "Məxfilik (Şifrələmə), Tamlıq və Serverin Sertifikatla Doğrulanması",
                            "Pulsuz reklam, sürətli çap və səs gücləndirmə",
                            "Avtomatik kod yazma və dizayn",
                            "Batareya doldurma və RAM artırma"
                        ],
                        correct: 0,
                        explanation: "TLS kanalı həm dinləmədən, həm dəyişdirilmədən, həm də saxta server təqlidindən qoruyur."
                    },
                    {
                        type: "fill",
                        question: "Veb serverin təqdim etdiyi TLS sertifikatının həqiqiliyini etibarlı Sertifikat ______ (Certificate Authority - CA) imzası təsdiqləyir.",
                        options: ["Mərkəzi", "Kabeli", "Qovluğu", "Prosessoru"],
                        correct: 0,
                        explanation: "Brauzerlər yalnız etibarlı Sertifikat Mərkəzləri (CA) tərəfindən imzalanmış sertifikatları qəbul edir."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: Köhnəlmiş SSLv3 və TLS 1.0 protokolları məlum kriptoqrafik zəifliklərə görə müasir serverlərdə deaktiv edilməli, TLS 1.2 və TLS 1.3 işlədilməlidir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 0,
                        explanation: "SSLv3, TLS 1.0 və TLS 1.1 artıq rəsmi olaraq istismardan çıxarılıb; müasir standart TLS 1.3 (və uyğunluq üçün TLS 1.2)-dir."
                    },
                    {
                        type: "mcq",
                        question: "HTTPS ilə qoşulduğunuz zaman internet provayderiniz və ya yerli Wi-Fi router nəyi GÖRƏ BİLMƏZ?",
                        options: [
                            "Daxil etdiyiniz form məlumatlarını, parolu və oxuduğunuz tam səhifə yolunu (`/hesab/balans` hissəsini)",
                            "Paketlərin ölçüsünü",
                            "Bağlantının nə vaxt qurulduğunu",
                            "Serverin IP ünvanını"
                        ],
                        correct: 0,
                        explanation: "HTTPS URL-in yol hissəsini, başlıqları, cookie-ləri və bütün gövdə məzmununu tam şifrələyir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: Veb-saytınız HTTPS üzərindədir, lakin səhifənin içindəki JavaScript faylı `http://` (şifrəsiz) ünvandan çağırılır. Nə baş verir?",
                        options: [
                            "'Mixed Content' (Qarışıq Məzmun) riski yaranır və müasir brauzerlər bütövlüyü qorumaq üçün şifrəsiz skripti bloklayır",
                            "Sayt 2 dəfə sürətli işləyir",
                            "Avtomatik 2FA aktivləşir",
                            "Heç bir fərq yaranmır"
                        ],
                        correct: 0,
                        explanation: "HTTPS səhifəyə açıq HTTP ilə skript yükləmək yolda həmin skriptin dəyişdirilməsinə yol açacağı üçün brauzerlər aktiv Mixed Content-i bloklayır."
                    },
                    {
                        type: "mcq",
                        question: "Brauzeri həmişə birbaşa HTTPS istifadə etməyə məcbur edən təhlükəsizlik başlığı hansıdır?",
                        options: [
                            "HSTS (`Strict-Transport-Security`)",
                            "`Accept-Language`",
                            "`User-Agent`",
                            "`Cache-Control`"
                        ],
                        correct: 0,
                        explanation: "HSTS ilk şifrəsiz `http://` sorğusunun göndərilməsinin belə qarşısını alır."
                    }
                ]
            },
            {
                id: "m4_l5",
                title: "VPN Tunelləmə və Firewall Filtrləmə Məntiqi",
                duration: "12 dəq",
                xpReward: 100,
                theory: [
                    "**Firewall** (Təhlükəsizlik Divarı) şəbəkələr və ya cihazlar arasındakı gələn-gedən trafiki müəyyən edilmiş qaydalara (IP ünvanı, port, protokol və bağlantı vəziyyəti) əsasən yoxlayıb icazə verən və ya bloklayan süzgəc sistemidir. Ən təhlükəsiz firewall siyasəti **Default Deny** prinsipidir: açıq icazə verilməyən bütün digər portlar bağlı qalır.",
                    "**VPN** (Virtual Private Network) isə cihazınızla uzaq bir VPN serveri arasında açıq internet üzərindən şifrələnmiş 'tunel' qurur. Bu tunel xüsusilə etibarsız ictimai şəbəkələrdə lokal dinləmənin qarşısını alır və əməkdaşların şirkətin daxili resurslarına təhlükəsiz qoşulmasını (WireGuard, IPsec, OpenVPN ilə) təmin edir.",
                    "Bununla belə, VPN-in sərhədlərini doğru anlamaq lazımdır: VPN şəbəkə kanalını şifrələyir, lakin sizi öz əlinizlə saxta fişinq saytına parol yazmaqdan və ya zərərli faylı açıb kompüterinizə yoluxdurmaqdan qorumur."
                ],
                realCase: "Praktiki Nümunə: Uzaqdan işləyən mühəndislər üçün daxili serverlər internetə tam bağlı saxlanılır (`Default Deny`), yalnız korporativ WireGuard VPN tunelinə qoşulmuş təsdiqli cihazlara 22-ci porta çıxış verilir.",
                importantNote: "VPN sehrli toxunulmazlıq paltarı deyil: o, cihazınızla VPN serveri arasındakı yolu şifrələyir, amma zərərli proqram və fişinqə qarşı sayıqlığı əvəz etmir!",
                lab: {
                    title: "Firewall Qaydalar Cədvəlinin (ACL) Yoxlanması",
                    prompt: "İctimai veb-server üçün yazılmış firewall qaydalarını yuxarıdan aşağıya oxuyun və məntiqi səhvi tapın:",
                    codeLabel: "FIREWALL RULESET // ORDER-MATTERS",
                    code: "Qayda #1: ALLOW TCP ANY -> ANY (Bütün portlara hər yerdən icazə ver)\nQayda #2: ALLOW TCP ANY -> PORT 443 (HTTPS)\nQayda #3: DENY  TCP ANY -> PORT 22  (SSH bağla)\nQayda #4: DENY  ALL ANY -> ANY      (Qalan hər şeyi bağla)",
                    question: "Firewall qaydaları yuxarıdan aşağıya ilk uyğunluğa görə işlədiyi üçün burada nə baş verir?",
                    options: [
                        "Qayda #1 hər şeyə icazə verdiyi üçün altdakı Qayda #3 və #4 heç vaxt işə düşmür — bütün portlar (SSH daxil) açıq qalır!",
                        "Server tamamilə internetdən kəsilir",
                        "Yalnız 443 portu açıq qalır",
                        "SSH portu tam bloklanır"
                    ],
                    correct: 0,
                    explanation: "Firewall ilk uyğun gələn qaydanı icra edir; ən yuxarıda `ALLOW ANY -> ANY` yazılması bütün sonrakı `DENY` qaydalarını təsirsiz edir. Xüsusi icazələr üstdə, `DENY ALL` isə ən sonda olmalıdır."
                },
                questions: [
                    {
                        type: "fill",
                        question: "Açıq şəkildə icazə verilməyən bütün şəbəkə trafikinin susmaya görə bloklanması prinsipi 'Default ______' adlanır.",
                        options: ["Deny", "Allow", "Share", "Broadcast"],
                        correct: 0,
                        explanation: "Default Deny (Susmaya görə qadağa) yalnız zəruri iş portlarını açıb bütün qalan hücum səthini bağlayır."
                    },
                    {
                        type: "mcq",
                        question: "VPN texnologiyasının əsas funksiyası nədir?",
                        options: [
                            "Cihazla VPN serveri arasında etibarsız şəbəkə üzərindən şifrələnmiş tunel yaratmaq",
                            "Zərərli `.exe` fayllarını təhlükəsiz proqrama çevirmək",
                            "Zəif parolları avtomatik gücləndirmək",
                            "Kompüterin fiziki RAM-ını artırmaq"
                        ],
                        correct: 0,
                        explanation: "VPN şəbəkə paketlərini şifrəli tunel içərisində kapsulyasiya edərək yerli şəbəkədə dinlənmənin qarşısını alır."
                    },
                    {
                        type: "tf",
                        question: "Doğru yoxsa Yanlış: VPN açıq olduqda istənilən saxta fişinq saytına bank şifrənizi yazmaq tamamilə təhlükəsizdir.",
                        options: ["Doğru", "Yanlış"],
                        correct: 1,
                        explanation: "Yanlışdır! VPN yalnız rabitə yolunu şifrələyir; öz əlinizlə saxta sayta göndərdiyiniz məlumat şifrəli tunellə birbaşa fırıldaqçının serverinə çatır."
                    },
                    {
                        type: "mcq",
                        question: "Aktiv bağlantıların vəziyyətini izləyərək yalnız sizin başlatdığınız sorğuların cavab paketlərinə icazə verən firewall növü hansıdır?",
                        options: [
                            "Stateful Firewall (Vəziyyət izləyən firewall)",
                            "Mətn redaktoru",
                            "Ekran qoruyucusu",
                            "Statik HTML cədvəli"
                        ],
                        correct: 0,
                        explanation: "Stateful Firewall aktiv sessiya cədvəlini saxlayır və kənardan özbaşına gələn çağırılmamış paketləri rədd edir."
                    },
                    {
                        type: "scenario",
                        question: "Ssenari: İctimai şəbəkədə çalışarkən iş serverinə qoşulmalısınız. Hansı VPN seçimi təhlükəsizdir?",
                        options: [
                            "Şirkətin öz rəsmi korporativ VPN serveri (məs. WireGuard / OpenVPN) və ya tanınmış audit olunmuş etibarlı xidmət",
                            "Mənbəyi bəlli olmayan, trafikinizi reklam şirkətlərinə satan təsadüfi '100% Pulsuz Limitsiz VPN' tətbiqi",
                            "Şifrələməsiz PPTP tuneli",
                            "Açıq Telnet bağlantısı"
                        ],
                        correct: 0,
                        explanation: "VPN serveri trafikinizi internetə çıxardığı üçün naməlum pulsuz VPN provayderinə güvənmək trafikinizi tanımadığınız üçüncü tərəfə təhvil verməkdir."
                    },
                    {
                        type: "mcq",
                        question: "Veb tətbiqlərə gələn HTTP/HTTPS sorğularını tətbiq qatında (Layer 7) analiz edən xüsusi qoruyucu sistem necə adlanır?",
                        options: [
                            "WAF (Web Application Firewall)",
                            "UPS (Fasiləsiz qida mənbəyi)",
                            "BIOS",
                            "HDMI"
                        ],
                        correct: 0,
                        explanation: "WAF adi şəbəkə firewall-undan fərqli olaraq HTTP sorğularının məzmununu tətbiq qatında yoxlayır."
                    }
                ]
            }
        ]
    }
];
