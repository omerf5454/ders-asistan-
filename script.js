const homeBgImage = "https://unsplash.com";

const subjectsData = [
    {
        id: "fizik",
        name: "Fizik (1. Senaryo)",
        emoji: "🚀",
        color: "#3b82f6",
        examDate: "2027-01-04T09:30:00",
        examLabel: "04 Ocak Pazartesi - 2. Ders",
        bgImage: "https://unsplash.com",
        tag: "MEB 1. Senaryo Özel",
        lessons: [
            {
                title: "1. Alınan Yol, Yer Değiştirme, Sürat ve Hız",
                content: "Alınan yol skalerdir (toplam mesafe). Yer değiştirme (Δx) vektöreldir (başlangıç ile bitiş arasındaki en kısa yönlü mesafe). Sürat = Alınan Yol / Zaman, Hız = Yer Değiştirme / Zaman formülü ile bulunur.",
                example: "Örnek: Doğuya 80 m gidip Batıya 20 m dönen araç 10 saniyede hareketini tamamlarsa: Alınan Yol = 100 m (Sürat = 10 m/s), Yer Değiştirme = 60 m Doğu (Hız = 6 m/s Doğu)."
            },
            {
                title: "2. İvme ve Newton'un Hareket Yasaları",
                content: "İvme birim zamandaki hız değişimidir: a = ΔV / Δt. Newton'un 2. Yasasına göre Fnet = m · a'dır. Net kuvvet sıfırsa cisim eylemsizliğini korur (duruyorsa durur, hareketliyse sabit hızla gider).",
                example: "Örnek: 4 kg kütleye 24 N net kuvvet etki ederse ivme a = 24 / 4 = 6 m/s² olur."
            }
        ],
        cards: [
            { q: "Hız ile Sürat farkı nedir?", a: "Hız vektöreldir (yer değiştirme/zaman), Sürat skalerdir (yol/zaman)." },
            { q: "Sabit hızlı hareket eden cismin ivmesi kaçtır?", a: "0 (Sıfır)" }
        ],
        quiz: [
            {
                q: "Soru 1: Doğrusal yolda 90 m ileri gidip 30 m geri dönen araç bu hareketi 12 saniyede tamamlıyor. Süratini ve hızını hesaplayınız.",
                sampleAnswer: "• Alınan Yol = 120 m => Sürat = 120 / 12 = 10 m/s\n• Yer Değiştirme = 60 m => Hız = 60 / 12 = 5 m/s"
            },
            {
                q: "Soru 2 (Yeni): Durgun halden harekete geçen 5 kg kütleli cisme 35 N kuvvet 4 saniye uygulanıyor. Cismin ivmesi ve 4. saniyedeki hızı kaç m/s olur?",
                sampleAnswer: "• İvme: F = m · a => 35 = 5 · a => a = 7 m/s²\n• 4. saniyedeki hız: V = a · t = 7 · 4 = 28 m/s."
            },
            {
                q: "Soru 3 (Yeni): Yarıçapı 10 metre olan çembersel bir pistin etrafında 1 tam tur atan koşucunun aldığı yolu (π=3) ve yer değiştirmesini yazınız.",
                sampleAnswer: "• Alınan Yol = Çevre = 2 · π · r = 2 · 3 · 10 = 60 metre\n• Yer Değiştirme = Başladığı noktaya döndüğü için 0 (sıfır) metredir."
            }
        ]
    },
    {
        id: "elektrik",
        name: "Temel Elektrik-Elektronik",
        emoji: "⚡",
        color: "#eab308",
        examDate: "2027-01-04T12:15:00",
        examLabel: "04 Ocak Pazartesi - 5. Ders (9-CD)",
        bgImage: "https://unsplash.com",
        tag: "Ohm Kanunu, Direnç & Devreler",
        lessons: [
            {
                title: "1. Ohm Kanunu (V = I · R)",
                content: "Gerilim (V - Volt) Voltmetre ile paralel, Akım (I - Amper) Ampermetre ile seri, Direnç (R - Ohm Ω) Ohmmetre ile ölçülür. Formül: V = I · R | I = V / R | R = V / I.",
                example: "Örnek: 24 V kaynakta 6 Ω dirençten geçen akım I = 24 / 6 = 4 Amperdir."
            },
            {
                title: "2. Direnç Renk Kodları & Seri-Paralel Bağlama",
                content: "Siyah(0), Kahve(1), Kırmızı(2), Turuncu(3), Sarı(4), Yeşil(5), Mavi(6), Mor(7), Gri(8), Beyaz(9). Seri devrede Reş = R1 + R2, Paralel devrede Reş = (R1 · R2) / (R1 + R2).",
                example: "Örnek: Kırmızı(2) - Kırmızı(2) - Kahverengi(1 sıfır) - Altın = 220 Ω %5 tolerans."
            }
        ],
        cards: [
            { q: "Ampermetre ve Voltmetre devreye nasıl bağlanır?", a: "Ampermetre SERİ, Voltmetre PARALEL bağlanır." },
            { q: "Sarı - Mor - Kırmızı - Altın direnci kaç Ohm'dur?", a: "4 - 7 - 00 => 4700 Ω (4,7 kΩ) %5" }
        ],
        quiz: [
            {
                q: "Soru 1: 6 Ω ve 3 Ω paralel bağlanıp 12 V gerilim uygulanıyor. Eşdeğer direnci (Reş) ve ana kol akımını (I) bulunuz.",
                sampleAnswer: "• Reş = (6 · 3) / (6 + 3) = 18 / 9 = 2 Ω\n• Ana Kol Akımı: I = V / Reş = 12 / 2 = 6 Amper."
            },
            {
                q: "Soru 2 (Yeni): 4 Ω, 6 Ω ve 10 Ω değerindeki üç direnç SERİ bağlanarak uçlarına 60 Volt uygulanıyor. Devrenin eşdeğer direncini ve her dirençten geçen akımı hesaplayınız.",
                sampleAnswer: "• Seri devrede dirençler toplanır: Reş = 4 + 6 + 10 = 20 Ω\n• Akım: I = V / Reş = 60 / 20 = 3 Amper (Seri devrede her dirençten 3 A geçer)."
            },
            {
                q: "Soru 3 (Yeni): Değeri 3300 Ω (3,3 kΩ) %5 toleranslı olan 4 bantlı bir direncin renklerini sırasıyla yazınız.",
                sampleAnswer: "• 3 = Turuncu\n• 3 = Turuncu\n• 00 (2 sıfır) = Kırmızı\n• %5 Tolerans = Altın\n• Renkler: Turuncu - Turuncu - Kırmızı - Altın."
            }
        ]
    },
    {
        id: "biyoloji",
        name: "Biyoloji",
        emoji: "🧬",
        color: "#8b5cf6",
        examDate: "2027-01-05T09:30:00",
        examLabel: "05 Ocak Salı - 2. Ders",
        bgImage: "https://unsplash.com",
        tag: "Hücre & Organeller",
        lessons: [
            {
                title: "1. Prokaryot ve Ökaryot Hücre",
                content: "Prokaryotlarda (Bakteri, Arke) çekirdek ve zarlı organel yoktur, sadece Ribozom vardır. Ökaryotlarda çekirdek ve zarlı organeller bulunur.",
                example: "İpucu: Tüm canlılarda ortak bulunan tek organel Ribozomdur."
            },
            {
                title: "2. Organeller ve Madde Geçişleri",
                content: "Mitokondri ATP üretir, Kloroplast fotosentez yapar, Lizozom hücre içi sindirim yapar. Küçük moleküllerin çok yoğundan az yoğuna enerjisiz geçişine Difüzyon, suyun geçişine Osmoz denir.",
                example: "Örnek: Bitki hücresinde hücre duvarı ve kloroplast bulunur, hayvan hücresinde bulunmaz."
            }
        ],
        cards: [
            { q: "Hücrenin enerji santrali hangi organeldir?", a: "Mitokondri (ATP üretir)" },
            { q: "Suyun yarı geçirgen zardan geçişine ne denir?", a: "Osmoz" }
        ],
        quiz: [
            {
                q: "Soru 1: Prokaryot ve Ökaryot hücre arasındaki 3 temel farkı yazınız.",
                sampleAnswer: "1. Prokaryotlarda çekirdek zarı yoktur, ökaryotlarda vardır.\n2. Prokaryotlarda zarlı organel yoktur, ökaryotlarda vardır.\n3. Prokaryot DNA'sı sitoplazmada halkasal, ökaryot DNA'sı çekirdekte doğrusaldır."
            },
            {
                q: "Soru 2 (Yeni): Mitokondri ve Kloroplast organellerinin ortak özelliklerinden 3 tanesini yazınız.",
                sampleAnswer: "1. İkisi de çift katlı zara sahiptir.\n2. İkisinin de kendine ait DNA, RNA ve ribozomu vardır.\n3. İkisi de ATP sentezleyebilir."
            }
        ]
    },
    {
        id: "tarih",
        name: "Tarih",
        emoji: "🏛️",
        color: "#d97706",
        examDate: "2027-01-05T11:20:00",
        examLabel: "05 Ocak Salı - 4. Ders",
        bgImage: "https://unsplash.com",
        tag: "İlk Çağ Medeniyetleri",
        lessons: [
            {
                title: "1. Mezopotamya ve Anadolu Uygarlıkları",
                content: "Sümerler MÖ 3200'de Çivi Yazısını bularak Tarih Çağlarını başlattı. Asurlar yazıyı Anadolu'ya getirdi. Hititler 'Anal' yıllıklarıyla tarafsız tarih yazıcılığını, Lidyalılar parayı icat etti.",
                example: "İpucu: Zigguratlar Sümerlerde okul, tapınak, depo ve rasathane olarak kullanılmıştır."
            }
        ],
        cards: [
            { q: "Parayı icat eden Anadolu uygarlığı hangisidir?", a: "Lidyalılar" },
            { q: "Yazıyı Anadolu'ya getiren uygarlık hangisidir?", a: "Asurlar (Kültepe tabletleri)" }
        ],
        quiz: [
            {
                q: "Soru 1: Sümerlerin insanlık tarihine kazandırdığı 3 önemli buluşu yazınız.",
                sampleAnswer: "1. Çivi yazısı (Tarih çağlarının başlangıcı)\n2. İlk yazılı kanunlar (Urgakina)\n3. Ay yılı takvimi ve tekerlek."
            },
            {
                q: "Soru 2 (Yeni): Anadolu uygarlıklarından Urartular ve İyonların en belirgin özelliklerini birer cümle ile yazınız.",
                sampleAnswer: "• Urartular: Van (Tuşpa) merkezli kurulmuş, taş işçiliği ve sulama kanalları ile gelişmişlerdir.\n• İyonlar: Özgür düşünce ortamı sayesinde bilim ve felsefede (Thales, Pisagor) ilerlemişlerdir."
            }
        ]
    },
    {
        id: "matematik",
        name: "Matematik (MEB Ortak)",
        emoji: "📐",
        color: "#ef4444",
        examDate: "2027-01-06T09:30:00",
        examLabel: "06 Ocak Çarşamba - 2. Ders (MEB Ortak)",
        bgImage: "https://unsplash.com",
        tag: "Üslü & Köklü İfadeler (MEB Ortak)",
        lessons: [
            {
                title: "1. Üslü İfadeler ve Negatif Üs",
                content: "Tabanlar aynıysa çarpmada üsler toplanır (aˣ · aʸ = aˣ⁺ʸ), bölmede çıkarılır. Negatif üs sayıyı ters çevirir: a⁻ⁿ = 1 / aⁿ.",
                example: "Örnek: (1/3)⁻² + 2³ = 3² + 8 = 9 + 8 = 17."
            },
            {
                title: "2. Köklü İfadelerde İşlemler",
                content: "Tam kare çarpanlar kök dışına çıkar. Toplama/çıkarma için kök içleri eşitlenmelidir.",
                example: "Örnek: √75 + √48 = 5√3 + 4√3 = 9√3."
            }
        ],
        cards: [
            { q: "2⁻⁴ kaçtır?", a: "1 / 16" },
            { q: "√72 ifadesi a√b şeklinde nasıl yazılır?", a: "6√2" }
        ],
        quiz: [
            {
                q: "Soru 1: 8⁴ · 4⁻³ / 2⁵ işleminin sonucunu adım adım bulunuz.",
                sampleAnswer: "• 8⁴ = 2¹², 4⁻³ = 2⁻⁶\n• Pay: 2¹² · 2⁻⁶ = 2⁶\n• Sonuç: 2⁶ / 2⁵ = 2¹ = 2."
            },
            {
                q: "Soru 2 (Yeni): √128 - √50 + √18 işleminin sonucunu bulunuz.",
                sampleAnswer: "• √128 = 8√2, √50 = 5√2, √18 = 3√2\n• İşlem: 8√2 - 5√2 + 3√2 = 6√2."
            },
            {
                q: "Soru 3 (Yeni): 3ˣ = 5 olduğuna göre 9ˣ + 3ˣ⁺¹ ifadesinin değerini bulunuz.",
                sampleAnswer: "• 9ˣ = (3ˣ)² = 5² = 25\n• 3ˣ⁺¹ = 3ˣ · 3¹ = 5 · 3 = 15\n• Toplam: 25 + 15 = 40."
            }
        ]
    },
    {
        id: "kimya",
        name: "Kimya",
        emoji: "🧪",
        color: "#10b981",
        examDate: "2027-01-07T09:30:00",
        examLabel: "07 Ocak Perşembe - 2. Ders",
        bgImage: "https://unsplash.com",
        tag: "Periyodik Sistem & Kimyasal Bağlar",
        lessons: [
            {
                title: "1. Periyodik Tabloda Yer Bulma & Bağlar",
                content: "Katman sayısı Periyodu, son katmandaki elektron sayısı A grubunu verir. Metal + Ametal = İyonik Bağ, Ametal + Ametal = Kovalent Bağ.",
                example: "Örnek: ₁₂Mg (2-8-2) 3. Periyot 2A grubu metalidir. Oksijen (2-6) ile MgO iyonik bileşiğini yapar."
            }
        ],
        cards: [
            { q: "₂He (Helyum) hangi gruptadır?", a: "8A (Soygaz) grubundadır." },
            { q: "H₂O molekülünde hangi bağ vardır?", a: "Polar Kovalent Bağ (Ametal + Ametal)" }
        ],
        quiz: [
            {
                q: "Soru 1: ₁₃Al ve ₉F elementlerinin periyodik tablodaki yerlerini ve aralarında oluşacak bağ türünü yazınız.",
                sampleAnswer: "• ₁₃Al: 2-8-3 (3. Periyot 3A - Metal)\n• ₉F: 2-7 (2. Periyot 7A - Ametal)\n• Bağ türü: İyonik Bağ (AlF₃)."
            },
            {
                q: "Soru 2 (Yeni): İyonik bağlı bileşiklerin 3 genel özelliğini yazınız.",
                sampleAnswer: "1. Oda koşullarında tamamı katı haldedir.\n2. Erime ve kaynama noktaları çok yüksektir.\n3. Katı halde elektriği iletmezler, sıvı halde veya sulu çözeltilerinde iletirler."
            }
        ]
    },
    {
        id: "cografya",
        name: "Coğrafya",
        emoji: "🌍",
        color: "#06b6d4",
        examDate: "2027-01-07T11:20:00",
        examLabel: "07 Ocak Perşembe - 4. Ders",
        bgImage: "https://unsplash.com",
        tag: "Koordinat & Yerel Saat",
        lessons: [
            {
                title: "1. Yerel Saat ve Türkiye'nin Konumu",
                content: "Türkiye 36°-42° Kuzey paralelleri, 26°-45° Doğu meridyenlerindedir. Ardışık iki meridyen arası 4 dakikadır ve doğuda saat her zaman ileridir.",
                example: "Örnek: 30° D ile 45° D arasında 15 meridyen vardır -> 15 x 4 = 60 dk (1 saat) fark."
            }
        ],
        cards: [
            { q: "İki paralel arası mesafe kaç km'dir?", a: "Her yerde 111 km'dir." },
            { q: "Paydası küçük olan harita nasıl ölçeklidir?", a: "Büyük Ölçekli (ayrıntısı fazladır)." }
        ],
        quiz: [
            {
                q: "Soru 1: 30° Doğu meridyeninde saat 14:20 iken 15° Batı meridyeninde yerel saat kaçtır?",
                sampleAnswer: "• Farklı yarım küreler toplanır: 30 + 15 = 45 meridyen\n• 45 x 4 = 180 dk = 3 saat\n• Batıda saat geridir: 14:20 - 03:00 = 11:20."
            },
            {
                q: "Soru 2 (Yeni): 1/500.000 ölçekli bir haritada 6 cm olarak ölçülen iki şehir arası gerçekte kaç km'dir?",
                sampleAnswer: "• Gerçek Uzaklık = Harita Uzaklığı x Ölçek Paydası\n• 6 cm x 500.000 = 3.000.000 cm = 30 km (5 sıfır silinir)."
            }
        ]
    },
    {
        id: "din",
        name: "Din Kültürü",
        emoji: "🕌",
        color: "#14b8a6",
        examDate: "2027-01-08T09:30:00",
        examLabel: "08 Ocak Cuma - 2. Ders",
        bgImage: "https://unsplash.com",
        tag: "İslam'da Bilgi & İbadet",
        lessons: [
            {
                title: "1. Doğru Bilginin Kaynakları ve İbadet İlkeleri",
                content: "Doğru bilginin 3 kaynağı: Selim Akıl, Sadık Haber, Salim Duyular. İbadetlerde İhlas (samimiyet) esastır, Riya (gösteriş) ibadeti bozar.",
                example: "Örnek: Kurban kesmek Vacip, beş vakit namaz Farz, diş fırçalamak Sünnettir."
            }
        ],
        cards: [
            { q: "İhlasın zıttı olan gösterişçiliğe ne denir?", a: "Riya" },
            { q: "İslam'da doğru bilginin 3 kaynağı nedir?", a: "Selim Akıl, Sadık Haber, Salim Duyular" }
        ],
        quiz: [
            {
                q: "Soru 1: İslam'a göre doğru bilginin 3 kaynağını yazarak açıklayınız.",
                sampleAnswer: "1. Selim Akıl: Ön yargısız sağlıklı akıl.\n2. Sadık Haber: Vahiy ve mütevatir haber.\n3. Salim Duyular: Sağlıklı beş duyu organı."
            },
            {
                q: "Soru 2 (Yeni): Farz-ı Ayn ile Farz-ı Kifaye arasındaki farkı birer örnek vererek açıklayınız.",
                sampleAnswer: "• Farz-ı Ayn: Her Müslümanın bizzat yapması gereken farzdır (Örn: Beş vakit namaz, oruç).\n• Farz-ı Kifaye: Bir grup Müslümanın yapmasıyla diğerlerinden sorumluluğun kalktığı farzdır (Örn: Cenaze namazı)."
            }
        ]
    },
    {
        id: "edebiyat",
        name: "Türk Dili ve Edebiyatı",
        emoji: "📚",
        color: "#f59e0b",
        examDate: "2027-01-08T11:20:00",
        examLabel: "08 Ocak Cuma - 4. Ders",
        bgImage: "https://unsplash.com",
        tag: "Hikaye, Şiir & İsimler",
        lessons: [
            {
                title: "1. Hikaye Türleri ve Şiirde Ahenk",
                content: "Olay hikayesi (Ömer Seyfettin) serim-düğüm-çözüme dayanır. Durum hikayesi (Sait Faik) kesit sunar. Şiirde aynı görevli ekler Redif, köklerdeki ses benzerliği Kafiyedir.",
                example: "Örnek: 'gel-di / bil-di' -> '-di' redif, '-l' yarım kafiyedir."
            }
        ],
        cards: [
            { q: "Durum hikayesinin edebiyatımızdaki öncüleri kimlerdir?", a: "Sait Faik Abasıyanık ve Memduh Şevket Esendal" },
            { q: "3 ve daha fazla ses benzerliğine dayanan kafiye hangisidir?", a: "Zengin Kafiye" }
        ],
        quiz: [
            {
                q: "Soru 1: 'Gözlerim yollarda kaldı / Gönlüm dertlere daldı' dizelerindeki redif ve kafiyeyi bulunuz.",
                sampleAnswer: "• '-dı' ekleri aynı görevde olduğu için Rediftir.\n• Köklerde kalan '-al' sesleri (2 ses) Tam Kafiyedir."
            },
            {
                q: "Soru 2 (Yeni): Hikayenin 4 temel yapı unsurunu yazarak kısaca açıklayınız.",
                sampleAnswer: "1. Olay: Hikayede anlatılan durum veya macera.\n2. Kişiler: Olayı yaşayan kahramanlar.\n3. Yer (Mekan): Olayın geçtiği çevre.\n4. Zaman: Olayın yaşandığı dönem veya an."
            }
        ]
    },
    {
        id: "ingilizce",
        name: "İngilizce (Sıfırdan Rehber)",
        emoji: "🇬🇧",
        color: "#ec4899",
        examDate: "2027-01-11T09:30:00",
        examLabel: "11 Ocak Pazartesi - 2. Ders",
        bgImage: "https://unsplash.com",
        tag: "Türkçe Okunuşlu Özel Set",
        lessons: [
            {
                title: "1. Özneler ve Geniş Zaman (-s Takısı Kuralı)",
                content: "I(Ay)=Ben, You(Yu)=Sen, He(Hi)=O(Erkek), She(Şi)=O(Kız), It(İt)=O(Cansız), We(Vi)=Biz, They(Dey)=Onlar. Cümle He/She/It ile başlıyorsa fiile '-s' gelir!",
                example: "Örnek: I play (Ben oynarım) | She plays (O oynar)."
            }
        ],
        cards: [
            { q: "'Where do you live?' ne demektir?", a: "Nerede yaşıyorsun? (Cevap: I live in Sakarya.)" },
            { q: "'What time do you wake up?' ne demektir?", a: "Saat kaçta uyanırsın?" }
        ],
        quiz: [
            {
                q: "Soru 1: ( football / plays / every day / Ali ) kelimelerini doğru sıraya koyup Türkçesini yazınız.",
                sampleAnswer: "• Ali plays football every day. (Ali her gün futbol oynar.)"
            },
            {
                q: "Soru 2 (Yeni): Aşağıdaki İngilizce soruları kendinize göre İngilizce cevaplayınız:\n1. What is your name?\n2. Where do you live?",
                sampleAnswer: "1. My name is Ömer Furkan. (Benim adım Ömer Furkan.)\n2. I live in Sakarya. (Sakarya'da yaşıyorum.)"
            }
        ]
    }
];
let currentSubject = null;
let currentCardIndex = 0;
let currentQuizIndex = 0;
let xp = 0;
let solvedCount = 0;

function formatTimeDiff(ms) {
    if (ms <= 0) return "Sınav Zamanı Geldi!";
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${days}g ${hours}s ${mins}d ${secs}sn`;
}

function getNextExam() {
    const now = new Date();
    const upcoming = subjectsData
        .map(s => ({ ...s, dateObj: new Date(s.examDate) }))
        .filter(s => s.dateObj > now)
        .sort((a, b) => a.dateObj - b.dateObj);
    return upcoming.length > 0 ? upcoming[0] : subjectsData[0];
}

function updateLiveTimers() {
    const now = new Date();
    const nextExam = getNextExam();
    const diff = new Date(nextExam.examDate) - now;

    document.getElementById("next-exam-name").textContent = `EN YAKIN SINAV: ${nextExam.name.toUpperCase()}`;
    document.getElementById("live-countdown").textContent = formatTimeDiff(diff);

    const daysLeft = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (daysLeft <= 2) {
        document.getElementById("ai-coach-message").textContent = `Dikkat! En yakın sınavın ${nextExam.name} (${nextExam.examLabel}), çok az kaldı! Hemen soru çözelim!`;
    } else {
        document.getElementById("ai-coach-message").textContent = `Sıradaki hedefin ${nextExam.name}! Sınava ${daysLeft} gün kaldı, şimdiden 100 puanı garantileyelim.`;
    }

    const jumpBtn = document.getElementById("jump-next-exam-btn");
    jumpBtn.onclick = () => {
        openSubject(nextExam.id);
        switchMode("quiz");
    };

    subjectsData.forEach(sub => {
        const miniEl = document.getElementById(`mini-cd-${sub.id}`);
        if (miniEl) {
            miniEl.textContent = "⏳ " + formatTimeDiff(new Date(sub.examDate) - now);
        }
    });
}

function init() {
    document.body.style.backgroundImage = `url('${homeBgImage}')`;

    const sortedByDate = [...subjectsData].sort((a, b) => new Date(a.examDate) - new Date(b.examDate));
    const strip = document.getElementById("schedule-strip");
    strip.innerHTML = sortedByDate.map(sub => `
        <div class="sched-card" style="border-left-color:${sub.color}; cursor:pointer;" onclick="openSubject('${sub.id}')">
            <strong>${sub.emoji} ${sub.name}</strong>
            <span>${sub.examLabel}</span>
            <div class="mini-cd" id="mini-cd-${sub.id}">Hesaplanıyor...</div>
        </div>
    `).join("");

    const grid = document.getElementById("subjects-grid");
    grid.innerHTML = subjectsData.map(sub => `
        <div class="subject-card" style="border-bottom-color: ${sub.color}" onclick="openSubject('${sub.id}')">
            <span class="emoji">${sub.emoji}</span>
            <h3>${sub.name}</h3>
            <span>${sub.tag}</span>
            <div class="date-pill">📅 ${sub.examLabel}</div>
        </div>
    `).join("");

    updateLiveTimers();
    setInterval(updateLiveTimers, 1000);
}

function openSubject(id) {
    currentSubject = subjectsData.find(s => s.id === id);
    currentCardIndex = 0;
    currentQuizIndex = 0;

    document.body.style.backgroundImage = `url('${currentSubject.bgImage}')`;
    document.getElementById("home-screen").classList.add("hidden");
    document.getElementById("study-screen").classList.remove("hidden");

    document.getElementById("active-emoji").textContent = currentSubject.emoji;
    document.getElementById("active-title").textContent = currentSubject.name;
    document.getElementById("active-desc").textContent = currentSubject.tag;
    document.getElementById("active-exam-badge").textContent = "📅 " + currentSubject.examLabel;

    renderLessons();
    renderFlashcard();
    renderQuiz();
    switchMode("notes");
}

function goHome() {
    document.body.style.backgroundImage = `url('${homeBgImage}')`;
    document.getElementById("study-screen").classList.add("hidden");
    document.getElementById("home-screen").classList.remove("hidden");
}

function switchMode(mode) {
    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");
    tabs.forEach(b => b.classList.remove("active"));
    contents.forEach(c => c.classList.add("hidden"));

    if (mode === "notes") {
        tabs[0].classList.add("active");
        document.getElementById("notes-view").classList.remove("hidden");
    } else if (mode === "quiz") {
        tabs[1].classList.add("active");
        document.getElementById("quiz-view").classList.remove("hidden");
    } else {
        tabs[2].classList.add("active");
        document.getElementById("flashcard-view").classList.remove("hidden");
    }
}

function renderLessons() {
    const notesView = document.getElementById("notes-view");
    notesView.innerHTML = currentSubject.lessons.map(lesson => `
        <div class="lesson-block" style="border-left-color: ${currentSubject.color}">
            <h4>📖 ${lesson.title}</h4>
            <p>${lesson.content.replace(/\n/g, "<br>")}</p>
            <div class="example-box">
                <strong>💡 Çözümlü Örnek / Sınav İpucu:</strong><br>
                ${lesson.example.replace(/\n/g, "<br>")}
            </div>
        </div>
    `).join("");
}
function renderFlashcard() {
    const card = currentSubject.cards[currentCardIndex];
    const cardEl = document.getElementById("flashcard");
    cardEl.classList.remove("flipped");
    document.getElementById("card-front").textContent = "❓ " + card.q;
    document.getElementById("card-back").textContent = "💡 " + card.a;
    document.getElementById("card-back").classList.add("hidden");
    document.getElementById("card-front").classList.remove("hidden");
    document.getElementById("card-counter").textContent = `${currentCardIndex + 1} / ${currentSubject.cards.length}`;
}

function flipCard() {
    const cardEl = document.getElementById("flashcard");
    cardEl.classList.toggle("flipped");
    document.getElementById("card-front").classList.toggle("hidden");
    document.getElementById("card-back").classList.toggle("hidden");
}

function nextCard() {
    currentCardIndex = (currentCardIndex + 1) % currentSubject.cards.length;
    renderFlashcard();
}

function prevCard() {
    currentCardIndex = (currentCardIndex - 1 + currentSubject.cards.length) % currentSubject.cards.length;
    renderFlashcard();
}

function renderQuiz() {
    const quizBox = document.getElementById("quiz-box");
    const qObj = currentSubject.quiz[currentQuizIndex];

    quizBox.innerHTML = `
        <p style="color:#475569; font-weight:800; margin-bottom:10px;">Açık Uçlu Yazılı Sorusu ${currentQuizIndex + 1} / ${currentSubject.quiz.length}</p>
        <div class="quiz-question">${qObj.q.replace(/\n/g, "<br>")}</div>
        <textarea id="user-written-answer" class="open-answer-input" placeholder="Cevabını buraya yaz (işlemleri veya açıklamayı adım adım yaz)..."></textarea>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button class="action-btn success-btn" onclick="checkOpenAnswer()">✅ Cevabı Kontrol Et & Çözümü Gör</button>
            <button class="action-btn" onclick="nextQuestion()">Sonraki Soru ➡</button>
        </div>
        <div id="quiz-feedback"></div>
    `;
}

function checkOpenAnswer() {
    const userText = document.getElementById("user-written-answer").value.trim();
    const qObj = currentSubject.quiz[currentQuizIndex];
    const feedback = document.getElementById("quiz-feedback");

    if (!userText) {
        feedback.innerHTML = `<p style="color:#dc2626; font-weight:800; margin-top:12px;">⚠️ Lütfen önce kutucuğa kendi cevabını yaz, sonra çözümü kontrol et!</p>`;
        return;
    }

    xp += 30;
    solvedCount += 1;
    document.getElementById("xp-score").textContent = xp;
    document.getElementById("solved-count").textContent = solvedCount;

    feedback.innerHTML = `
        <div class="solution-panel">
            <h4 style="margin-bottom:8px;">🎯 Örnek Tam Puanlık Yazılı Cevabı (+30 XP):</h4>
            <p>${qObj.sampleAnswer.replace(/\n/g, "<br>")}</p>
            <hr style="margin:12px 0; border:0; border-top:1px solid #a7f3d0;">
            <p style="font-size:0.95rem;"><strong>Senin Cevabın:</strong> ${userText}</p>
        </div>
    `;
}

function nextQuestion() {
    currentQuizIndex = (currentQuizIndex + 1) % currentSubject.quiz.length;
    renderQuiz();
}

/* Gerçek Google Gemini API Bağlantısı */
function toggleChat() {
    document.getElementById("ai-drawer").classList.toggle("hidden");
    checkSavedApiKey();
}
function toggleMaximizeChat() {
    document.getElementById("ai-drawer").classList.toggle("maximized");
}

function toggleApiBox() {
    document.getElementById("api-key-panel").classList.toggle("hidden");
}

function checkSavedApiKey() {
    const savedKey = localStorage.getItem("omer_gemini_api_key");
    if (savedKey) {
        document.getElementById("gemini-api-input").value = savedKey;
        document.getElementById("api-key-panel").classList.add("hidden");
    } else {
        document.getElementById("api-key-panel").classList.remove("hidden");
    }
}

function saveApiKey() {
    const key = document.getElementById("gemini-api-input").value.trim();
    if (!key) {
        alert("Lütfen geçerli bir Google AI Studio API anahtarı yapıştır!");
        return;
    }
    localStorage.setItem("omer_gemini_api_key", key);
    document.getElementById("api-key-panel").classList.add("hidden");
    const messages = document.getElementById("chat-messages");
    messages.innerHTML += `<div class="bot-msg">✅ API anahtarın tarayıcı hafızasına kalıcı olarak kaydedildi! Artık bana istediğini sorabilirsin.</div>`;
}

function askQuick(text) {
    document.getElementById("chat-input").value = text;
    sendChat();
}

/* Canlı Siteyi Gören ve Değiştirebilen Gelişmiş Gemini AI Motoru */
let chatHistory = [];

function getLiveSiteContext() {
    const activeTab = document.querySelector(".tab-btn.active")?.textContent || "Ana Ekran";
    const subjectName = currentSubject ? currentSubject.name : "Ana Ekran (Ders Seçilmedi)";
    let currentScreenContent = "";

    if (!currentSubject) {
        currentScreenContent = "Kullanıcı şu an ana ekranda sınav takvimini ve 10 derslik listeyi görüyor.";
    } else if (activeTab.includes("Konu")) {
        currentScreenContent = `Kullanıcı şu an ${subjectName} dersinin Konu Anlatımı sekmesinde.`;
    } else if (activeTab.includes("Yazılı")) {
        const qObj = currentSubject.quiz[currentQuizIndex];
        const userAns = document.getElementById("user-written-answer")?.value || "(Henüz cevap yazmadı)";
        currentScreenContent = `Kullanıcı şu an ${subjectName} dersinin Yazılı Testi sekmesinde.\nEkrandaki Soru: ${qObj.q}\nKullanıcının kutuya yazdığı cevap: ${userAns}`;
    } else {
        const card = currentSubject.cards[currentCardIndex];
        currentScreenContent = `Kullanıcı şu an ${subjectName} dersinin Kavram Kartları sekmesinde. Ekrandaki kart: ${card.q}`;
    }

    return `CANLI SİTE DURUMU:
- Aktif Sayfa/Ders: ${subjectName}
- Açık Sekme: ${activeTab}
- Kullanıcının Puanı: ${xp} XP | Çözdüğü Soru: ${solvedCount}
- Ekrandaki İçerik: ${currentScreenContent}`;
}
function executeSiteCommand(cmdObj) {
    if (cmdObj.action === "change_theme") {
        const themes = {
            gece: "radial-gradient(circle at top right, #312e81, #0f172a)",
            uzay: "radial-gradient(circle at center, #1e1b4b, #020617)",
            orman: "linear-gradient(135deg, #064e3b 0%, #0f172a 100%)",
            ates: "linear-gradient(135deg, #7f1d1d 0%, #1e1b4b 100%)",
            altin: "linear-gradient(135deg, #78350f 0%, #0f172a 100%)"
        };
        document.body.style.backgroundImage = themes[cmdObj.theme] || themes.gece;
        if (cmdObj.accentColor) {
            document.documentElement.style.setProperty("--primary", cmdObj.accentColor);
        }
    } else if (cmdObj.action === "change_title") {
        const mainH1 = document.querySelector(".logo-area h1");
        if (mainH1) mainH1.textContent = cmdObj.newTitle;
    } else if (cmdObj.action === "show_banner") {
        let banner = document.getElementById("ai-custom-banner");
        if (!banner) {
            banner = document.createElement("div");
            banner.id = "ai-custom-banner";
            banner.style.cssText = "background: linear-gradient(90deg, #f59e0b, #ef4444); color: white; padding: 15px 20px; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 1.3rem; font-weight: bold; box-shadow: 0 4px 15px rgba(0,0,0,0.4);";
            document.body.insertBefore(banner, document.querySelector(".container"));
        }
        banner.textContent = "✨ " + cmdObj.text;
    } else if (cmdObj.action === "replace_question") {
        const targetSub = currentSubject || subjectsData.find(s => s.id === cmdObj.subjectId) || subjectsData[0];
        targetSub.quiz[currentQuizIndex] = {
            q: cmdObj.question,
            sampleAnswer: cmdObj.answer
        };
        if (!currentSubject) openSubject(targetSub.id);
        switchMode("quiz");
        renderQuiz();
    } else if (cmdObj.action === "add_question") {
        const targetSub = subjectsData.find(s => s.id === cmdObj.subjectId) || currentSubject || subjectsData[0];
        targetSub.quiz.push({
            q: cmdObj.question,
            sampleAnswer: cmdObj.answer
        });
        openSubject(targetSub.id);
        switchMode("quiz");
        currentQuizIndex = targetSub.quiz.length - 1;
        renderQuiz();
    } else if (cmdObj.action === "open_subject") {
        const targetSub = subjectsData.find(s => s.id === cmdObj.subjectId);
        if (targetSub) {
            openSubject(targetSub.id);
            if (cmdObj.tab) switchMode(cmdObj.tab);
        }
    }
}

async function sendChat() {
    const input = document.getElementById("chat-input");
    const sendBtn = document.getElementById("send-chat-btn");
    const text = input.value.trim();
    if (!text) return;

    const apiKey = localStorage.getItem("omer_gemini_api_key");
    if (!apiKey) {
        document.getElementById("api-key-panel").classList.remove("hidden");
        alert("Önce yukarıdaki kutucuğa Google AI Studio API anahtarını yapıştırıp Kaydet'e basmalısın!");
        return;
    }

    const messages = document.getElementById("chat-messages");
    messages.innerHTML += `<div class="user-msg">${text}</div>`;
    input.value = "";
    sendBtn.disabled = true;

    const loadingId = "loading-" + Date.now();
    messages.innerHTML += `<div class="bot-msg" id="${loadingId}">⏳ İşlemi yapıyorum...</div>`;
    messages.scrollTop = messages.scrollHeight;

    const nextExam = getNextExam();
    const liveContext = getLiveSiteContext();

    const systemPrompt = `Sen Ömer Furkan Ayata'nın (Sakarya Altın Küre Teknokent Okulları 9-C) yapay zeka ders koçu ve bu web sitesinin canlı yöneticisisin.
En yakın sınav: ${nextExam.name} (${nextExam.examLabel}).
${liveContext}

SİTEYİ CANLI DEĞİŞTİRME KOMUTLARI:
Kullanıcı siteyi değiştirmek isterse önce KISA ve NET cevabını yaz (maksimum 2-3 cümle), ardından cevabının EN SONUNA tek satırda [CMD:{...}] ekle:

1. Ekrandaki Mevcut Soruyu Değiştirme ("önümdeki soruyu değiştir", "bu soruyu yenile" denirse):
[CMD:{"action":"replace_question","question":"Yeni soru metni","answer":"Adım adım çözüm"}]

2. Derse Yeni Soru Ekleme ("yeni soru ekle" denirse, subjectId: fizik, elektrik, biyoloji, tarih, matematik, kimya, cografya, din, edebiyat, ingilizce):
[CMD:{"action":"add_question","subjectId":"fizik","question":"Soru metni","answer":"Çözüm metni"}]

3. Arka Plan / Tema Değiştirme (theme: gece, uzay, orman, ates, altin):
[CMD:{"action":"change_theme","theme":"ates","accentColor":"#ef4444"}]

4. Ekrana Büyük Afiş Koyma:
[CMD:{"action":"show_banner","text":"Afiş yazısı"}]

5. Site Başlığını Değiştirme:
[CMD:{"action":"change_title","newTitle":"Yeni Başlık"}]

6. Ders/Sekme Açma (tab: notes, quiz, flashcard):
[CMD:{"action":"open_subject","subjectId":"fizik","tab":"quiz"}]

KURALLAR:
- Cevabını kısa tut ki cümle asla yarıda kesilmesin.
- [CMD:{...}] etiketini kesinlikle tek satır yaz ve satır atlama.
- Soru sorarken ASLA şık (A,B,C,D) kullanma; hep klasik açık uçlu sor.`;

    chatHistory.push({ role: "user", parts: [{ text: text }] });

    try {
        const host = ["generativelanguage", "googleapis", "com"].join(".");
        const path = "/v1beta/models/gemini-3.5-flash-lite:generateContent?key=";
        const apiUrl = "https://" + host + path + encodeURIComponent(apiKey);

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: chatHistory,
                generationConfig: {
                    maxOutputTokens: 2048,
                    temperature: 0.6
                }
            })
        });

        const data = await response.json();
        const loadingEl = document.getElementById(loadingId);

        if (data.error) {
            loadingEl.innerHTML = `⚠️ API Hatası: ${data.error.message}`;
        } else {
            let rawReply = data.candidates[0].content.parts[0].text;
            chatHistory.push({ role: "model", parts: [{ text: rawReply }] });

            // Çok satırlı veya tek satırlı [CMD:{...}] komutunu yakala
            const cmdMatch = rawReply.match(/\[CMD:\s*(\{[\s\S]*?\})\s*\]/);
            if (cmdMatch) {
                try {
                    const cleanJson = cmdMatch[1].replace(/\n/g, " ");
                    const cmd = JSON.parse(cleanJson);
                    executeSiteCommand(cmd);
                } catch (e) {}
            }

            // Ekranda yarım veya tam hiçbir [CMD... kalıntısı görünmesin
            let displayReply = rawReply.replace(/\[CMD:[\s\S]*$/g, "").trim();
            displayReply = displayReply.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
            loadingEl.innerHTML = displayReply || "✅ İsteğin uygulandı!";
        }
    } catch (err) {
        document.getElementById(loadingId).innerHTML = `⚠️ Hata detayı: ${err.message}`;
    }

    sendBtn.disabled = false;
    messages.scrollTop = messages.scrollHeight;
}



init();


init();


