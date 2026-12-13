/*
  HAFTALIK PERAKENDE GÜNDEMİ — HABER DOSYASI
  Her hafta sadece bu dosya değişir. Her sayı Pazartesi–Pazar haftasını kapsar, o haftanın
  pazar günü yayımlanır ve pazartesi üst yönetimle paylaşılır.

  İÇERİK İLKELERİ
  - Sadece o haftanın haberleri (Pazartesi–Pazar).
  - Haftanın en iyi 5–6 haberi önem sırasıyla dizilir; başlıklar en fazla 8–10 kelime; Türkiye ve dünya arasında yaklaşık denge gözetilir (katı kota yok).
  - Güçlü bir haber varsa "İşgücü ve Mağaza" ve "İç Giyim, Çorap ve Mayo" haberlerine öncelik verilir;
    güçlü haber yoksa zorla eklenmez.
  - Her haberin "onemi" (Neden önemli?) satırı, Türkiye'deki moda perakendesi açısından yazılır.
    Bu satır yorumdur; sitede haber metninden ayrı ve etiketli gösterilir. Şirkete özel bilgi yazılmaz
    (site herkese açıktır).

  ARŞİV NASIL ÇALIŞIR?
  - Tüm sayılar aşağıdaki "sayilar" listesinde durur. Yeni sayıyı listenin EN ÜSTÜNE ekle,
    eski sayıları SİLME. Site açılınca en üstteki (en yeni) sayıyı gösterir.
  - Eski sayılar sayfanın altındaki "Arşiv" bölümünde listelenir; arama ve konu filtresi tüm
    sayılarda çalışır. Her sayının kendi adresi vardır: …/#sayi-1, …/#sayi-2
  - "siradaki": henüz yayımlanmamış sayının bilgisi; arşivde "Hazırlanıyor" olarak görünür.

  Bir sayının bölümleri (bu sırayla görünür):
    birDakika    Bu hafta 1 dakikada: en önemli 3 gelişme + "anlam" satırı; ref = açılacak haber
    ana          Haftanın ana gelişmesi: tek konu, büyük görsel                       (HABER)
    haberler     Haftalık gündem: haftanın en iyi 5–6 gelişmesi, önem sırasıyla;
                 gundemNotu = başlık altındaki kısa not (örnek "3 Türkiye, 2 dünya")   (HABER)
                 kisa: sektörel gözlemdeki düğmede görünen kısa ad
    takipte      Takipte: önceki sayılardaki bir konuda bu hafta gerçekten yeni bir gelişme varsa (en fazla 3).
                 { baslik, kategori, tarih, onceki: { no: 1, id: "h1" }, simdi: "bu haftaki gelişme",
                   kaynaklar: [...], en: {...} }. "Ne yazmıştık" satırı önceki haberin başlığından otomatik gelir.
                 Yeni gelişme yoksa bu bölüm hiç yazılmaz ve sitede görünmez.
    sinyal       Sektörel gözlem: haberlerin birlikte gösterdiği eğilim              (YORUM)
                 dayanak: dayandığı haberlerin id'leri ("ana" ve "veri" de olabilir)
    veri         Sayılarla gündem: tek önemli veri; olcek = çubukların tam boyu (%),
                 vurgu: true = öne çıkan çubuk, eksi değerler de gösterilebilir      (VERİ)
    etkinlikler  Yaklaşan etkinlikler ve önemli tarihler                            (TAKVİM)

  Konu anahtarları: "tr" Türkiye Pazarı ve Tüketici · "moda" Küresel Moda Perakendesi
                    "tek" Perakendede AI ve Teknoloji · "eticaret" E-ticaret ve Tüketici Trendleri
                    "isgucu" İşgücü ve Mağaza · "icgiyim" İç Giyim, Çorap ve Mayo
  Kaynak tipi (tip): "resmi" = şirketin / kurumun kendi duyurusu, "ikinci" = bağımsız haber kaynağı
  Tarihler (baslangic, bitis): YIL-AY-GÜN biçiminde; tarihi geçen etkinlik kendiliğinden gizlenir.
  Kesin tarihi açıklanmamış etkinlik: tahmini: true ve tahminiMetin ("Aralık'ın ilk haftası (tahmini)") yazılır;
  sitede geri sayım yerine "Tahmini tarih" etiketi çıkar, takvime ekleme düğmesi gösterilmez.
  kapak.gorsel: Görsel dosyasının adı; dosyayı index.html ile aynı yere yükle (her sayıya ayrı ad).

  yeni: İki sayı arasında çıkan gerçekten büyük bir gelişme için ("Yeni" şeridi). Boşsa görünmez.
*/
/*
  İKİ DİL (TÜRKÇE / ENGLISH)
  - Sitede sağ üstte TR / EN düğmesi var. İngilizce bağlantı: adresin sonuna ?lang=en eklenir.
  - Her nesnenin Türkçe alanları olduğu gibi kalır; İngilizcesi aynı nesnenin içindeki "en" alanına yazılır.
    Örnek: { baslik: "Türkçe başlık", ozet: "...", en: { baslik: "English headline", ozet: "..." } }
  - "en" içinde olmayan alan için Türkçesi gösterilir. Rakamlar ve bağlantılar iki dilde aynıdır.
  - Tarih alanlarında (tarih, donem, yayin, sonraki) "en" yoksa ay ve gün adları otomatik çevrilir.
*/
window.BULTEN = {
  ad: "Haftalık Perakende Gündemi",
  aciklama: "Türkiye ve dünya perakendesinde bu haftanın öne çıkan gelişmeleri.",
  kisaAd: "Perakende Gündemi",
  altBaslik: "Haftalık Perakende Gelişmeleri",
  hazirlayan: "Serkan Can Duman",
  kategoriler: {
    tr: { ad: "Türkiye Pazarı ve Tüketici", ikon: "store", renk: "turuncu", en: { ad: "Türkiye Market & Consumer" } },
    moda: { ad: "Küresel Moda Perakendesi", ikon: "hanger", renk: "pembe", en: { ad: "Global Fashion Retail" } },
    tek: { ad: "Perakendede AI ve Teknoloji", ikon: "ai-net", renk: "mor", en: { ad: "AI & Technology in Retail" } },
    eticaret: { ad: "E-ticaret ve Tüketici Trendleri", ikon: "cart", renk: "mavi", en: { ad: "E-commerce & Consumer Trends" } },
    isgucu: { ad: "İşgücü ve Mağaza", ikon: "people", renk: "yesil", en: { ad: "Workforce & Stores" } },
    icgiyim: { ad: "İç Giyim, Çorap ve Mayo", ikon: "sock", renk: "erik", en: { ad: "Intimates, Hosiery & Swimwear" } }
  },
  yeni: [],
  siradaki: {
    no: 10,
    donem: "14–20 Aralık 2026",
    yayin: "20 Aralık Pazar",
    en: { donem: "14–20 December 2026", yayin: "Sunday, 20 December" }
  },
  sayilar: [
    {
      no: 9,
      donem: "7–13 Aralık 2026",
      yayin: "13 Aralık 2026",
      sonraki: "20 Aralık Pazar",
      okuma: 6,
      gundemNotu: "2 Türkiye, 1 dünya",
      birDakika: [
        {
          baslik: "Mavi, \"zayıflayan talep\" gerekçesiyle 2026 FAVÖK marjı hedefini %17 ±0,5'e indirdi; dokuz aylık gelir reel olarak %2,7 azaldı.",
          anlam: "Borsada işlem gören büyük bir moda perakendecisi, tüketici harcamalarındaki baskının üçüncü çeyrekte belirginleştiğini söylüyor. Şirket Türkiye'deki net yeni mağaza hedefini de 15'ten 12'ye çekti.",
          ref: "ana",
          en: {
            baslik: "Mavi cut its 2026 EBITDA margin target to 17% ±0.5, citing \"weakening demand\"; nine-month revenue fell 2.7% in real terms.",
            anlam: "A large listed fashion retailer says the pressure on consumer spending became more pronounced in the third quarter. The company also cut its target for net new stores in Türkiye from 15 to 12."
          }
        },
        {
          baslik: "Ekim'de tekstil, giyim ve ayakkabı satış hacmi yıllık %4,1 arttı; toplam perakendede artış %5,6 oldu.",
          anlam: "Giyimde satılan miktarın artışı genel perakendenin gerisinde kaldı ve Eylül için ilk açıklanan %7,8'in yaklaşık yarısına indi. Posta veya internet yoluyla satış yapan işletmelerin satış hacmi ise %19,6 arttı.",
          ref: "veri",
          en: {
            baslik: "Sales volume of textiles, clothing and footwear rose 4.1% year on year in October; total retail grew 5.6%.",
            anlam: "Growth in the quantity of clothing sold lagged overall retail and fell to about half of the 7.8% initially reported for September. Sales volume at businesses selling by mail order or internet rose 19.6%."
          }
        },
        {
          baslik: "2027 asgari ücreti için komisyon 9 Aralık'ta TÜRK-İŞ olmadan toplandı; ikinci toplantı 15 Aralık'ta.",
          anlam: "İşçi tarafı geçen yıl olduğu gibi masada değil; Cumhuriyet'in haberine göre komisyonun çalışmalarını 31 Aralık'a kadar tamamlaması öngörülüyor. 2027 ücret bütçesinin ana girdisi Aralık'ın ikinci yarısında netleşecek.",
          en: {
            baslik: "The commission for the 2027 minimum wage met on 9 December without TÜRK-İŞ; the second meeting is on 15 December.",
            anlam: "As last year, the workers' side is not at the table; according to a Cumhuriyet report, the commission is expected to complete its work by 31 December. The main input into the 2027 wage budget will become clear in the second half of December."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Mavi",
        kategori: "tr",
        tarih: "9 Aralık",
        tur: "Şirket sonuçları",
        okumaSuresi: 2,
        baslik: "Mavi, talebin zayıfladığını belirterek 2026 hedeflerini düşürdü",
        ozet: "Borsa İstanbul'da işlem gören Mavi, 9 Aralık'ta KAP'ta açıkladığı 1 Şubat–31 Ekim 2026 dönemi sonuçlarıyla birlikte yıl sonu beklentilerini aşağı yönlü güncelledi. Şirketin açıklamasına göre \"zayıflayan talep koşulları paralelinde\" FAVÖK marjı hedefi %18 ±0,5'ten %17 ±0,5'e indirildi; şirket yıl genelinde konsolide gelirin düşük tek haneli oranda daralmasını bekliyor. Enflasyon muhasebesine göre düzenlenen rakamlarda dokuz aylık gelir yıllık %2,7 azalarak 42 milyar 406 milyon TL oldu.",
        ek: "Üçüncü çeyrekte (Ağustos–Ekim) gelir 15 milyar 773 milyon TL'den 14 milyar 924 milyon TL'ye geriledi. Şirkete göre dokuz aylık brüt kâr marjı 130 baz puan artarak %52,9'a yükseldi; Endeks24'ün aktardığı finansal tablolara göre ise satış, pazarlama ve dağıtım giderleri %8,8 arttı ve FAVÖK marjı %19,7'den %18,1'e indi. CEO Cüneyt Yavuz, üçüncü çeyrekte zorlaşan ekonomik koşulların ve alım gücü üzerindeki süregelen baskının Türkiye'de tüketicilerin harcama kararlarına daha belirgin biçimde yansıdığını söyledi. Şirket, Türkiye'deki net yeni mağaza açılışı hedefini 15'ten 12'ye indirdi; 15 mağazada metrekare genişlemesi, 30 mağazada yenileme ve Kuzey Amerika'da 6 yeni mağaza planı sürüyor.",
        onemi: "Türkiye'de geniş kitleye hitap eden büyük bir moda perakendecisi, talepteki zayıflığın üçüncü çeyrekte belirginleştiğini açıkça söylüyor; bu, sektörün yıl sonu görünümüne dair somut bir veri noktası. Mavi örneğinde satışlar gerilerken brüt marj iyileşti, ancak giderlerin satıştan hızlı artması FAVÖK marjını aşağı çekti. Dokuz aylık FAVÖK marjı %18,1 iken yıllık hedefin %17 ±0,5'e çekilmesi, şirketin yılın son çeyreğinde marjın bu düzeyin altında kalmasını beklediği anlamına geliyor.",
        bolumler: [
          {
            baslik: "Güncellenen 2026 beklentileri",
            maddeler: [
              "Konsolide gelir: düşük tek haneli daralma (önceki: yatay ile düşük tek haneli daralma arası).",
              "FAVÖK marjı: %17 ±0,5 (önceki: %18 ±0,5); dokuz aylık gerçekleşme %18,1.",
              "Türkiye'de net yeni mağaza: 12 (önceki: 15); 15 mağazada genişleme ve 30 mağazada yenileme hedefi korundu."
            ]
          },
          {
            baslik: "Dokuz ayın diğer rakamları",
            maddeler: [
              "Gelirin %69'u perakende, %22'si toptan, %9'u e-ticaretten geldi; net kâr 1 milyar 489 milyon TL (geçen yıl 2 milyar 682 milyon TL)."
            ]
          }
        ],
        not: "FAVÖK: Faiz, amortisman ve vergi öncesi kâr; şirketin esas faaliyetlerinden elde ettiği kârın göstergesi. FAVÖK marjı: FAVÖK'ün gelire oranı. Enflasyon muhasebesi: Geçen yılın rakamlarının bugünkü satın alma gücüne çevrilerek karşılaştırılması; bu nedenle değişimler reel (enflasyondan arındırılmış) değişimi gösterir. Baz puan: Yüzde puanın yüzde biri; 130 baz puan 1,3 puana eşittir. KAP: Kamuyu Aydınlatma Platformu; borsa şirketlerinin resmî açıklamalarını yaptığı sistem.",
        kapak: {
          gorsel: "kapak-sayi9.jpg",
          gorselAciklama: "Solda üzerinde pembe bir elbise, nane yeşili bir tişört ve lavanta bir kazak asılı bir giysi askılığı; ortada önünde pembe bir daire bulunan yarı saydam mor bir alışveriş çantası; sağda soldan sağa kısalan lavanta, nane yeşili ve pembe üç sütun ile üzerlerinden aşağı doğru kıvrılan sarı bir ok",
          en: { gorselAciklama: "On the left, a clothes rack with a pink dress, a mint-green T-shirt and a lavender sweater; in the centre, a translucent purple shopping bag with a pink circle on the front; on the right, three lavender, mint-green and pink columns getting shorter from left to right, with a yellow arrow curving downwards above them" }
        },
        kaynaklar: [
          {
            ad: "KAP · Mavi dokuz aylık sonuçlar yatırımcı raporu bildirimi",
            url: "https://kap.org.tr/tr/api/BildirimPdf/1709505",
            tip: "resmi",
            en: { ad: "KAP · Mavi nine-month results investor report filing" }
          },
          {
            ad: "Endeks24 · Mavi'nin 9 aylık net kârı 2,68 milyar liradan 1,49 milyar liraya indi",
            url: "https://www.endeks24.com/mavi-nin-9-aylik-net-kari-2-68-milyar-liradan-1-49-milyar-liraya-indi",
            tip: "ikinci",
            en: { ad: "Endeks24 · Mavi's nine-month net profit fell from ₺2.68 billion to ₺1.49 billion" }
          },
          {
            ad: "Fortune Türkiye · Mavi dokuz aylık finansal sonuçlarını açıkladı",
            url: "https://www.fortuneturkey.com/mavi-dokuz-aylik-finansal-sonuclarini-acikladi",
            tip: "ikinci",
            en: { ad: "Fortune Türkiye · Mavi announces nine-month financial results" }
          },
          {
            ad: "Ekonomist · Mavi 2026 yılı ilk dokuz aylık finansal sonuçlarını açıkladı",
            url: "https://www.ekonomist.com.tr/borsa/mavi-2026-yili-ilk-dokuz-aylik-finansal-sonuclarini-acikladi-81797",
            tip: "ikinci",
            en: { ad: "Ekonomist · Mavi announces its first nine-month financial results for 2026" }
          },
          {
            ad: "Habertürk · Mavi'den 1,5 milyar TL net kâr",
            url: "https://www.haberturk.com/ekonomi/mavi-den-1-5-milyar-tl-net-kar-3933863",
            tip: "ikinci",
            en: { ad: "Habertürk · Mavi posts ₺1.5 billion net profit" }
          }
        ],
        en: {
          kisa: "Mavi",
          tarih: "9 Dec",
          tur: "Company results",
          baslik: "Mavi cuts 2026 targets, saying demand has weakened",
          ozet: "Mavi, listed on Borsa Istanbul, revised its year-end guidance downwards together with its results for 1 February–31 October 2026, published on KAP on 9 December. According to the company, the EBITDA margin target was cut from 18% ±0.5 to 17% ±0.5 \"in line with weakening demand conditions\"; the company expects consolidated revenue to contract at a low single-digit rate for the year. In figures prepared under inflation accounting, nine-month revenue fell 2.7% year on year to ₺42,406 million.",
          ek: "In the third quarter (August–October), revenue fell from ₺15,773 million to ₺14,924 million. According to the company, the nine-month gross margin rose 130 basis points to 52.9%; according to the financial statements reported by Endeks24, selling, marketing and distribution expenses rose 8.8% and the EBITDA margin fell from 19.7% to 18.1%. CEO Cüneyt Yavuz said tougher economic conditions and the ongoing pressure on purchasing power in the third quarter were reflected more clearly in consumers' spending decisions in Türkiye. The company cut its target for net new store openings in Türkiye from 15 to 12; plans for floor-space expansion at 15 stores, refurbishment of 30 stores and 6 new stores in North America remain in place.",
          onemi: "A large fashion retailer serving the mass market in Türkiye is saying openly that demand weakness became more pronounced in the third quarter; this is a concrete data point on the sector's year-end outlook. In Mavi's case, gross margin improved while sales fell, but expenses growing faster than sales pulled the EBITDA margin down. With the nine-month EBITDA margin at 18.1%, cutting the full-year target to 17% ±0.5 means the company expects the margin to fall below that level in the final quarter of the year.",
          bolumler: [
            {
              baslik: "Updated 2026 guidance",
              maddeler: [
                "Consolidated revenue: low single-digit contraction (previously: between flat and a low single-digit contraction).",
                "EBITDA margin: 17% ±0.5 (previously: 18% ±0.5); nine-month outturn 18.1%.",
                "Net new stores in Türkiye: 12 (previously: 15); targets for expansion at 15 stores and refurbishment of 30 stores were kept."
              ]
            },
            {
              baslik: "Other nine-month figures",
              maddeler: [
                "69% of revenue came from retail, 22% from wholesale and 9% from e-commerce; net profit was ₺1,489 million (₺2,682 million last year)."
              ]
            }
          ],
          not: "EBITDA: earnings before interest, tax, depreciation and amortisation; an indicator of profit from a company's core operations. EBITDA margin: EBITDA as a share of revenue. Inflation accounting: comparing last year's figures after restating them in today's purchasing power; changes therefore show real (inflation-adjusted) change. Basis point: one hundredth of a percentage point; 130 basis points equal 1.3 points. KAP: the Public Disclosure Platform, the system through which listed companies make official announcements."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "TGSD istihdam",
          kategori: "isgucu",
          tarih: "9–10 Aralık",
          tur: "Sektör raporu",
          baslik: "TGSD: Tekstil ve hazır giyimde istihdam 2022'den beri 382 bin azaldı",
          ozet: "Türkiye Giyim Sanayicileri Derneği'nin (TGSD) 9–10 Aralık'ta basına yansıyan sektörel durum raporuna göre tekstil ve hazır giyimde kayıtlı çalışan sayısı Aralık 2022'deki yaklaşık 1 milyon 222 binden Eylül 2026'da 840 bin 690'a indi; kayıp yaklaşık 382 bin kişi. Aynı dönemde iki sektördeki kayıtlı işyeri sayısı 64 bin 50'den 53 bin 34'e geriledi (%17,2 azalış).",
          ek: "Dünya'nın aktardığına göre dernek, 2027'de mevcut politikalar sürerse yaklaşık 36 bin, pazar daralması da sürerse 68 bin ek istihdam kaybı öngörüyor. TGSD Müşterek Başkanı Ümit Özüren'e göre 100 birimlik faaliyet kârının hazır giyimde 83'ü, tekstilde 130'u finansman giderlerine gidiyor. Dernek, kısa çalışma ödeneğinin 2027'de yeniden uygulanmasını ve çalışan başına istihdam desteği istedi.",
          onemi: "Rakamlar mağaza çalışanlarını değil üretim tarafındaki kayıtlı istihdamı kapsıyor ve bir sektör derneğinin raporuna dayanıyor. Tedarik tarafındaki küçülme, yerli üreticilerle çalışan perakendeciler açısından kapasite ve tedarik sürekliliği sorusunu gündeme getiriyor. TGSD raporlarına ve dernek yöneticilerinin açıklamalarına göre ise bilançoları asıl zorlayan kalem finansman gideri.",
          not: "TGSD: Türkiye Giyim Sanayicileri Derneği. Kayıtlı istihdam: Sosyal güvenlik sistemine kayıtlı çalışan sayısı. Kısa çalışma ödeneği: İşyerinde çalışma süresinin geçici olarak azaltıldığı dönemlerde çalışanlara İşsizlik Sigortası Fonu'ndan yapılan ödeme. Finansman gideri: Kredi faizi gibi borçlanma maliyetleri.",
          kaynaklar: [
            {
              ad: "Dünya · TGSD'den yeni politika çağrısı",
              url: "https://www.dunya.com/ekonomi/olcek-buyutelim-diyen-tgsdden-yeni-politika-cagrisi-devlet-akli-devreye-girsin-tesvikler-gozden-gecirilsin-haberi-850454",
              tip: "ikinci",
              en: { ad: "Dünya · New policy call from TGSD" }
            },
            {
              ad: "Aydınlık · Hazır giyimde 11 bin iş yeri kapandı, istihdam 382 bin düştü",
              url: "https://www.aydinlik.com.tr/haber/hazir-giyimde-tum-gostergeler-alarm-veriyor-11-bin-is-yeri-kapandi-istihdam-382-bin-dustu-602715",
              tip: "ikinci",
              en: { ad: "Aydınlık · 11,000 workplaces closed in clothing, employment down 382,000" }
            }
          ],
          en: {
            kisa: "TGSD employment",
            tarih: "9–10 Dec",
            tur: "Industry report",
            baslik: "TGSD: textile and clothing jobs down 382,000 since 2022",
            ozet: "According to the sectoral report of the Turkish Clothing Manufacturers' Association (TGSD), reported in the press on 9–10 December, the number of registered employees in textiles and clothing fell from about 1,222,000 in December 2022 to 840,690 in September 2026, a loss of about 382,000 people. Over the same period, the number of registered workplaces in the two sectors fell from 64,050 to 53,034 (a 17.2% decrease).",
            ek: "According to Dünya, the association expects about 36,000 further job losses in 2027 if current policies continue and 68,000 if the market also keeps shrinking. According to TGSD Co-Chair Ümit Özüren, of every 100 units of operating profit, 83 go to financing costs in clothing and 130 in textiles. The association called for the short-time work allowance to be reintroduced in 2027 and for employment support per employee.",
            onemi: "The figures cover registered employment in manufacturing, not store staff, and are based on an industry association's report. The contraction on the supply side raises questions of capacity and continuity of supply for retailers working with domestic manufacturers. According to TGSD reports and statements by the association's leaders, the item that strains balance sheets most is financing costs.",
            not: "TGSD: the Turkish Clothing Manufacturers' Association. Registered employment: the number of employees registered in the social security system. Short-time work allowance: a payment from the Unemployment Insurance Fund to employees during periods when working hours at a workplace are temporarily reduced. Financing costs: borrowing costs such as loan interest."
          }
        },
        {
          id: "h2",
          kisa: "Lululemon",
          kategori: "moda",
          tarih: "8 Aralık",
          tur: "Şirket sonuçları",
          baslik: "Lululemon ayakkabıdan çıkıyor, yıllık beklentisini düşürdü",
          ozet: "Kanada merkezli spor giyim markası Lululemon'un 8 Aralık'ta açıkladığı ve 1 Kasım'da sona eren çeyreğe ait sonuçlara göre gelir yıllık %9 azalarak 2,3 milyar dolara geriledi; benzer satışlar %13, Amerika bölgesinde %19 düştü, uluslararası pazarlarda yatay kaldı. Şirket ayakkabı kategorisinden çıkacağını ve bu ürünlerin satışını 2027'nin ilk yarısında sonlandıracağını açıkladı; yıllık gelirin %7–8 gerilemesini bekliyor.",
          ek: "Sonuçlar, Eylül'de göreve başlayan CEO Heidi O'Neill'in ilk sonuç açıklaması; Shop Eat Surf'ün aktardığına göre şirket 2027'yi bir \"sıfırlama yılı\" olarak görüyor ve Mart'ta önümüzdeki üç yıla ilişkin bir çerçeve paylaşacak. Nasdaq'ın aktardığına göre şirket yıllık beklentisini düşürdü; yönetim zayıflığı Amerika'da özellikle kadın taytlarındaki düşüşe ve Şükran Günü hafta sonunda ABD e-ticaretinde beklentinin altında kalan satışlara bağladı, ürün yeniliğindeki tutarsızlığı, fazla geniş ürün yelpazesini ve zayıflayan marka farklılaşmasını da sorunlar arasında saydı. Ayakkabıdan çıkış için dördüncü çeyrekte yaklaşık 30–35 milyon dolarlık stok karşılığı, varlık değer düşüklüğü ve kıdem tazminatı gideri bekleniyor. O'Neill, \"Daha güçlü ve daha rekabetçi bir lululemon inşa etmek için hızla hareket ediyoruz\" dedi.",
          onemi: "Lululemon örneğinde satış düşüşü markanın çekirdek ürünü olan kadın taytlarında yoğunlaştı; yeni CEO'nun ilk adımlarından biri ürün yelpazesini daraltmak oldu. Güçlü bir uluslararası spor giyim markasının ABD'deki talep kaybı, kategori rekabetinin hızla değişebildiğini gösteren bir örnek.",
          not: "Benzer satışlar: En az bir yıldır açık olan mağazalar ve online kanaldaki satışların yıllık değişimi. Değer düşüklüğü: Bir varlığın kayıtlı değerinin, beklenen getirisine göre aşağı çekilmesi.",
          kaynaklar: [
            {
              ad: "Lululemon (SEC) · 2026 üçüncü çeyrek sonuçları",
              url: "https://www.sec.gov/Archives/edgar/data/1397187/000139718726000149/lulu-20261101xex991.htm",
              tip: "resmi",
              en: { ad: "Lululemon (SEC) · Third quarter 2026 results" }
            },
            {
              ad: "Shop Eat Surf · Lululemon'un yeni CEO'su ilk sonuç toplantısında planını anlattı",
              url: "https://shop-eat-surf-outdoor.com/news/new-lululemon-ceo-heidi-oneill-lays-out-turnaround-plan-in-first-earnings-call/625384/",
              tip: "ikinci",
              en: { ad: "Shop Eat Surf · New Lululemon CEO Heidi O'Neill lays out turnaround plan in first earnings call" }
            },
            {
              ad: "Nasdaq · Lululemon yıllık beklentisini düşürdü",
              url: "https://www.nasdaq.com/articles/lululemon-beats-q3-earnings-estimates-cuts-outlook-soft-demand",
              tip: "ikinci",
              en: { ad: "Nasdaq · Lululemon beats Q3 estimates, cuts outlook on soft demand" }
            }
          ],
          en: {
            kisa: "Lululemon",
            tarih: "8 Dec",
            tur: "Company results",
            baslik: "Lululemon to exit footwear, cuts full-year outlook",
            ozet: "According to Canada-based sportswear brand Lululemon's results for the quarter ended 1 November, published on 8 December, revenue fell 9% year on year to $2.3 billion; comparable sales fell 13%, and 19% in the Americas, while they were flat in international markets. The company said it will exit the footwear category and stop selling these products in the first half of 2027; it expects full-year revenue to fall 7–8%.",
            ek: "These were the first results under CEO Heidi O'Neill, who took over in September; according to Shop Eat Surf, the company sees 2027 as a \"reset year\" and will share a framework for the next three years in March. According to Nasdaq, the company cut its full-year outlook; management attributed the weakness to a decline in the Americas, particularly in women's leggings, and to weaker-than-expected US e-commerce sales over the Thanksgiving weekend, and also cited inconsistent innovation, an overly broad assortment and weakening brand differentiation. Charges of about $30–35 million for inventory provisions, asset impairments and severance are expected in the fourth quarter for the footwear exit. O'Neill said: \"We are moving with urgency to build a stronger, more competitive lululemon.\"",
            onemi: "In Lululemon's case, the sales decline was concentrated in women's leggings, the brand's core product; one of the new CEO's first steps was to narrow the assortment. The loss of demand in the US for a strong international sportswear brand is an example of how quickly competition in a category can change.",
            not: "Comparable sales: the annual change in sales at stores open for at least a year and online. Impairment: writing down the recorded value of an asset in line with its expected return."
          }
        },
        {
          id: "h3",
          kisa: "Faiz kararı",
          kategori: "tr",
          tarih: "10 Aralık",
          tur: "Para politikası",
          baslik: "Merkez Bankası politika faizini %36'da sabit tuttu",
          ozet: "Türkiye Cumhuriyet Merkez Bankası (TCMB) Para Politikası Kurulu, yılın son toplantısında 10 Aralık'ta politika faizini %36'da sabit tuttu; gecelik borç verme faizi %39'da, gecelik borçlanma faizi %34,5'te bırakıldı. Kurul, Ekim toplantısında faizi %37'den %36'ya indirmişti.",
          ek: "Kurulun açıklamasında \"Aylık dalgalanmalara karşın, son dönem enflasyon gerçekleşmeleri ana eğilimdeki gerilemeyi teyit etmektedir\" denildi; süregelen jeopolitik gerilimlerin enflasyon görünümündeki yukarı yönlü riskleri canlı tuttuğu belirtildi. Kurul, adımların zamanlaması ve büyüklüğünün enflasyon görünümü odaklı, toplantı bazlı ve ihtiyatlı bir yaklaşımla belirleneceğini yineledi. 2027'nin ilk faiz kararı 21 Ocak'ta açıklanacak.",
          onemi: "Politika faizindeki duraklama, Kasım'da yeniden %30'u aşan yıllık enflasyonla (Sayı 8) birlikte okunuyor. Finansman maliyeti, stok ve yatırımlarını krediyle finanse eden perakendeciler ile taksitli alışveriş yapan tüketiciler açısından izlenen başlıklardan biri; aynı hafta TGSD raporunda da finansman giderinin üreticilerin faaliyet kârındaki payı öne çıktı.",
          not: "Politika faizi: Merkez Bankası'nın bir hafta vadeli fonlama faizi; kredi ve mevduat faizlerinin temel referansı. Para Politikası Kurulu (PPK): Faiz kararlarını veren kurul.",
          kaynaklar: [
            {
              ad: "Anadolu Ajansı · Merkez Bankası politika faizini değiştirmedi",
              url: "https://www.aa.com.tr/tr/ekonomi/merkez-bankasi-politika-faizini-degistirmedi/4154348",
              tip: "ikinci",
              en: { ad: "Anadolu Agency · Central Bank leaves policy rate unchanged" }
            },
            {
              ad: "Forbes Türkiye · Merkez Bankası yılın son toplantısında faizi %36'da sabit tuttu",
              url: "https://www.forbes.com.tr/ekonomi/merkez-bankasi-yilin-son-toplantisinda-politika-faizini-yuzde-36-da-sabit-tuttu",
              tip: "ikinci",
              en: { ad: "Forbes Türkiye · Central Bank holds rate at 36% at last meeting of the year" }
            },
            {
              ad: "Ekonomim · Merkez Bankası 2027 toplantı takvimini duyurdu",
              url: "https://www.ekonomim.com/ekonomi/merkez-bankasi-2027-toplanti-takvimini-duyurdu-piyasalarin-gozu-bu-tarihlerde-haberi-936722",
              tip: "ikinci",
              en: { ad: "Ekonomim · Central Bank announces 2027 meeting calendar" }
            }
          ],
          en: {
            kisa: "Rate decision",
            tarih: "10 Dec",
            tur: "Monetary policy",
            baslik: "Central Bank holds policy rate at 36%",
            ozet: "The Monetary Policy Committee of the Central Bank of the Republic of Türkiye (CBRT) held the policy rate at 36% at its last meeting of the year on 10 December; the overnight lending rate was kept at 39% and the overnight borrowing rate at 34.5%. The Committee had cut the rate from 37% to 36% at its October meeting.",
            ek: "The Committee's statement said: \"Despite monthly fluctuations, recent inflation outturns confirm the decline in the underlying trend\"; it noted that ongoing geopolitical tensions keep upside risks to the inflation outlook alive. The Committee repeated that the timing and size of steps will be set with an approach focused on the inflation outlook, decided meeting by meeting and with caution. The first rate decision of 2027 will be announced on 21 January.",
            onemi: "The pause in the policy rate is read together with annual inflation, which rose above 30% again in November (Issue 8). Financing costs are one of the issues watched by retailers that fund their inventory and investment with loans and by consumers who buy in instalments; in the same week, the TGSD report also highlighted the share of financing costs in manufacturers' operating profit.",
            not: "Policy rate: the Central Bank's one-week funding rate; the main reference for loan and deposit rates. Monetary Policy Committee (MPC): the committee that sets interest rates."
          }
        }
      ],
      takipte: [
        {
          baslik: "Asgari ücret komisyonu TÜRK-İŞ olmadan toplandı; ikinci toplantı 15 Aralık'ta",
          kategori: "isgucu",
          tarih: "9 Aralık",
          onceki: { no: 8, id: "ana" },
          simdi: "Asgari Ücret Tespit Komisyonu ilk toplantısını 9 Aralık'ta hükümet ve işveren (TİSK) temsilcileriyle yaptı; işçi tarafını temsil eden TÜRK-İŞ katılmadı. Bakanlık ikinci toplantının 15 Aralık'ta yapılacağını duyurdu; Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, 2026'da aylık 1.270 TL olarak uygulanan asgari ücret desteğini hatırlattı.",
          kaynaklar: [
            {
              ad: "Anadolu Ajansı · Asgari Ücret Tespit Komisyonu ikinci toplantısını 15 Aralık'ta yapacak",
              url: "https://www.aa.com.tr/tr/gundem/asgari-ucret-tespit-komisyonu-ikinci-toplantisini-15-aralikta-yapacak/4152874",
              tip: "ikinci",
              en: { ad: "Anadolu Agency · Minimum Wage Determination Commission to hold second meeting on 15 December" }
            },
            {
              ad: "Karar · Asgari ücret pazarlığında ikinci tur: Komisyon 15 Aralık'ta toplanacak",
              url: "https://www.karar.com/ekonomi-haberleri/asgari-ucret-pazarliginda-ikinci-tur-komisyon-15-aralikta-toplanacak-2089798",
              tip: "ikinci",
              en: { ad: "Karar · Second round of minimum wage talks: commission to meet on 15 December" }
            }
          ],
          en: {
            baslik: "Minimum wage commission met without TÜRK-İŞ; second meeting on 15 December",
            tarih: "9 Dec",
            simdi: "The Minimum Wage Determination Commission held its first meeting on 9 December with government and employer (TİSK) representatives; TÜRK-İŞ, which represents workers, did not attend. The Ministry announced that the second meeting will be held on 15 December; Minister of Labour and Social Security Vedat Işıkhan noted the minimum wage support applied at ₺1,270 a month in 2026."
          }
        }
      ],
      sinyal: {
        baslik: "Talepteki yavaşlama farklı kaynaklarda aynı yönde",
        metin: "Bu hafta talebe dair üç ayrı kaynak aynı yönü gösteriyor. Türkiye'de bir moda perakendecisi, tüketici harcamalarındaki baskının üçüncü çeyrekte belirginleştiğini kendi sonuçlarıyla açıkladı. TÜİK verisi de giyimde satılan miktarın artışının Ekim'de genel perakendenin gerisinde kaldığını gösterdi. Bir spor giyim markası da çekirdek ürünü olan kadın taytlarında ABD'de talep kaybı yaşadığını söyledi. İki şirket de bu hafta yıllık hedeflerini aşağı çekti.",
        dayanak: ["ana", "veri", "h2"],
        en: {
          baslik: "Slowing demand points the same way across sources",
          metin: "This week, three separate sources on demand point the same way. In Türkiye, a fashion retailer reported through its own results that pressure on consumer spending became more pronounced in the third quarter. TurkStat data also showed that growth in the quantity of clothing sold lagged overall retail in October. A sportswear brand also said it had lost demand in the US for women's leggings, its core product. Both companies cut their full-year targets this week."
        }
      },
      veri: {
        id: "veri",
        kisa: "Ekim perakende",
        kategori: "tr",
        tarih: "11 Aralık",
        tur: "Resmî veri",
        deger: "%4,1",
        baslik: "Giyimde satış hacmi artışı Ekim'de %4,1'e yavaşladı",
        metin: "TÜİK'in 11 Aralık'ta açıkladığı verilere göre perakende satış hacmi Ekim'de yıllık %5,6 arttı, Eylül'e göre %0,4 azaldı. Tekstil, giyim ve ayakkabı satış hacmindeki yıllık artış %4,1 ile Eylül için ilk açıklanan %7,8'in (Sayı 5) yaklaşık yarısına indi. Posta veya internet yoluyla satış yapan işletmelerin satış hacmi ise yıllık %19,6 arttı.",
        karsilastirma: [
          { etiket: "Posta veya internet yoluyla", deger: 19.6, en: { etiket: "Mail order or internet" } },
          { etiket: "Bilgisayar, kitap, iletişim", deger: 7.5, en: { etiket: "Computers, books, communication" } },
          { etiket: "Gıda dışı (yakıt hariç)", deger: 6.8, en: { etiket: "Non-food (excl. fuel)" } },
          { etiket: "Toplam perakende", deger: 5.6, en: { etiket: "Total retail" } },
          { etiket: "Gıda, içecek ve tütün", deger: 5.0, en: { etiket: "Food, beverages and tobacco" } },
          { etiket: "Tekstil, giyim ve ayakkabı", deger: 4.1, vurgu: true, en: { etiket: "Textiles, clothing and footwear" } }
        ],
        olcek: 20,
        orneklem: "Satış hacmi, yıllık değişim (%), Ekim 2026 · TÜİK, 11 Aralık 2026'da açıklandı",
        ozet: "Ekim verilerinden öne çıkanlar:",
        maddeler: [
          "Toplam perakende satış hacmindeki yıllık artış Eylül için ilk açıklanan %7,7'den %5,6'ya indi; Finans Hattı'na göre bu, Temmuz 2022'den bu yana en düşük yıllık artış.",
          "Tekstil, giyim ve ayakkabı satış hacmi Eylül'e göre %0,1 azaldı.",
          "Toplam ticaret satış hacmi yıllık %4,3 azaldı; düşüş toptan ticarette %7,6, motorlu taşıt ticaretinde %12,7 oldu.",
          "Kasım verisi 11 Ocak 2027'de açıklanacak."
        ],
        onemi: "Giyimde satılan miktarın artışı Ekim'de genel perakendenin gerisinde kaldı; aynı hafta Mavi de üçüncü çeyrekte tüketici harcamalarının daha belirgin biçimde baskı altında kaldığını açıkladı. Posta veya internet yoluyla satış yapan işletmelerin satış hacmindeki artışın toplam perakendenin üç katından fazla olması, satışın kanallar arasında nasıl dağıldığı sorusunu öne çıkarıyor.",
        not: "Satış hacmi: Fiyat değişimlerinin etkisi çıkarılarak hesaplanan, satılan miktardaki değişim. Posta veya internet yoluyla satış: Ürün grubuna göre değil satış kanalına göre ayrılan bir alt grup; esas olarak bu kanallarla satış yapan işletmeleri kapsar ve yalnızca giyimi göstermez. Yıllık değişim: Geçen yılın aynı ayına göre değişim. Aylık değişim: Bir önceki aya göre, mevsim ve takvim etkilerinden arındırılmış değişim.",
        kaynaklar: [
          {
            ad: "YatırımX · TÜİK Ekim 2026 ticaret satış hacmi ve perakende alt kalemleri",
            url: "https://www.yatirimx.com.tr/ekonomi/ticarette-dusus-suruyor-perakende-satislarda-dikkat-ceken-artis/29605",
            tip: "ikinci",
            en: { ad: "YatırımX · TurkStat October 2026 trade sales volume and retail sub-groups" }
          },
          {
            ad: "Endeks24 · Ekimde toplam ciro %29 arttı, ticaret satış hacmi %4,3 azaldı",
            url: "https://www.endeks24.com/ekimde-toplam-ciro-yuzde-29-artti-ticaret-satis-hacmi-yuzde-4-3-azaldi",
            tip: "ikinci",
            en: { ad: "Endeks24 · Total turnover up 29% in October, trade sales volume down 4.3%" }
          },
          {
            ad: "Finans Hattı · Perakende satışlar yıllık %5,6 arttı",
            url: "https://finanshatti.com/perakende-satislar-yillik-56-artti-temmuz-2022den-beri-en-dusuk-seviye/",
            tip: "ikinci",
            en: { ad: "Finans Hattı · Retail sales up 5.6% year on year" }
          }
        ],
        en: {
          kisa: "October retail",
          tarih: "11 Dec",
          tur: "Official data",
          deger: "4.1%",
          baslik: "Clothing sales volume growth slowed to 4.1% in October",
          metin: "According to data published by TurkStat on 11 December, retail sales volume rose 5.6% year on year in October and fell 0.4% from September. Annual growth in the sales volume of textiles, clothing and footwear was 4.1%, about half of the 7.8% initially reported for September (Issue 5). Sales volume at businesses selling by mail order or internet rose 19.6% year on year.",
          orneklem: "Sales volume, annual change (%), October 2026 · TurkStat, published 11 December 2026",
          ozet: "Highlights from the October data:",
          maddeler: [
            "Annual growth in total retail sales volume slowed from the 7.7% initially reported for September to 5.6%; according to Finans Hattı, this is the lowest annual increase since July 2022.",
            "Sales volume of textiles, clothing and footwear fell 0.1% from September.",
            "Total trade sales volume fell 4.3% year on year; the decline was 7.6% in wholesale trade and 12.7% in motor vehicle trade.",
            "November data will be published on 11 January 2027."
          ],
          onemi: "Growth in the quantity of clothing sold lagged overall retail in October; in the same week, Mavi also said consumer spending had come under more pronounced pressure in the third quarter. Growth in sales volume at businesses selling by mail order or internet of more than three times the total retail rate raises the question of how sales are being distributed across channels.",
          not: "Sales volume: the change in the quantity sold, calculated after removing the effect of price changes. Mail order or internet sales: a sub-group defined by sales channel rather than product group; it mainly covers businesses selling through these channels and does not show clothing alone. Annual change: change compared with the same month of the previous year. Monthly change: change from the previous month, adjusted for seasonal and calendar effects."
        }
      },
      etkinlikler: [
        {
          ad: "Asgari Ücret Tespit Komisyonu ikinci toplantısı",
          tur: "Toplantı",
          baslangic: "2026-12-15",
          bitis: "2026-12-15",
          yer: "Ankara",
          aciklama: "2027 asgari ücretini belirleyecek komisyon, Çalışma ve Sosyal Güvenlik Bakanlığı'nda ikinci kez toplanacak.",
          url: "https://www.aa.com.tr/tr/gundem/asgari-ucret-tespit-komisyonu-ikinci-toplantisini-15-aralikta-yapacak/4152874",
          en: {
            ad: "Second meeting of the Minimum Wage Determination Commission",
            tur: "Meeting",
            yer: "Ankara",
            aciklama: "The commission that will set the 2027 minimum wage will meet for the second time at the Ministry of Labour and Social Security."
          }
        },
        {
          ad: "2027 asgari ücret kararı",
          tur: "Karar günü",
          baslangic: "2026-12-31",
          bitis: "2026-12-31",
          yer: "Ankara",
          aciklama: "Cumhuriyet'in haberine göre komisyonun dört toplantı yapması ve çalışmalarını 31 Aralık'a kadar tamamlaması öngörülüyor; kesin karar tarihi açıklanmadı.",
          url: "https://www.cumhuriyet.com.tr/ekonomi/asgari-ucret-tespit-komisyonu-nda-kimler-var-asgari-ucret-tespit-komisyonu-ne-zaman-saat-kacta-toplanacak-2563321",
          en: {
            ad: "2027 minimum wage decision",
            tur: "Decision day",
            yer: "Ankara",
            aciklama: "According to a Cumhuriyet report, the commission is expected to hold four meetings and complete its work by 31 December; no exact decision date has been announced.",
            tahminiMetin: "By 31 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "31 Aralık'a kadar (tahmini)"
        },
        {
          ad: "Aralık ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2027-01-04",
          bitis: "2027-01-04",
          yer: "TÜİK",
          aciklama: "TÜİK, 2026'nın son enflasyon verisini açıklayacak. Tarih Endeks24'ün haberinden; TÜİK'in 2027 takviminden doğrulanamadı.",
          url: "https://www.endeks24.com/yillik-enflasyon-kasimda-yuzde-30-08-e-cikip-yeniden-yuzde-30-u-asti",
          en: {
            ad: "December inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish the last inflation data of 2026. The date is taken from an Endeks24 report; it could not be verified against TurkStat's 2027 calendar.",
            tahminiMetin: "4 January (estimated)"
          },
          tahmini: true,
          tahminiMetin: "4 Ocak (tahmini)"
        },
        {
          ad: "Kasım ayı perakende satışları",
          tur: "Veri günü",
          baslangic: "2027-01-11",
          bitis: "2027-01-11",
          yer: "TÜİK",
          aciklama: "TÜİK Kasım ayı ticaret satış hacmi verilerini açıklayacak; Efsane Cuma ve indirim dönemini kapsayan ayda giyim satışlarının yönü görülecek. Tarih Endeks24'ün haberinden.",
          url: "https://www.endeks24.com/ekimde-toplam-ciro-yuzde-29-artti-ticaret-satis-hacmi-yuzde-4-3-azaldi",
          en: {
            ad: "November retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish November trade sales volume data, showing the direction of clothing sales in the month that includes Black Friday and the discount period. The date is taken from an Endeks24 report."
          }
        },
        {
          ad: "Salon International de la Lingerie ve Interfilière Paris",
          tur: "Fuar",
          baslangic: "2027-01-16",
          bitis: "2027-01-18",
          yer: "Paris",
          aciklama: "İç giyim, ev giyimi ve mayo markaları ile bu kategorilere kumaş ve malzeme sağlayan üreticilerin bir araya geldiği uluslararası fuar; Porte de Versailles fuar alanında.",
          url: "https://saloninternationaldelalingerie.com/salon-international-de-la-lingerie-en/",
          en: {
            ad: "Salon International de la Lingerie and Interfilière Paris",
            tur: "Trade fair",
            yer: "Paris",
            aciklama: "International trade fair bringing together intimates, loungewear and swimwear brands and makers of fabrics and materials for these categories; at the Porte de Versailles exhibition centre."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2027-01-21",
          bitis: "2027-01-21",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun 2027'deki ilk toplantısı. Aralık'taki toplantıda politika faizi %36'da sabit tutulmuştu.",
          url: "https://www.ekonomim.com/ekonomi/merkez-bankasi-2027-toplanti-takvimini-duyurdu-piyasalarin-gozu-bu-tarihlerde-haberi-936722",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's first meeting of 2027. At the December meeting the policy rate was held at 36%."
          }
        }
      ],
      en: {
        donem: "7–13 December 2026",
        yayin: "13 December 2026",
        sonraki: "Sunday, 20 December",
        gundemNotu: "2 Türkiye, 1 global"
      }
    },
    {
      no: 8,
      donem: "30 Kasım – 6 Aralık 2026",
      yayin: "6 Aralık 2026",
      sonraki: "13 Aralık Pazar",
      okuma: 7,
      gundemNotu: "2 Türkiye, 4 dünya",
      birDakika: [
        {
          baslik: "Asgari ücret görüşmeleri 9 Aralık'ta başlıyor; TÜRK-İŞ, komisyonun yapısı değişmedikçe katılmayacağını yineledi.",
          anlam: "2027'nin ücret maliyeti Aralık'ta netleşecek; geçen yıl karar, ilk toplantıdan 11 gün sonra 23 Aralık'ta açıklanmıştı. DİSK de bu hafta asgari ücretin yılda en az iki kez güncellenmesini istedi.",
          ref: "ana",
          en: {
            baslik: "Minimum wage talks begin on 9 December; TÜRK-İŞ repeated that it will not take part unless the commission's structure changes.",
            anlam: "The 2027 wage cost will become clear in December; last year the decision was announced on 23 December, 11 days after the first meeting. DİSK also called this week for the minimum wage to be updated at least twice a year."
          }
        },
        {
          baslik: "Inditex'in satışları dokuz ayda %8,4 arttı; 1–28 Kasım'da artış sabit kurla %8 oldu.",
          anlam: "Kasım'daki artış, sabit kurla %9,4 olan Ağustos–Ekim büyümesinin biraz altında kaldı; şirket sonbahar–kış koleksiyonlarının çok iyi karşılandığını belirtti. Mağaza sayısı bir yılda azalırken satışlar büyümeye devam etti.",
          ref: "h1",
          en: {
            baslik: "Inditex sales rose 8.4% in nine months; growth was 8% at constant currency on 1–28 November.",
            anlam: "November growth was slightly below the 9.4% constant-currency growth of August–October; the company said its autumn–winter collections had been very well received. Sales kept growing while the store count fell over the year."
          }
        },
        {
          baslik: "Kasım'da yıllık enflasyon %30,08'e çıktı; giyim ve ayakkabıda artış %13,55 ile en düşük oldu.",
          anlam: "Giyim fiyatları genel enflasyonun yarısından az artıyor; Ekim'de de grup %13,38 ile en düşük artışı göstermişti. Kira artışlarının üst sınırı genel enflasyona bağlı olduğundan bu fark kategori kârlılığı açısından izleniyor.",
          ref: "veri",
          en: {
            baslik: "Annual inflation rose to 30.08% in November; clothing and footwear had the lowest increase at 13.55%.",
            anlam: "Clothing prices are rising at less than half the headline rate; in October, too, the group showed the lowest increase at 13.38%. As the cap on rent increases is linked to headline inflation, this gap is watched for category profitability."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Asgari ücret",
        kategori: "isgucu",
        tarih: "2 Aralık",
        tur: "Ücret süreci",
        okumaSuresi: 2,
        baslik: "Asgari ücret görüşmeleri 9 Aralık'ta başlıyor",
        ozet: "Çalışma ve Sosyal Güvenlik Bakanlığı, 2027'de geçerli olacak asgari ücreti belirleyecek Asgari Ücret Tespit Komisyonu'nun ilk toplantısının 9 Aralık Çarşamba saat 11.00'de Bakanlık'ta yapılacağını 2 Aralık'ta duyurdu. Bakanlık, işçi tarafını temsilen TÜRK-İŞ'i ve işveren tarafını temsilen Türkiye İşveren Sendikaları Konfederasyonu'nu (TİSK) toplantıya davet etti.",
        ek: "Komisyon işçi, işveren ve hükümetten beşer temsilciyle 15 üyeden oluşuyor. TÜRK-İŞ, 1 Aralık'ta yayımladığı Asgari Ücret kitabında gerekli düzenlemeler yapılmadığı sürece komisyon çalışmalarına katılmayacağını yineledi; konfederasyon geçen yılki toplantılara da katılmamıştı. 2026 asgari ücreti, 12–23 Aralık 2025 arasında yapılan üç toplantının ardından %27 artışla net 28.075,50 TL, brüt 33.030 TL olarak belirlenmişti.",
        onemi: "Mağaza çalışanlarının yoğun olduğu moda perakendesinde asgari ücret kararı, 2027 ücret bütçesinin temel girdilerinden biri. Geçen yılın takvimi tekrarlanırsa karar Aralık'ın ikinci yarısında netleşecek; bu da Ocak'taki ücret ve fiyat kararlarına kısa bir hazırlık süresi bırakıyor. DİSK'in ve giyim sanayicileri derneği TGSD'nin (Sayı 7) yılda iki artış önerisi, ara artış sorusunun bu yıl da gündemde olduğunu gösteriyor.",
        bolumler: [
          {
            baslik: "Tarafların bu haftaki açıklamaları",
            maddeler: [
              "DİSK (2 Aralık): 2027 için TL olarak bir rakam açıklamadı; enflasyon tek haneye inene kadar asgari ücretin yılda en az iki kez güncellenmesini, ilk gelir vergisi dilimi oranının %10'a indirilmesini ve ücretlerden kesilen damga vergisinin kaldırılmasını istedi.",
              "DİSK'e göre özel sektörde her 10 işçiden 4'ü asgari ücret ve civarında ücret alıyor.",
              "TÜRK-İŞ (30 Kasım): Ankara'da dört kişilik bir ailenin açlık sınırı Kasım'da 39.507,96 TL, yoksulluk sınırı 128.690,42 TL; bekâr bir çalışanın aylık yaşama maliyeti 50.998,76 TL."
            ]
          },
          {
            baslik: "Geçen yılın takvimi ve kararı",
            maddeler: [
              "İlk toplantı: 12 Aralık 2025 · Karar: 23 Aralık 2025 · Toplam 3 toplantı.",
              "Artış: %27 · Net: 28.075,50 TL · Brüt: 33.030 TL · Yürürlük: 1 Ocak 2026."
            ]
          }
        ],
        not: "Asgari Ücret Tespit Komisyonu: Asgari ücreti belirleyen; işçi, işveren ve hükümet temsilcilerinden oluşan kurul. TİSK: Türkiye İşveren Sendikaları Konfederasyonu. Açlık sınırı: TÜRK-İŞ'in hesabına göre dört kişilik bir ailenin sağlıklı ve dengeli beslenmesi için gereken aylık gıda harcaması. Yoksulluk sınırı: Gıda harcamasına giyim, konut, ulaşım, eğitim ve sağlık gibi diğer zorunlu harcamaların eklenmesiyle bulunan toplam.",
        kapak: {
          gorsel: "kapak-sayi8.jpg",
          gorselAciklama: "Solda bir masanın arkasında yan yana duran lavanta, pembe ve nane yeşili üç insan figürü; ortada bir günü pembe renkle işaretlenip sarı bir halkayla çevrelenmiş yarı saydam bir takvim; sağda bir kefesinde sarı madeni paralar, diğer kefesinde nane yeşili bir alışveriş çantası bulunan bir terazi",
          en: { gorselAciklama: "On the left, three lavender, pink and mint-green human figures standing side by side behind a table; in the centre, a translucent calendar with one day marked in pink and circled in yellow; on the right, a balance scale with yellow coins on one pan and a mint-green shopping bag on the other" }
        },
        kaynaklar: [
          {
            ad: "CNN Türk (AA) · Asgari Ücret Tespit Komisyonu ilk toplantısını 9 Aralık'ta yapacak",
            url: "https://www.cnnturk.com/yerel-haberler/ankara/asgari-ucret-tespit-komisyonu-ilk-toplantisini-9-aralikta-yapacak-3500495",
            tip: "ikinci",
            en: { ad: "CNN Türk (AA) · Minimum Wage Determination Commission to hold first meeting on 9 December" }
          },
          {
            ad: "Bloomberg HT · Asgari ücret toplantısının ilk tarihi belli oldu",
            url: "https://www.bloomberght.com/asgari-ucret-toplantisinin-ilk-tarihi-belli-oldu-3796295",
            tip: "ikinci",
            en: { ad: "Bloomberg HT · Date of first minimum wage meeting announced" }
          },
          {
            ad: "Çalışma ve Sosyal Güvenlik Bakanlığı · 2026 asgari ücreti belirlendi",
            url: "https://www.csgb.gov.tr/adsp/haberler/23122025/",
            tip: "resmi",
            en: { ad: "Ministry of Labour and Social Security · 2026 minimum wage set" }
          },
          {
            ad: "DİSK · 2027 asgari ücret açıklaması",
            url: "https://disk.org.tr/2026/12/asgari-degil-insanca-yasanacak-ucret-2/",
            tip: "resmi",
            en: { ad: "DİSK · Statement on the 2027 minimum wage" }
          },
          {
            ad: "TÜRK-İŞ · Kasım 2026 açlık ve yoksulluk sınırı",
            url: "https://www.turkis.org.tr/turk-is-kasim-2026-aclik-ve-yoksulluk-siniri/",
            tip: "resmi",
            en: { ad: "TÜRK-İŞ · November 2026 hunger and poverty lines" }
          },
          {
            ad: "Evrensel · TÜRK-İŞ'in Asgari Ücret kitabı yayımlandı",
            url: "https://www.evrensel.net/haber/6012050/turk-is-in-asgari-ucret-kitabi-yayimlandi",
            tip: "ikinci",
            en: { ad: "Evrensel · TÜRK-İŞ publishes its Minimum Wage book" }
          },
          {
            ad: "Habertürk · Asgari ücrette ilk toplantı tarihi belli oldu",
            url: "https://www.haberturk.com/ekonomi/son-dakika-asgari-ucrette-ilk-toplanti-tarihi-belli-oldu-3931712",
            tip: "ikinci",
            en: { ad: "Habertürk · Date of first minimum wage meeting set" }
          }
        ],
        en: {
          kisa: "Minimum wage",
          tarih: "2 Dec",
          tur: "Wage process",
          baslik: "Minimum wage talks begin on 9 December",
          ozet: "The Ministry of Labour and Social Security announced on 2 December that the first meeting of the Minimum Wage Determination Commission, which will set the minimum wage for 2027, will be held at the Ministry at 11:00 on Wednesday, 9 December. The Ministry invited TÜRK-İŞ, representing workers, and the Turkish Confederation of Employer Associations (TİSK), representing employers.",
          ek: "The commission has 15 members, five each from workers, employers and the government. In its Minimum Wage book published on 1 December, TÜRK-İŞ repeated that it will not take part in the commission's work unless the necessary changes are made; the confederation also stayed away from last year's meetings. The 2026 minimum wage was set after three meetings held between 12 and 23 December 2025, with a 27% increase to ₺28,075.50 net and ₺33,030 gross.",
          onemi: "In fashion retail, where store employees make up much of the workforce, the minimum wage decision is one of the main inputs into the 2027 wage budget. If last year's timetable is repeated, the decision will become clear in the second half of December, leaving a short preparation period for wage and price decisions in January. The proposals from DİSK and the clothing manufacturers' association TGSD (Issue 7) for two increases a year show that the question of an interim increase is on the agenda again this year.",
          bolumler: [
            {
              baslik: "What the parties said this week",
              maddeler: [
                "DİSK (2 December): did not announce a lira figure for 2027; it called for the minimum wage to be updated at least twice a year until inflation falls to single digits, for the first income tax bracket rate to be cut to 10% and for the stamp duty deducted from wages to be abolished.",
                "According to DİSK, 4 in 10 private-sector workers earn the minimum wage or close to it.",
                "TÜRK-İŞ (30 November): in November the hunger line for a family of four in Ankara was ₺39,507.96 and the poverty line ₺128,690.42; the monthly cost of living for a single employee was ₺50,998.76."
              ]
            },
            {
              baslik: "Last year's timetable and decision",
              maddeler: [
                "First meeting: 12 December 2025 · Decision: 23 December 2025 · Three meetings in total.",
                "Increase: 27% · Net: ₺28,075.50 · Gross: ₺33,030 · Effective: 1 January 2026."
              ]
            }
          ],
          not: "Minimum Wage Determination Commission: the board, made up of worker, employer and government representatives, that sets the minimum wage. TİSK: the Turkish Confederation of Employer Associations. Hunger line: according to TÜRK-İŞ's calculation, the monthly food spending a family of four needs for a healthy, balanced diet. Poverty line: the total obtained by adding other essential spending such as clothing, housing, transport, education and health to food spending."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "Inditex",
          kategori: "moda",
          tarih: "2 Aralık",
          tur: "Şirket sonuçları",
          baslik: "Inditex'te satışlar dokuz ayda %8,4, Kasım'da %8 arttı",
          ozet: "Zara'nın sahibi Inditex'in 2 Aralık'ta açıkladığı sonuçlara göre Şubat–Ekim döneminde satışlar %8,4 artışla 30,5 milyar euroya ulaştı; sabit kurla artış %9,3 oldu. Net kâr %7,8 artışla 5 milyar euro oldu, brüt marj 0,25 puan artarak %59,9'a yükseldi. Şirketin açıklamasına göre mağaza ve online satışlar 1–28 Kasım arasında sabit kurla geçen yılın aynı dönemine göre %8 arttı.",
          ek: "Ağustos–Ekim çeyreğinde satışlar %9,7 artışla 10,8 milyar euro oldu. Şirketin mağaza sayısı Ekim sonunda 5.463'tü; bir yıl önce 5.527'ydi. Şirket, sonbahar–kış koleksiyonlarının müşteriler tarafından çok iyi karşılandığını ve satışların hem mağazalarda hem online kanalda olumlu seyrettiğini belirtti. Retail Gazette'in aktardığına göre Inditex, yıllık brüt marjın geçen yılın 50 baz puan yakınında kalmasını bekliyor; Orta Doğu'daki aksaklıklar ise taşıma maliyetlerini artırdı.",
          onemi: "Inditex'te satışlar mağaza sayısı azalırken büyümeye devam etti; şirkete göre büyüme hem mağazalardan hem online kanaldan geldi. Kasım'ın ilk dört haftasındaki %8'lik artış ise sabit kurla %9,4 olan üçüncü çeyrek büyümesinin biraz altında; Retail Gazette de büyümenin Noel öncesinde yavaşladığını yazdı.",
          not: "Sabit kur: Kur değişimlerinin etkisi çıkarılarak hesaplanan büyüme. Brüt marj: Satış gelirinden satılan malın maliyeti düşüldükten sonra kalan tutarın satışlara oranı. Baz puan: Yüzde puanın yüzde biri; 50 baz puan 0,5 puana eşittir.",
          kaynaklar: [
            {
              ad: "Inditex (6ix) · Dokuz aylık sonuç açıklaması",
              url: "https://6ix.com/news/inditex-other-relevant-information-the-company-submits-information-on-the-results-for-the-interim-nine-months-2026-on-business-and-financial-situation",
              tip: "ikinci",
              en: { ad: "Inditex (6ix) · Nine-month results release" }
            },
            {
              ad: "Retail Gazette · Inditex dokuz aylık satışlarını 30,5 milyar euroya çıkardı",
              url: "https://www.retailgazette.co.uk/blog/2026/12/zara-owner-inditex-lifts-nine-month-sales-to-e30-5bn-as-profits-rise/",
              tip: "ikinci",
              en: { ad: "Retail Gazette · Zara owner Inditex lifts nine-month sales to €30.5bn" }
            },
            {
              ad: "World Footwear · Inditex dokuz aylık sonuçları",
              url: "https://www.worldfootwear.com/news/inditex-reports-strong-ninemonths-results/11934.html",
              tip: "ikinci",
              en: { ad: "World Footwear · Inditex nine-month results" }
            },
            {
              ad: "Mundiario · Inditex sonuçları piyasada olumlu karşılandı",
              url: "https://www.mundiario.com/economia/inditex-recupera-favor-bolsa-resultados-que-convencen-mercado/20261202125623456203.html",
              tip: "ikinci",
              en: { ad: "Mundiario · Inditex results well received by the market" }
            }
          ],
          en: {
            kisa: "Inditex",
            tarih: "2 Dec",
            tur: "Company results",
            baslik: "Inditex sales up 8.4% in nine months, 8% in November",
            ozet: "According to results published by Zara owner Inditex on 2 December, sales rose 8.4% to €30.5 billion in February–October; growth at constant currency was 9.3%. Net profit rose 7.8% to €5 billion, and gross margin rose 0.25 points to 59.9%. According to the company, store and online sales rose 8% at constant currency between 1 and 28 November compared with the same period last year.",
            ek: "In the August–October quarter, sales rose 9.7% to €10.8 billion. The company had 5,463 stores at the end of October, compared with 5,527 a year earlier. The company said its autumn–winter collections had been very well received by customers and that sales performed well both in stores and online. According to Retail Gazette, Inditex expects full-year gross margin to stay within 50 basis points of last year's level, while disruption in the Middle East raised transport costs.",
            onemi: "At Inditex, sales kept growing while the store count fell; according to the company, growth came from both stores and online. The 8% rise in the first four weeks of November, however, is slightly below the 9.4% constant-currency growth of the third quarter; Retail Gazette also wrote that growth eased in the run-up to Christmas.",
            not: "Constant currency: growth calculated after removing the effect of exchange-rate changes. Gross margin: the share of sales remaining after deducting the cost of goods sold. Basis point: one hundredth of a percentage point; 50 basis points equal 0.5 points."
          }
        },
        {
          id: "h2",
          kisa: "Victoria's Secret",
          kategori: "icgiyim",
          tarih: "2–3 Aralık",
          tur: "Şirket sonuçları",
          baslik: "Victoria's Secret'ın satışları %11,2 arttı, Adore Me kapanıyor",
          ozet: "Victoria's Secret & Co., 3 Aralık'ta açıkladığı Ağustos–Ekim dönemi sonuçlarında net satışlarının yıllık %11,2 artışla 1,64 milyar dolara çıktığını, benzer satışların %10 arttığını bildirdi ve yıllık satış beklentisini yükseltti. Şirket ayrıca yaklaşık dört yıl önce 400 milyon dolara satın aldığı iç giyim markası Adore Me'nin faaliyetlerine son veriyor; sürecin 2027'nin ortasında tamamlanması bekleniyor.",
          ek: "Mağazalarda benzer satışlar %10, uluslararası satışlar %21,6 arttı. Retail Dive'a göre finans ve operasyon direktörü Scott Sekella analist toplantısında \"Adore Me'nin faaliyetlerini sonlandırmaya karar verdik\" dedi ve şirketin Victoria's Secret, PINK ve güzellik işlerine odaklanmak istediğini söyledi. Aynı hafta American Eagle Outfitters'ın iç giyim ve aktif giyim markası Aerie'de (OFFLINE dahil) gelir %22, benzer satışlar %18 arttı; grubun ana markası American Eagle'da benzer satışlar %1 geriledi.",
          onemi: "ABD'de iki büyük iç giyim markasında satışlar yılın en yoğun dönemi öncesinde güçlü seyrediyor; Victoria's Secret'ta artış yalnızca online değil, mağazalarda da görüldü. Adore Me kararı, kategorinin büyük bir oyuncusunun satın aldığı bir markadan çıkıp ana markalarına yoğunlaştığı bir örnek.",
          not: "Benzer satışlar: En az bir yıldır açık olan mağazalar ve online kanaldaki satışların yıllık değişimi; yeni açılan mağazaların etkisini dışarıda bırakır. Franchise: Markanın bir iş ortağı tarafından o ortağın yatırımıyla işletilmesi.",
          kaynaklar: [
            {
              ad: "Victoria's Secret & Co. · 2026 üçüncü çeyrek sonuçları",
              url: "https://www.globenewswire.com/news-release/2026/12/03/3414619/0/en/victoria-s-secret-co-reports-third-quarter-2026-results.html",
              tip: "resmi",
              en: { ad: "Victoria's Secret & Co. · Third quarter 2026 results" }
            },
            {
              ad: "Retail Dive · Victoria's Secret, Adore Me'yi kapatıyor",
              url: "https://www.retaildive.com/news/victorias-secret-shuts-down-adore-me/876246/",
              tip: "ikinci",
              en: { ad: "Retail Dive · Victoria's Secret shuts down Adore Me" }
            },
            {
              ad: "American Eagle Outfitters · 2026 üçüncü çeyrek sonuçları",
              url: "https://investors.ae.com/press-releases/news-details/2026/AEO-Inc--Reports-Third-Quarter-Fiscal-2026-Results/default.aspx",
              tip: "resmi",
              en: { ad: "American Eagle Outfitters · Third quarter fiscal 2026 results" }
            }
          ],
          en: {
            kisa: "Victoria's Secret",
            tarih: "2–3 Dec",
            tur: "Company results",
            baslik: "Victoria's Secret sales up 11.2%; Adore Me to close",
            ozet: "Victoria's Secret & Co. reported in its August–October results on 3 December that net sales rose 11.2% year on year to $1.64 billion and comparable sales rose 10%, and raised its full-year sales guidance. The company is also winding down Adore Me, the intimates brand it acquired about four years ago for $400 million; the process is expected to be completed by mid-2027.",
            ek: "Comparable store sales rose 10% and international sales 21.6%. According to Retail Dive, Chief Financial and Operating Officer Scott Sekella said on the analyst call, \"We have decided to wind down business operations for Adore Me,\" adding that the company wants to focus on its Victoria's Secret, PINK and beauty businesses. In the same week, revenue at Aerie (including OFFLINE), the intimates and activewear brand of American Eagle Outfitters, rose 22% and comparable sales 18%; comparable sales at the group's main brand, American Eagle, fell 1%.",
            onemi: "Sales at two large US intimates brands are strong ahead of the busiest period of the year; at Victoria's Secret, growth came not only online but also in stores. The Adore Me decision is an example of a major player in the category exiting an acquired brand to focus on its core brands.",
            not: "Comparable sales: the annual change in sales at stores open for at least a year and online; it excludes the effect of newly opened stores. Franchise: a brand operated by a business partner with that partner's investment."
          }
        },
        {
          id: "h3",
          kisa: "AVM görünümü",
          kategori: "tr",
          tarih: "2–3 Aralık",
          tur: "Sektör değerlendirmesi",
          baslik: "AYD Başkanı: 2027'nin ilk yarısı zor geçebilir",
          ozet: "Mall Report ve Bisektör'ün 2–3 Aralık'ta aktardığına göre Alışveriş Merkezleri ve Yatırımcıları Derneği (AYD) Başkanı Nuri Şapkacı, 2027'nin ilk yarısının markalar ve yatırımcılar için zor geçebileceğini ve bu dönemde ciro artışlarının enflasyonun altında kalmasının beklendiğini söyledi. Şapkacı'ya göre yılın son çeyreğinde enflasyonun gerilemesi ve tüketici güveninin toparlanmasıyla alışveriş eğilimi güçlenebilir.",
          ek: "Şapkacı, adını vermediği Asya merkezli büyük bir tekstil markasının Türkiye yatırım planını ertelediğini, markanın önümüzdeki iki yıl Türkiye'ye girmeyi düşünmediğini ve kararını üçüncü yıldan itibaren yeniden değerlendirebileceğini aktardı. Haberlere göre performansı yüksek AVM'ler büyük ölçüde dolu, mağaza açmak isteyen yerli ve yabancı markalar sırada bekliyor; İstanbul, Ankara ve İzmir'de nitelikli kiralama alanı bulmak zorlaşıyor. Şapkacı'nın açıklamaları haberlerde dolaylı olarak aktarıldı.",
          onemi: "Değerlendirme bir sektör derneği başkanına ait, bir veri değil. Ertelenen yatırım yeni bir uluslararası rakibin pazara girişinin gecikmesi anlamına geliyor; iyi AVM'lerde boş alan bulmanın zorlaşması ise kira görüşmelerinde dengenin hangi tarafa kaydığı sorusunu gündeme getiriyor.",
          not: "AYD: Alışveriş Merkezleri ve Yatırımcıları Derneği; AVM ciro ve ziyaretçi endekslerini yayımlayan sektör kuruluşu. Nitelikli kiralama alanı: Ziyaretçi ve ciro performansı yüksek AVM'lerdeki kiralanabilir mağaza alanı.",
          kaynaklar: [
            {
              ad: "Mall Report · AYD Başkanı Nuri Şapkacı, reel büyüme için 2028'i işaret etti",
              url: "https://mallreport.com.tr/ayd-baskani-nuri-sapkaci-avm-sektorunde-reel-buyume-icin-2028i-isaret-etti/",
              tip: "ikinci",
              en: { ad: "Mall Report · AYD Chairman Nuri Şapkacı points to 2028 for real growth" }
            },
            {
              ad: "Bisektör · AYD Başkanı Nuri Şapkacı'nın değerlendirmesi",
              url: "https://www.bisektor.com/ayd-baskani-nuri-sapkaci/",
              tip: "ikinci",
              en: { ad: "Bisektör · Assessment by AYD Chairman Nuri Şapkacı" }
            }
          ],
          en: {
            kisa: "Mall outlook",
            tarih: "2–3 Dec",
            tur: "Industry assessment",
            baslik: "AYD chairman: first half of 2027 may be difficult",
            ozet: "According to Mall Report and Bisektör on 2–3 December, Nuri Şapkacı, Chairman of the Council of Shopping Centers – Türkiye (AYD), said the first half of 2027 may be difficult for brands and investors and that turnover growth is expected to stay below inflation in this period. According to Şapkacı, the inclination to shop may strengthen in the last quarter of the year as inflation falls and consumer confidence recovers.",
            ek: "Şapkacı said that a large Asia-based textile brand, which he did not name, has postponed its investment plan for Türkiye, does not plan to enter the country in the next two years and may reconsider its decision from the third year. According to the reports, high-performing malls are largely full, domestic and foreign brands wanting to open stores are waiting in line, and finding quality leasable space in Istanbul, Ankara and Izmir is becoming harder. Şapkacı's remarks were reported indirectly.",
            onemi: "The assessment comes from the chairman of an industry association and is not data. The postponed investment means a new international competitor's entry into the market is delayed; the growing difficulty of finding vacant space in good malls raises the question of which way the balance is shifting in rent negotiations.",
            not: "AYD: the Council of Shopping Centers – Türkiye, the industry body that publishes mall turnover and visitor indices. Quality leasable space: leasable store space in malls with high visitor and turnover performance."
          }
        },
        {
          id: "h4",
          kisa: "LPP",
          kategori: "moda",
          tarih: "3 Aralık",
          tur: "Şirket sonuçları",
          baslik: "LPP, maliyet artışıyla 2027'de brüt marj düşüşü bekliyor",
          ozet: "Polonyalı moda perakendecisi LPP'nin (Reserved, Sinsay) 3 Aralık'ta yayımladığı rapora göre şirket 2027 için brüt marj beklentisini %55–56 olarak açıkladı; Reuters'a göre 2026 için beklenti yaklaşık %58. Şirket düşüşün nedenleri olarak daha az elverişli dolar/zloti kurunu, Asya'daki alım fiyatlarının ve deniz navlununun artmasını ve Sinsay markasının satışlardaki payının büyümesini gösterdi; bu etkinin bir kısmının aktif fiyat yönetimiyle dengelenmesi hedefleniyor.",
          ek: "Ağustos–Ekim çeyreğinde gelir %20,8 artışla 7,4 milyar zlotiye, online satışlar %22,3 artışla 2,1 milyar zlotiye ulaştı; mağazalarda benzer satışlar %4,4 arttı; şirket çeyrekte 135 mağaza açtı. 1 Kasım–1 Aralık arasında satışlar sabit kurla %24, online satışlar %28 arttı; aynı dönemde benzer mağaza satışları %4,6 arttı. Reuters, online büyümedeki hızlanmanın AB'nin Temmuz'da 150 euronun altındaki e-ticaret paketlerine getirdiği 3 euroluk sabit ücretin ardından geldiğine dikkat çekti; şirket bu konuda bir değerlendirme yapmadı.",
          onemi: "LPP örneğinde 2027 maliyet baskısının kaynakları Asya'daki alım fiyatları, deniz navlunu ve kur olarak sıralanıyor; bunlar Uzak Asya'dan ürün alan perakendecilerin de izlediği kalemler. Şirket, marj kaybının bir kısmını fiyat yönetimiyle karşılamayı hedefliyor.",
          not: "Navlun: Malın taşınması için ödenen ücret. Brüt marj: Satış gelirinden satılan malın maliyeti düşüldükten sonra kalan tutarın satışlara oranı. Zloti: Polonya'nın para birimi.",
          kaynaklar: [
            {
              ad: "LPP · 2026 üçüncü çeyrek ara dönem raporu",
              url: "https://www.lpp.com/wp-content/uploads/2026/12/Consolidated-Interim-Report-for-3Q-2026.pdf",
              tip: "resmi",
              en: { ad: "LPP · Consolidated interim report for Q3 2026" }
            },
            {
              ad: "Reuters (Euronext) · LPP 2027 satış hedefini yükseltti",
              url: "https://live.euronext.com/en/financial-news/polands-lpp-raises-2027-sales-goal-online-growth-picks-after-new-eu-parcel-duty",
              tip: "ikinci",
              en: { ad: "Reuters (Euronext) · Poland's LPP raises 2027 sales goal" }
            }
          ],
          en: {
            kisa: "LPP",
            tarih: "3 Dec",
            tur: "Company results",
            baslik: "LPP expects lower gross margin in 2027 on rising costs",
            ozet: "According to the report published on 3 December by Polish fashion retailer LPP (Reserved, Sinsay), the company set its gross margin guidance for 2027 at 55–56%; according to Reuters, the guidance for 2026 is about 58%. The company cited a less favourable dollar/zloty rate, higher purchase prices in Asia and higher sea freight rates, and the growing share of its Sinsay brand in sales as reasons for the decline; it aims to offset part of the effect through active price management.",
            ek: "In the August–October quarter, revenue rose 20.8% to 7.4 billion zlotys and online sales rose 22.3% to 2.1 billion zlotys; like-for-like store sales rose 4.4%; the company opened 135 stores in the quarter. Between 1 November and 1 December, sales rose 24% and online sales 28% at constant currency; like-for-like sales rose 4.6% in the same period. Reuters noted that the acceleration in online growth came after the EU introduced a flat €3 fee in July on e-commerce parcels worth under €150; the company did not comment on this.",
            onemi: "In LPP's case, the sources of cost pressure in 2027 are listed as purchase prices in Asia, sea freight and the exchange rate; these are also items watched by retailers buying products from the Far East. The company aims to offset part of the margin loss through price management.",
            not: "Freight: the fee paid to transport goods. Gross margin: the share of sales remaining after deducting the cost of goods sold. Zloty: Poland's currency."
          }
        },
        {
          id: "h5",
          kisa: "DeFacto",
          kategori: "tr",
          tarih: "3 Aralık",
          tur: "Yeni iş alanı",
          baslik: "DeFacto, Saruhan Holding ile kahve işine giriyor",
          ozet: "Fortune Türkiye'nin 3 Aralık'ta aktardığına göre DeFacto, Saruhan Holding ile ortaklık kurarak kahve perakendesine girdi. İlk nokta olan De'Longhi Coffee Lounge, DeFacto'nun Koru Florya mağazasında açıldı. Şirketlerin açıklamasına göre iki grup premium kahve segmentinde 100 milyon TL'lik yatırım planlıyor ve 2030 sonuna kadar mağaza içi ve franchise modelleriyle 40 noktaya ulaşmayı, 240 kişiye kadar istihdam sağlamayı hedefliyor.",
          ek: "DeFacto CEO'su İhsan Ateş, \"DeFacto olarak büyümeyi yalnızca mağaza sayımızı ya da faaliyet gösterdiğimiz ülke sayısını artırmak olarak görmüyoruz\" dedi; Ateş, modeli Türkiye'de kanıtladıktan sonra güçlü oldukları yurt dışı pazarlara taşımayı umduklarını söyledi.",
          onemi: "Bir moda perakendecisinin mağazasının içinde giyim dışı bir kategoriye yer açması, ziyaret sıklığına ve mağazada geçirilen süreye etkisi açısından izlenecek bir örnek. Şirket bu etkiye dair bir hedef ya da rakam açıklamadı; yatırım ve hedefler şirketin beyanına dayanıyor.",
          not: "Franchise: Markanın bir iş ortağı tarafından o ortağın yatırımıyla işletilmesi. Mağaza içi model: Kafenin mevcut bir mağazanın içinde açılması.",
          kaynaklar: [
            {
              ad: "Fortune Türkiye · DeFacto'dan kahve sektörüne yatırım",
              url: "https://www.fortuneturkey.com/defactodan-kahve-sektorune-yatirim",
              tip: "ikinci",
              en: { ad: "Fortune Türkiye · DeFacto invests in the coffee sector" }
            }
          ],
          en: {
            kisa: "DeFacto",
            tarih: "3 Dec",
            tur: "New business line",
            baslik: "DeFacto enters coffee business with Saruhan Holding",
            ozet: "According to Fortune Türkiye on 3 December, DeFacto has entered coffee retail through a partnership with Saruhan Holding. The first outlet, De'Longhi Coffee Lounge, opened in DeFacto's Koru Florya store. According to the companies, the two groups plan an investment of ₺100 million in the premium coffee segment and aim to reach 40 locations and employ up to 240 people by the end of 2030, through in-store and franchise models.",
            ek: "DeFacto CEO İhsan Ateş said, \"At DeFacto, we do not see growth only as increasing the number of our stores or the countries we operate in\"; Ateş said they hope to take the model to their strong international markets after proving it in Türkiye.",
            onemi: "A fashion retailer making room for a non-clothing category inside its store is an example to watch for its effect on visit frequency and time spent in store. The company did not announce any target or figure for this effect; the investment and targets are based on the company's statement.",
            not: "Franchise: a brand operated by a business partner with that partner's investment. In-store model: a café opened inside an existing store."
          }
        },
        {
          id: "h6",
          kisa: "İngiltere Black Friday",
          kategori: "eticaret",
          tarih: "4 Aralık",
          tur: "Sektör verisi",
          baslik: "İngiltere'de Black Friday'de mağaza ziyaretleri %9,9 düştü",
          ozet: "İngiliz Perakende Konsorsiyumu (BRC) ve Sensormatic'in 4 Aralık'ta yayımlanan verilerine göre İngiltere'de Black Friday'de (27 Kasım) mağaza ziyaretleri yıllık %9,9, ana caddelerde %15 düştü. Kasım genelinde düşüş %4 oldu ve ziyaretler üst üste sekizinci ay geriledi; BRC CEO'su Helen Dickinson, kötü havanın alışveriş isteğini azalttığını söyledi. Adobe'ye göre ise Black Friday'den Cyber Monday'e dört günde online harcama %8,6 artışla 4,12 milyar sterlinle rekor kırdı.",
          ek: "BDO'nun 29 Kasım'da biten haftaya ait verilerine göre moda, benzer mağaza satışları artan (%3,28) tek kategori oldu; moda satışları online kanalda %4,34 artarken mağazalarda %0,85 azaldı. Adobe'ye göre giyimde ortalama indirim %24 ile tüm kategorilerin ortalaması olan %16'nın üzerindeydi. Cyber Monday'de (30 Kasım) mağaza ziyaretleri %0,4 arttı.",
          onemi: "İngiltere örneğinde indirim döneminin en yoğun gününde müşteri mağazadan çok online kanala yöneldi; BRC düşüşte havanın etkisini vurguluyor. Modada mağaza satışları sınırlı düştü, online büyüme toplamı artıya taşıdı.",
          not: "BRC: İngiliz Perakende Konsorsiyumu, İngiltere'deki perakendecilerin sektör kuruluşu. Cyber Monday: Black Friday'i izleyen ve online indirimlerin öne çıktığı pazartesi.",
          kaynaklar: [
            {
              ad: "Western Morning News (PA) · Black Friday ana caddelere canlılık getirmedi",
              url: "https://westernmorning.news/2026/12/04/black-friday-fails-to-boost-high-street-as-shoppers-stay-at-home/",
              tip: "ikinci",
              en: { ad: "Western Morning News (PA) · Black Friday fails to boost high street as shoppers stay at home" }
            },
            {
              ad: "FashionUnited · BDO: Black Friday haftasında İngiltere satışları %1,57 arttı",
              url: "https://fashionunited.uk/news/business/uk-high-street-sales-rise-1-57-percent-during-final-week-of-black-friday/2026120491727",
              tip: "ikinci",
              en: { ad: "FashionUnited · BDO: UK high street sales rise 1.57% in Black Friday week" }
            },
            {
              ad: "Retail Gazette · Black Friday hafta sonunda online harcama 4,12 milyar sterlin",
              url: "https://www.retailgazette.co.uk/blog/2026/12/uk-shoppers-spend-record-4-12bn-online-over-black-friday-weekend/",
              tip: "ikinci",
              en: { ad: "Retail Gazette · UK shoppers spend record £4.12bn online over Black Friday weekend" }
            }
          ],
          en: {
            kisa: "UK Black Friday",
            tarih: "4 Dec",
            tur: "Industry data",
            baslik: "UK store visits fell 9.9% on Black Friday",
            ozet: "According to data from the British Retail Consortium (BRC) and Sensormatic published on 4 December, store visits in the UK fell 9.9% year on year on Black Friday (27 November) and 15% on high streets. Over November as a whole visits fell 4%, the eighth consecutive monthly decline; BRC chief executive Helen Dickinson said bad weather dampened shoppers' appetites. According to Adobe, online spending over the four days from Black Friday to Cyber Monday rose 8.6% to a record £4.12 billion.",
            ek: "According to BDO data for the week ending 29 November, fashion was the only category with growth in like-for-like sales (3.28%); fashion sales rose 4.34% online and fell 0.85% in stores. According to Adobe, the average discount on clothing was 24%, above the 16% average across all categories. Store visits rose 0.4% on Cyber Monday (30 November).",
            onemi: "In the UK's case, on the busiest day of the sales period customers turned to online rather than stores; the BRC stresses the effect of the weather on the decline. In fashion, store sales fell slightly and online growth lifted the total into positive territory.",
            not: "BRC: the British Retail Consortium, the industry body for UK retailers. Cyber Monday: the Monday after Black Friday, known for online discounts."
          }
        }
      ],
      takipte: [
        {
          baslik: "Hazır giyim ihracatı Kasım'da yıllık %12,8 azaldı",
          kategori: "tr",
          tarih: "3 Aralık",
          onceki: { no: 4, id: "h1" },
          simdi: "TİM verilerine göre toplam ihracat Kasım'da yıllık %9,1 artışla 24,56 milyar dolara çıkarken hazır giyim ve konfeksiyon ihracatı yıllık %12,8 düşüşle yaklaşık 1,12 milyar dolara geriledi. Tekstil ve hammaddeleri ihracatı ise %6,2 artışla yaklaşık 787 milyon dolar oldu.",
          kaynaklar: [
            {
              ad: "Strateji ve Bütçe Başkanlığı · 2026 Kasım geçici dış ticaret verileri",
              url: "https://www.sbb.gov.tr/?p=65994",
              tip: "resmi",
              en: { ad: "Presidency of Strategy and Budget · November 2026 preliminary foreign trade data" }
            },
            {
              ad: "Foreks (AA) · Otomotiv Kasım'da ihracatta ilk sırada",
              url: "https://www.foreks.com/haber/detay/6b114e0317f2ed02528b8e3c/AA/tr/otomotiv-endustrisi-kasimda-3-4-milyar-dolarlik-ihracatla-ilk-sirada-yer-aldi-03-12-26/",
              tip: "ikinci",
              en: { ad: "Foreks (AA) · Automotive tops exports in November" }
            },
            {
              ad: "Etki Haber · Bolat: Kasım'da ihracat %9,1 arttı",
              url: "https://www.etkihaber.com/ticaret-bakani-bolat-kasimda-mal-ihracati-gecen-yilin-ayni-donemine-gore-yuzde-91-335095h.htm",
              tip: "ikinci",
              en: { ad: "Etki Haber · Bolat: exports rose 9.1% in November" }
            }
          ],
          en: {
            baslik: "Clothing exports fell 12.8% year on year in November",
            tarih: "3 Dec",
            simdi: "According to TİM data, total exports rose 9.1% year on year to $24.56 billion in November, while exports of ready-made clothing and apparel fell 12.8% to about $1.12 billion. Exports of textiles and raw materials rose 6.2% to about $787 million."
          }
        },
        {
          baslik: "Atıl işgücü oranı Ekim'de %31,6'ya yükseldi",
          kategori: "isgucu",
          tarih: "30 Kasım",
          onceki: { no: 6, id: "veri" },
          simdi: "TÜİK'in aylık verilerine göre mevsim etkisinden arındırılmış işsizlik oranı Ekim'de 0,1 puan azalarak %8,3'e inerken atıl işgücü oranı 0,4 puan artarak %31,6'ya yükseldi. Ortalama haftalık çalışma süresi 0,5 saat azalarak 41,8 saate indi.",
          kaynaklar: [
            {
              ad: "Forbes Türkiye · Ekim 2026 işgücü verileri",
              url: "https://www.forbes.com.tr/ekonomi/issizlik-gerilerken-atil-is-gucu-orani-yukseliyor-tuik-ekim-ayi-isszilik-oranlari",
              tip: "ikinci",
              en: { ad: "Forbes Türkiye · October 2026 labour force data" }
            },
            {
              ad: "Endeks24 · Ekimde işsizlik %8,3'e geriledi, geniş tanımlı işsizlik yükseldi",
              url: "https://www.endeks24.com/ekimde-issizlik-yuzde-8-3-e-gerilerken-genis-tanimli-issizlik-yukseldi",
              tip: "ikinci",
              en: { ad: "Endeks24 · Unemployment fell to 8.3% in October while broad unemployment rose" }
            }
          ],
          en: {
            baslik: "Labour underutilisation rate rose to 31.6% in October",
            tarih: "30 Nov",
            simdi: "According to TurkStat's monthly data, the seasonally adjusted unemployment rate fell 0.1 points to 8.3% in October, while the labour underutilisation rate rose 0.4 points to 31.6%. Average weekly working hours fell by 0.5 hours to 41.8."
          }
        }
      ],
      sinyal: {
        baslik: "Mağaza alanında iki yol: büyütmek ve verimi artırmak",
        metin: "Bu haftaki haberler, mağaza ağıyla ilgili farklı yolları yan yana gösteriyor. LPP yalnızca Ağustos–Ekim döneminde 135 mağaza açarak ağını büyütmeyi sürdürüyor. Inditex'te ise mağaza sayısı bir yılda azalırken satışlar arttı. DeFacto ise mevcut bir mağazasının içinde kahve noktası açarak mağazada yeni bir iş alanı deniyor. Türkiye'de AYD Başkanı'na göre performansı yüksek AVM'ler büyük ölçüde dolu ve yeni markalar sırada bekliyor; yani yeni mağaza açmak isteyenler için nitelikli alan kıt.",
        dayanak: ["h4", "h1", "h5", "h3"],
        en: {
          baslik: "Two paths in store space: expanding and raising productivity",
          metin: "This week's stories show different approaches to the store network side by side. LPP keeps expanding its network, opening 135 stores in August–October alone. At Inditex, by contrast, sales rose while the store count fell over the year. DeFacto is trying a new line of business in store by opening a coffee outlet inside an existing store. In Türkiye, according to the AYD chairman, high-performing malls are largely full and new brands are waiting in line; in other words, quality space is scarce for those wanting to open new stores."
        }
      },
      veri: {
        id: "veri",
        kisa: "Kasım enflasyonu",
        kategori: "tr",
        tarih: "3 Aralık",
        tur: "Resmî veri",
        deger: "%13,55",
        baslik: "Giyimde yıllık fiyat artışı Kasım'da %13,55 oldu",
        metin: "TÜİK'in 3 Aralık'ta açıkladığı verilere göre tüketici fiyatları Kasım'da aylık %1,11, yıllık %30,08 arttı; yıllık enflasyon, Eylül ve Ekim'de %30'un altında kaldıktan sonra yeniden %30'u aştı. Giyim ve ayakkabı grubunda yıllık artış %13,55 ile ana harcama grupları arasında en düşük oldu; en yüksek yıllık artış %48,43 ile eğitimde görüldü.",
        karsilastirma: [
          { etiket: "Eğitim", deger: 48.43, en: { etiket: "Education" } },
          { etiket: "Konut", deger: 39.82, en: { etiket: "Housing" } },
          { etiket: "Ulaştırma", deger: 35.03, en: { etiket: "Transport" } },
          { etiket: "Gıda", deger: 31.5, en: { etiket: "Food" } },
          { etiket: "Genel TÜFE", deger: 30.08, en: { etiket: "Headline CPI" } },
          { etiket: "Giyim ve ayakkabı", deger: 13.55, vurgu: true, en: { etiket: "Clothing and footwear" } }
        ],
        olcek: 50,
        orneklem: "Yıllık değişim (%), Kasım 2026, seçilmiş ana harcama grupları · TÜİK, 3 Aralık 2026'da açıklandı",
        ozet: "Kasım verilerinden öne çıkanlar:",
        maddeler: [
          "Aylık artış en yüksek %2,24 ile gıda ve alkolsüz içeceklerde oldu; bilgi ve iletişim grubu %0,02 düşüşle fiyatları gerileyen tek ana grup oldu.",
          "12 aylık ortalama enflasyon Ekim'deki %31,23'ten %31,13'e indi; Endeks24'e göre bu oran, Aralık'ta yenilenen kira sözleşmelerinde artışın üst sınırını belirliyor.",
          "Çekirdek enflasyon (C endeksi) yıllık %28,28'den %27,92'ye geriledi."
        ],
        onemi: "Giyimde yıllık fiyat artışı genel enflasyonun yarısından az; Ekim'de de grup %13,38 ile en düşük artışı göstermişti (Sayı 4). Kira artışlarının üst sınırı genel enflasyona bağlıyken giyim fiyatlarındaki artışın sınırlı kalması, kategori kârlılığı açısından izlenen başlıklardan biri.",
        not: "Ana harcama grupları: TÜİK'in tüketici sepetini ayırdığı 13 grup. 12 aylık ortalama: Son 12 ayın endeks ortalamasının bir önceki 12 ayın ortalamasına göre değişimi. Çekirdek enflasyon (C): Enerji, gıda ve alkolsüz içecekler, alkollü içecekler, tütün ürünleri ve altın hariç fiyat değişimi.",
        kaynaklar: [
          {
            ad: "Forbes Türkiye · Kasım 2026 enflasyon verileri",
            url: "https://www.forbes.com.tr/ekonomi/kasim-ayi-enflasyonu-yuzde-1-11-yillik-enflasyon-yuzde-30-08-oldu",
            tip: "ikinci",
            en: { ad: "Forbes Türkiye · November 2026 inflation data" }
          },
          {
            ad: "Endeks24 · Yıllık enflasyon Kasım'da %30,08'e çıkıp yeniden %30'u aştı",
            url: "https://www.endeks24.com/yillik-enflasyon-kasimda-yuzde-30-08-e-cikip-yeniden-yuzde-30-u-asti",
            tip: "ikinci",
            en: { ad: "Endeks24 · Annual inflation rose to 30.08% in November, back above 30%" }
          },
          {
            ad: "Capital · TÜİK Kasım ayı enflasyon rakamlarını açıkladı",
            url: "https://www.capital.com.tr/haberler/tum-haberler/tuik-2026-yili-kasim-ayi-enflasyon-rakamlarini-acikladi",
            tip: "ikinci",
            en: { ad: "Capital · TurkStat publishes November inflation figures" }
          },
          {
            ad: "Haberler.com · Kasım enflasyonu: ana harcama grupları",
            url: "https://www.haberler.com/haber/kasim-enflasyonu-kac-cikti-20489425-haberi/",
            tip: "ikinci",
            en: { ad: "Haberler.com · November inflation: main expenditure groups" }
          }
        ],
        en: {
          kisa: "November inflation",
          tarih: "3 Dec",
          tur: "Official data",
          deger: "13.55%",
          baslik: "Annual clothing price rise was 13.55% in November",
          metin: "According to data published by TurkStat on 3 December, consumer prices rose 1.11% month on month and 30.08% year on year in November; annual inflation rose above 30% again after staying below it in September and October. The annual increase in the clothing and footwear group was the lowest among the main expenditure groups at 13.55%; the highest annual increase was in education at 48.43%.",
          orneklem: "Annual change (%), November 2026, selected main expenditure groups · TurkStat, published 3 December 2026",
          ozet: "Highlights from the November data:",
          maddeler: [
            "The highest monthly increase was in food and non-alcoholic beverages at 2.24%; information and communication was the only main group where prices fell, by 0.02%.",
            "The 12-month average inflation rate eased from 31.23% in October to 31.13%; according to Endeks24, this rate sets the cap on increases for leases renewed in December.",
            "Annual core inflation (C index) fell from 28.28% to 27.92%."
          ],
          onemi: "The annual price rise in clothing is less than half the headline rate; in October, too, the group showed the lowest increase at 13.38% (Issue 4). With the cap on rent increases linked to headline inflation, the limited rise in clothing prices is one of the issues watched for category profitability.",
          not: "Main expenditure groups: the 13 groups into which TurkStat divides the consumer basket. 12-month average: the change in the average index of the last 12 months compared with the average of the previous 12 months. Core inflation (C): price change excluding energy, food and non-alcoholic beverages, alcoholic beverages, tobacco products and gold."
        }
      },
      etkinlikler: [
        {
          ad: "Asgari Ücret Tespit Komisyonu ilk toplantısı",
          tur: "Toplantı",
          baslangic: "2026-12-09",
          bitis: "2026-12-09",
          yer: "Ankara",
          aciklama: "2027 asgari ücretini belirleyecek komisyon, Çalışma ve Sosyal Güvenlik Bakanlığı'nda saat 11.00'de ilk kez toplanacak.",
          url: "https://www.cnnturk.com/yerel-haberler/ankara/asgari-ucret-tespit-komisyonu-ilk-toplantisini-9-aralikta-yapacak-3500495",
          en: {
            ad: "First meeting of the Minimum Wage Determination Commission",
            tur: "Meeting",
            yer: "Ankara",
            aciklama: "The commission that will set the 2027 minimum wage will meet for the first time at the Ministry of Labour and Social Security at 11:00."
          }
        },
        {
          ad: "Mavi dokuz aylık sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-09",
          bitis: "2026-12-09",
          yer: "Borsa İstanbul",
          aciklama: "Mavi, Şubat–Ekim dönemi sonuçlarını açıklayacak; şirketin finansal takvimine göre sonuç sunumu 10 Aralık'ta.",
          url: "https://mavicompany.com/en/investor-relations/financial-calendar",
          en: {
            ad: "Mavi nine-month results",
            tur: "Company results",
            yer: "Borsa Istanbul",
            aciklama: "Mavi will publish its February–October results; according to the company's financial calendar, the results webcast is on 10 December."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-12-10",
          bitis: "2026-12-10",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun yılın son toplantısı. Ekim'deki toplantıda politika faizi %37'den %36'ya indirilmişti.",
          url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Takvim",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's last meeting of the year. At the October meeting the policy rate was cut from 37% to 36%."
          }
        },
        {
          ad: "Ekim ayı perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-12-11",
          bitis: "2026-12-11",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı ticaret satış hacmi verilerini açıklayacak; giyimde satılan miktarın yönü görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October trade sales volume data, showing the direction of quantities sold in clothing."
          }
        },
        {
          ad: "Aralık ayı tüketici güveni",
          tur: "Veri günü",
          baslangic: "2026-12-21",
          bitis: "2026-12-21",
          yer: "TÜİK",
          aciklama: "TÜİK ve Merkez Bankası'nın tüketici güven endeksi; Kasım'da endeks 86,8'e yükselmişti (Sayı 6).",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "December consumer confidence",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "The consumer confidence index of TurkStat and the Central Bank; in November the index rose to 86.8 (Issue 6)."
          }
        },
        {
          ad: "Aralık ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2027-01-04",
          bitis: "2027-01-04",
          yer: "TÜİK",
          aciklama: "TÜİK, 2026'nın son enflasyon verisini açıklayacak. Tarih Endeks24'ün haberinden; TÜİK'in 2027 takviminden doğrulanamadı.",
          url: "https://www.endeks24.com/yillik-enflasyon-kasimda-yuzde-30-08-e-cikip-yeniden-yuzde-30-u-asti",
          en: {
            ad: "December inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish the last inflation data of 2026. The date is taken from an Endeks24 report; it could not be verified against TurkStat's 2027 calendar.",
            tahminiMetin: "4 January (estimated)"
          },
          tahmini: true,
          tahminiMetin: "4 Ocak (tahmini)"
        },
        {
          ad: "Salon International de la Lingerie ve Interfilière Paris",
          tur: "Fuar",
          baslangic: "2027-01-16",
          bitis: "2027-01-18",
          yer: "Paris",
          aciklama: "İç giyim, ev giyimi ve mayo markaları ile bu kategorilere kumaş ve malzeme sağlayan üreticilerin bir araya geldiği uluslararası fuar; Porte de Versailles fuar alanında.",
          url: "https://saloninternationaldelalingerie.com/salon-international-de-la-lingerie-en/",
          en: {
            ad: "Salon International de la Lingerie and Interfilière Paris",
            tur: "Trade fair",
            yer: "Paris",
            aciklama: "International trade fair bringing together intimates, loungewear and swimwear brands and makers of fabrics and materials for these categories; at the Porte de Versailles exhibition centre."
          }
        }
      ],
      en: {
        donem: "30 November – 6 December 2026",
        yayin: "6 December 2026",
        sonraki: "Sunday, 13 December",
        gundemNotu: "2 Türkiye, 4 global"
      }
    },
    {
      no: 7,
      donem: "23–29 Kasım 2026",
      yayin: "29 Kasım 2026",
      sonraki: "6 Aralık Pazar",
      okuma: 7,
      gundemNotu: "3 Türkiye, 2 dünya",
      birDakika: [
        {
          baslik: "AVM'lerde giyimde metrekare başına ciro Ekim'de yıllık %24 arttı; genel enflasyon %29,8, giyim ve ayakkabı fiyatlarındaki yıllık artış %13,38'di.",
          anlam: "Giyim cirosu genel enflasyonun gerisinde, giyim fiyatlarındaki artışın ise üzerinde kaldı; AVM ziyaretçi sayısı da yıllık %6,5 arttı. Seriler farklı kapsamda olduğundan bu karşılaştırma yaklaşık bir gösterge.",
          ref: "ana",
          en: {
            baslik: "Clothing sales per square metre in shopping malls rose 24% year on year in October; headline inflation was 29.8% and the annual rise in clothing and footwear prices 13.38%.",
            anlam: "Clothing turnover lagged headline inflation but outpaced the rise in clothing prices; mall visitor numbers also rose 6.5% year on year. As the series differ in scope, this comparison is only an approximate indicator."
          }
        },
        {
          baslik: "Reuters'a göre Shein'in Avrupa geliri üçüncü çeyrekte %27,6 düştü.",
          anlam: "Şirket, Avrupa'daki ticaret politikası değişiklikleri nedeniyle fiyatlarını artırdığını ve talebin bunun sonucunda zayıfladığını açıkladı. CEO Sky Xu'ya göre Avrupa'da toparlanma, teslimatların çoğunun Avrupa'daki depolardan yapılacağı 2027'nin ikinci yarısını bulabilir.",
          ref: "h1",
          en: {
            baslik: "According to Reuters, Shein's revenue in Europe fell 27.6% in the third quarter.",
            anlam: "The company said it raised prices in Europe to reflect changes to European trade policy and that demand softened as a result. According to CEO Sky Xu, a recovery in Europe may not come until the second half of 2027, when most deliveries will be made from European warehouses."
          }
        },
        {
          baslik: "Giyim sanayicileri derneği TGSD, 2027'de asgari ücrete Ocak'ta %18,3, Temmuz'da %8,7 artış önerdi.",
          anlam: "Öneri, Aralık'ta toplanması beklenen Asgari Ücret Tespit Komisyonu öncesinde gündeme geldi. TGSD'ye göre tekstil ve hazır giyim istihdamı Aralık 2022'den Ağustos 2026'ya 372 bin kişi azaldı.",
          ref: "h2",
          en: {
            baslik: "Clothing manufacturers' association TGSD proposed raising the minimum wage by 18.3% in January and 8.7% in July 2027.",
            anlam: "The proposal comes ahead of the Minimum Wage Determination Commission, expected to meet in December. According to TGSD, employment in textiles and ready-made clothing fell by 372 thousand people between December 2022 and August 2026."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "AVM cirosu",
        kategori: "tr",
        tarih: "27 Kasım",
        tur: "Sektör verisi",
        okumaSuresi: 2,
        baslik: "AVM'lerde giyim cirosu Ekim'de yıllık %24 arttı",
        ozet: "Alışveriş Merkezleri ve Yatırımcıları Derneği (AYD) ile Akademetre Research'ün 27 Kasım'da yayımlanan AVM Metrekare Verimlilik Endeksi'ne göre AVM'lerde metrekare başına ciro Ekim 2026'da geçen yılın aynı ayına göre nominal olarak %27,3 arttı. Giyimde artış %24, ayakkabıda %18,6 oldu. Aynı dönemde TÜİK'in açıkladığı yıllık enflasyon %29,8'di.",
        ek: "Türkiye genelinde metrekare başına ciro 22.436 TL oldu; İstanbul'da 27.015 TL, Anadolu'da 19.384 TL. Endeks aylık %6,4 artışla 5.885 puana çıktı. Aylık bazda en yüksek artış %12,1 ile giyimde görüldü; ayakkabıda aylık artış %8,2 oldu. Ziyaretçi endeksi Eylül'deki 94'ten 98'e yükseldi; bu, aylık %4,3, yıllık %6,5 artış anlamına geliyor. Elips Haber'in aktardığına göre yıllık ciro artışı sekiz kategoriden yalnızca dördünde enflasyonun üzerinde gerçekleşti ve genel artış reel bazda yaklaşık %2'lik bir daralmaya işaret ediyor.",
        onemi: "Giyimde yıllık ciro artışı genel enflasyonun yaklaşık 6 puan altında kaldı, ancak TÜİK'e göre giyim ve ayakkabı fiyatlarındaki yıllık artış Ekim'de %13,38'di (Sayı 4); iki seri farklı kapsamda olduğundan birebir karşılaştırılamaz. 11 Aralık'ta açıklanacak Ekim perakende satış hacmi verisi AVM'lere özel olmasa da giyimde satılan miktarın yönüne dair ipucu verecek.",
        bolumler: [
          {
            baslik: "Ekim 2026, yıllık nominal değişim (metrekare başına ciro)",
            maddeler: [
              "Genel: %27,3 (yıllık TÜFE: %29,8).",
              "Eğlence ve hobi: %55 · Teknoloji: %45,4 · Kişisel bakım ve kozmetik: %33,7 · Yiyecek-içecek: %30.",
              "Giyim: %24 · Ayakkabı: %18,6 · Diğer: %17,3 · Hipermarket: %11,7."
            ]
          },
          {
            baslik: "Eylül → Ekim, aylık değişim",
            maddeler: [
              "Endeks: 5.885 puan (%6,4 artış).",
              "Giyim: %12,1 · Eğlence ve hobi: %9,7 · Ayakkabı: %8,2 · Diğer: %6,3 · Hipermarket: %4,6 · Yiyecek-içecek: %4 · Kişisel bakım: %1,3 · Teknoloji: -%6,8.",
              "Ziyaretçi endeksi: 94 → 98 (aylık %4,3, yıllık %6,5 artış; Ekim 2025'te 92)."
            ]
          },
          {
            baslik: "Metrekare başına ciro, Ekim 2026",
            maddeler: [
              "Türkiye geneli: 22.436 TL · İstanbul: 27.015 TL · Anadolu: 19.384 TL."
            ]
          }
        ],
        not: "AVM Metrekare Verimlilik Endeksi: AYD ile Akademetre Research'ün AVM'lerdeki kiralanabilir alanın metrekaresi başına düşen cironun değişimini izleyen aylık endeksi; enflasyondan arındırılmamış (nominal) değerlerle hesaplanır. Reel değişim: Nominal artıştan enflasyonun etkisi çıkarıldığında kalan değişim. Endeks yalnızca AVM'lerdeki mağazaları kapsar; cadde mağazaları ve online satışlar dahil değildir.",
        kapak: {
          gorsel: "kapak-sayi7.jpg",
          gorselAciklama: "Solda kemerli çatılı bir alışveriş merkezi cephesi, vitrinlerinde pembe bir elbise ve nane yeşili bir tişört; ortada yarı saydam bir kartta kesikli çizgiye ulaşan lavanta rengi bir sütun ve onun biraz altında kalan, üstünde sarı bir nokta olan pembe bir sütun; sağda lavanta ve pembe iki insan figürü, nane yeşili bir alışveriş çantası ve üstlerinde sağa kıvrılan sarı bir ok",
          en: { gorselAciklama: "On the left, a shopping mall facade with an arched roof, with a pink dress and a mint-green T-shirt in its windows; in the centre, inside a translucent card, a lavender bar reaching a dashed line and a slightly shorter pink bar with a yellow dot on top; on the right, two lavender and pink human figures, a mint-green shopping bag and a yellow arrow curving to the right above them" }
        },
        kaynaklar: [
          {
            ad: "Bisektör · AVM Metrekare Verimlilik Endeksi, Ekim 2026",
            url: "https://www.bisektor.com/avm-metrekare-verimlilik-endeksi-2/",
            tip: "ikinci",
            en: { ad: "Bisektör · Shopping Mall Square Metre Productivity Index, October 2026" }
          },
          {
            ad: "Ekotürk · AVM'lerde metrekare başına ciro artışı enflasyonun altında kaldı",
            url: "https://www.ekoturk.com/gundem/avmlerde-metrekare-basina-ciro-ekimde-yuzde-27-3-artti",
            tip: "ikinci",
            en: { ad: "Ekotürk · Growth in mall sales per square metre stayed below inflation" }
          },
          {
            ad: "Elips Haber · AVM endeksi: Ziyaretçi sayısı arttı",
            url: "https://www.elipshaber.com/avm-endeksi-aciklandi-ziyaretci-sayisi-artti-harcama-geriledi",
            tip: "ikinci",
            en: { ad: "Elips Haber · Mall index: visitor numbers rose" }
          },
          {
            ad: "Euronews · TÜİK Ekim 2026 enflasyonu",
            url: "https://tr.euronews.com/2026/11/03/ekimde-yillik-enflasyon-tuik-yuzde-2977-enag-yuzde-4512-acikladi",
            tip: "ikinci",
            en: { ad: "Euronews · TurkStat October 2026 inflation" }
          }
        ],
        en: {
          kisa: "Mall turnover",
          tarih: "27 Nov",
          tur: "Industry data",
          baslik: "Clothing turnover in malls rose 24% year on year in October",
          ozet: "According to the Shopping Mall Square Metre Productivity Index of the Council of Shopping Centers – Türkiye (AYD) and Akademetre Research, published on 27 November, turnover per square metre in shopping malls rose 27.3% in nominal terms in October 2026 compared with the same month last year. The increase was 24% in clothing and 18.6% in footwear. Annual inflation published by TurkStat for the same period was 29.8%.",
          ek: "Turnover per square metre was ₺22,436 across Türkiye, ₺27,015 in Istanbul and ₺19,384 in Anatolia. The index rose 6.4% month on month to 5,885 points. The largest monthly increase was in clothing at 12.1%; footwear rose 8.2% month on month. The visitor index rose from 94 in September to 98, a 4.3% monthly and 6.5% annual increase. According to Elips Haber, annual turnover growth outpaced inflation in only four of the eight categories, and the overall increase points to a contraction of about 2% in real terms.",
          onemi: "Annual turnover growth in clothing was about 6 points below headline inflation, but according to TurkStat the annual rise in clothing and footwear prices was 13.38% in October (Issue 4); as the two series differ in scope, they cannot be compared one to one. October retail sales volume data due on 11 December, though not specific to malls, will give a clue to the direction of quantities sold in clothing.",
          bolumler: [
            {
              baslik: "October 2026, annual nominal change (turnover per square metre)",
              maddeler: [
                "Overall: 27.3% (annual CPI: 29.8%).",
                "Entertainment and hobby: 55% · Technology: 45.4% · Personal care and cosmetics: 33.7% · Food and beverage: 30%.",
                "Clothing: 24% · Footwear: 18.6% · Other: 17.3% · Hypermarket: 11.7%."
              ]
            },
            {
              baslik: "September → October, monthly change",
              maddeler: [
                "Index: 5,885 points (up 6.4%).",
                "Clothing: 12.1% · Entertainment and hobby: 9.7% · Footwear: 8.2% · Other: 6.3% · Hypermarket: 4.6% · Food and beverage: 4% · Personal care: 1.3% · Technology: -6.8%.",
                "Visitor index: 94 → 98 (up 4.3% month on month and 6.5% year on year; 92 in October 2025)."
              ]
            },
            {
              baslik: "Turnover per square metre, October 2026",
              maddeler: [
                "Türkiye overall: ₺22,436 · Istanbul: ₺27,015 · Anatolia: ₺19,384."
              ]
            }
          ],
          not: "Shopping Mall Square Metre Productivity Index: a monthly index by AYD and Akademetre Research tracking the change in turnover per square metre of leasable area in shopping malls; it is calculated in nominal terms, not adjusted for inflation. Real change: the change remaining once the effect of inflation is removed from the nominal increase. The index covers only stores in shopping malls; high-street stores and online sales are not included."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "Shein",
          kategori: "moda",
          tarih: "25 Kasım",
          tur: "Şirket sonuçları",
          baslik: "Shein'in Avrupa geliri AB ücretleriyle %27,6 düştü",
          ozet: "Shein, 25 Kasım'da açıkladığı üçüncü çeyrek sonuçlarında net hasılatının yıllık %5,9 düşüşle 10,3 milyar dolar olduğunu bildirdi. Şirketin açıklamasına göre Avrupa'da ticaret politikasındaki değişiklikleri yansıtmak için fiyatlar artırıldı ve talep bunun sonucunda zayıfladı. Reuters'ın aktardığına göre şirketin Avrupa geliri %27,6 düşüşle 2,98 milyar dolara geriledi.",
          ek: "Reuters'a göre bu sonuçlar, AB'nin e-ticaret ithalatına uyguladığı 3 euroluk ücretin etkisini gösteren ilk sonuçlar; AB, Kasım başından itibaren e-ticaret kolilerine 2 euroluk ek ücret de uygulamaya başladı. Shein'in açıklamasına göre Avrupa'daki teslimatların %40'tan fazlası yerel depolardan yapılıyor; bu oranın yıl sonunda yaklaşık %50'ye çıkması bekleniyor. CEO Sky Xu, analistlerle yaptığı toplantıda Avrupa'daki satışların, teslimatların çoğunun Avrupa'daki depolardan yapılacağı 2027'nin ikinci yarısına kadar toparlanmayabileceğini söyledi.",
          onemi: "Shein örneğinde düşük değerli kolilere getirilen ücretler, sınır ötesi e-ticaretin Avrupa'daki fiyat avantajını daralttı ve şirket yanıtını yerel depolara kayarak verdi. Bu, Avrupa'da mağaza ve yerel stokla satış yapan moda perakendecileri için rekabet koşullarını değiştiren bir gelişme; ucuz sınır ötesi rakiplerin fiyat baskısının ne ölçüde azalacağı önümüzdeki çeyreklerde izlenecek.",
          not: "Sınır ötesi e-ticaret: Ürünlerin tüketiciye başka bir ülkedeki depodan, genellikle tek tek koliler hâlinde gönderildiği satış modeli. Yerel depo: Ürünlerin satıldığı bölgede (burada Avrupa'da) tutulduğu ve oradan gönderildiği depo.",
          kaynaklar: [
            {
              ad: "Shein · 2026 üçüncü çeyrek sonuçları",
              url: "https://ir.sheingroup.com/system/files-encrypted/nasdaq_kms/news/2026/11/25/5-06-03/3Q26_Press_Release_vF.pdf",
              tip: "resmi",
              en: { ad: "Shein · Third quarter 2026 results" }
            },
            {
              ad: "Reuters (Yahoo Finance) · Shein, ücretler nedeniyle toparlanmanın zaman alacağını söyledi",
              url: "https://finance.yahoo.com/small-business/articles/shein-warns-recovery-time-e-120123863.html",
              tip: "ikinci",
              en: { ad: "Reuters (Yahoo Finance) · Shein warns recovery will take time as e-commerce fees bite" }
            },
            {
              ad: "FashionUnited · Shein, Avrupa'da toparlanmanın yavaş olacağını söyledi",
              url: "https://fashionunited.uk/news/business/shein-warns-of-slow-european-recovery-as-eu-import-fees-cut-sales/2026112691577",
              tip: "ikinci",
              en: { ad: "FashionUnited · Shein warns of slow European recovery as EU import fees cut sales" }
            }
          ],
          en: {
            kisa: "Shein",
            tarih: "25 Nov",
            tur: "Company results",
            baslik: "Shein's European revenue falls 27.6% on EU fees",
            ozet: "Shein reported in its third-quarter results on 25 November that net revenues fell 5.9% year on year to $10.3 billion. According to the company, it raised prices in Europe to reflect changes to trade policy, and demand softened as a result. According to Reuters, the company's revenue in Europe fell 27.6% to $2.98 billion.",
            ek: "According to Reuters, these are the first results to show the effect of the EU's €3 fee on e-commerce imports; from the start of November, the EU also began imposing an additional €2 fee on e-commerce parcels. According to Shein, more than 40% of its European deliveries are made from local warehouses, a share expected to reach about 50% by the end of the year. CEO Sky Xu told analysts that sales in Europe might not recover until the second half of 2027, when most deliveries will be made from European warehouses.",
            onemi: "In Shein's case, fees on low-value parcels narrowed the price advantage of cross-border e-commerce in Europe, and the company responded by shifting to local warehouses. This changes the competitive conditions for fashion retailers selling through stores and local stock in Europe; how far price pressure from cheap cross-border rivals eases will be watched over the coming quarters.",
            not: "Cross-border e-commerce: a sales model in which products are sent to consumers from a warehouse in another country, usually as individual parcels. Local warehouse: a warehouse where products are held and shipped from within the region where they are sold (here, Europe)."
          }
        },
        {
          id: "h2",
          kisa: "Asgari ücret önerisi",
          kategori: "isgucu",
          tarih: "23 ve 26 Kasım",
          tur: "Sektör önerisi",
          baslik: "Giyim sanayicilerinden asgari ücrete yılda iki artış önerisi",
          ozet: "Türkiye Giyim Sanayicileri Derneği (TGSD), Kasım ayı ekonomi raporu \"Sarmalın Kırılma Noktası\"nda 2027'de asgari ücrete yılda bir yerine iki kez, Ocak'ta %18,3 ve Temmuz'da %8,7 artış yapılmasını önerdi. Rapora göre her artış, sonraki altı ay için beklenen enflasyona göre belirlenecek; Ocak'taki artış 2026'daki alım gücü kaybını da telafi edecek.",
          ek: "TGSD'nin hesabı, Merkez Bankası'nın 2027 için %21'lik enflasyon ara hedefine ve derneğin 2027'nin ilk yarısı için %11,3, ikinci yarısı için %8,7'lik enflasyon tahminine dayanıyor; 2027 enflasyonu %24,3 olursa Temmuz artışının %10,4'e çıkması öngörülüyor. Dernek, bu modelle 2027 sonunda alım gücünün %6,3 artacağını hesaplıyor. Dernek ayrıca SGK prim desteğinin artırılmasını ve emek yoğun sektörlerde işçi başına aylık 3.500 TL'lik desteğin sürdürülmesini istiyor. TGSD'ye göre tekstil ve hazır giyim istihdamı Aralık 2022'de 1 milyon 222 binden Ağustos 2026'da 850 bine indi. TGSD Başkanı Toygar Narbay da 26 Kasım'da CNBC-e'de bu 372 bin kişilik istihdam kaybına dikkat çekti. Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan'a göre Asgari Ücret Tespit Komisyonu Aralık'ta toplanacak; ilk toplantının tarihi henüz açıklanmadı. 2026'da net asgari ücret 28.075,50 TL.",
          onemi: "Öneri bir sektör derneğinin görüşü ve komisyonun kararını bağlamıyor. Böyle bir model hayata geçerse ücret maliyeti yıl içinde iki kez değişir; bu da yıllık ücret bütçesini iki aşamalı hâle getirir. Emek yoğun perakende için komisyonun kararı ve Temmuz'da ara artış yapılıp yapılmayacağı, Aralık'ın yakından izlenecek başlıkları arasında.",
          not: "Ara hedef: Merkez Bankası'nın yıl sonu enflasyonu için açıkladığı ve para politikasına yön veren hedef. Alım gücü: Ücretle satın alınabilecek mal ve hizmet miktarı; ücret artışı enflasyonun üzerindeyse artar.",
          kaynaklar: [
            {
              ad: "Sözcü · Asgari ücrete ikili zam önerisi (TGSD raporu)",
              url: "https://www.sozcu.com.tr/asgari-ucrete-ikili-zam-onerisi-p383610",
              tip: "ikinci",
              en: { ad: "Sözcü · Two-step minimum wage increase proposal (TGSD report)" }
            },
            {
              ad: "CNBC-e · Hazır giyim sanayicilerinden iki aşamalı artış önerisi",
              url: "https://www.cnbce.com/haberler/hazir-giyim-sanayicilerinden-asgari-ucret-icin-iki-asamali-zam-onerisi-h42716",
              tip: "ikinci",
              en: { ad: "CNBC-e · Two-stage increase proposal from clothing manufacturers" }
            },
            {
              ad: "Sabah · 2027 asgari ücret görüşmeleri ne zaman başlayacak?",
              url: "https://www.sabah.com.tr/memurlar/haberler/2026/11/23/2027-asgari-ucret-gorusmeleri-ne-zaman-baslayacak-ilk-toplanti-tarihi-belli-oluyor",
              tip: "ikinci",
              en: { ad: "Sabah · When will the 2027 minimum wage talks begin?" }
            }
          ],
          en: {
            kisa: "Minimum wage proposal",
            tarih: "23 and 26 Nov",
            tur: "Industry proposal",
            baslik: "Clothing manufacturers propose two minimum wage increases a year",
            ozet: "In its November economic report \"The Breaking Point of the Spiral\", the Turkish Clothing Manufacturers' Association (TGSD) proposed raising the minimum wage twice a year instead of once in 2027: by 18.3% in January and 8.7% in July. According to the report, each increase would be set according to expected inflation for the following six months; the January increase would also make up for the loss of purchasing power in 2026.",
            ek: "TGSD's calculation is based on the Central Bank's 21% interim inflation target for 2027 and the association's inflation forecasts of 11.3% for the first half and 8.7% for the second half of 2027; if 2027 inflation is 24.3%, the July increase is projected to rise to 10.4%. The association calculates that this model would raise purchasing power by 6.3% by the end of 2027. The association is also calling for higher social security premium support and for maintaining the monthly ₺3,500 per-worker support in labour-intensive sectors. According to TGSD, employment in textiles and ready-made clothing fell from 1 million 222 thousand in December 2022 to 850 thousand in August 2026. TGSD Chairman Toygar Narbay also highlighted this loss of 372 thousand jobs on CNBC-e on 26 November. According to Labour and Social Security Minister Vedat Işıkhan, the Minimum Wage Determination Commission will meet in December; the date of the first meeting has not yet been announced. The net minimum wage in 2026 is ₺28,075.50.",
            onemi: "The proposal is the view of an industry association and does not bind the commission's decision. If such a model were adopted, wage costs would change twice during the year, turning the annual wage budget into a two-stage one. For labour-intensive retail, the commission's decision and whether there will be an interim increase in July are among the issues to watch closely in December.",
            not: "Interim target: the year-end inflation target announced by the Central Bank that guides monetary policy. Purchasing power: the quantity of goods and services that can be bought with a wage; it rises if wage growth exceeds inflation."
          }
        },
        {
          id: "h3",
          kisa: "Hane kredileri",
          kategori: "tr",
          tarih: "27 Kasım",
          tur: "Resmî rapor",
          baslik: "Merkez Bankası: Kredi kartı ve KMH büyümesi yavaşladı",
          ozet: "Merkez Bankası'nın 27 Kasım'da yayımladığı Finansal İstikrar Raporu'na göre bireysel kredilerdeki yavaşlama özellikle yılın ikinci yarısında belirginleşti. Raporda, limitlerin gelirle uyumlu hâle getirilmesinin ardından bireysel kredi kartı ve kredili mevduat hesabı (KMH) limit ve bakiye büyümelerinin yavaşladığı belirtildi.",
          ek: "Forbes Türkiye'nin aktardığına göre bireysel kredilerin yıllık büyümesi yıl başındaki %47'den Kasım başında %33'e indi; bireysel kredilerde takipteki alacak oranı 2025 sonundaki %4'ten %5,5'e yükseldi, kredi kartlarında bu oran %5,9. Rapora göre teminatsız kredilerdeki bakiye yüksek borçlu ve yüksek limitli bireylerde yoğunlaşıyor ve ödeme gecikmeleri yüksek borca sahip bireylerde daha belirgin. Hanelerin toplam borçluluğu ise uzun vadeli teminatlı kredilerin milli gelire oranla gerilemesi nedeniyle düşük seyrediyor.",
          onemi: "Kart limitlerinin gelire bağlanması ve bireysel kredilerdeki yavaşlama, hanelerin kartla harcama imkânının daha yavaş büyüdüğüne işaret ediyor; kartla ve taksitle yapılan giyim alışverişi açısından bu, izlenecek bir başlık. Ödeme gecikmelerinin yüksek borçlu bireylerde yoğunlaşması, talebin hangi müşteri gruplarında daha kırılgan olabileceği sorusunu gündeme getiriyor.",
          not: "Finansal İstikrar Raporu: Merkez Bankası'nın yılda iki kez yayımladığı, finansal sistemdeki riskleri değerlendiren rapor. KMH (kredili mevduat hesabı): Banka hesabına tanımlanan ve eksi bakiyeye düşülebilen kredi. Takipteki alacak oranı: Ödemesi gecikmiş ve tahsili şüpheli hâle gelmiş kredilerin toplam kredilere oranı. Teminatsız kredi: İhtiyaç kredisi ve kredi kartı gibi karşılığında ipotek ya da rehin alınmayan kredi.",
          kaynaklar: [
            {
              ad: "CNN Türk (AA) · TCMB Finansal İstikrar Raporu yayımlandı",
              url: "https://www.cnnturk.com/ekonomi/tcmb-finansal-istikrar-raporu-yayimlandi-3498914",
              tip: "ikinci",
              en: { ad: "CNN Türk (AA) · CBRT publishes Financial Stability Report" }
            },
            {
              ad: "Akşam · TCMB Finansal İstikrar Raporu yayımlandı",
              url: "https://www.aksam.com.tr/guncel/tcmb-finansal-istikrar-raporu-yayimlandi/haber-1717897",
              tip: "ikinci",
              en: { ad: "Akşam · CBRT publishes Financial Stability Report" }
            },
            {
              ad: "Forbes Türkiye · Finansal İstikrar Raporu: Kredi büyümesi yavaşladı",
              url: "https://www.forbes.com.tr/para-yatirim/tcmb-finansal-istikrar-raporu-yayimlandi-kredi-buyumesi-yavasladi-fon-cikislari-tl-mevduata-yoneldi",
              tip: "ikinci",
              en: { ad: "Forbes Türkiye · Financial Stability Report: loan growth slowed" }
            }
          ],
          en: {
            kisa: "Household credit",
            tarih: "27 Nov",
            tur: "Official report",
            baslik: "Central Bank: credit card and overdraft growth slowed",
            ozet: "According to the Financial Stability Report published by the Central Bank on 27 November, the slowdown in retail loans became particularly pronounced in the second half of the year. The report said that, after limits were aligned with income, the growth of limits and balances on personal credit cards and overdraft accounts slowed.",
            ek: "According to Forbes Türkiye, annual growth in retail loans fell from 47% at the start of the year to 33% at the beginning of November; the non-performing loan ratio for retail loans rose from 4% at the end of 2025 to 5.5%, and the ratio for credit cards is 5.9%. According to the report, balances on unsecured loans are concentrated among highly indebted individuals with high limits, and payment delays are more pronounced among individuals with high debt. Households' overall indebtedness remains low because long-term secured loans have declined relative to national income.",
            onemi: "The linking of card limits to income and the slowdown in retail lending suggest that households' capacity to spend by card is growing more slowly; this is an issue to watch for clothing purchases made by card and in instalments. The concentration of payment delays among highly indebted individuals raises the question of which customer groups' demand may be more fragile.",
            not: "Financial Stability Report: a report published twice a year by the Central Bank assessing risks in the financial system. Overdraft account: credit attached to a bank account that allows a negative balance. Non-performing loan ratio: the ratio of overdue loans whose collection has become doubtful to total loans. Unsecured loan: credit such as consumer loans and credit cards for which no mortgage or collateral is taken."
          }
        },
        {
          id: "h4",
          kisa: "İflas uyarısı",
          kategori: "tr",
          tarih: "23 Kasım",
          tur: "Sektör açıklaması",
          baslik: "Ege hazır giyim ihracatçılarından 2027 için iflas uyarısı",
          ozet: "Ege Hazır Giyim ve Konfeksiyon İhracatçıları Birliği Başkanı Çağlar Bağcı, 23 Kasım'da Bloomberg HT'ye yaptığı açıklamada \"Mart ve Nisan aylarında ciddi bir iflas dalgası gelebilir\" dedi ve bunun yalnızca hazır giyimi değil tüm sektörleri etkileyebileceğini söyledi. Bağcı, \"Umuyorum yanılırım\" diye ekledi.",
          ek: "Bloomberg HT'nin aktardığına göre Türkiye'nin hazır giyim ihracatı Ekim'de %14 düşüşle 1,3 milyar dolar oldu, Ege'de düşüş %10'du (Ticaret Bakanlığı ve TİM verilerine göre düşüş %14,1, Sayı 4). Bağcı, hazır giyim ihracatının 2026'yı yaklaşık %10, Ege'nin yaklaşık %5 kayıpla kapatmasını beklediğini; yılbaşından bu yana enflasyonun yaklaşık %22–23, dolar kurunun ise yaklaşık %12 arttığını söyledi. Bağcı, fiilen %0,8–1 düzeyinde olduğunu söylediği döviz dönüşüm desteğinin yeniden %3'e, emek yoğun sektörlerde çalışan başına 3.500 TL olan istihdam desteğinin 6.000 TL'ye çıkarılmasını istedi. Bağcı'ya göre savaşların sona ermesi ve ABD Merkez Bankası'nın (Fed) faiz indirmesi hâlinde iflas dalgası önlenebilir.",
          onemi: "Uyarı bir veri değil, ihracatçı bir birlik başkanının değerlendirmesi. Kurdaki artışın enflasyonun gerisinde kalması ihracat ağırlıklı üreticilerin maliyet baskısını artırıyor; bu üreticilerin bir kısmı yurt içindeki moda perakendesine de üretim yaptığından, 2027'nin ilk aylarında tedarikçilerin finansal dayanıklılığı sorusu gündeme geliyor.",
          not: "Döviz dönüşüm desteği: İhracatçının döviz gelirini Türk lirasına çevirirken aldığı ek destek. İstihdam desteği: Emek yoğun sektörlerde çalışan başına işverene sağlanan destek. Fed: ABD Merkez Bankası.",
          kaynaklar: [
            {
              ad: "Bloomberg HT · Hazır giyim sektöründen 2027 için iflas dalgası uyarısı",
              url: "https://www.bloomberght.com/hazir-giyim-sektorunden-2027-icin-iflas-dalgasi-uyarisi-3795454",
              tip: "ikinci",
              en: { ad: "Bloomberg HT · Clothing sector warns of a wave of bankruptcies in 2027" }
            }
          ],
          en: {
            kisa: "Bankruptcy warning",
            tarih: "23 Nov",
            tur: "Industry statement",
            baslik: "Aegean clothing exporters warn of bankruptcies in 2027",
            ozet: "Çağlar Bağcı, Chairman of the Aegean Ready-to-Wear and Apparel Exporters' Association, told Bloomberg HT on 23 November that \"a serious wave of bankruptcies may come in March and April\" and said this could affect not only clothing but all sectors. Bağcı added: \"I hope I am wrong.\"",
            ek: "According to Bloomberg HT, Türkiye's clothing exports fell 14% to $1.3 billion in October, and the Aegean region's fell 10% (according to Ministry of Trade and TİM data, the decline was 14.1%, Issue 4). Bağcı said he expects clothing exports to end 2026 down about 10% and the Aegean's down about 5%, and that inflation has risen by about 22–23% since the start of the year while the dollar rate has risen by about 12%. Bağcı called for the foreign-exchange conversion support, which he said is effectively 0.8–1%, to be raised back to 3%, and for the employment support in labour-intensive sectors to be raised from ₺3,500 to ₺6,000 per employee. According to Bağcı, the wave of bankruptcies could be averted if the wars end and the US Federal Reserve (Fed) cuts rates.",
            onemi: "The warning is not data but the assessment of the chairman of an exporters' association. The dollar rate rising less than inflation increases cost pressure on export-oriented manufacturers; as some of these manufacturers also produce for domestic fashion retail, the question of suppliers' financial resilience in the first months of 2027 arises.",
            not: "Foreign-exchange conversion support: additional support exporters receive when converting foreign-currency proceeds into Turkish lira. Employment support: support provided to employers per employee in labour-intensive sectors. Fed: the US Federal Reserve."
          }
        },
        {
          id: "h5",
          kisa: "Bangladeş",
          kategori: "moda",
          tarih: "26 Kasım",
          tur: "Tedarik",
          baslik: "Reuters: Markalar Bangladeş'ten Hindistan'a sipariş kaydırdı",
          ozet: "Reuters'ın 26 Kasım tarihli özel haberinde görüştüğü ve adı verilmeyen üç fabrika sahibine göre küresel moda markaları, Bangladeş'teki işçi eylemleri ve artan maliyetler nedeniyle 1–18 Kasım arasında yaklaşık 254 milyon dolarlık siparişi ağırlıkla Hindistan'a kaydırdı; bu, aylık siparişlerin yaklaşık onda birine karşılık geliyor. Aynı fabrika sahiplerine göre bu markalar arasında Zara, H&M, Marks & Spencer ve Celio var.",
          ek: "Inditex yorum yapmayı reddetti; M&S, H&M ve Celio Reuters'ın sorularını yanıtlamadı. Bangladeş Hazır Giyim Üreticileri ve İhracatçıları Birliği'ne (BGMEA) göre protestolar 400 milyon doları aşan üretim kaybına yol açtı; Reuters'ın tahminine göre Dakka çevresindeki fabrikalar 20–25 üretim günü kaybetti. Bangladeş hükümeti asgari ücrette %36'lık artışı onayladı; Reuters'a göre bu, son 40 yılın en düşük artışı. BGMEA yönetim kurulu üyesi M. Mohiuddin Chowdhury'ye göre rakip üretim merkezlerinde teslim süresi 60–90 gün, Bangladeş'te ise yaklaşık 120 gün. Chowdhury, \"Markalar sıkı teslim tarihlerine yetişme baskısı altındayken fiyat ikinci planda kalıyor\" dedi.",
          onemi: "Haber, büyük alıcıların tedarikte istikrara ve teslim süresine fiyat kadar önem verdiğini gösteren bir örnek. Kaymanın geçici mi kalıcı mı olacağı henüz belli değil; BGMEA yönetim kurulu üyesi Chowdhury de asıl zorluğun, geçici kaymalar kalıcı tedarik kararlarına dönüşmeden alıcıların güvenini yeniden kazanmak olduğunu söylüyor. Uzak Asya'dan tedarik eden perakendeciler için teslim süresi ve maliyet riskinin nasıl değişeceği izlenecek.",
          not: "BGMEA: Bangladeş'in hazır giyim üreticileri ve ihracatçılarının birliği. Teslim süresi: Siparişin verilmesinden ürünün teslimine kadar geçen süre.",
          kaynaklar: [
            {
              ad: "Reuters (Investing.com) · Küresel moda markaları Bangladeş'ten Hindistan'a sipariş kaydırıyor",
              url: "https://www.investing.com/news/stock-market-news/exclusiveglobal-fashion-brands-shift-orders-from-bangladesh-to-india-amid-unrest-5053435",
              tip: "ikinci",
              en: { ad: "Reuters (Investing.com) · Global fashion brands shift orders from Bangladesh to India amid unrest" }
            },
            {
              ad: "Reuters (bdnews24) · Küresel moda markaları Bangladeş'ten Hindistan'a sipariş kaydırıyor",
              url: "https://bdnews24.com/bangladesh/qn3rdn1k0m",
              tip: "ikinci",
              en: { ad: "Reuters (bdnews24) · Global fashion brands shift orders from Bangladesh to India amid unrest" }
            }
          ],
          en: {
            kisa: "Bangladesh",
            tarih: "26 Nov",
            tur: "Sourcing",
            baslik: "Reuters: brands shift orders from Bangladesh to India",
            ozet: "According to three unnamed factory owners quoted in a Reuters exclusive dated 26 November, global fashion brands diverted about $254 million of orders, mostly to India, between 1 and 18 November because of labour unrest and rising costs in Bangladesh; this corresponds to nearly a tenth of monthly orders. According to the same factory owners, the brands include Zara, H&M, Marks & Spencer and Celio.",
            ek: "Inditex declined to comment; M&S, H&M and Celio did not respond to Reuters' requests for comment. According to the Bangladesh Garment Manufacturers and Exporters Association (BGMEA), the protests caused production losses of more than $400 million; according to Reuters' estimate, factories around Dhaka lost 20–25 production days. The Bangladesh government approved a 36% minimum wage increase; according to Reuters, this is the smallest in four decades. According to BGMEA director M. Mohiuddin Chowdhury, lead times at rival hubs are 60–90 days, against about 120 days in Bangladesh. Chowdhury said: \"Price becomes secondary when brands are under pressure to meet strict delivery deadlines.\"",
            onemi: "The story is an example of large buyers giving stability and lead times as much weight as price in sourcing. Whether the shift will be temporary or permanent is not yet clear; BGMEA director Chowdhury also says the challenge is to restore buyers' confidence before temporary shifts become long-term sourcing decisions. How lead-time and cost risk change for retailers sourcing from the Far East will be watched.",
            not: "BGMEA: Bangladesh's association of garment manufacturers and exporters. Lead time: the time between placing an order and delivery of the product."
          }
        }
      ],
      takipte: [
        {
          baslik: "Ekonomik güven Kasım'da arttı, 100'ün altında kaldı",
          kategori: "tr",
          tarih: "24 ve 27 Kasım",
          onceki: { no: 3, id: "veri" },
          simdi: "TÜİK verilerine göre ekonomik güven endeksi Kasım'da %1,1 artışla 97,3'ten 98,4'e yükseldi. Perakende ticaret güveni %0,9 artışla 113,6'ya çıktı; alt endekslerde gelecek üç aya dair satış beklentisi %3,5 artarken son üç aydaki satışlar endeksi %0,7 geriledi.",
          kaynaklar: [
            {
              ad: "Forbes Türkiye · Ekonomik güven endeksi Kasım'da 98,4'e yükseldi",
              url: "https://www.forbes.com.tr/ekonomi/ekonomik-guven-endeksi-kasimda-yuzde-1-1-artisla-98-4-e-yukseldi",
              tip: "ikinci",
              en: { ad: "Forbes Türkiye · Economic confidence index rose to 98.4 in November" }
            },
            {
              ad: "Sabah · Hizmet ve perakende ticarette güven arttı (TÜİK)",
              url: "https://www.sabah.com.tr/ekonomi/tuik-uc-sektorde-guven-tablosunu-acikladi-hizmet-ve-perakende-ticarette-guven-artti-7708186",
              tip: "ikinci",
              en: { ad: "Sabah · Confidence rose in services and retail trade (TurkStat)" }
            }
          ],
          en: {
            baslik: "Economic confidence rose in November, stayed below 100",
            tarih: "24 and 27 Nov",
            simdi: "According to TurkStat, the economic confidence index rose 1.1% in November, from 97.3 to 98.4. Retail trade confidence rose 0.9% to 113.6; among its sub-indices, the sales expectation for the next three months rose 3.5%, while the index for sales over the past three months fell 0.7%."
          }
        }
      ],
      sinyal: {
        baslik: "Müşteri mağazada, kartla harcamanın büyümesi yavaşlıyor",
        metin: "Türkiye'den bu haftaki veriler iki yönü birlikte gösteriyor. AVM'lere gelen ziyaretçi sayısı geçen yılın üzerinde ve giyimde ciro artışı, farklı kapsamdaki fiyat serisiyle kıyaslandığında kategori fiyatlarındaki artışın üzerinde. Öte yandan Merkez Bankası'na göre kart limitlerinin gelire bağlanmasının ardından kredi kartı ve KMH kullanımındaki büyüme yavaşladı ve ödeme gecikmeleri yüksek borçlu kesimde yoğunlaşıyor. Yani mağaza trafiği tek başına talebin gücünü göstermiyor; harcamanın neyle ödendiği de belirleyici hâle geliyor.",
        dayanak: ["ana", "h3"],
        en: {
          baslik: "Customers are in the mall, but growth in card spending is slowing",
          metin: "This week's data from Türkiye show two sides at once. Visitor numbers at shopping malls are above last year's, and growth in clothing turnover, compared with a price series of different scope, is above the rise in category prices. On the other hand, according to the Central Bank, growth in credit card and overdraft use slowed after card limits were linked to income, and payment delays are concentrated among highly indebted borrowers. In other words, store traffic alone does not show the strength of demand; how spending is paid for is also becoming decisive."
        }
      },
      veri: {
        id: "veri",
        kisa: "Çorap ihracatı",
        kategori: "icgiyim",
        tarih: "28 Kasım",
        tur: "Dış ticaret verisi",
        deger: "846,8 mn $",
        baslik: "Çorap ihracatı dokuz ayda 846,8 milyon dolar oldu",
        metin: "Anadolu Ajansı'nın 28 Kasım'da aktardığı verilere göre Türkiye'nin çorap ihracatı 2026'nın Ocak–Eylül döneminde 846,8 milyon dolar, ithalatı 53,7 milyon dolar oldu; dış ticaret fazlası 793,1 milyon dolara ulaştı. İhracatta ilk sırada 168,8 milyon dolarla Almanya, ikinci sırada 145,1 milyon dolarla İngiltere yer aldı.",
        karsilastirma: [
          { etiket: "Almanya", deger: 168.8, vurgu: true, en: { etiket: "Germany" } },
          { etiket: "İngiltere", deger: 145.1, en: { etiket: "United Kingdom" } },
          { etiket: "Fransa", deger: 83.2, en: { etiket: "France" } },
          { etiket: "İspanya", deger: 61, en: { etiket: "Spain" } },
          { etiket: "Hollanda", deger: 50.2, en: { etiket: "Netherlands" } },
          { etiket: "İsveç", deger: 44.7, en: { etiket: "Sweden" } }
        ],
        olcek: 180,
        orneklem: "Milyon dolar, Ocak–Eylül 2026, ülkelere göre ihracat · Anadolu Ajansı, 28 Kasım 2026'da yayımlandı",
        ozet: "Anadolu Ajansı'nın derlediği verilerden öne çıkanlar:",
        maddeler: [
          "Ürün grubu tayt, konçlu çorap, soket, baskılı çorap, patik ve külotlu çorabı kapsıyor.",
          "AA'nın aktardığı TÜİK verilerine göre geçen yılın tamamında çorap ihracatı 1,2 milyar dolardı.",
          "Dokuz aylık rakam ile geçen yılın tamamına ait rakam aynı dönemi kapsamadığından birebir karşılaştırılamaz; haberde dokuz aylık rakamın geçen yılın aynı dönemine göre değişimi verilmedi."
        ],
        onemi: "İlk altı pazarın tamamının Avrupa'da olması, çorap ihracatının büyük ölçüde Avrupa talebine bağlı olduğunu gösteriyor. Dokuz aylık rakamın geçen yılın aynı dönemiyle karşılaştırması açıklanmadığından, ihracatın yönü bu veriden okunamıyor.",
        not: "Dış ticaret fazlası: İhracatın ithalattan fazla olduğu tutar. Külotlu çorap: Bel kısmı külot biçiminde olan ince çorap.",
        kaynaklar: [
          {
            ad: "Anadolu Ajansı · Türk çoraplarının ihracat rotasında Avrupa ülkeleri ve ABD",
            url: "https://www.aa.com.tr/tr/ekonomi/turk-coraplarinin-ihracat-rotasinda-avrupa-ulkeleri-ve-abd-yer-aldi/4141195",
            tip: "ikinci",
            en: { ad: "Anadolu Agency · European countries and the US on the export route of Turkish socks" }
          }
        ],
        en: {
          kisa: "Sock exports",
          tarih: "28 Nov",
          tur: "Foreign trade data",
          deger: "$846.8m",
          baslik: "Sock exports reached $846.8 million in nine months",
          metin: "According to data reported by Anadolu Agency on 28 November, Türkiye's sock exports were $846.8 million and imports $53.7 million in January–September 2026; the trade surplus reached $793.1 million. Germany ranked first among export markets with $168.8 million, followed by the United Kingdom with $145.1 million.",
          orneklem: "Million dollars, January–September 2026, exports by country · Anadolu Agency, published 28 November 2026",
          ozet: "Highlights from the data compiled by Anadolu Agency:",
          maddeler: [
            "The product group covers leggings, knee-highs, ankle socks, printed socks, slipper socks and tights.",
            "According to TurkStat data reported by AA, sock exports totalled $1.2 billion last year.",
            "As the nine-month figure and last year's full-year figure do not cover the same period, they cannot be compared one to one; the report did not give the change in the nine-month figure from the same period last year."
          ],
          onemi: "All of the top six markets being in Europe shows that sock exports depend heavily on European demand. As no comparison of the nine-month figure with the same period last year was published, the direction of exports cannot be read from these data.",
          not: "Trade surplus: the amount by which exports exceed imports. Tights: thin hosiery with a briefs-shaped waist section."
        }
      },
      etkinlikler: [
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-31",
          yer: "Türkiye",
          aciklama: "Bakan Işıkhan'a göre komisyon 2027 asgari ücretini belirlemek için Aralık'ta toplanacak; ilk toplantının tarihi henüz açıklanmadı.",
          url: "https://www.sabah.com.tr/memurlar/haberler/2026/11/23/2027-asgari-ucret-gorusmeleri-ne-zaman-baslayacak-ilk-toplanti-tarihi-belli-oluyor",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "According to Minister Işıkhan, the commission will meet in December to set the 2027 minimum wage; the date of the first meeting has not yet been announced.",
            tahminiMetin: "December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık (tahmini)"
        },
        {
          ad: "Inditex 9 aylık sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-02",
          bitis: "2026-12-02",
          yer: "Arteixo",
          aciklama: "Zara'nın sahibi Inditex, Şubat–Ekim dönemi sonuçlarını açıklayacak. Tarih piyasa takviminden; şirketin kendi takviminden doğrulanamadı.",
          url: "https://www.marketscreener.com/quote/stock/INDITEX-46535998/calendar/",
          en: {
            ad: "Inditex nine-month results",
            tur: "Company results",
            yer: "Arteixo",
            aciklama: "Zara owner Inditex will publish its February–October results. Date from a market calendar; it could not be verified against the company's own calendar.",
            tahminiMetin: "2 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "2 Aralık (tahmini)"
        },
        {
          ad: "Kasım ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "TÜİK",
          aciklama: "TÜİK Kasım ayı tüketici fiyatlarını açıklayacak; indirim döneminin giyim fiyatlarına yansıması görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish November consumer prices, showing how the sales period is reflected in clothing prices."
          }
        },
        {
          ad: "Victoria's Secret üçüncü çeyrek sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "ABD",
          aciklama: "Victoria's Secret & Co., Ağustos–Ekim dönemi sonuçlarını açıklayacak; analist toplantısı ABD Doğu saatiyle 08.30'da.",
          url: "https://www.globenewswire.com/news-release/2026/11/12/3401582/0/en/victoria-s-secret-co-invites-you-to-listen-to-the-third-quarter-2026-earnings-call.html",
          en: {
            ad: "Victoria's Secret third-quarter results",
            tur: "Company results",
            yer: "US",
            aciklama: "Victoria's Secret & Co. will publish its August–October results; the earnings call is at 8:30 a.m. US Eastern Time."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-12-10",
          bitis: "2026-12-10",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun yılın son toplantısı. Ekim'deki toplantıda politika faizi %37'den %36'ya indirilmişti.",
          url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Takvim",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's last meeting of the year. At the October meeting the policy rate was cut from 37% to 36%."
          }
        },
        {
          ad: "Ekim ayı perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-12-11",
          bitis: "2026-12-11",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı ticaret satış hacmi verilerini açıklayacak; AVM'lerde giyim cirosunun enflasyonun gerisinde kaldığı Ekim'de giyim satış hacminin nasıl seyrettiği görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October trade sales volume data, showing how clothing sales volume performed in October, when clothing turnover in shopping malls lagged inflation."
          }
        }
      ],
      en: {
        donem: "23–29 November 2026",
        yayin: "29 November 2026",
        sonraki: "Sunday, 6 December",
        gundemNotu: "3 Türkiye, 2 global"
      }
    },
    {
      no: 6,
      donem: "16–22 Kasım 2026",
      yayin: "22 Kasım 2026",
      sonraki: "29 Kasım Pazar",
      okuma: 6,
      gundemNotu: "2 Türkiye, 2 dünya",
      birDakika: [
        {
          baslik: "Tüketici güveni Kasım'da %2,4 artarak 86,8'e çıktı; endeks Ekim'de %7,7 düşerek 84,8'e inmişti.",
          anlam: "Artış, Ekim'deki 7,1 puanlık kaybın 2 puanını geri getirdi ve endeks 100'ün altında, yani kötümser bölgede kaldı. Farklı bir yöntemle hazırlanan ve ayın ilk yarısını kapsayan Bloomberg HT ön endeksi ise düşüş gösterdi.",
          ref: "ana",
          en: {
            baslik: "Consumer confidence rose 2.4% to 86.8 in November; the index had fallen 7.7% to 84.8 in October.",
            anlam: "The rise recovered 2 points of October's 7.1-point loss, and the index stayed below 100, in pessimistic territory. Bloomberg HT's flash index, which uses a different method and covers the first half of the month, showed a decline."
          }
        },
        {
          baslik: "Gap, talebin Ekim ve Kasım başında daha sıcak geçen havayla birlikte yavaşladığını belirterek yıllık satış beklentisini \"yaklaşık yatay\"a çekti.",
          anlam: "TJX de ABD ve Kanada'da mevsim normallerinin üzerindeki sıcakların bazı kategorilerde talebi frenlediğini söyledi, ancak yıllık beklentisini %4'e yükseltti. Gap örneğinde hava, kış ürünlerinin satış zamanlamasını etkileyen bir etken olarak öne çıktı.",
          ref: "h1",
          en: {
            baslik: "Gap said demand softened in October and early November amid warmer weather and cut its annual sales outlook to \"roughly flat\".",
            anlam: "TJX also said unseasonably warm weather in the US and Canada held back demand in some categories, but raised its annual outlook to 4%. In Gap's case, weather stood out as a factor affecting the timing of sales of winter products."
          }
        },
        {
          baslik: "İşsizlik oranı üçüncü çeyrekte %8,1'e, atıl işgücü oranı %30,9'a yükseldi; istihdam 62 bin kişi azaldı.",
          anlam: "İstihdam sanayide 133 bin kişi azalırken hizmet sektöründe 120 bin kişi arttı. Genç kadınlarda işsizlik oranı %21,3.",
          ref: "veri",
          en: {
            baslik: "The unemployment rate rose to 8.1% and the composite underutilisation rate to 30.9% in the third quarter; employment fell by 62 thousand.",
            anlam: "Employment fell by 133 thousand in industry while rising by 120 thousand in services. The unemployment rate among young women is 21.3%."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Tüketici güveni",
        kategori: "tr",
        tarih: "20 Kasım",
        tur: "Resmî veri",
        okumaSuresi: 2,
        baslik: "Tüketici güveni Kasım'da %2,4 artarak 86,8'e çıktı",
        ozet: "TÜİK'in 20 Kasım'da açıkladığı verilere göre tüketici güven endeksi Kasım'da bir önceki aya göre %2,4 artarak 84,8'den 86,8'e yükseldi. Endeks Eylül'de 91,9 iken Ekim'de %7,7 düşerek 84,8'e inmişti; Kasım'daki artışla bu kaybın bir kısmı geri alındı ancak endeks 100'ün altında kaldı.",
        ek: "Alt endekslerden gelecek 12 ayda hanenin maddi durum beklentisi 86,4'ten 89,4'e, genel ekonomik durum beklentisi 81,7'den 84,1'e, gelecek 12 ayda dayanıklı tüketim mallarına harcama yapma düşüncesi 102,7'den 105,3'e yükseldi. Mevcut dönemde hanenin maddi durumu endeksi ise 68,3'ten 68,4'e çıkarak neredeyse değişmedi. Öte yandan Bloomberg HT'nin 16 Kasım'da yayımladığı ve ayın ilk yarısını kapsayan Tüketici Güven Ön Endeksi, bir önceki ayın kesin endeksine göre %7,92 düşerek 64,79'a indi; Bloomberg HT'ye göre bu, 2024'ten bu yana en düşük seviye. İki endeks farklı anket ve yöntemlerle hazırlanıyor.",
        onemi: "Kasım'daki artış, endeksin Ekim'de kaybettiği 7,1 puanın 2 puanını geri getirdi; tüketiciler Kasım indirim dönemine hâlâ kötümser bölgede giriyor. Hanelerin gelecek beklentisi artarken mevcut maddi durum değerlendirmesinin yerinde sayması, beklentideki iyileşmenin bugünkü bütçeye henüz yansımadığına işaret ediyor; endekste giyime özgü bir alt kalem bulunmuyor. Ayın ilk yarısında ters yönde sinyal veren Bloomberg HT ön endeksiyle birlikte okunduğunda, Kasım'ın satış verilerinin talebin yönünü daha net göstereceği söylenebilir.",
        bolumler: [
          {
            baslik: "TÜİK tüketici güven endeksi (Ekim → Kasım)",
            maddeler: [
              "Genel endeks: 84,8 → 86,8 (aylık %2,4 artış).",
              "Gelecek 12 ayda hanenin maddi durum beklentisi: 86,4 → 89,4 (%3,4 artış).",
              "Gelecek 12 ayda genel ekonomik durum beklentisi: 81,7 → 84,1 (%2,9 artış).",
              "Gelecek 12 ayda dayanıklı tüketim mallarına harcama yapma düşüncesi: 102,7 → 105,3 (%2,5 artış).",
              "Mevcut dönemde hanenin maddi durumu: 68,3 → 68,4 (neredeyse değişmedi)."
            ]
          },
          {
            baslik: "Önceki ay (TÜİK, 22 Ekim)",
            maddeler: [
              "Endeks Eylül'de 91,9 iken Ekim'de %7,7 düşüşle 84,8'e inmişti.",
              "Kasım'daki 2 puanlık artış, Ekim'deki 7,1 puanlık düşüşün yaklaşık %28'ine karşılık geliyor."
            ]
          },
          {
            baslik: "Bloomberg HT Tüketici Güven Ön Endeksi (16 Kasım, ayın ilk yarısı)",
            maddeler: [
              "Ön endeks: 64,79; bir önceki ayın kesin endeksine göre %7,92 düşüş (Bloomberg HT'ye göre 2024'ten bu yana en düşük seviye).",
              "Beklenti ön endeksi: 68,95 (%0,51 düşüş).",
              "Tüketim eğilimi ön endeksi: 61,30 (%19,07 düşüş); Bloomberg HT, düşüşte en belirleyici kalemin tüketim eğilimi olduğunu belirtti."
            ]
          }
        ],
        not: "Tüketici güven endeksi: TÜİK'in hanelerle yaptığı ankete dayanan, 0–200 arasında değer alan endeks; 100'ün üzeri iyimser, altı kötümser görünümü gösterir. Ön endeks: Bloomberg HT'nin ayın ilk yarısında topladığı yanıtlarla hesapladığı ilk tahmin; TÜİK endeksinden ayrı bir çalışmadır ve rakamları birebir karşılaştırılamaz. Dayanıklı tüketim malı: Otomobil, beyaz eşya, mobilya gibi uzun süre kullanılan ürünler.",
        kapak: {
          gorsel: "kapak-sayi6.jpg",
          gorselAciklama: "Pembe bir alışveriş çantası; ortada pembe, lavanta ve nane yeşili dilimlerden oluşan, ibresi ortanın biraz soluna yükselmiş bir gösterge ve üzerinde sağa kıvrılan sarı bir ok; sağda yarı saydam bir kartın içinde önce düşüp sonra yükselen beyaz bir çizgi grafik",
          en: { gorselAciklama: "A pink shopping bag; in the centre, a gauge made of pink, lavender and mint-green segments with its needle raised to just left of the middle and a yellow arrow curving to the right above it; on the right, inside a translucent card, a white line chart that first falls and then rises" }
        },
        kaynaklar: [
          {
            ad: "Takvim · TÜİK Kasım tüketici güven endeksi",
            url: "https://www.takvim.com.tr/ekonomi/2026/11/20/tuketici-guveninde-kasim-yukselisi-tuik-acikladi",
            tip: "ikinci",
            en: { ad: "Takvim · TurkStat November consumer confidence index" }
          },
          {
            ad: "Para Ajansı · 16–20 Kasım haftasında ekonominin gündemi",
            url: "https://paraajansi.com.tr/ekonomi/16-20-kasim-haftasinda-ekonominin-gundemi-neler-oldu-22231921h",
            tip: "ikinci",
            en: { ad: "Para Ajansı · The economic agenda in the week of 16–20 November" }
          },
          {
            ad: "Alomaliye · Tüketici Güven Endeksi, Ekim 2026 (TÜİK)",
            url: "https://www.alomaliye.com/2026/10/22/tuketici-guven-endeksi-84-8-oldu/",
            tip: "ikinci",
            en: { ad: "Alomaliye · Consumer Confidence Index, October 2026 (TurkStat)" }
          },
          {
            ad: "Bloomberg HT · Tüketici Güven Ön Endeksi, Kasım 2026",
            url: "https://www.bloomberght.com/bloomberg-ht-tuketici-guven-on-endeksi-2024-ten-beri-en-dusuk-seviyede-3794709",
            tip: "ikinci",
            en: { ad: "Bloomberg HT · Consumer Confidence Flash Index, November 2026" }
          }
        ],
        en: {
          kisa: "Consumer confidence",
          tarih: "20 Nov",
          tur: "Official data",
          baslik: "Consumer confidence rose 2.4% to 86.8 in November",
          ozet: "According to data published by TurkStat on 20 November, the consumer confidence index rose 2.4% month on month in November, from 84.8 to 86.8. The index had stood at 91.9 in September and fell 7.7% to 84.8 in October; November's rise recovered part of that loss, but the index remained below 100.",
          ek: "Among the sub-indices, the household financial situation expectation for the next 12 months rose from 86.4 to 89.4, the general economic situation expectation from 81.7 to 84.1, and the intention to spend on durable goods over the next 12 months from 102.7 to 105.3. The index for the household's current financial situation rose from 68.3 to 68.4, barely changing. Meanwhile, Bloomberg HT's Consumer Confidence Flash Index, published on 16 November and covering the first half of the month, fell 7.92% from the previous month's final index to 64.79; according to Bloomberg HT, this is the lowest level since 2024. The two indices are based on different surveys and methods.",
          onemi: "November's rise recovered 2 points of the 7.1 points the index lost in October; consumers are still entering the November sales period in pessimistic territory. While households' expectations rose, their assessment of their current financial situation stood still, suggesting that the improvement in expectations has not yet reached today's budgets; the index has no sub-item specific to clothing. Read together with Bloomberg HT's flash index, which pointed the other way in the first half of the month, November's sales data may show the direction of demand more clearly.",
          bolumler: [
            {
              baslik: "TurkStat consumer confidence index (October → November)",
              maddeler: [
                "Overall index: 84.8 → 86.8 (up 2.4% month on month).",
                "Household financial situation expectation over the next 12 months: 86.4 → 89.4 (up 3.4%).",
                "General economic situation expectation over the next 12 months: 81.7 → 84.1 (up 2.9%).",
                "Intention to spend on durable goods over the next 12 months: 102.7 → 105.3 (up 2.5%).",
                "Household's current financial situation: 68.3 → 68.4 (barely changed)."
              ]
            },
            {
              baslik: "Previous month (TurkStat, 22 October)",
              maddeler: [
                "The index stood at 91.9 in September and fell 7.7% to 84.8 in October.",
                "November's 2-point rise corresponds to about 28% of October's 7.1-point fall."
              ]
            },
            {
              baslik: "Bloomberg HT Consumer Confidence Flash Index (16 November, first half of the month)",
              maddeler: [
                "Flash index: 64.79; down 7.92% from the previous month's final index (according to Bloomberg HT, the lowest level since 2024).",
                "Expectations flash index: 68.95 (down 0.51%).",
                "Consumption propensity flash index: 61.30 (down 19.07%); Bloomberg HT said consumption propensity was the main driver of the decline."
              ]
            }
          ],
          not: "Consumer confidence index: an index based on TurkStat's household survey, ranging from 0 to 200; values above 100 indicate an optimistic outlook and values below 100 a pessimistic one. Flash index: Bloomberg HT's first estimate based on responses collected in the first half of the month; it is a separate study from the TurkStat index and the figures cannot be compared one to one. Durable goods: products used over a long period, such as cars, household appliances and furniture."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "ABD'de giyim",
          kategori: "moda",
          tarih: "18–19 Kasım",
          tur: "Şirket sonuçları",
          baslik: "Gap yıllık beklentisini düşürdü, sıcak havaya dikkat çekti",
          ozet: "Gap, 19 Kasım'da açıkladığı üçüncü çeyrek (Ağustos–Ekim) sonuçlarında net satışlarının %2 artışla 4,0 milyar dolar olduğunu, karşılaştırılabilir satışlarının ise yatay kaldığını bildirdi. CEO Richard Dickson'a göre talep, Ekim ve Kasım başında daha sıcak geçen havayla birlikte yavaşladı. Şirket yıllık net satış beklentisini \"%1–1,5 artış\"tan \"yaklaşık yatay\"a, düzeltilmiş hisse başına kâr beklentisini 2,35–2,45 dolardan 2,29–2,34 dolara indirdi.",
          ek: "Gap, dördüncü çeyreğin beklenenden yavaş başladığını, hava normale döndükçe son dönemde iyileşme görüldüğünü belirtti; Banana Republic'te soğuk hava ürünlerine talebin gecikmesinin performansı aşağı çektiğini açıkladı. TJX, 18 Kasım'da üçüncü çeyrek net satışlarının %6 artışla 16,0 milyar dolara, karşılaştırılabilir satışlarının %4 arttığını açıkladı; CEO Ernie Herrman, ABD ve Kanada'da mevsim normallerinin üzerindeki sıcakların bazı kategorilerde talebi frenlediğini söyledi. TJX yıllık karşılaştırılabilir satış artışı beklentisini %4'e yükseltti; FashionUnited'a göre önceki beklenti %3–4'tü. Aynı gün sonuçlarını açıklayan Target'ta karşılaştırılabilir satışlar %5,6 artarken şirketin kategori tablosuna göre giyim ve aksesuar net satışları 3,84 milyar dolardan 3,69 milyar dolara geriledi.",
          onemi: "Gap örneğinde Ekim'deki yavaşlama yıllık beklentinin düşürülmesine kadar yansıdı; TJX ise sıcak havadan söz etmesine rağmen beklentisini yükseltti. Target örneğinde toplam satışlar artarken giyim geriledi. Kış ürünlerinin sezon başı satışlarının hava koşullarına ne kadar bağlı olduğu ve bu gecikmenin indirim döneminde ne ölçüde telafi edilebileceği açık bir soru.",
          not: "Karşılaştırılabilir satışlar: En az bir yıldır açık olan mağazalar ve online kanal gibi, geçen yılla kıyaslanabilir birimlerin satış değişimi. Düzeltilmiş hisse başına kâr: Tek seferlik kalemler (Gap örneğinde ağırlıkla ABD'de geri alınan gümrük vergileri) çıkarılarak hesaplanan kâr.",
          kaynaklar: [
            {
              ad: "Gap Inc. · 2026 mali yılı üçüncü çeyrek sonuçları",
              url: "https://www.gapinc.com/en-us/articles/2026/11/gap-inc-reports-third-quarter-fiscal-2026-results",
              tip: "resmi",
              en: { ad: "Gap Inc. · Third quarter fiscal 2026 results" }
            },
            {
              ad: "Gap Inc. · SEC bildirimi, üçüncü çeyrek sonuçları ve yıllık beklenti",
              url: "https://www.sec.gov/Archives/edgar/data/0000039911/000162828026075088/q32026eprexhibit991.htm",
              tip: "resmi",
              en: { ad: "Gap Inc. · SEC filing, third-quarter results and annual outlook" }
            },
            {
              ad: "Gap Inc. · SEC bildirimi, ikinci çeyrek sonuçları (önceki yıllık beklenti)",
              url: "https://www.sec.gov/Archives/edgar/data/0000039911/000162828026059262/q22026eprexhibit991.htm",
              tip: "resmi",
              en: { ad: "Gap Inc. · SEC filing, second-quarter results (previous annual outlook)" }
            },
            {
              ad: "TJX · SEC bildirimi, 2027 mali yılı üçüncü çeyrek sonuçları",
              url: "https://www.sec.gov/Archives/edgar/data/0000109198/000010919826000058/tjxq3fy27earningspressrele.htm",
              tip: "resmi",
              en: { ad: "TJX · SEC filing, third quarter fiscal 2027 results" }
            },
            {
              ad: "Target · 2026 üçüncü çeyrek sonuçları",
              url: "https://corporate.target.com/press/release/2026/11/target-corporation-reports-third-quarter-earnings",
              tip: "resmi",
              en: { ad: "Target · Third quarter 2026 results" }
            },
            {
              ad: "FashionUnited · TJX üçüncü çeyrekte beklentileri aştı",
              url: "https://fashionunited.com/news/business/tjx-beats-expectations-in-third-quarter/2026111875834",
              tip: "ikinci",
              en: { ad: "FashionUnited · TJX beats expectations in third quarter" }
            }
          ],
          en: {
            kisa: "US apparel",
            tarih: "18–19 Nov",
            tur: "Company results",
            baslik: "Gap cuts annual outlook, points to warm weather",
            ozet: "Gap reported in its third-quarter (August–October) results on 19 November that net sales rose 2% to $4.0 billion, while comparable sales were flat. According to CEO Richard Dickson, demand softened in October and early November amid warmer weather. The company cut its annual net sales outlook from \"up 1% to 1.5%\" to \"roughly flat\", and its adjusted earnings per share outlook from $2.35–2.45 to $2.29–2.34.",
            ek: "Gap said the fourth quarter had started more slowly than expected, with recent improvement as the weather normalised; it said delayed demand for cold-weather categories weighed on performance at Banana Republic. TJX reported on 18 November that third-quarter net sales rose 6% to $16.0 billion and comparable sales rose 4%; CEO Ernie Herrman said unseasonably warm weather in the US and Canada held back consumer demand in some categories. TJX raised its annual comparable sales growth outlook to 4%; according to FashionUnited, the previous outlook was 3–4%. At Target, which reported results on the same day, comparable sales rose 5.6%, while according to the company's category table, apparel and accessories net sales fell from $3.84 billion to $3.69 billion.",
            onemi: "In Gap's case, the slowdown in October fed through to a cut in the annual outlook; TJX raised its outlook despite mentioning warm weather. In Target's case, apparel declined while total sales rose. How far start-of-season sales of winter products depend on the weather, and how much of this delay can be made up during the sales period, is an open question.",
            not: "Comparable sales: the change in sales of units comparable with last year, such as stores open for at least a year and the online channel. Adjusted earnings per share: profit calculated excluding one-off items (in Gap's case mainly tariffs recovered in the US)."
          }
        },
        {
          id: "h2",
          kisa: "JD Sports",
          kategori: "moda",
          tarih: "19 Kasım",
          tur: "Şirket açıklaması",
          baslik: "JD Sports'ta satış düşüşü yavaşladı, kâr beklentisi daraltıldı",
          ozet: "İngiltere merkezli spor giyim ve ayakkabı perakendecisi JD Sports, 19 Kasım'da açıkladığı üçüncü çeyrek (31 Ekim'de biten 13 hafta) işlem güncellemesinde grup gelirinin 2,91 milyar sterlin olduğunu, benzer mağaza satışlarının sabit kurla %2,6 düştüğünü bildirdi. İkinci çeyrekte düşüş %3,1'di.",
          ek: "FashionUnited'ın aktardığına göre benzer mağaza satışları Kuzey Amerika'da %2,2, Avrupa'da %2,7, İngiltere'de %2,6, Asya-Pasifik'te %5,3 geriledi; spor malzemeleri ve outdoor bölümünde ise %5,1 artış görüldü. Şirket, 2027 mali yılı için vergi ve düzeltme öncesi kâr beklentisini 700–750 milyon sterline daralttı; önceki üst sınır 800 milyon sterlindi. CEO Régis Schultz, grup düzeyinde işlerin beklentilerle uyumlu seyrettiğini söyledi.",
          onemi: "JD Sports'ta düşüş ikinci çeyreğe göre yavaşlasa da Kuzey Amerika, Avrupa ve İngiltere'de benzer büyüklükte sürüyor. Aynı dönemde şirketin spor malzemeleri ve outdoor bölümünün büyümesi, şirket içinde talebin ürün grupları arasında kaydığını gösteriyor.",
          not: "Benzer mağaza satışları (LFL): Geçen yıl da açık olan mağazalar ve online kanalın satış değişimi; yeni açılışların etkisi çıkarılır. Sabit kur: Kur değişimlerinin etkisi çıkarılarak hesaplanan değişim. İşlem güncellemesi (trading statement): Şirketin tam finansal tablo yayımlamadan satış gidişatını paylaştığı ara açıklama.",
          kaynaklar: [
            {
              ad: "FashionUnited · JD Sports kâr beklentisini daralttı",
              url: "https://fashionunited.com/news/business/jd-sports-narrows-fy27-profit-outlook-as-third-quarter-footwear-demand-remains-soft/2026111975844",
              tip: "ikinci",
              en: { ad: "FashionUnited · JD Sports narrows profit outlook" }
            }
          ],
          en: {
            kisa: "JD Sports",
            tarih: "19 Nov",
            tur: "Company statement",
            baslik: "JD Sports' sales decline eases, profit outlook narrowed",
            ozet: "UK-based sports fashion and footwear retailer JD Sports reported in its third-quarter trading statement (13 weeks to 31 October) on 19 November that group revenue was £2.91 billion and like-for-like sales fell 2.6% at constant currency. In the second quarter the decline was 3.1%.",
            ek: "According to FashionUnited, like-for-like sales fell 2.2% in North America, 2.7% in Europe, 2.6% in the UK and 5.3% in Asia Pacific, while the sporting goods and outdoor segment grew 5.1%. The company narrowed its fiscal 2027 profit before tax and adjusting items guidance to £700–750 million; the previous upper limit was £800 million. CEO Régis Schultz said trading at group level was in line with expectations.",
            onemi: "Although JD Sports' decline slowed compared with the second quarter, it continues at a similar size in North America, Europe and the UK. Growth in the company's sporting goods and outdoor segment over the same period shows demand shifting between product groups within the company.",
            not: "Like-for-like sales (LFL): the change in sales of stores that were also open last year and of the online channel; the effect of new openings is excluded. Constant currency: change calculated excluding the effect of exchange-rate movements. Trading statement: an interim announcement in which a company shares its sales trend without publishing full financial statements."
          }
        },
        {
          id: "h3",
          kisa: "Bolero",
          kategori: "icgiyim",
          tarih: "20 Kasım",
          tur: "Şirket açıklaması",
          baslik: "Çorap üreticisi Bolero yurt dışında marka satın almayı planlıyor",
          ozet: "Patron Rehberi'nin 20 Kasım'da aktardığına göre çorap ve iç giyim üreticisi Bolero'nun Yönetim Kurulu Başkanı Mustafa Nazif Çelebi, şirketin 2026'da yurt dışında marka satın alımı için yaklaşık 2 milyon euro, Türkiye'de üretim ve mağaza yatırımı için yaklaşık 50 milyon TL ayırdığını söyledi. Şirketin 2027 gündeminde yaklaşık 1,5 milyon euroluk yeni bir yurt dışı marka satın alımı bulunuyor. Satın alınacak markanın adı açıklanmadı.",
          ek: "Şirketin açıklamasına göre Bolero 2025'i yaklaşık 1,5 milyar TL ciroyla kapattı, 2026'yı yaklaşık 2 milyar TL ile kapatmayı öngörüyor. İhracat cironun %70–75'ini oluşturuyor; 2026'da yurt içi cironun 400 milyon TL'den 600 milyon TL'ye çıkması bekleniyor.",
          onemi: "Bolero örneğinde ihracat ağırlıklı bir çorap üreticisi büyümeyi yurt dışında marka edinerek arıyor; açıklanan tutarlar küçük ölçekli bir satın almaya işaret ediyor. TL bazındaki ciro hedefleri nominal; Merkez Bankası'nın 2026 yıl sonu enflasyon tahmini %29,5.",
          kaynaklar: [
            {
              ad: "Patron Rehberi · Bolero'dan yurt dışında yeni marka hamlesi",
              url: "https://www.patronrehberi.com/ekonomi/60629/bolerodan-yurt-disinda-yeni-marka-hamlesi/",
              tip: "ikinci",
              en: { ad: "Patron Rehberi · Bolero's new brand move abroad" }
            }
          ],
          en: {
            kisa: "Bolero",
            tarih: "20 Nov",
            tur: "Company statement",
            baslik: "Sock maker Bolero plans to buy a brand abroad",
            ozet: "According to Patron Rehberi on 20 November, Mustafa Nazif Çelebi, chairman of sock and underwear manufacturer Bolero, said the company has set aside about €2 million for a brand acquisition abroad and about ₺50 million for production and store investment in Türkiye in 2026. A new brand acquisition abroad worth about €1.5 million is on the company's agenda for 2027. The name of the brand to be acquired was not disclosed.",
            ek: "According to the company, Bolero ended 2025 with turnover of about ₺1.5 billion and expects to end 2026 at about ₺2 billion. Exports account for 70–75% of turnover; domestic turnover is expected to rise from ₺400 million to ₺600 million in 2026.",
            onemi: "In Bolero's case, an export-oriented sock manufacturer is seeking growth by acquiring a brand abroad; the amounts disclosed point to a small-scale acquisition. The lira turnover targets are nominal; the Central Bank's 2026 year-end inflation forecast is 29.5%."
          }
        },
        {
          id: "h4",
          kisa: "Kasım anketi",
          kategori: "eticaret",
          tarih: "16 Kasım",
          tur: "Anket",
          baslik: "Platform anketi: Kasım alışverişinde taksit tercihi öne çıkıyor",
          ozet: "Finansal ürün karşılaştırma platformu TeklifimGelsin'in 1.164 kullanıcısıyla yaptığı \"Kasım 2026 Kullanıcı Nabız Anketi\"ne göre katılımcıların %55,6'sı Kasım alışverişlerinde kredi kartıyla taksitli ödemeyi tercih ediyor. Kategori sorusunu yanıtlayan 994 katılımcı arasında moda ve giyim %63 ile ilk sırada; teknoloji %40,9, ev ve yaşam %37,7 ile izliyor.",
          ek: "Fintech Time'ın 16 Kasım'da aktardığı ankete göre alışveriş zamanı olarak katılımcıların %33,9'u 11.11'i, %33,9'u Kasım'ın tamamını, %24,2'si Efsane Cuma haftasını işaret ediyor. Kategori oranlarının toplamı 100'ü aştığından bu soruda birden fazla seçenek işaretlenebildiği anlaşılıyor.",
          onemi: "Anket kredi ve kart ürünleri karşılaştıran bir platformun kullanıcılarıyla yapıldığı için tüm tüketicileri temsil etmiyor ve taksit tercihini olduğundan yüksek gösteriyor olabilir. Yine de kart harcama verileri açıklanana kadar, Kasım alışverişinde ödeme koşullarının rolüne dair bir ipucu sunuyor.",
          kaynaklar: [
            {
              ad: "Fintech Time · Kasım indirimlerinde taksitli kredi kartı öne çıktı",
              url: "https://fintechtime.com/2026/11/kasim-indirimlerinde-taksitli-kredi-karti-one-cikti/",
              tip: "ikinci",
              en: { ad: "Fintech Time · Credit card instalments stand out in November sales" }
            }
          ],
          en: {
            kisa: "November survey",
            tarih: "16 Nov",
            tur: "Survey",
            baslik: "Platform survey: instalments stand out in November shopping",
            ozet: "According to the \"November 2026 User Pulse Survey\" conducted by financial product comparison platform TeklifimGelsin with 1,164 of its users, 55.6% of participants prefer to pay in credit card instalments for their November purchases. Among the 994 participants who answered the category question, fashion and clothing ranks first with 63%, followed by technology with 40.9% and home and living with 37.7%.",
            ek: "According to the survey reported by Fintech Time on 16 November, on timing 33.9% of participants point to 11.11, 33.9% to the whole of November and 24.2% to Black Friday week. As the category percentages add up to more than 100, it appears that more than one option could be selected in that question.",
            onemi: "As the survey was conducted among users of a platform that compares credit and card products, it does not represent all consumers and may overstate the preference for instalments. Still, until card spending data are published, it offers a clue to the role of payment terms in November shopping."
          }
        }
      ],
      sinyal: {
        baslik: "Satışın zamanlaması da belirleyici",
        metin: "Bu haftanın haberlerinde talebin düzeyi kadar zamanlaması da öne çıkıyor. Gap, Ekim'deki yavaşlamayı daha sıcak geçen havayla birlikte anlatıyor ve hava normale dönünce son dönemde iyileşme gördüğünü söylüyor. Türkiye'de tüketicilerin gelecek beklentisi iyileşirken bugünkü bütçe değerlendirmeleri yerinde sayıyor; bir platform anketinde katılımcılar alışverişlerini büyük ölçüde belirli indirim günlerine göre planladıklarını söylüyor. Kasım sonu ve Aralık verileri, ertelenen talebin ne kadarının sezon içinde geri geldiğini gösterecek.",
        dayanak: ["h1", "ana", "h4"],
        en: {
          baslik: "The timing of sales also matters",
          metin: "In this week's news, the timing of demand stands out as much as its level. Gap describes October's slowdown alongside warmer weather and says it has seen improvement recently as the weather normalised. In Türkiye, consumers' expectations are improving while their assessment of today's budgets stands still; in one platform's survey, participants say they are largely planning their purchases around specific sales days. Late-November and December data will show how much of the delayed demand returns within the season."
        }
      },
      veri: {
        id: "veri",
        kisa: "Üçüncü çeyrek işgücü",
        kategori: "isgucu",
        tarih: "18 Kasım",
        tur: "Resmî veri",
        deger: "%30,9",
        baslik: "Atıl işgücü oranı üçüncü çeyrekte %30,9'a yükseldi",
        metin: "TÜİK'in 18 Kasım'da açıkladığı Temmuz–Eylül 2026 verilerine göre mevsim etkisinden arındırılmış işsizlik oranı bir önceki çeyreğe göre 0,1 puan artarak %8,1'e, atıl işgücü oranı 1 puan artarak %30,9'a yükseldi. İstihdam 62 bin kişi azalarak 32 milyon 434 bine indi; işsiz sayısı 46 bin artışla 2 milyon 870 bin oldu.",
        karsilastirma: [
          { etiket: "Atıl işgücü oranı", deger: 30.9, vurgu: true, en: { etiket: "Composite underutilisation rate" } },
          { etiket: "Genç kadınlarda işsizlik (15–24)", deger: 21.3, en: { etiket: "Unemployment, young women (15–24)" } },
          { etiket: "Gençlerde işsizlik (15–24)", deger: 14.1, en: { etiket: "Youth unemployment (15–24)" } },
          { etiket: "Kadınlarda işsizlik", deger: 10.7, en: { etiket: "Unemployment, women" } },
          { etiket: "Genel işsizlik", deger: 8.1, en: { etiket: "Overall unemployment" } },
          { etiket: "Erkeklerde işsizlik", deger: 6.8, en: { etiket: "Unemployment, men" } }
        ],
        olcek: 35,
        orneklem: "Oran (%), III. çeyrek (Temmuz–Eylül) 2026, mevsim etkisinden arındırılmış · TÜİK, 18 Kasım 2026'da açıklandı",
        ozet: "TÜİK'in üçüncü çeyrek işgücü verilerinden öne çıkanlar (bir önceki çeyreğe göre):",
        maddeler: [
          "İstihdam sanayide 133 bin, tarımda 58 bin kişi azaldı; hizmet sektöründe 120 bin, inşaatta 9 bin kişi arttı.",
          "Hizmet sektörünün toplam istihdamdaki payı %60,3.",
          "İstihdam oranı 0,3 puan düşüşle %48,3; işgücüne katılma oranı 0,2 puan düşüşle %52,6.",
          "15–24 yaş grubunda işsizlik oranı 0,1 puan artışla %14,1 (genç erkeklerde %10,4, genç kadınlarda %21,3).",
          "TÜİK'in aylık serisinde Eylül işsizlik oranı %8,4 olarak açıklanmıştı (Sayı 3); çeyreklik ve aylık seriler birebir karşılaştırılamaz."
        ],
        onemi: "İstihdamın sanayide azalıp perakendeyi de kapsayan hizmet sektöründe artması, işgücü piyasasında sektörler arası bir ayrışmaya işaret ediyor. Gençlerde, özellikle genç kadınlarda işsizliğin genel orandan belirgin biçimde yüksek olması dikkat çekiyor. Ücret tarafında ise Aralık'ta toplanması beklenen Asgari Ücret Tespit Komisyonu'nun kararı gündemde.",
        not: "Atıl işgücü oranı: İşsizlere ek olarak daha fazla çalışmak isteyen eksik zamanlı çalışanları ve iş aramayan ama çalışmaya hazır olanları da kapsayan geniş işsizlik ölçüsü. Mevsim etkisinden arındırılmış: Her yıl aynı dönemde tekrarlayan dalgalanmaların çıkarıldığı veri.",
        kaynaklar: [
          {
            ad: "Foreks · İşsizlik üçüncü çeyrekte yükseldi, atıl işgücü %30,9",
            url: "https://www.foreks.com/haber/detay/6afd4eb095131d72027df696/PICNEWS/tr/turkiye-de-issizlik-orani-ucuncu-ceyrekte-yukseldi-atil-isgucu-orani-30-9-oldu-18-11-26/",
            tip: "ikinci",
            en: { ad: "Foreks · Unemployment rose in the third quarter, underutilisation at 30.9%" }
          },
          {
            ad: "Alomaliye · İşsizlik arttı, istihdam azaldı (Temmuz–Eylül 2026)",
            url: "https://www.alomaliye.com/2026/11/18/issizlik-artti-istihdam-azaldi-temmuz-eylul-2026/",
            tip: "ikinci",
            en: { ad: "Alomaliye · Unemployment up, employment down (July–September 2026)" }
          },
          {
            ad: "Para Ajansı · 16–20 Kasım haftasında ekonominin gündemi",
            url: "https://paraajansi.com.tr/ekonomi/16-20-kasim-haftasinda-ekonominin-gundemi-neler-oldu-22231921h",
            tip: "ikinci",
            en: { ad: "Para Ajansı · The economic agenda in the week of 16–20 November" }
          }
        ],
        en: {
          kisa: "Third-quarter labour",
          tarih: "18 Nov",
          tur: "Official data",
          deger: "30.9%",
          baslik: "Composite underutilisation rate rose to 30.9% in the third quarter",
          metin: "According to TurkStat's July–September 2026 data published on 18 November, the seasonally adjusted unemployment rate rose 0.1 points from the previous quarter to 8.1%, and the composite underutilisation rate rose 1 point to 30.9%. Employment fell by 62 thousand to 32 million 434 thousand; the number of unemployed rose by 46 thousand to 2 million 870 thousand.",
          orneklem: "Rate (%), Q3 (July–September) 2026, seasonally adjusted · TurkStat, published 18 November 2026",
          ozet: "Highlights from TurkStat's third-quarter labour data (compared with the previous quarter):",
          maddeler: [
            "Employment fell by 133 thousand in industry and 58 thousand in agriculture; it rose by 120 thousand in services and 9 thousand in construction.",
            "Services account for 60.3% of total employment.",
            "The employment rate fell 0.3 points to 48.3%; the labour force participation rate fell 0.2 points to 52.6%.",
            "Unemployment in the 15–24 age group rose 0.1 points to 14.1% (10.4% among young men, 21.3% among young women).",
            "In TurkStat's monthly series, the September unemployment rate was published as 8.4% (Issue 3); the quarterly and monthly series cannot be compared one to one."
          ],
          onemi: "Employment falling in industry and rising in services, which include retail, points to a divergence between sectors in the labour market. Unemployment among young people, and young women in particular, being clearly higher than the overall rate stands out. On the wage side, the decision of the Minimum Wage Determination Commission, expected to meet in December, is on the agenda.",
          not: "Composite underutilisation rate: a broad measure of unemployment that includes, in addition to the unemployed, part-time workers who want to work more and people who are not looking for work but are available to work. Seasonally adjusted: data from which fluctuations that recur in the same period every year have been removed."
        }
      },
      etkinlikler: [
        {
          ad: "Black Friday",
          tur: "İndirim dönemi",
          baslangic: "2026-11-27",
          bitis: "2026-11-27",
          yer: "Küresel",
          aciklama: "ABD'de Şükran Günü'nün (26 Kasım) ertesi günü olan küresel indirim günü; Türkiye'de Ticaret Bakanlığı'nın yakın takibe aldığı Kasım indirimleri döneminin içinde.",
          url: "https://ticaret.gov.tr/haberler/kasim-ayi-indirim-kampanyalari-ticaret-bakanliginin-yakin-takibinde",
          en: {
            ad: "Black Friday",
            tur: "Sales period",
            yer: "Global",
            aciklama: "The global sales day after Thanksgiving in the US (26 November); in Türkiye it falls within the November sales period, which the Ministry of Trade is monitoring closely."
          }
        },
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-31",
          yer: "Türkiye",
          aciklama: "Bakan Işıkhan'a göre komisyon Aralık'ta toplanacak; ilk toplantının tarihi henüz açıklanmadı.",
          url: "https://www.karar.com/ekonomi-haberleri/bakan-isikhan-acikladi-asgari-ucret-ve-memur-zamminda-takvim-2082111",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "According to Minister Işıkhan, the commission will meet in December; the date of the first meeting has not yet been announced.",
            tahminiMetin: "December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık (tahmini)"
        },
        {
          ad: "Inditex 9 aylık sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-02",
          bitis: "2026-12-02",
          yer: "Arteixo",
          aciklama: "Zara'nın sahibi Inditex, Şubat–Ekim dönemi sonuçlarını açıklayacak. Tarih piyasa takviminden; şirket henüz teyit etmedi.",
          url: "https://www.marketscreener.com/quote/stock/INDITEX-46535998/calendar/",
          en: {
            ad: "Inditex nine-month results",
            tur: "Company results",
            yer: "Arteixo",
            aciklama: "Zara owner Inditex will publish its February–October results. Date from a market calendar; not yet confirmed by the company.",
            tahminiMetin: "2 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "2 Aralık (tahmini)"
        },
        {
          ad: "Kasım ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "TÜİK",
          aciklama: "TÜİK Kasım ayı tüketici fiyatlarını açıklayacak; indirim döneminin giyim fiyatlarına yansıması görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish November consumer prices, showing how the sales period is reflected in clothing prices."
          }
        },
        {
          ad: "Victoria's Secret üçüncü çeyrek sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "ABD",
          aciklama: "Victoria's Secret & Co., Ağustos–Ekim dönemi sonuçlarını açıklayacak; analist toplantısı ABD Doğu saatiyle 08.30'da.",
          url: "https://www.globenewswire.com/news-release/2026/11/12/3401582/0/en/victoria-s-secret-co-invites-you-to-listen-to-the-third-quarter-2026-earnings-call.html",
          en: {
            ad: "Victoria's Secret third-quarter results",
            tur: "Company results",
            yer: "US",
            aciklama: "Victoria's Secret & Co. will publish its August–October results; the earnings call is at 8:30 a.m. US Eastern Time."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-12-10",
          bitis: "2026-12-10",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun yılın son toplantısı. Ekim'deki toplantıda politika faizi %37'den %36'ya indirilmişti.",
          url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Takvim",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's last meeting of the year. At the October meeting the policy rate was cut from 37% to 36%."
          }
        },
        {
          ad: "Ekim ayı perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-12-11",
          bitis: "2026-12-11",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı ticaret satış hacmi verilerini açıklayacak; Eylül'de yıllık %7,8 artan giyim satış hacmindeki toparlanmanın sürüp sürmediği görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October trade sales volume data, showing whether the recovery in clothing sales volume, which rose 7.8% year on year in September, has continued."
          }
        }
      ],
      en: {
        donem: "16–22 November 2026",
        yayin: "22 November 2026",
        sonraki: "Sunday, 29 November",
        gundemNotu: "2 Türkiye, 2 global"
      }
    },
    {
      no: 5,
      donem: "9–15 Kasım 2026",
      yayin: "15 Kasım 2026",
      sonraki: "22 Kasım Pazar",
      okuma: 6,
      gundemNotu: "1 Türkiye, 3 dünya",
      birDakika: [
        {
          baslik: "Merkez Bankası 2026 yıl sonu enflasyon tahminini %28'den %29,5'e yükseltti; 2027 ara hedefi %15'ten %21'e çekildi.",
          anlam: "Başkan Karahan güncellemede savaş kaynaklı gelişmelerin belirleyici olduğunu söyledi; ücret ve kira gibi enflasyonla birlikte hareket eden maliyetlerin 2027'de hangi varsayımla planlanacağı sorusu öne çıkıyor. Piyasa katılımcılarının yıl sonu beklentisi %30,04.",
          ref: "ana",
          en: {
            baslik: "The Central Bank raised its 2026 year-end inflation forecast from 28% to 29.5%; the 2027 interim target was raised from 15% to 21%.",
            anlam: "Governor Karahan said war-related developments were decisive in the update; this raises the question of which assumption will be used to plan costs that move with inflation, such as wages and rents, in 2027. Market participants' year-end expectation is 30.04%."
          }
        },
        {
          baslik: "Tekstil, giyim ve ayakkabıda perakende satış hacmi Eylül'de yıllık %7,8 arttı; Ağustos'ta artış %2,9'du.",
          anlam: "Toplam perakende satış hacmindeki yıllık artış %7,7 ile yılın en düşük seviyesine inerken Ağustos'ta genel perakendenin belirgin biçimde gerisinde kalan giyim, Eylül'de genel perakendeyle aynı hıza ulaştı.",
          ref: "veri",
          en: {
            baslik: "Retail sales volume in textiles, clothing and footwear rose 7.8% year on year in September; the increase in August was 2.9%.",
            anlam: "As the annual increase in total retail sales volume slowed to 7.7%, its lowest level of the year, clothing, which had trailed overall retail clearly in August, caught up with it in September."
          }
        },
        {
          baslik: "Borsada işlem gören iç giyim perakendecisi Suwen, yılın ilk dokuz ayını 156,9 milyon TL net zararla kapattı.",
          anlam: "Bir hafta önce, 5 Kasım'da, Koton da üçüncü çeyrek satışlarının yıllık %9,1 düştüğünü açıklamıştı (Sayı 4'ün ana gelişmesi). Kasım indirimleri ve yılbaşı sezonu, iki şirket için de yılın belirleyici dönemi olacak.",
          ref: "h1",
          en: {
            baslik: "Listed intimates retailer Suwen ended the first nine months of the year with a net loss of ₺156.9 million.",
            anlam: "A week earlier, on 5 November, Koton had also reported that its third-quarter sales fell 9.1% year on year (the main story of Issue 4). The November sales and the year-end season will be the decisive period of the year for both companies."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Enflasyon Raporu",
        kategori: "tr",
        tarih: "12 Kasım",
        tur: "Resmî açıklama",
        okumaSuresi: 2,
        baslik: "Merkez Bankası enflasyon tahminlerini ve ara hedefleri yükseltti",
        ozet: "Türkiye Cumhuriyet Merkez Bankası (TCMB), 12 Kasım'da yılın son Enflasyon Raporu'nu yayımladı. Rapora göre enflasyonun 2026 yıl sonunda %29,5, 2027 yıl sonunda %21 olarak gerçekleşeceği tahmin ediliyor. Önceki raporda 2026 yıl sonu tahmini %28'di. 2026 için %24 olan ara hedef korunurken 2027 ara hedefi %15'ten %21'e, 2028 ara hedefi %9'dan %13,5'e çekildi.",
        ek: "TCMB Başkanı Fatih Karahan, tahminlerdeki güncellemede \"savaş kaynaklı gelişmelerin\" belirleyici olduğunu söyledi; enerji fiyatlarının bir önceki rapora göre daha uzun süre yüksek kalacağı ve gıda fiyatlarına ilişkin varsayımın yukarı çekildiği belirtildi. Karahan, talep koşullarının dezenflasyonist düzeyde olduğunu ve sıkı para politikası duruşunun sürdürüleceğini ifade etti. 13 Kasım'da yayımlanan Piyasa Katılımcıları Anketi'nde ise 2026 yıl sonu enflasyon beklentisi %29,63'ten %30,04'e yükseldi.",
        onemi: "Asgari Ücret Tespit Komisyonu'nun Aralık'ta toplanması beklenirken 2027 ara hedefinin %21'e çekilmesi, ücret ve kira gibi enflasyonla birlikte hareket eden maliyet kalemlerinin gelecek yıl hangi varsayımla planlanacağı sorusunu öne çıkarıyor. Öte yandan Karahan'ın talep koşullarını dezenflasyonist olarak tanımlaması ve altın hariç perakende satışların üçüncü çeyrekte yavaşladığını belirtmesi, maliyet artışlarının satış fiyatlarına ne ölçüde yansıtılabileceğine dair soruyu da gündemde tutuyor.",
        bolumler: [
          {
            baslik: "Tahminler ve ara hedefler (TCMB, yıl sonu)",
            maddeler: [
              "2026 enflasyon tahmini: %28 → %29,5 (2026 ara hedefi %24 olarak korundu).",
              "2027: %15 → %21 (ara hedef; tahmin de %21).",
              "2028: %9 → %13,5 (ara hedef).",
              "2029: %9; orta vadede hedef: %5."
            ]
          },
          {
            baslik: "Gerekçeler ve görünüm (Başkan Karahan'ın sunumu)",
            maddeler: [
              "Güncellemede savaş kaynaklı gelişmeler belirleyici oldu; enerji fiyatlarının daha uzun süre yüksek kalacağı varsayıldı, gıda varsayımı yukarı çekildi.",
              "Basına yansıyan rapor varsayımlarına göre 2026 ortalama petrol fiyatı varsayımı varil başına 87,8 dolardan 97,2 dolara, 2026 gıda enflasyonu tahmini %28,5'ten %31,3'e yükseltildi.",
              "Karahan'a göre aylık kira artışları son aylarda belirgin biçimde yavaşlayarak hizmet grubu genelinin altına indi.",
              "Karahan, baz etkisi nedeniyle Kasım'da yıllık enflasyondaki gerilemenin duraksamasının mümkün olduğunu söyledi."
            ]
          },
          {
            baslik: "Piyasa beklentisi (Piyasa Katılımcıları Anketi, 13 Kasım)",
            maddeler: [
              "2026 yıl sonu enflasyon beklentisi: %29,63 → %30,04.",
              "12 ay sonrası enflasyon beklentisi: %23,89 → %24,04.",
              "2026 yıl sonu dolar/TL beklentisi: 51,61.",
              "Aralık'taki Para Politikası Kurulu toplantısı için politika faizi beklentisi: %35."
            ]
          }
        ],
        not: "Ara hedef: Merkez Bankası'nın belirli bir yıl sonu için koyduğu ve orta vadeli %5 hedefine giden yoldaki enflasyon seviyesi. Tahmin ise Merkez Bankası'nın o yıl sonunda gerçekleşmesini beklediği değerdir; 2026 için ikisi farklıdır (%24 ve %29,5). Dezenflasyonist talep: Talebin fiyat artışlarını yavaşlatacak kadar zayıf olması. Baz etkisi: Geçen yılın aynı aylarındaki fiyat değişimlerinin bu yılın yıllık oranını etkilemesi.",
        kapak: {
          gorsel: "kapak-sayi5.jpg",
          gorselAciklama: "Pembe bir fiyat etiketi; yanında kesikli yatay bir çizginin üzerine doğru yükselen lavanta ve nane yeşili sütunlar ve üzerlerinde yukarı doğru kıvrılan sarı bir ok; sağda bir günü sarıyla işaretlenmiş lavanta renkli bir takvim",
          en: { gorselAciklama: "A pink price tag; beside it, lavender and mint-green columns rising above a dashed horizontal line with a yellow arrow curving upward over them; on the right, a lavender calendar with one day marked in yellow" }
        },
        kaynaklar: [
          {
            ad: "TCMB · Enflasyon Raporu 2026-IV",
            url: "https://www.tcmb.gov.tr/wps/wcm/connect/tr/tcmb+tr/main+menu/yayinlar/raporlar/enflasyon+raporu/2026/enflasyon+raporu+2026+-+iv",
            tip: "resmi",
            en: { ad: "CBRT · Inflation Report 2026-IV" }
          },
          {
            ad: "TCMB · Başkan Karahan'ın sunum konuşması (12 Kasım 2026)",
            url: "https://www.tcmb.gov.tr/wps/wcm/connect/tr/tcmb+tr/main+menu/duyurular/baskanin+konusmalari/2026/konusmab12_11_2026",
            tip: "resmi",
            en: { ad: "CBRT · Governor Karahan's presentation speech (12 November 2026)" }
          },
          {
            ad: "TCMB · Piyasa Katılımcıları Anketi",
            url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Egilim+Anketleri/Piyasa+Katilimcilari+Anketi/",
            tip: "resmi",
            en: { ad: "CBRT · Survey of Market Participants" }
          },
          {
            ad: "Euronews Türkçe · Yıl sonu enflasyon tahmini %29,5",
            url: "https://tr.euronews.com/2026/11/12/tcmb-yil-sonu-enflasyon-tahminini-15-puan-artisla-yuzde-295e-yukseltti",
            tip: "ikinci",
            en: { ad: "Euronews Turkish · Year-end inflation forecast at 29.5%" }
          },
          {
            ad: "Foreks · Piyasa Katılımcıları Anketi, Kasım 2026",
            url: "https://www.foreks.com/haber/detay/6af6b6464b18523914461f8b/PICNEWS/tr/tcmb-piyasa-katilimcilari-anketinde-enflasyon-ve-dolar-beklentileri-yukseldi-13-11-26/",
            tip: "ikinci",
            en: { ad: "Foreks · Survey of Market Participants, November 2026" }
          }
        ],
        en: {
          kisa: "Inflation Report",
          tarih: "12 Nov",
          tur: "Official statement",
          baslik: "Central Bank raises inflation forecasts and interim targets",
          ozet: "The Central Bank of the Republic of Türkiye (CBRT) published the year's last Inflation Report on 12 November. According to the report, inflation is forecast at 29.5% at the end of 2026 and 21% at the end of 2027. In the previous report the 2026 year-end forecast was 28%. While the 2026 interim target of 24% was kept, the 2027 interim target was raised from 15% to 21% and the 2028 interim target from 9% to 13.5%.",
          ek: "CBRT Governor Fatih Karahan said \"war-related developments\" were decisive in the forecast update; energy prices are now expected to stay high for longer than in the previous report, and the food price assumption was raised. Karahan said demand conditions are at a disinflationary level and the tight monetary policy stance will be maintained. In the Survey of Market Participants published on 13 November, the 2026 year-end inflation expectation rose from 29.63% to 30.04%.",
          onemi: "With the Minimum Wage Determination Commission expected to meet in December, the increase of the 2027 interim target to 21% raises the question of which assumption will be used next year to plan cost items that move with inflation, such as wages and rents. At the same time, Karahan's description of demand conditions as disinflationary and his remark that retail sales excluding gold slowed in the third quarter keep the question of how far cost increases can be passed on to selling prices on the agenda.",
          bolumler: [
            {
              baslik: "Forecasts and interim targets (CBRT, year-end)",
              maddeler: [
                "2026 inflation forecast: 28% → 29.5% (the 2026 interim target was kept at 24%).",
                "2027: 15% → 21% (interim target; the forecast is also 21%).",
                "2028: 9% → 13.5% (interim target).",
                "2029: 9%; medium-term target: 5%."
              ]
            },
            {
              baslik: "Reasons and outlook (Governor Karahan's presentation)",
              maddeler: [
                "War-related developments were decisive in the update; energy prices are assumed to stay high for longer, and the food assumption was raised.",
                "According to the report assumptions reported in the press, the 2026 average oil price assumption was raised from $87.8 to $97.2 per barrel, and the 2026 food inflation forecast from 28.5% to 31.3%.",
                "According to Karahan, monthly rent increases have slowed markedly in recent months, falling below the services group as a whole.",
                "Karahan said that, owing to base effects, the decline in annual inflation may pause in November."
              ]
            },
            {
              baslik: "Market expectations (Survey of Market Participants, 13 November)",
              maddeler: [
                "2026 year-end inflation expectation: 29.63% → 30.04%.",
                "12-month-ahead inflation expectation: 23.89% → 24.04%.",
                "2026 year-end USD/TRY expectation: 51.61.",
                "Policy rate expectation for December's Monetary Policy Committee meeting: 35%."
              ]
            }
          ],
          not: "Interim target: the inflation level the Central Bank sets for a given year-end on the path to its medium-term 5% target. The forecast is the value the Central Bank expects to materialise at that year-end; for 2026 the two differ (24% and 29.5%). Disinflationary demand: demand weak enough to slow price increases. Base effect: the influence of price changes in the same months of last year on this year's annual rate."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "Suwen",
          kategori: "icgiyim",
          tarih: "9 Kasım",
          tur: "Şirket sonuçları",
          baslik: "Suwen dokuz ayı 156,9 milyon TL zararla kapattı",
          ozet: "Borsa İstanbul'da işlem gören iç giyim, ev giyimi ve plaj giyimi perakendecisi Suwen, 9 Kasım'da Kamuyu Aydınlatma Platformu'na (KAP) bildirdiği finansal tablolarda 2026'nın ilk dokuz ayında 5,37 milyar TL hasılat ve 156,9 milyon TL net dönem zararı açıkladı. Ticari Hayat'ın haberine göre hasılat bir önceki yılın aynı dönemine göre %5,06 geriledi.",
          ek: "Şirketin mağaza sayısı 30 Eylül itibarıyla 191'i yurt içinde, 19'u yurt dışında olmak üzere 210. Suwen, Eylül'de başlattığı 210 milyon TL'lik pay geri alım programı kapsamında 11 Kasım'a kadar yaklaşık 159,4 milyon TL harcayarak sermayesinin yaklaşık %4,25'ine karşılık gelen 23,8 milyon pay geri aldı.",
          onemi: "Koton'un 5 Kasım'da üçüncü çeyrek satışlarında yıllık %9,1 düşüş açıklamasının ardından, bu hafta borsada işlem gören bir iç giyim perakendecisi de dokuz ayı satış düşüşüyle kapattı; bu, sektördeki talep görünümüne dair ikinci bir örnek. İç giyim, ev giyimi ve plaj giyiminde Kasım indirimleri ve yılbaşı sezonunun bu tabloyu nasıl etkileyeceği izlenecek bir soru.",
          not: "KAP (Kamuyu Aydınlatma Platformu): Borsada işlem gören şirketlerin finansal sonuçlarını ve önemli gelişmelerini duyurmak zorunda olduğu resmî platform. Pay geri alımı: Şirketin kendi hisselerini borsadan satın alması.",
          kaynaklar: [
            {
              ad: "Borsatek · Suwen 2026 dokuz aylık sonuçları (KAP verisi)",
              url: "https://www.borsatek.com/suwen-2026-9-ay-net-zarar-156-9-milyon/",
              tip: "ikinci",
              en: { ad: "Borsatek · Suwen 2026 nine-month results (KAP data)" }
            },
            {
              ad: "Foreks · Suwen dokuz aylık net dönem zararı",
              url: "https://www.foreks.com/haber/detay/6af1e34695131d72027d9da6/FRKS/tr/suwen-suwen-2026-yili-9-aylik-konsolide-net-donem-zarari-156937958-tl-onceki-140775832-tl-09-11-26/",
              tip: "ikinci",
              en: { ad: "Foreks · Suwen nine-month net loss" }
            },
            {
              ad: "Ticari Hayat · Suwen'de geri alım ve dokuz aylık sonuçlar",
              url: "https://www.ticarihayat.com/suwende-160-milyon-liralik-geri-alima-ragmen-hisse-5-tlnin-altina-geriledi",
              tip: "ikinci",
              en: { ad: "Ticari Hayat · Suwen buyback and nine-month results" }
            }
          ],
          en: {
            kisa: "Suwen",
            tarih: "9 Nov",
            tur: "Company results",
            baslik: "Suwen ends nine months with a ₺156.9 million loss",
            ozet: "Suwen, an intimates, homewear and beachwear retailer listed on Borsa Istanbul, reported revenue of ₺5.37 billion and a net loss of ₺156.9 million for the first nine months of 2026 in the financial statements it filed with the Public Disclosure Platform (KAP) on 9 November. According to Ticari Hayat, revenue fell 5.06% compared with the same period last year.",
            ek: "The company had 210 stores as of 30 September, 191 in Türkiye and 19 abroad. Under the ₺210 million share buyback programme it launched in September, Suwen had spent about ₺159.4 million by 11 November to buy back 23.8 million shares, corresponding to about 4.25% of its capital.",
            onemi: "After Koton reported a 9.1% year-on-year fall in third-quarter sales on 5 November, a listed intimates retailer also ended nine months with lower sales this week; this is a second example of the demand picture in the sector. How the November sales and the year-end season will affect this picture in intimates, homewear and beachwear is a question to watch.",
            not: "KAP (Public Disclosure Platform): the official platform where listed companies must announce their financial results and material developments. Share buyback: a company purchasing its own shares on the stock exchange."
          }
        },
        {
          id: "h2",
          kisa: "PVH",
          kategori: "isgucu",
          tarih: "12 Kasım",
          tur: "Şirket açıklaması",
          baslik: "Calvin Klein'ın sahibi PVH, işgücünü yaklaşık %4 azaltıyor",
          ozet: "Calvin Klein ve Tommy Hilfiger markalarının sahibi PVH, 12 Kasım'da ABD Menkul Kıymetler ve Borsa Komisyonu'na (SEC) yaptığı bildirimde küresel işgücünü yaklaşık %4 azaltmayı beklediğini açıkladı. Şirkete göre azaltım ağırlıkla müşteriyle doğrudan temas etmeyen pozisyonlarda olacak ve ofis çalışanlarının yaklaşık %12'sine karşılık geliyor.",
          ek: "Bildirime göre uygulama hemen başladı, kalan adımların 2027'nin ilk çeyreğinde atılması, programın tamamının ise 2027 mali yılı sonunda bitmesi bekleniyor. Şirket, 2027 mali yılında stratejik yatırımlar düşüldükten sonra en az 100 milyon dolarlık, 2028 mali yılından itibaren ise yıllık en az 150 milyon dolarlık vergi öncesi maliyet tasarrufu hedefliyor. PVH, amacının organizasyon katmanlarını ve mükerrer işleri azaltarak çalışma biçimini sadeleştirmek, kaynakları ürün, tüketici içgörüsü, dijital ticaret, tedarik zinciri ve teknolojiye yönlendirmek olduğunu belirtti. Retail Dive'a göre şirketin ikinci çeyrek gelirleri %3, Calvin Klein'ın gelirleri %7 gerilemişti.",
          onemi: "Calvin Klein ve Tommy Hilfiger gibi küresel markaların sahibi bir şirketin tasarrufu ağırlıkla müşteriyle doğrudan temas etmeyen ofis kadrolarında ve organizasyon katmanlarında araması dikkat çekici. PVH, tasarruf hedefini stratejik yatırımlar düşüldükten sonraki net tutar olarak veriyor ve kaynakları ürün, dijital ticaret ve tedarik zinciri gibi alanlara yönlendireceğini belirtiyor.",
          not: "SEC (ABD Menkul Kıymetler ve Borsa Komisyonu): ABD'de borsada işlem gören şirketlerin önemli gelişmeleri bildirmek zorunda olduğu düzenleyici kurum; bu açıklama \"8-K\" adlı bildirimle yapıldı.",
          kaynaklar: [
            {
              ad: "PVH · SEC bildirimi (Form 8-K, 12 Kasım 2026)",
              url: "https://pvh.gcs-web.com/static-files/52405eda-d16b-4f18-a519-04b5ed70e7ea",
              tip: "resmi",
              en: { ad: "PVH · SEC filing (Form 8-K, 12 November 2026)" }
            },
            {
              ad: "Retail Dive · PVH işgücünün %4'ünü azaltıyor",
              url: "https://www.retaildive.com/news/calvin-klein-tommy-hilfiger-owner-to-cut-4-of-workforce/874492/",
              tip: "ikinci",
              en: { ad: "Retail Dive · PVH to cut 4% of workforce" }
            },
            {
              ad: "Fashionista · PVH'deki işten çıkarmalar",
              url: "https://fashionista.com/2026/11/pvh-corp-layoffs",
              tip: "ikinci",
              en: { ad: "Fashionista · Layoffs at PVH" }
            }
          ],
          en: {
            kisa: "PVH",
            tarih: "12 Nov",
            tur: "Company statement",
            baslik: "Calvin Klein owner PVH to cut workforce by about 4%",
            ozet: "PVH, owner of the Calvin Klein and Tommy Hilfiger brands, said in a filing with the US Securities and Exchange Commission (SEC) on 12 November that it expects to reduce its global workforce by about 4%. According to the company, the reduction will be mainly in positions that do not deal directly with customers and corresponds to about 12% of its office-based employees.",
            ek: "According to the filing, the actions began immediately and the remaining steps are expected to take place in the first quarter of 2027, with the whole programme completed by the end of fiscal 2027. The company is targeting at least $100 million of pre-tax cost savings in fiscal 2027, net of strategic investments, and at least $150 million a year from fiscal 2028. PVH said the aim is to simplify the way it works by reducing organisational layers and duplicated work, and to direct resources to product, consumer insight, digital commerce, supply chain and technology. According to Retail Dive, the company's second-quarter revenue had fallen 3%, and Calvin Klein's revenue 7%.",
            onemi: "It is notable that a company owning global brands such as Calvin Klein and Tommy Hilfiger is looking for savings mainly in office roles that do not deal directly with customers and in organisational layers. PVH states its savings target net of strategic investments and says it will direct resources to areas such as product, digital commerce and supply chain.",
            not: "SEC (US Securities and Exchange Commission): the regulator to which companies listed in the US must report material developments; this announcement was made in a filing called an \"8-K\"."
          }
        },
        {
          id: "h3",
          kisa: "Delta Galil",
          kategori: "icgiyim",
          tarih: "12 Kasım",
          tur: "Şirket sonuçları",
          baslik: "İç giyim üreticisi Delta Galil'de rekor üçüncü çeyrek",
          ozet: "Calvin Klein, Tommy Hilfiger ve adidas gibi markaların lisansıyla da üretim yapan iç giyim ve giyim şirketi Delta Galil, üçüncü çeyrek satışlarının yıllık %11 artışla (sabit kurla %9) 599,6 milyon dolara yükseldiğini açıkladı. Brüt kâr marjı %43,3'ten %44,7'ye çıktı; ana faaliyet dışı (non-core) kalemler hariç faaliyet kârı %23 artışla 63,1 milyon dolar oldu.",
          ek: "Şirkete göre marjdaki artış ağırlıkla doğrudan tüketiciye satışlardaki büyümeden ve kur etkisinden geldi; ürün karışımı ve müşterilere yönelik daha yüksek promosyonlar bu etkiyi kısmen dengeledi. CEO Isaac Dabah, doğrudan tüketiciye satışların üçüncü çeyrekte %16 arttığını söyledi. Şirketin dokuz aylık sonuçlarında iade edilen gümrük vergilerinden gelen 18,6 milyon dolarlık bir kazanç da yer alıyor; şirket yıl sonu beklentisini bu tutar hariç veriyor ve sonuçların beklenti aralığının orta ile üst ucunda gerçekleşmesini bekliyor.",
          onemi: "Pek çok moda perakendecisi zayıf talepten söz ederken büyük bir iç giyim üreticisinde marj artışının ağırlıkla doğrudan tüketiciye satışlardan ve kur etkisinden gelmesi dikkat çekici. Delta Galil örneğinde artan promosyonlar marjı kısmen aşağı çekti; dokuz aylık sonuçlarda tek seferlik gümrük vergisi iadesinin de payı var.",
          not: "Sabit kur: Kur değişimlerinin etkisi çıkarılarak hesaplanan büyüme. Doğrudan tüketiciye satış (DTC): Markanın kendi mağazaları ve internet sitesi üzerinden, aracı olmadan yaptığı satışlar. Lisans: Bir markanın ürünlerini, marka sahibinin izniyle başka bir şirketin üretip satması.",
          kaynaklar: [
            {
              ad: "Delta Galil · 2026 üçüncü çeyrek sonuç duyurusu",
              url: "https://deltagalil.com/investor-relations/press-releases/press-releases-details/2026/Delta-Galil-Reports-Record-Third-Quarter-2026-Results/default.aspx",
              tip: "resmi",
              en: { ad: "Delta Galil · Third quarter 2026 results release" }
            },
            {
              ad: "Business Wire · Delta Galil üçüncü çeyrek sonuçları",
              url: "https://www.businesswire.com/news/home/20261111953065/en/",
              tip: "ikinci",
              en: { ad: "Business Wire · Delta Galil third-quarter results" }
            }
          ],
          en: {
            kisa: "Delta Galil",
            tarih: "12 Nov",
            tur: "Company results",
            baslik: "Record third quarter at intimates maker Delta Galil",
            ozet: "Delta Galil, an intimates and apparel company that also manufactures under licence for brands such as Calvin Klein, Tommy Hilfiger and adidas, reported that third-quarter sales rose 11% year on year (9% in constant currency) to $599.6 million. Gross margin rose from 43.3% to 44.7%; operating profit excluding non-core items rose 23% to $63.1 million.",
            ek: "According to the company, the margin increase came mainly from growth in direct-to-consumer sales and currency effects, partly offset by product mix and higher customer promotions. CEO Isaac Dabah said direct-to-consumer sales rose 16% in the third quarter. The company's nine-month results also include an $18.6 million gain from tariff refunds; the company gives its full-year guidance excluding this amount and expects results at the middle to high end of the guidance range.",
            onemi: "While many fashion retailers talk of weak demand, it is notable that at a large intimates manufacturer the margin increase came mainly from direct-to-consumer sales and currency effects. In Delta Galil's case, higher promotions weighed partly on the margin; the one-off tariff refund also contributed to the nine-month results.",
            not: "Constant currency: growth calculated excluding the effect of exchange-rate changes. Direct-to-consumer (DTC) sales: sales the brand makes without intermediaries through its own stores and website. Licence: another company manufacturing and selling a brand's products with the brand owner's permission."
          }
        },
        {
          id: "h4",
          kisa: "M&S",
          kategori: "moda",
          tarih: "10 Kasım",
          tur: "Şirket açıklaması",
          baslik: "M&S moda, ev ve güzellikte online payı %50'ye yaklaştırıyor",
          ozet: "Marks & Spencer, 10 Kasım'da düzenlediği Sermaye Piyasaları Günü'nde orta vadeli hedeflerini açıkladı. Şirket, Moda, Ev ve Güzellik bölümünde online satışların payını %50'ye doğru artırmayı, bunu 180 yüksek verimli mağazayla birlikte yürütmeyi ve hem online hem mağaza kanalında %10'un üzerinde faaliyet kâr marjı elde etmeyi hedefliyor.",
          ek: "Şirket grup genelinde orta vadede orta-yüksek tek haneli satış büyümesi ve satıştan hızlı kâr artışı hedefliyor; 600 milyon sterlinlik yapısal maliyet azaltımı hedefinin 2028 mali yılına kadar gerçekleşme yolunda olduğunu belirtti. 4 Kasım'daki ilk yarı sonuçları toplantısında CEO Stuart Machin, online satışların bölüm satışlarındaki payının %35 olduğunu söylemişti.",
          onemi: "Geçen hafta giyim pazarını küçülen ve yoğun promosyonlu olarak tanımlayan M&S, bu hafta moda, ev ve güzellik bölümünde online payını %50'ye yaklaştırmayı 180 yüksek verimli mağazayla birlikte hedeflediğini açıkladı. M&S örneğinde mağaza ağı ve online satış, birlikte planlanan iki kanal olarak ele alınıyor.",
          not: "Sermaye Piyasaları Günü: Şirketlerin yatırımcılara orta vadeli strateji ve hedeflerini anlattığı toplantı. Online payı: Bölüm satışlarının ne kadarının internet üzerinden yapıldığı.",
          kaynaklar: [
            {
              ad: "M&S · Sermaye Piyasaları Günü 2026 duyurusu",
              url: "https://corporate.marksandspencer.com/newsroom/press-releases/capital-markets-day-2026",
              tip: "resmi",
              en: { ad: "M&S · Capital Markets Day 2026 announcement" }
            },
            {
              ad: "Investing.com · M&S ilk yarı analist toplantısı metni",
              url: "https://www.investing.com/news/transcripts/earnings-call-transcript-marks--spencer-h1-2026-profit-more-than-doubles-93CH-4997604",
              tip: "ikinci",
              en: { ad: "Investing.com · M&S half-year earnings call transcript" }
            }
          ],
          en: {
            kisa: "M&S",
            tarih: "10 Nov",
            tur: "Company statement",
            baslik: "M&S targets online share near 50% in fashion, home and beauty",
            ozet: "Marks & Spencer announced its medium-term targets at a Capital Markets Day on 10 November. In its Fashion, Home & Beauty division, the company aims to increase online participation towards 50%, alongside 180 highly productive stores, and to deliver operating margins of more than 10% in both the online and store channels.",
            ek: "Across the group, the company is targeting mid-to-high single-digit sales growth over the medium term with profit growth ahead of sales; it said it is on track to achieve its £600 million structural cost reduction objective by fiscal 2028. At the half-year results call on 4 November, CEO Stuart Machin had said online accounted for 35% of the division's sales.",
            onemi: "M&S, which last week described the clothing market as shrinking and heavily promotional, said this week that in its fashion, home and beauty division it aims to bring online participation towards 50% alongside 180 highly productive stores. In M&S's case, the store network and online sales are treated as two channels planned together.",
            not: "Capital Markets Day: a meeting where companies present their medium-term strategy and targets to investors. Online participation: the share of a division's sales made online."
          }
        }
      ],
      sinyal: {
        baslik: "Maliyet ve kanal tercihleri",
        metin: "Bu haftaki üç yabancı şirket haberinde maliyet ve satış kanalı tercihleri öne çıkıyor. PVH tasarrufu ağırlıkla müşteriyle doğrudan temas etmeyen ofis kadrolarında ve organizasyon katmanlarında arıyor; M&S moda, ev ve güzellik bölümünde online payı yaklaşık yarıya çıkarmayı 180 yüksek verimli mağazayla birlikte planlıyor; Delta Galil'de marj artışını ağırlıkla doğrudan tüketiciye satışlar ve kur etkisi taşıdı. Türkiye'de ise giyimde satış hacmi Eylül'de toparlanırken borsadaki bir iç giyim perakendecisi dokuz ayı satış düşüşüyle kapattı. Talebin yönü netleşmezken şirketlerin hangi maliyet kalemini koruyup hangisini azalttığı, izlenecek bir konu.",
        dayanak: ["h2", "h4", "h3", "veri", "h1"],
        en: {
          baslik: "Choices on costs and channels",
          metin: "Choices on costs and sales channels stand out in this week's news from three foreign companies. PVH is looking for savings mainly in office roles that do not deal directly with customers and in organisational layers; M&S plans to bring the online share of its fashion, home and beauty division to about half alongside 180 highly productive stores; at Delta Galil, the margin increase was carried mainly by direct-to-consumer sales and currency effects. In Türkiye, clothing sales volume recovered in September, while a listed intimates retailer ended nine months with lower sales. With the direction of demand still unclear, which cost items companies protect and which they reduce is a subject to watch."
        }
      },
      veri: {
        id: "veri",
        kisa: "Eylül perakende satışları",
        kategori: "tr",
        tarih: "11 Kasım",
        tur: "Resmî veri",
        deger: "%7,8",
        baslik: "Giyim satış hacmi Eylül'de yıllık %7,8 arttı",
        metin: "TÜİK'in 11 Kasım'da açıkladığı verilere göre perakende satış hacmi Eylül'de bir önceki yılın aynı ayına göre %7,7 arttı; bu, 2026'daki en düşük yıllık artış. Tekstil, giyim ve ayakkabı satış hacmi ise yıllık %7,8 artışla Ağustos'taki %2,9'un belirgin biçimde üzerine çıktı ve genel perakendeyle aynı hıza ulaştı.",
        karsilastirma: [
          { etiket: "Posta veya internet yoluyla", deger: 17.4, en: { etiket: "Mail order or internet" } },
          { etiket: "Bilgisayar, kitap, iletişim", deger: 10.9, en: { etiket: "Computers, books, communication" } },
          { etiket: "Gıda dışı (yakıt hariç)", deger: 8.6, en: { etiket: "Non-food (excl. fuel)" } },
          { etiket: "Tekstil, giyim ve ayakkabı", deger: 7.8, vurgu: true, en: { etiket: "Textiles, clothing and footwear" } },
          { etiket: "Toplam perakende", deger: 7.7, en: { etiket: "Total retail" } },
          { etiket: "Gıda, içecek ve tütün", deger: 6.2, en: { etiket: "Food, beverages and tobacco" } }
        ],
        olcek: 20,
        orneklem: "Satış hacmi, yıllık değişim (%), Eylül 2026 · TÜİK, 11 Kasım 2026'da açıklandı",
        ozet: "TÜİK'in Eylül 2026 ticaret satış hacmi verilerinden öne çıkanlar:",
        maddeler: [
          "Perakende satış hacmi: yıllık %7,7 (Ağustos'ta %10,1); aylık %0,1.",
          "Tekstil, giyim ve ayakkabı: yıllık %7,8 (Ağustos'ta %2,9).",
          "Posta veya internet yoluyla satışlar: yıllık %17,4 (Ağustos'ta %17,9).",
          "Toplam ticaret satış hacmi: yıllık %5,6 düşüş; toptan ticaret yıllık %10,9 geriledi.",
          "Ekim verisi 11 Aralık'ta açıklanacak."
        ],
        onemi: "Ağustos'taki zayıf seyrin ardından giyimde satış hacminin Eylül'de genel perakendeyle aynı hıza gelmesi, sezon başı talebine dair olumlu bir işaret. Ancak bu tek aylık bir veri; toplam perakendedeki artışın yılın en düşük seviyesine inmesi ve Merkez Bankası'nın altın hariç perakende satışların üçüncü çeyrekte yavaşladığını belirtmesi, genel talep görünümünün zayıf kaldığını gösteriyor. Ekim ve Kasım verileri, giyimdeki toparlanmanın kalıcı olup olmadığını gösterecek.",
        not: "Satış hacmi: Fiyat değişimlerinin etkisi çıkarılarak hesaplanan, satılan miktardaki değişim. Endeks24'e göre yıllık değişimler takvim etkisinden, aylık değişim ise takvim ve mevsim etkilerinden arındırılmış verilerle hesaplanıyor.",
        kaynaklar: [
          {
            ad: "Forbes Türkiye · Eylül ayı ticaret satış hacmi verileri",
            url: "https://www.forbes.com.tr/ekonomi/turkiye-nin-eylul-ayi-ticaret-satis-hacmi-verileri-belli-oldu",
            tip: "ikinci",
            en: { ad: "Forbes Türkiye · September trade sales volume data" }
          },
          {
            ad: "Endeks24 · Perakende satış hacmi Eylül'de",
            url: "https://www.endeks24.com/perakende-satis-hacmi-eylulde-yillik-yuzde-8-artti-9-ayin-en-dusugu",
            tip: "ikinci",
            en: { ad: "Endeks24 · Retail sales volume in September" }
          },
          {
            ad: "CNBC-e · Perakende satış hacmi Eylül'de yavaşladı",
            url: "https://www.cnbce.com/veriler/tuik-duyurdu-perakende-satis-hacmi-eylulde-yavasladi-h41530",
            tip: "ikinci",
            en: { ad: "CNBC-e · Retail sales volume slowed in September" }
          }
        ],
        en: {
          kisa: "September retail sales",
          tarih: "11 Nov",
          tur: "Official data",
          deger: "7.8%",
          baslik: "Clothing sales volume up 7.8% year on year in September",
          metin: "According to data published by TurkStat on 11 November, retail sales volume rose 7.7% in September compared with the same month last year; this is the lowest annual increase of 2026. Sales volume in textiles, clothing and footwear rose 7.8% year on year, well above August's 2.9%, and caught up with overall retail.",
          orneklem: "Sales volume, annual change (%), September 2026 · TurkStat, published 11 November 2026",
          ozet: "Highlights from TurkStat's September 2026 trade sales volume data:",
          maddeler: [
            "Retail sales volume: 7.7% year on year (10.1% in August); 0.1% month on month.",
            "Textiles, clothing and footwear: 7.8% year on year (2.9% in August).",
            "Mail order or internet sales: 17.4% year on year (17.9% in August).",
            "Total trade sales volume: down 5.6% year on year; wholesale trade fell 10.9% year on year.",
            "October data will be published on 11 December."
          ],
          onemi: "After a weak August, clothing sales volume catching up with overall retail in September is a positive sign for start-of-season demand. However, this is a single month of data; the increase in total retail slowing to its lowest level of the year, and the Central Bank's remark that retail sales excluding gold slowed in the third quarter, show that the general demand outlook remains weak. October and November data will show whether the recovery in clothing is lasting.",
          not: "Sales volume: the change in the quantity sold, calculated excluding the effect of price changes. According to Endeks24, annual changes are calculated from calendar-adjusted data and the monthly change from calendar and seasonally adjusted data."
        }
      },
      etkinlikler: [
        {
          ad: "Kasım ayı tüketici güveni",
          tur: "Veri günü",
          baslangic: "2026-11-20",
          bitis: "2026-11-20",
          yer: "TÜİK",
          aciklama: "Ekim'de %7,7 düşüşle 84,8'e inen tüketici güven endeksinin Kasım değeri açıklanacak.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November consumer confidence",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "The November reading of the consumer confidence index, which fell 7.7% to 84.8 in October, will be published."
          }
        },
        {
          ad: "Black Friday",
          tur: "İndirim dönemi",
          baslangic: "2026-11-27",
          bitis: "2026-11-27",
          yer: "Küresel",
          aciklama: "ABD'de Şükran Günü'nün (26 Kasım) ertesi günü olan küresel indirim günü; Türkiye'de Ticaret Bakanlığı'nın yakın takibe aldığı Kasım indirimleri döneminin içinde.",
          url: "https://ticaret.gov.tr/haberler/kasim-ayi-indirim-kampanyalari-ticaret-bakanliginin-yakin-takibinde",
          en: {
            ad: "Black Friday",
            tur: "Sales period",
            yer: "Global",
            aciklama: "The global sales day after Thanksgiving in the US (26 November); in Türkiye it falls within the November sales period, which the Ministry of Trade is monitoring closely."
          }
        },
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-31",
          yer: "Türkiye",
          aciklama: "Bakan Işıkhan'a göre komisyon Aralık'ta toplanacak; ilk toplantının tarihi henüz açıklanmadı.",
          url: "https://www.karar.com/ekonomi-haberleri/bakan-isikhan-acikladi-asgari-ucret-ve-memur-zamminda-takvim-2082111",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "According to Minister Işıkhan, the commission will meet in December; the date of the first meeting has not yet been announced.",
            tahminiMetin: "December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık (tahmini)"
        },
        {
          ad: "Inditex 9 aylık sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-02",
          bitis: "2026-12-02",
          yer: "Arteixo",
          aciklama: "Zara'nın sahibi Inditex, Şubat–Ekim dönemi sonuçlarını açıklayacak. Tarih piyasa takviminden; şirket henüz teyit etmedi.",
          url: "https://www.marketscreener.com/quote/stock/INDITEX-46535998/calendar/",
          en: {
            ad: "Inditex nine-month results",
            tur: "Company results",
            yer: "Arteixo",
            aciklama: "Zara owner Inditex will publish its February–October results. Date from a market calendar; not yet confirmed by the company.",
            tahminiMetin: "2 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "2 Aralık (tahmini)"
        },
        {
          ad: "Kasım ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "TÜİK",
          aciklama: "TÜİK Kasım ayı tüketici fiyatlarını açıklayacak; indirim döneminin giyim fiyatlarına yansıması görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish November consumer prices, showing how the sales period is reflected in clothing prices."
          }
        },
        {
          ad: "Victoria's Secret üçüncü çeyrek sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "ABD",
          aciklama: "Victoria's Secret & Co., Ağustos–Ekim dönemi sonuçlarını açıklayacak; analist toplantısı ABD saatiyle 08.30'da.",
          url: "https://www.globenewswire.com/news-release/2026/11/12/3401582/0/en/victoria-s-secret-co-invites-you-to-listen-to-the-third-quarter-2026-earnings-call.html",
          en: {
            ad: "Victoria's Secret third-quarter results",
            tur: "Company results",
            yer: "US",
            aciklama: "Victoria's Secret & Co. will publish its August–October results; the earnings call is at 8:30 a.m. US Eastern Time."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-12-10",
          bitis: "2026-12-10",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun yılın son toplantısı. Ekim'deki toplantıda politika faizi %37'den %36'ya indirilmişti.",
          url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Takvim",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's last meeting of the year. At the October meeting the policy rate was cut from 37% to 36%."
          }
        },
        {
          ad: "Ekim ayı perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-12-11",
          bitis: "2026-12-11",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı ticaret satış hacmi verilerini açıklayacak; Eylül'de yıllık %7,8 artan giyim satış hacmindeki toparlanmanın sürüp sürmediği görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October trade sales volume data, showing whether the recovery in clothing sales volume, which rose 7.8% year on year in September, has continued."
          }
        }
      ],
      en: {
        donem: "9–15 November 2026",
        yayin: "15 November 2026",
        sonraki: "Sunday, 22 November",
        gundemNotu: "1 Türkiye, 3 global"
      }
    },
    {
      no: 4,
      donem: "2–8 Kasım 2026",
      yayin: "8 Kasım 2026",
      sonraki: "15 Kasım Pazar",
      okuma: 7,
      gundemNotu: "1 Türkiye, 3 dünya",
      birDakika: [
        {
          baslik: "Koton, 2026 satış beklentisini \"düşük tek haneli daralma\"ya çekti; şirketin üçüncü çeyrek satışları yıllık %9,1 geriledi.",
          anlam: "Borsada işlem gören bir geniş kitle moda perakendecisinin beklentisini büyümeden daralmaya çevirmesi, şirketin yılın son çeyreğine zayıf talep ve marj baskısıyla girdiğini gösteriyor; sunumda talepteki belirgin zayıflama vurgulandı.",
          ref: "ana",
          en: {
            baslik: "Koton cut its 2026 sales outlook to a \"low single-digit decline\"; the company's third-quarter sales fell 9.1% year on year.",
            anlam: "A listed mass-market fashion retailer turning its outlook from growth to decline shows the company entering the final quarter with weak demand and margin pressure; its presentation highlighted a marked weakening in demand."
          }
        },
        {
          baslik: "Ekim'de giyim ve ayakkabı fiyatları aylık %12,58 ile en çok artan grup oldu; yıllık artış ise %13,38 ile ana gruplar arasında en düşük.",
          anlam: "Yıllık enflasyon %29,77'ye çıkarken giyimde yıllık fiyat artışı genel enflasyonun yarısının altında kaldı; Kasım'da uygulanacak kira artış sınırı ise %31,23.",
          ref: "veri",
          en: {
            baslik: "In October, clothing and footwear prices were the fastest-rising group month on month at 12.58%; the annual increase, at 13.38%, was the lowest among the main groups.",
            anlam: "As annual inflation rose to 29.77%, the annual price increase in clothing stayed below half of headline inflation; the rent increase cap for November is 31.23%."
          }
        },
        {
          baslik: "Primark'ın yıllık düzeltilmiş faaliyet kârı yaklaşık %11 düştü; Avrupa kıtasında benzer mağaza satışları %4,7 geriledi.",
          anlam: "Şirket, zayıf tüketici ortamında Temmuz'da yüzlerce üründe fiyat indirdi; yeni mali yıl için faaliyet kâr marjı beklentisi yaklaşık %10.",
          ref: "h2",
          en: {
            baslik: "Primark's annual adjusted operating profit fell about 11%; like-for-like sales in continental Europe fell 4.7%.",
            anlam: "In a weak consumer environment, the company cut prices on hundreds of lines in July; it expects an operating margin of about 10% for the new financial year."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Koton sonuçları",
        kategori: "tr",
        tarih: "5 Kasım",
        tur: "Şirket sonuçları",
        okumaSuresi: 2,
        baslik: "Koton, 2026 beklentisini ikinci kez düşürdü",
        ozet: "Koton, 5 Kasım'da 2026'nın ilk dokuz ayına ait finansal sonuçlarını ve güncellenmiş 2026 beklentilerini açıkladı. Şirketin enflasyon muhasebesine (TMS 29) göre hazırlanan sunumuna göre üçüncü çeyrek satışları bir önceki yılın aynı dönemine göre %9,1 azalarak 9,33 milyar TL'ye geriledi; dokuz aylık satışlar 28,2 milyar TL oldu. Şirket dokuz ayı 940,3 milyon TL net zararla kapattı.",
        ek: "Koton, 2026 satış büyümesi beklentisini \"yatay–düşük tek haneli büyüme\"den \"düşük tek haneli daralma\"ya çekti. Bu, yıl içindeki ikinci güncelleme. Şirketin sunumunda üçüncü çeyrek için tüketici talebinde belirgin bir zayıflama olduğu belirtildi.",
        onemi: "Borsa İstanbul'da işlem gören geniş kitle moda perakendecilerinden birinin, yılın son çeyreğine girerken satış beklentisini büyümeden daralmaya çevirmesi, talep tarafındaki zayıflığın şirket sonuçlarına yansıdığı bir örnek. Satıştaki gerilemenin yanında brüt marj beklentisinin de düşürülmesi, Kasım indirimleri ve yılbaşı sezonunda fiyat ve promosyon rekabetinin nasıl şekilleneceği sorusunu öne çıkarıyor. Türkiye satışları gerilerken yurt dışı satışların dolar bazında büyümesi de dikkat çekici.",
        bolumler: [
          {
            baslik: "Dokuz ay ve üçüncü çeyrek (şirket sunumu, TMS 29)",
            maddeler: [
              "Üçüncü çeyrek satışları: 9,33 milyar TL (geçen yılın aynı dönemi: 10,27 milyar TL), yıllık %9,1 düşüş.",
              "Dokuz aylık satışlar: 28,2 milyar TL (geçen yılın aynı dönemi: 29,7 milyar TL).",
              "Türkiye satışları dokuz ayda yıllık %6,9 geriledi; yurt dışı satışlar dolar bazında %7,4 arttı.",
              "Dokuz aylık brüt kâr marjı %54,8; FAVÖK 5,96 milyar TL, FAVÖK marjı %21,1.",
              "Dokuz aylık net zarar: 940,3 milyon TL.",
              "Mağaza sayısı Ekim sonunda 470; yılbaşından bu yana net artış 6 mağaza."
            ]
          },
          {
            baslik: "2026 beklentisi: önceki ve yeni (şirket sunumu, TMS 29 dahil)",
            maddeler: [
              "Satış büyümesi: \"yatay–düşük tek haneli büyüme\" → \"düşük tek haneli daralma\".",
              "Brüt kâr marjı: yaklaşık %54 → yaklaşık %52.",
              "FAVÖK marjı: yaklaşık %24 → yaklaşık %21.",
              "Net finansal borç/FAVÖK: yaklaşık 0,5 kat → yaklaşık 0,6 kat.",
              "Net yeni mağaza: 5+ (değişmedi)."
            ]
          }
        ],
        not: "TMS 29: Yüksek enflasyon dönemlerinde finansal tabloların enflasyona göre düzeltilmesini öngören muhasebe standardı; bu nedenle geçmiş dönem rakamları da bugünkü fiyatlarla gösterilir. FAVÖK: Faiz, amortisman ve vergi öncesi kâr; şirketin esas faaliyetlerinden ne kadar nakit ürettiğine dair yaygın bir gösterge. Brüt kâr marjı: Satış gelirinden satılan malın maliyeti düşüldükten sonra kalan tutarın satışlara oranı.",
        kapak: {
          gorsel: "kapak-sayi4.jpg",
          gorselAciklama: "Askılıkta pembe bir elbise ve nane yeşili bir tişört; yanında boyları giderek kısalan lavanta renkli sütunlar, üzerlerinden aşağı doğru kıvrılan sarı bir ok ve pembe bir alışveriş çantası",
          en: { gorselAciklama: "A pink dress and a mint-green T-shirt on a clothes rail; beside them, lavender columns getting progressively shorter, a yellow arrow curving down over them and a pink shopping bag" }
        },
        kaynaklar: [
          {
            ad: "Koton · 3. çeyrek 2026 sonuç sunumu",
            url: "https://kurumsal.koton.com.tr/wp-content/uploads/2026/11/KOTON-Q3-9M-2026-Earnings-Presentation.pdf",
            tip: "resmi",
            en: { ad: "Koton · Q3 2026 earnings presentation" }
          },
          {
            ad: "Koton Yatırımcı İlişkileri · 2026 çeyrek sonuçları",
            url: "https://kurumsal.koton.com.tr/en/investor-relations/quarterly-results/2026-2/",
            tip: "resmi",
            en: { ad: "Koton Investor Relations · 2026 quarterly results" }
          },
          {
            ad: "YatırımX · Koton'un dokuz aylık sonuçları",
            url: "https://www.yatirimx.com.tr/sirket-haberleri/kotonun-zarari-940-milyon-tlye-ulasti-satislar-da-geriledi/27784",
            tip: "ikinci",
            en: { ad: "YatırımX · Koton's nine-month results" }
          },
          {
            ad: "Matriks (TradingView) · Koton 3. çeyrek değerlendirmesi",
            url: "https://tr.tradingview.com/news/matriks:6880445:0/",
            tip: "ikinci",
            en: { ad: "Matriks (TradingView) · Koton Q3 review" }
          }
        ],
        en: {
          kisa: "Koton results",
          tarih: "5 Nov",
          tur: "Company results",
          baslik: "Koton lowers its 2026 outlook for the second time",
          ozet: "On 5 November, Koton published its financial results for the first nine months of 2026 and updated 2026 guidance. According to the company's presentation, prepared under inflation accounting (TAS 29), third-quarter sales fell 9.1% year on year to ₺9.33 billion; nine-month sales were ₺28.2 billion. The company ended the nine months with a net loss of ₺940.3 million.",
          ek: "Koton lowered its 2026 sales growth guidance from \"flat to low single-digit growth\" to a \"low single-digit decline\". This is the second update during the year. The company's presentation said consumer demand weakened markedly in the third quarter.",
          onemi: "One of the mass-market fashion retailers listed on Borsa Istanbul turning its sales outlook from growth to decline as the final quarter begins is an example of demand weakness feeding through to company results. Alongside lower sales, the cut in its gross margin expectation raises the question of how price and promotional competition will play out during the November sales and the year-end season. The growth of international sales in dollar terms while Türkiye sales decline is also notable.",
          bolumler: [
            {
              baslik: "Nine months and third quarter (company presentation, TAS 29)",
              maddeler: [
                "Third-quarter sales: ₺9.33 billion (same period last year: ₺10.27 billion), down 9.1% year on year.",
                "Nine-month sales: ₺28.2 billion (same period last year: ₺29.7 billion).",
                "Türkiye sales fell 6.9% year on year over nine months; international sales rose 7.4% in dollar terms.",
                "Nine-month gross margin 54.8%; EBITDA ₺5.96 billion, EBITDA margin 21.1%.",
                "Nine-month net loss: ₺940.3 million.",
                "Store count 470 at the end of October; a net increase of 6 stores since the start of the year."
              ]
            },
            {
              baslik: "2026 guidance: previous and new (company presentation, including TAS 29)",
              maddeler: [
                "Sales growth: \"flat to low single-digit growth\" → \"low single-digit decline\".",
                "Gross margin: about 54% → about 52%.",
                "EBITDA margin: about 24% → about 21%.",
                "Net financial debt/EBITDA: about 0.5x → about 0.6x.",
                "Net new stores: 5+ (unchanged)."
              ]
            }
          ],
          not: "TAS 29: the accounting standard requiring financial statements to be restated for inflation in high-inflation periods; prior-period figures are therefore also shown in current prices. EBITDA: earnings before interest, tax, depreciation and amortisation; a common indicator of how much cash a company generates from its core operations. Gross margin: the share of sales remaining after deducting the cost of goods sold."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "Hazır giyim ihracatı",
          kategori: "tr",
          tarih: "3 Kasım",
          tur: "Resmî veri",
          baslik: "Hazır giyim ihracatı Ekim'de yıllık %14,1 düştü",
          ozet: "Ticaret Bakanlığı ve Türkiye İhracatçılar Meclisi'nin (TİM) 3 Kasım'da açıkladığı verilere göre Türkiye'nin toplam ihracatı Ekim'de yıllık %8,1 artışla 25,9 milyar dolar olurken hazır giyim ihracatı bir önceki yılın aynı ayına göre %14,1 geriledi. İstanbul Hazır Giyim ve Konfeksiyon İhracatçıları Birliği'nin (İHKİB) raporuna göre hazır giyim ve konfeksiyon ihracatı Ocak–Ekim döneminde %3,8 azalarak 13,66 milyar dolara indi.",
          ek: "Açıklanan verilere göre toplam ihracat miktar bazında Ekim'de %1,7, on aylık dönemde %2,1 azaldı. TİM Başkanı Mustafa Gültepe, Ekim'de parite nedeniyle toplam ihracatta 463 milyon dolarlık kayıp yaşandığını söyledi. İHKİB verilerine göre ilk on ayda hazır giyimde en büyük pazar Almanya'ya ihracat %12,9, Hollanda'ya %7,0, İngiltere'ye %7,2 azalırken İspanya'ya %1,0, ABD'ye %3,8 arttı.",
          onemi: "Toplam ihracat artarken hazır giyimin Ekim'de en sert düşen sektörler arasında yer alması dikkat çekici. Düşüşün Almanya, Hollanda ve İngiltere gibi büyük Avrupa pazarlarında yoğunlaşması, bu hafta Primark'ın Avrupa'daki zayıf satışlarına ve M&S'in İngiltere'de küçülen giyim pazarına dair açıklamalarıyla aynı döneme denk geliyor. Türkiye'deki üretim ve tedarik tabanının bu daralmadan nasıl etkileneceği, yerli tedarikle çalışan moda perakendecileri için izlenecek bir soru.",
          not: "Parite etkisi: İhracatın bir kısmı euro gibi farklı para birimleriyle yapıldığı için bu para birimlerinin dolar karşısındaki değişiminin, dolar cinsinden hesaplanan ihracat rakamına etkisi. Miktar bazında ihracat: Fiyat değişimlerinden arındırılmış, satılan ürün miktarındaki değişim.",
          kaynaklar: [
            {
              ad: "İHKİB · Hazır giyim ve konfeksiyon sektörü Ocak–Ekim 2026 raporu",
              url: "https://www.ihkib.org.tr/content/files/uploads/4170/hazir-giyim-ve-konfeksiyon-sektoru-2026-ekim-ihracat-bilgi-notu.pdf",
              tip: "resmi",
              en: { ad: "İHKİB · Apparel and clothing sector January–October 2026 report" }
            },
            {
              ad: "Ticaret Gazetesi · Ekim ayı ihracatı",
              url: "https://ticaretgazetesi.com.tr/2026/11/03/turkiyenin-ekim-ayi-ihracati-259-milyar-dolar-oldu/",
              tip: "ikinci",
              en: { ad: "Ticaret Gazetesi · October exports" }
            },
            {
              ad: "Ekonomist (Anadolu Ajansı) · TİM Başkanı Gültepe'nin değerlendirmesi",
              url: "https://www.ekonomist.com.tr/ekonomi-haberleri/tim-baskani-mustafa-gultepe-ekim-ayi-dis-ticaret-verilerini-degerlendirdi-80506",
              tip: "ikinci",
              en: { ad: "Ekonomist (Anadolu Agency) · TİM Chairman Gültepe's assessment" }
            }
          ],
          en: {
            kisa: "Apparel exports",
            tarih: "3 Nov",
            tur: "Official data",
            baslik: "Apparel exports fell 14.1% year on year in October",
            ozet: "According to data announced on 3 November by the Ministry of Trade and the Turkish Exporters Assembly (TİM), Türkiye's total exports rose 8.1% year on year to $25.9 billion in October, while apparel exports fell 14.1% compared with the same month last year. According to the report of the Istanbul Apparel Exporters' Association (İHKİB), apparel and clothing exports fell 3.8% to $13.66 billion in January–October.",
            ek: "According to the data, total exports fell 1.7% in volume terms in October and 2.1% over the ten-month period. TİM Chairman Mustafa Gültepe said the parity effect caused a $463 million loss in total exports in October. According to İHKİB data, in the first ten months apparel exports to Germany, the largest market, fell 12.9%, to the Netherlands 7.0% and to the UK 7.2%, while exports to Spain rose 1.0% and to the US 3.8%.",
            onemi: "It is notable that apparel was among the sectors with the sharpest declines in October while total exports rose. The concentration of the decline in large European markets such as Germany, the Netherlands and the UK coincides with this week's statements by Primark on weak sales in Europe and by M&S on a shrinking clothing market. How Türkiye's manufacturing and supply base will be affected by this contraction is a question to watch for fashion retailers sourcing locally.",
            not: "Parity effect: because part of exports is invoiced in other currencies such as the euro, the effect of changes in those currencies against the dollar on export figures calculated in dollars. Exports in volume terms: the change in the quantity of products sold, excluding price changes."
          }
        },
        {
          id: "h2",
          kisa: "Primark",
          kategori: "moda",
          tarih: "3 Kasım",
          tur: "Şirket sonuçları",
          baslik: "Primark'ın kârı düştü, Avrupa'da benzer mağaza satışları geriledi",
          ozet: "Associated British Foods'un (ABF) açıkladığı yıllık sonuçlara göre Primark'ın satışları 12 Eylül 2026'da biten 52 haftalık dönemde 9,8 milyar sterline yükseldi; yeni mağazalar büyümeye yaklaşık 5 puan katkı yaptı. Benzer mağaza satışları ise %2,6 azaldı: İngiltere'de %0,5 artarken Avrupa kıtasında %4,7 geriledi. Düzeltilmiş faaliyet kârı yaklaşık %11 düşüşle 1,126 milyar sterlinden 1,005 milyar sterline indi; faaliyet kâr marjı %11,9'dan %10,2'ye geriledi.",
          ek: "Şirket, kârdaki düşüşü daha zayıf benzer mağaza satışlarına, daha yüksek indirimlere ve fiyat, ürün, pazarlama ve dijitale yaptığı yatırımlara bağladı; Primark Temmuz'da yüzlerce üründe fiyat indirmişti. Yıl içinde 14'ü ABD'de olmak üzere 33 yeni mağaza açıldı; ABD'de satışlar %13 arttı. Şirket yeni mali yıl için yaklaşık %10 faaliyet kâr marjı bekliyor. ABF, Primark'ı gıda işlerinden ayırma planının takvimde olduğunu açıkladı.",
          onemi: "Avrupa'nın en büyük düşük fiyatlı moda perakendecilerinden biri, zayıf tüketici ortamında fiyata yatırım yapmayı seçti; bunun bedeli faaliyet kâr marjında görüldü. Primark örneğinde büyümenin ağırlıkla yeni mağazalardan gelmesi, mevcut mağazalarda ise benzer mağaza satışlarının gerilemesi dikkat çekiyor. Talebin zayıf seyrettiği bir dönemde büyük bir oyuncunun fiyat indirimiyle hacmi korumaya çalışması, sezon boyunca fiyat rekabetinin yönüne dair izlenecek bir örnek.",
          not: "Benzer mağaza satışları (LFL): En az bir yıldır açık olan mağazaların satışlarının bir önceki yılla karşılaştırılması; yeni mağazaların etkisini dışarıda bırakır. Düzeltilmiş faaliyet kârı: Tek seferlik kalemler hariç tutularak hesaplanan faaliyet kârı.",
          kaynaklar: [
            {
              ad: "ABF · 2026 yıllık sonuç duyurusu",
              url: "https://www.abf.co.uk/content/dam/abf/corporate/Documents/investors/results-and-presentations/2026/abf-annual-results-2026-announcement.pdf",
              tip: "resmi",
              en: { ad: "ABF · 2026 annual results announcement" }
            },
            {
              ad: "TheJournal.ie · Primark'ın kârı düştü",
              url: "https://www.thejournal.ie/penneys-primark-profits-fall-abf-7213303-Nov2026/",
              tip: "ikinci",
              en: { ad: "TheJournal.ie · Primark profits fall" }
            }
          ],
          en: {
            kisa: "Primark",
            tarih: "3 Nov",
            tur: "Company results",
            baslik: "Primark's profit falls as European like-for-like sales decline",
            ozet: "According to the annual results published by Associated British Foods (ABF), Primark's sales rose to £9.8 billion in the 52 weeks to 12 September 2026; new stores contributed about 5 points to growth. Like-for-like sales, however, fell 2.6%: up 0.5% in the UK and down 4.7% in continental Europe. Adjusted operating profit fell about 11%, from £1.126 billion to £1.005 billion; the operating margin fell from 11.9% to 10.2%.",
            ek: "The company attributed the fall in profit to weaker like-for-like sales, higher markdowns and investment in prices, product, marketing and digital; Primark had cut prices on hundreds of lines in July. It opened 33 new stores during the year, 14 of them in the US; US sales rose 13%. The company expects an operating margin of about 10% for the new financial year. ABF said its plan to separate Primark from its food businesses is on track.",
            onemi: "One of Europe's largest low-price fashion retailers chose to invest in price in a weak consumer environment; the cost showed up in its operating margin. In Primark's case, it is notable that growth came mainly from new stores while like-for-like sales in existing stores fell. A major player trying to protect volumes through price cuts at a time of weak demand is an example worth watching for the direction of price competition through the season.",
            not: "Like-for-like (LFL) sales: a comparison of sales at stores open for at least a year with the previous year; excludes the effect of new stores. Adjusted operating profit: operating profit calculated excluding one-off items."
          }
        },
        {
          id: "h3",
          kisa: "M&S",
          kategori: "moda",
          tarih: "4 Kasım",
          tur: "Şirket sonuçları",
          baslik: "M&S: Giyim pazarı zayıf, satışlar online'a kayıyor",
          ozet: "Marks & Spencer, 2026/27 mali yılının ilk yarısında grup satışlarının %16,2 artışla 9,3 milyar sterline, düzeltilmiş vergi öncesi kârın ise 184,1 milyon sterlinden 403,2 milyon sterline yükseldiğini açıkladı. Şirket artışı, geçen yıl yaşadığı siber saldırının yol açtığı aksaklıktan toparlanmaya bağladı. Moda, Ev ve Güzellik bölümünün satışları %17,5 artışla 1,995 milyar sterlin oldu; ancak bölümün satış ve kârı iki yıl önceki seviyenin altında kaldı (iki yıl önceki satış 2,031 milyar sterlin).",
          ek: "Şirketin iki yıl önceyle yaptığı karşılaştırmaya göre bölümün online satışları (mobilya hariç) %11,2 artarken mağaza satışları %5,2 azaldı; CEO Stuart Machin'e göre online artık bölüm satışlarının %35'ini oluşturuyor. Şirket bülteninde, Worldpanel verilerine göre giyim pazarının 13 Eylül'de biten 12 haftada iki yıl öncesine göre %5,5 küçüldüğünü belirtti; CFO Alison Brittain, dönem boyunca mevsim normallerinin üzerinde seyreden sıcak havanın yoğun promosyonlu bir pazara yol açtığını söyledi. Machin ise ilk yarıda potansiyelin altında kaldıklarını belirtti. Şirket, bölümün ikinci yarıda ilk yarıya göre iyileşmesini bekliyor.",
          onemi: "Yüksek büyüme oranlarının geçen yılki düşük bazdan kaynaklandığı göz önüne alındığında, asıl dikkat çeken M&S'in giyim pazarını küçülen ve yoğun promosyonlu bir pazar olarak tanımlaması; bu, Primark'taki fiyat indirimleriyle aynı tabloya işaret ediyor. M&S örneğinde satışlar online kanala kayarken mağaza satışları iki yıl öncesinin altında kaldı.",
          not: "Düzeltilmiş vergi öncesi kâr: Tek seferlik kalemler hariç tutularak hesaplanan vergi öncesi kâr.",
          kaynaklar: [
            {
              ad: "M&S · İlk yarı sonuç bülteni",
              url: "https://corporate.marksandspencer.com/sites/marksandspencer/files/2026-11/m-s-fy27-h1-rns-final.pdf",
              tip: "resmi",
              en: { ad: "M&S · Half-year results release" }
            },
            {
              ad: "Investing.com · M&S ilk yarı sonuçları",
              url: "https://www.investing.com/news/company-news/marks--spencer-h1-2026-slides-profit-doubles-on-food-strength-93CH-4998226",
              tip: "ikinci",
              en: { ad: "Investing.com · M&S half-year results" }
            },
            {
              ad: "Investing.com · M&S analist toplantısı metni",
              url: "https://www.investing.com/news/transcripts/earnings-call-transcript-marks--spencer-h1-2026-profit-more-than-doubles-93CH-4997604",
              tip: "ikinci",
              en: { ad: "Investing.com · M&S earnings call transcript" }
            }
          ],
          en: {
            kisa: "M&S",
            tarih: "4 Nov",
            tur: "Company results",
            baslik: "M&S: clothing market weak, sales shifting online",
            ozet: "Marks & Spencer reported that group sales rose 16.2% to £9.3 billion in the first half of its 2026/27 financial year, while adjusted profit before tax rose from £184.1 million to £403.2 million. The company attributed the increase to recovery from the disruption caused by last year's cyber incident. Sales in the Fashion, Home & Beauty division rose 17.5% to £1.995 billion; however, the division's sales and profit remained below their level of two years ago (sales two years ago: £2.031 billion).",
            ek: "Compared with two years earlier, the division's online sales (excluding furniture) rose 11.2% while store sales fell 5.2%; according to CEO Stuart Machin, online now accounts for 35% of the division's sales. In its release, the company said the clothing market declined by 5.5% versus two years ago in the 12 weeks to 13 September, according to Worldpanel data; CFO Alison Brittain said unseasonably hot weather throughout the half drove a heavily promotional market. Machin said they fell short of their full potential in the first half. The company expects the division to improve in the second half compared with the first.",
            onemi: "Given that the high growth rates reflect last year's low base, what stands out is M&S describing the clothing market as shrinking and heavily promotional; this points to the same picture as Primark's price cuts. In M&S's case, sales shifted to online while store sales remained below their level of two years ago.",
            not: "Adjusted profit before tax: profit before tax calculated excluding one-off items."
          }
        },
        {
          id: "h4",
          kisa: "Next",
          kategori: "moda",
          tarih: "5 Kasım",
          tur: "Şirket açıklaması",
          baslik: "Next: Büyüme yurt dışından, AB vergileri maliyet ekledi",
          ozet: "Next, 31 Ekim'de biten 13 haftalık üçüncü çeyrekte tam fiyatlı satışlarının %8,1 arttığını açıkladı. İngiltere'deki tam fiyatlı satışlar %2 artarken, İngiltere'de online satışlar %4,4 arttı, mağaza satışları ise %1,7 azaldı. Yurt dışı online satışlar %32,2 yükseldi. Şirket, 1,26 milyar sterlinlik yıllık vergi öncesi kâr beklentisini korudu.",
          ek: "Şirketin açıklamasına göre Eylül'deki sıcak hava satışları olumsuz etkiledi, Ekim'de seyir normale döndü. Next, AB dışındaki stoktan AB adreslerine yapılan sınır ötesi online siparişlere 1 Temmuz ve 1 Kasım 2026'da başlayan AB vergilerinin bu yıl net yaklaşık 5 milyon sterlinlik maliyet getireceğini belirtti; bu nedenle tedarik zincirinde yeniden düzenleme ve bazı bölgelerde sınırlı fiyat ayarlamaları planlıyor.",
          onemi: "AB'nin AB dışından gelen online siparişlere yönelik yeni vergi ve ücretleri, Next örneğinde Çinli platformların yanı sıra AB dışındaki stoktan Avrupa'ya online satış yapan moda perakendecilerine de maliyet getirdi. Next'te büyümenin neredeyse tamamı yurt dışından ve online kanaldan gelirken İngiltere'de mağaza satışları geriledi.",
          not: "Tam fiyatlı satış: İndirimli ürünler hariç, etiket fiyatından yapılan satışlar. Sınır ötesi online satış: Tüketiciye başka bir ülkedeki depodan doğrudan gönderilen siparişler.",
          kaynaklar: [
            {
              ad: "FashionUnited · Next'in üçüncü çeyreği",
              url: "https://fashionunited.uk/news/business/next-maintains-full-year-profit-guidance-as-international-sales-drive-third-quarter-growth/2026110591198",
              tip: "ikinci",
              en: { ad: "FashionUnited · Next's third quarter" }
            }
          ],
          en: {
            kisa: "Next",
            tarih: "5 Nov",
            tur: "Company statement",
            baslik: "Next: growth from abroad, EU duties add costs",
            ozet: "Next reported that full-price sales rose 8.1% in the 13-week third quarter to 31 October. UK full-price sales rose 2%, with UK online sales up 4.4% and store sales down 1.7%. International online sales rose 32.2%. The company maintained its full-year profit before tax guidance of £1.26 billion.",
            ek: "According to the company, warm weather weighed on sales in September, and trading returned to normal in October. Next said EU duties on cross-border online orders shipped to EU addresses from stock outside the EU, which started on 1 July and 1 November 2026, will bring a net cost of about £5 million this year; it is therefore planning a supply-chain realignment and modest regional price adjustments.",
            onemi: "In Next's case, the EU's new duties and fees on online orders from outside the EU added costs not only for Chinese platforms but also for fashion retailers selling online into Europe from stock held outside the EU. At Next, almost all growth came from overseas and from the online channel, while UK store sales declined.",
            not: "Full-price sales: sales at the ticket price, excluding discounted items. Cross-border online sales: orders shipped directly to the consumer from a warehouse in another country."
          }
        }
      ],
      takipte: [
        {
          baslik: "Asgari ücret: Komisyon Aralık'ta toplanacak",
          kategori: "isgucu",
          tarih: "3 Kasım",
          onceki: { no: 1, id: "h1" },
          simdi: "Bakan Vedat Işıkhan, 3 Kasım'da TBMM Plan ve Bütçe Komisyonu'nda Asgari Ücret Tespit Komisyonu'nun Aralık'ta toplanacağını söyledi; ilk toplantının günü henüz açıklanmadı.",
          kaynaklar: [
            {
              ad: "Karar · Bakan Işıkhan'ın açıklaması",
              url: "https://www.karar.com/ekonomi-haberleri/bakan-isikhan-acikladi-asgari-ucret-ve-memur-zamminda-takvim-2082111",
              tip: "ikinci",
              en: { ad: "Karar · Minister Işıkhan's statement" }
            },
            {
              ad: "Milli Gazete · Asgari ücret takvimi",
              url: "https://www.milligazete.com.tr/bakan-isikhandan-asgari-ucret-ve-emekli-maasi-aciklamasi-2027-zam-takvimi-belli-oldu",
              tip: "ikinci",
              en: { ad: "Milli Gazete · Minimum wage timetable" }
            }
          ],
          en: {
            baslik: "Minimum wage: commission to meet in December",
            tarih: "3 Nov",
            simdi: "Minister Vedat Işıkhan told the parliamentary Planning and Budget Committee on 3 November that the Minimum Wage Determination Commission will meet in December; the date of the first meeting has not yet been announced."
          }
        }
      ],
      sinyal: {
        baslik: "Satış fiyatı ile maliyet arasındaki makas",
        metin: "Bu haftanın sonuçlarında ortak nokta marj baskısı. Primark fiyat indirimlerini ve daha yüksek indirimleri kârdaki düşüşün nedenleri arasında saydı, Koton brüt marj beklentisini aşağı çekti, M&S de giyim pazarını zayıf olarak tanımladı. Türkiye'de giyimde yıllık fiyat artışı genel enflasyonun belirgin biçimde altında kalırken kira gibi maliyet kalemlerindeki artış sınırı genel enflasyona yakın. Satış fiyatı ile maliyet artışı arasındaki bu makas, sezonun belirleyici başlıklarından biri.",
        dayanak: ["ana", "h2", "h3", "veri"],
        en: {
          baslik: "The gap between selling prices and costs",
          metin: "The common thread in this week's results is margin pressure. Primark cited price cuts and higher markdowns among the reasons for its lower profit, Koton lowered its gross margin expectation, and M&S described the clothing market as weak. In Türkiye, the annual price increase in clothing remained well below headline inflation, while the cap on increases in cost items such as rent is close to headline inflation. This gap between selling prices and cost increases is one of the defining issues of the season."
        }
      },
      veri: {
        id: "veri",
        kisa: "Ekim enflasyonu",
        kategori: "tr",
        tarih: "3 Kasım",
        tur: "Resmî veri",
        deger: "%13,38",
        baslik: "Giyimde yıllık fiyat artışı %13,38 ile en düşük",
        metin: "TÜİK verilerine göre tüketici fiyatları Ekim'de aylık %2,58, yıllık %29,77 arttı. Giyim ve ayakkabı grubunda fiyatlar Ekim'de bir önceki aya göre %12,58 ile en yüksek artışı gösterdi; buna karşın grubun yıllık artışı %13,38 ile 13 ana harcama grubu arasında en düşük oldu.",
        karsilastirma: [
          { etiket: "Eğitim", deger: 48.86, en: { etiket: "Education" } },
          { etiket: "Sağlık", deger: 43.29, en: { etiket: "Health" } },
          { etiket: "Konut", deger: 40.24, en: { etiket: "Housing" } },
          { etiket: "Genel TÜFE", deger: 29.77, en: { etiket: "Headline CPI" } },
          { etiket: "Gıda ve alkolsüz içecekler", deger: 27.73, en: { etiket: "Food and non-alcoholic beverages" } },
          { etiket: "Giyim ve ayakkabı", deger: 13.38, vurgu: true, en: { etiket: "Clothing and footwear" } }
        ],
        olcek: 50,
        orneklem: "Yıllık değişim (%), Ekim 2026 · TÜİK, 3 Kasım 2026'da açıklandı",
        ozet: "TÜİK'in Ekim 2026 fiyat verilerinden öne çıkanlar:",
        maddeler: [
          "Tüketici fiyatları (TÜFE): aylık %2,58, yıllık %29,77 (Eylül'de yıllık %29,73).",
          "Giyim ve ayakkabı: aylık %12,58 (ana gruplar arasında en yüksek), yıllık %13,38 (en düşük).",
          "Çekirdek enflasyon (C endeksi): yıllık %28,28.",
          "Yurt içi üretici fiyatları (Yİ-ÜFE): aylık %1,65, yıllık %27,41.",
          "TÜFE'nin 12 aylık ortalamalara göre değişimi %31,23; bu oran Kasım'da ev ve iş yeri kira artışlarında üst sınır olarak uygulanıyor."
        ],
        onemi: "Giyimde aylık artış yüksek olsa da yıllık artışın genel enflasyonun yarısının altında kalması dikkat çekici. Kira gibi temel maliyet kalemleri genel enflasyona yakın ya da üzerinde artarken satış fiyatlarının daha yavaş artması, marj üzerindeki baskının nereden geldiğine dair bir gösterge. Kasım verisi, indirim döneminin fiyatlara yansımasını gösterecek.",
        not: "Çekirdek enflasyon (C endeksi): Enerji, gıda ve alkolsüz içecekler, alkollü içecekler, tütün ve altın hariç tutularak hesaplanan enflasyon. Yİ-ÜFE: Üreticilerin yurt içinde sattığı ürünlerin fiyatlarındaki değişim. 12 aylık ortalama değişim: Son 12 ayın endeks ortalamasının, bir önceki 12 ayın ortalamasına göre değişimi.",
        kaynaklar: [
          {
            ad: "Strateji ve Bütçe Başkanlığı · Ekim 2026 fiyat gelişmeleri",
            url: "https://www.sbb.gov.tr/2026-yili-ekim-ayi-tuketici-ve-uretici-fiyat-gelismeleri/",
            tip: "resmi",
            en: { ad: "Presidency of Strategy and Budget · October 2026 price developments" }
          },
          {
            ad: "Anadolu Ajansı · Ekim enflasyon rakamları",
            url: "https://www.aa.com.tr/tr/ekonomi/enflasyon-rakamlari-aciklandi/4109355",
            tip: "ikinci",
            en: { ad: "Anadolu Agency · October inflation figures" }
          },
          {
            ad: "Euronews Türkçe · Ekim enflasyonu ve kira artış oranı",
            url: "https://tr.euronews.com/2026/11/03/ekimde-yillik-enflasyon-tuik-yuzde-2977-enag-yuzde-4512-acikladi",
            tip: "ikinci",
            en: { ad: "Euronews Turkish · October inflation and rent cap" }
          }
        ],
        en: {
          kisa: "October inflation",
          tarih: "3 Nov",
          tur: "Official data",
          deger: "13.38%",
          baslik: "Clothing has the lowest annual price rise at 13.38%",
          metin: "According to TurkStat, consumer prices rose 2.58% month on month and 29.77% year on year in October. Clothing and footwear prices posted the highest month-on-month increase in October at 12.58%; however, the group's annual increase, at 13.38%, was the lowest among the 13 main expenditure groups.",
          orneklem: "Annual change (%), October 2026 · TurkStat, published 3 November 2026",
          ozet: "Highlights from TurkStat's October 2026 price data:",
          maddeler: [
            "Consumer prices (CPI): 2.58% month on month, 29.77% year on year (annual 29.73% in September).",
            "Clothing and footwear: 12.58% month on month (highest among the main groups), 13.38% year on year (lowest).",
            "Core inflation (C index): 28.28% year on year.",
            "Domestic producer prices (D-PPI): 1.65% month on month, 27.41% year on year.",
            "The change in CPI based on 12-month averages was 31.23%; this rate applies as the cap on residential and commercial rent increases in November."
          ],
          onemi: "Although the monthly increase in clothing was high, it is notable that the annual increase stayed below half of headline inflation. With key cost items such as rent rising close to or above headline inflation while selling prices rise more slowly, this is an indicator of where the pressure on margins comes from. November data will show how the sales period is reflected in prices.",
          not: "Core inflation (C index): inflation excluding energy, food and non-alcoholic beverages, alcoholic beverages, tobacco and gold. D-PPI: the change in prices of products sold domestically by producers. 12-month average change: the change in the average index of the last 12 months compared with the average of the previous 12 months."
        }
      },
      etkinlikler: [
        {
          ad: "Eylül ayı ticaret ve perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-11-11",
          bitis: "2026-11-11",
          yer: "TÜİK",
          aciklama: "TÜİK Eylül ayı ticaret satış hacim endekslerini açıklayacak; perakendede tekstil, giyim ve ayakkabı satış hacmindeki seyir görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "September trade and retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish its September trade sales volume indices, showing the trend in textiles, clothing and footwear sales volume in retail."
          }
        },
        {
          ad: "Merkez Bankası Enflasyon Raporu",
          tur: "Rapor",
          baslangic: "2026-11-12",
          bitis: "2026-11-12",
          yer: "TCMB",
          aciklama: "Yılın son Enflasyon Raporu'nda Merkez Bankası'nın yıl sonu ve 2027 enflasyon tahminleri güncellenecek.",
          url: "https://www.cnbce.com/faiz/turkiye-cumhuriyet-merkez-bankasi-2026-yili-para-politikasi-kurulu-ppk-toplantilari-ve-rapor-takvimini-acikladi-h22037",
          en: {
            ad: "Central Bank Inflation Report",
            tur: "Report",
            yer: "CBRT",
            aciklama: "In the last Inflation Report of the year, the Central Bank will update its year-end and 2027 inflation forecasts."
          }
        },
        {
          ad: "Kasım ayı tüketici güveni",
          tur: "Veri günü",
          baslangic: "2026-11-20",
          bitis: "2026-11-20",
          yer: "TÜİK",
          aciklama: "Ekim'de %7,7 düşüşle 84,8'e inen tüketici güven endeksinin Kasım değeri açıklanacak.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November consumer confidence",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "The November reading of the consumer confidence index, which fell 7.7% to 84.8 in October, will be published."
          }
        },
        {
          ad: "Black Friday",
          tur: "İndirim dönemi",
          baslangic: "2026-11-27",
          bitis: "2026-11-27",
          yer: "Küresel",
          aciklama: "ABD'de Şükran Günü'nün ertesi günü olan küresel indirim günü; Türkiye'de Kasım indirimleri döneminin içinde.",
          url: "https://ticaret.gov.tr/haberler/kasim-ayi-indirim-kampanyalari-ticaret-bakanliginin-yakin-takibinde",
          en: {
            ad: "Black Friday",
            tur: "Sales period",
            yer: "Global",
            aciklama: "The global sales day after Thanksgiving in the US; in Türkiye it falls within the November sales period."
          }
        },
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-31",
          yer: "Türkiye",
          aciklama: "Bakan Işıkhan'a göre komisyon Aralık'ta toplanacak; ilk toplantının tarihi henüz açıklanmadı.",
          url: "https://www.karar.com/ekonomi-haberleri/bakan-isikhan-acikladi-asgari-ucret-ve-memur-zamminda-takvim-2082111",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "According to Minister Işıkhan, the commission will meet in December; the date of the first meeting has not yet been announced.",
            tahminiMetin: "December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık (tahmini)"
        },
        {
          ad: "Inditex 9 aylık sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-02",
          bitis: "2026-12-02",
          yer: "Arteixo",
          aciklama: "Zara'nın sahibi Inditex, Şubat–Ekim dönemi sonuçlarını açıklayacak. Tarih piyasa takviminden; şirket henüz teyit etmedi.",
          url: "https://www.marketscreener.com/quote/stock/INDITEX-46535998/calendar/",
          en: {
            ad: "Inditex nine-month results",
            tur: "Company results",
            yer: "Arteixo",
            aciklama: "Zara owner Inditex will publish its February–October results. Date from a market calendar; not yet confirmed by the company.",
            tahminiMetin: "2 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "2 Aralık (tahmini)"
        },
        {
          ad: "Kasım ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "TÜİK",
          aciklama: "TÜİK Kasım ayı tüketici fiyatlarını açıklayacak; indirim döneminin giyim fiyatlarına yansıması görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish November consumer prices, showing how the sales period is reflected in clothing prices."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-12-10",
          bitis: "2026-12-10",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun yılın son toplantısı. Ekim'deki toplantıda politika faizi %37'den %36'ya indirilmişti.",
          url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-45",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's last meeting of the year. At the October meeting the policy rate was cut from 37% to 36%."
          }
        }
      ],
      en: {
        donem: "2–8 November 2026",
        yayin: "8 November 2026",
        sonraki: "Sunday, 15 November",
        gundemNotu: "1 Türkiye, 3 global"
      }
    },
    {
      no: 3,
      donem: "26 Ekim – 1 Kasım 2026",
      yayin: "1 Kasım 2026",
      sonraki: "8 Kasım Pazar",
      okuma: 6,
      gundemNotu: "1 Türkiye, 2 dünya",
      birDakika: [
        {
          baslik: "Ticaret Bakanlığı Kasım indirim reklamlarını mecra ayrımı gözetmeden takibe aldı; indirimden önceki fiyatın son 10 günün en düşük fiyatı olması kuralı denetimin merkezinde.",
          anlam: "Kasım, 1 Ağustos'ta yürürlüğe giren kurallarla girilen ilk büyük indirim dönemlerinden; Bakanlığa göre aykırılıkta 99.339 TL ile 39.916.524 TL arasında idari para cezası uygulanabiliyor.",
          ref: "ana",
          en: {
            baslik: "The Ministry of Trade is monitoring November discount ads across all channels; the rule that the pre-discount price must be the lowest price of the previous 10 days is at the centre of the checks.",
            anlam: "November is one of the first major sales periods under the rules in force since 1 August; according to the ministry, violations can draw administrative fines of between ₺99,339 and ₺39,916,524."
          }
        },
        {
          baslik: "İşsizlik oranı Eylül'de 0,5 puan artarak %8,4'e çıktı; işsiz sayısı bir ayda 198 bin arttı.",
          anlam: "Bloomberg HT'ye göre oran Şubat'tan bu yana en yüksek seviyede; aynı hafta açıklanan ekonomik güven endeksi de 100'ün altına indi.",
          ref: "h1",
          en: {
            baslik: "The unemployment rate rose 0.5 points to 8.4% in September; the number of unemployed rose by 198,000 in a month.",
            anlam: "According to Bloomberg HT, the rate is at its highest since February; the economic confidence index, published the same week, also fell below 100."
          }
        },
        {
          baslik: "Adidas üçüncü çeyrekte rekor gelir açıkladı, Puma'nın satışları kur etkisinden arındırılmış olarak %6,3 düştü; Puma, Avrupa'daki talebin durgun seyrettiğini belirtti.",
          anlam: "Aynı kategoride iki büyük oyuncu arasında belirgin bir ayrışma var; iki şirkette de kendi mağaza ve online kanalları toptan satıştan daha iyi seyretti.",
          ref: "h2",
          en: {
            baslik: "Adidas reported record third-quarter revenue, while Puma's sales fell 6.3% currency-adjusted; Puma said demand in Europe was subdued.",
            anlam: "There is a clear divergence between two major players in the same category; at both companies, their own stores and online channels performed better than wholesale."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Kasım indirimleri",
        kategori: "tr",
        tarih: "28 Ekim",
        tur: "Düzenleyici açıklama",
        okumaSuresi: 2,
        baslik: "Kasım indirimleri Ticaret Bakanlığı'nın yakın takibinde",
        ozet: "Ticaret Bakanlığı, Kasım ayı boyunca indirimli satış reklamlarının \"mecra ayrımı gözetilmeksizin\" yakından takip edileceğini açıkladı. Bakanlığa göre mevzuata aykırı bulunan reklamlar için ihlalin niteliğine göre 99.339 TL ile 39.916.524 TL arasında idari para cezası uygulanabiliyor. Açıklamada, indirimli satış reklamlarına ilişkin kuralların 1 Ağustos 2026'da yürürlüğe giren mevzuat değişikliğiyle güncellendiği hatırlatıldı.",
        ek: "Haberlere göre değişiklik, 1 Temmuz 2026 tarihli Resmî Gazete'de yayımlanan Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği değişikliğiyle yapıldı. Tüketiciler şikâyetlerini Reklam Kurulu'na iletebiliyor.",
        onemi: "Kasım, yeni kurallarla girilen ilk büyük indirim dönemlerinden. Denetimin odağı indirim oranının kendisinden çok, indirimden önceki fiyatın nasıl belirlendiği, kampanya tarihlerinin ve koşullarının nasıl gösterildiği. Mağaza, web sitesi ve pazaryerinde aynı anda yürüyen kampanyalarda fiyat geçmişinin ve koşulların tutarlı görünmesi bu sezonun belirgin bir sorusu.",
        bolumler: [
          {
            baslik: "Bakanlığın saydığı aykırılık örnekleri",
            maddeler: [
              "İndirim başlangıç tarihinden önceki on gün içinde uygulanan en düşük fiyatın esas alınmaması",
              "Gerçekte olmayan bir indirimin varmış gibi sunulması",
              "Kampanyanın başlangıç ve bitiş tarihlerinin belirtilmemesi",
              "\"%70 + %10 + %5\" gibi birden fazla indirim oranının kullanılması",
              "Sadakat programı ve şartlı satış reklamlarına ilişkin kurallara uyulmaması",
              "Reklamdaki ana vaat ile istisnalar arasında uyumsuzluk; koşulların gizlenmesi ya da zor bulunur olması"
            ]
          },
          {
            baslik: "1 Ağustos'tan bu yana geçerli kurallar",
            maddeler: [
              "İndirimden önceki fiyat olarak, indirimin başlangıç tarihinden önceki son on gün içinde uygulanan en düşük fiyat, üzeri çizilerek gösterilebiliyor.",
              "İndirim ya da başka bir faydayı bir şarta bağlayan şartlı satış reklamları da indirimli satış kurallarına tabi.",
              "Ceza aralığı: 99.339 TL ile 39.916.524 TL; tutar ihlalin niteliğine ve reklamın yayımlandığı mecraya göre belirleniyor."
            ]
          }
        ],
        not: "İdari para cezası: Mahkeme kararı olmadan, ilgili kurumun (burada Reklam Kurulu) verdiği para cezası. Şartlı satış: İndirimin bir koşula bağlandığı satış (örneğin belirli bir tutarın üzerindeki alışverişe indirim).",
        kapak: {
          gorsel: "kapak-sayi3.jpg",
          gorselAciklama: "Üzerindeki bir satırı çizilmiş pembe bir fiyat etiketi, arkasında yeşil bir etiket, etiketi inceleyen sarı bir büyüteç ve bir günü vurgulanmış takvim yaprağı",
          en: { gorselAciklama: "A pink price tag with one line struck through, a green tag behind it, a yellow magnifying glass examining the tag and a calendar page with one day highlighted" }
        },
        kaynaklar: [
          {
            ad: "Ticaret Bakanlığı · Kasım ayı indirim kampanyaları duyurusu",
            url: "https://ticaret.gov.tr/haberler/kasim-ayi-indirim-kampanyalari-ticaret-bakanliginin-yakin-takibinde",
            tip: "resmi",
            en: { ad: "Ministry of Trade · November sales campaigns announcement" }
          },
          {
            ad: "GZT (Anadolu Ajansı) · Kasım indirimlerine denetim",
            url: "https://www.gzt.com/gundem/efsane-cuma-ve-kasim-indirimleri-icin-siki-denetim-supheli-indirimi-tespit-eden-cezasini-odeyecek-4273454",
            tip: "ikinci",
            en: { ad: "GZT (Anadolu Agency) · Checks on November sales" }
          },
          {
            ad: "NTV · 1 Ağustos'ta yürürlüğe giren reklam kuralları",
            url: "https://www.ntv.com.tr/ntvpara/influencer-yapay-zeka-ve-indirimlere-1-agustos-freni-1734728",
            tip: "ikinci",
            en: { ad: "NTV · Advertising rules in force since 1 August" }
          }
        ],
        en: {
          kisa: "November sales",
          tarih: "28 Oct",
          tur: "Regulatory statement",
          baslik: "November sales under close watch by the Ministry of Trade",
          ozet: "The Ministry of Trade announced that discount advertising will be closely monitored throughout November \"regardless of channel\". According to the ministry, advertisements found to breach the rules can draw administrative fines of between ₺99,339 and ₺39,916,524, depending on the nature of the violation. The statement noted that the rules on discount advertising were updated by a regulatory change that took effect on 1 August 2026.",
          ek: "According to reports, the change was made through an amendment to the Regulation on Commercial Advertising and Unfair Commercial Practices published in the Official Gazette on 1 July 2026. Consumers can file complaints with the Advertising Board.",
          onemi: "November is one of the first major sales periods under the new rules. The focus of the checks is less the size of the discount than how the pre-discount price is set and how campaign dates and conditions are shown. Whether price histories and conditions look consistent across campaigns running at the same time in stores, on websites and on marketplaces is a clear question for this season.",
          bolumler: [
            {
              baslik: "Examples of violations listed by the ministry",
              maddeler: [
                "Not using the lowest price applied in the ten days before the discount start date as the reference",
                "Presenting a discount that does not actually exist",
                "Not stating the campaign's start and end dates",
                "Using multiple discount rates such as \"70% + 10% + 5%\"",
                "Not following the rules on loyalty programme and conditional-sale advertising",
                "A mismatch between the ad's main promise and its exceptions; hidden or hard-to-find conditions"
              ]
            },
            {
              baslik: "Rules in force since 1 August",
              maddeler: [
                "The lowest price applied in the last ten days before the discount start date can be shown, struck through, as the pre-discount price.",
                "Conditional-sale ads that tie a discount or other benefit to a condition are also subject to the discount advertising rules.",
                "Fine range: ₺99,339 to ₺39,916,524; the amount depends on the nature of the violation and the channel in which the ad was published."
              ]
            }
          ],
          not: "Administrative fine: a fine imposed by the relevant authority (here the Advertising Board) without a court ruling. Conditional sale: a sale where the discount depends on a condition (for example a discount on purchases above a certain amount)."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "İşsizlik",
          kategori: "isgucu",
          tarih: "27 Ekim",
          tur: "Resmî veri",
          baslik: "İşsizlik Eylül'de %8,4'e yükseldi",
          ozet: "TÜİK'in mevsim etkisinden arındırılmış verilerine göre işsizlik oranı Eylül 2026'da bir önceki aya göre 0,5 puan artarak %8,4 oldu. İşsiz sayısı bir ayda 198 bin kişi artarak 2 milyon 967 bine çıktı; istihdam 49 bin kişi azalarak 32 milyon 445 bine indi. İstihdam oranı 0,1 puan düşüşle %48,3 oldu.",
          ek: "15–24 yaş grubunda işsizlik oranı bir önceki aya göre 1,6 puan artarak %14,8'e çıktı. Bloomberg HT'ye göre işsizlik oranı Şubat'tan bu yana en yüksek seviyede.",
          onemi: "İşgücü arzı artarken özellikle gençlerde işsizliğin bir ayda hızla yükselmesi dikkat çekici. Aynı tablo, Kasım ve yılbaşı sezonuna girerken hanelerin harcama gücüne dair temkinli bir işaret. Tek aylık bir veri olduğu için eğilimin kalıcı olup olmadığı önümüzdeki aylarda netleşecek.",
          not: "Mevsim etkisinden arındırılmış: Her yıl aynı dönemlerde tekrarlanan dalgalanmaların (tatil, hasat gibi) çıkarıldığı veri.",
          kaynaklar: [
            {
              ad: "Strateji ve Bütçe Başkanlığı · Eylül 2026 işgücü piyasası gelişmeleri",
              url: "https://www.sbb.gov.tr/2026-yili-eylul-ayi-isgucu-piyasasi-gelismeleri/",
              tip: "resmi",
              en: { ad: "Presidency of Strategy and Budget · September 2026 labour market developments" }
            },
            {
              ad: "Forbes Türkiye · TÜİK Eylül işgücü verileri",
              url: "https://www.forbes.com.tr/haberler/tuik-eylul-2026-issizlik-oranlari-issizlik-yuzde-8-4-e-yukseldi",
              tip: "ikinci",
              en: { ad: "Forbes Türkiye · TurkStat September labour data" }
            },
            {
              ad: "Bloomberg HT · Şubat'tan bu yana en yüksek seviye",
              url: "https://www.bloomberght.com/issizlik-yedi-ayin-zirvesinde-3792634",
              tip: "ikinci",
              en: { ad: "Bloomberg HT · Highest level since February" }
            }
          ],
          en: {
            kisa: "Unemployment",
            tarih: "27 Oct",
            tur: "Official data",
            baslik: "Unemployment rose to 8.4% in September",
            ozet: "According to TurkStat's seasonally adjusted data, the unemployment rate rose 0.5 points month on month to 8.4% in September 2026. The number of unemployed rose by 198,000 in a month to 2,967,000; employment fell by 49,000 to 32,445,000. The employment rate fell 0.1 points to 48.3%.",
            ek: "Unemployment among 15–24-year-olds rose 1.6 points month on month to 14.8%. According to Bloomberg HT, the unemployment rate is at its highest since February.",
            onemi: "As labour supply grows, the rapid one-month rise in youth unemployment in particular is notable. The same picture is a cautious signal for household spending power heading into the November and year-end season. As this is a single month of data, whether the trend persists will become clearer in the coming months.",
            not: "Seasonally adjusted: data with recurring fluctuations at the same time each year (holidays, harvests, etc.) removed."
          }
        },
        {
          id: "h2",
          kisa: "Adidas ve Puma",
          kategori: "moda",
          tarih: "29–30 Ekim",
          tur: "Şirket sonuçları",
          baslik: "Adidas'ta rekor çeyrek, Puma'da satışlar geriledi",
          ozet: "Adidas, Temmuz–Eylül döneminde gelirlerinin %9 artışla 7,25 milyar euroya ulaştığını açıkladı (kur etkisinden arındırılmış artış %7); faaliyet kârı %37 artışla 1,008 milyar euro oldu. Puma'nın aynı dönemdeki satışları ise kur etkisinden arındırılmış olarak %6,3 azalarak 1,776 milyar euroya geriledi (euro bazında düşüş %5).",
          ek: "Adidas'ın açıklamasına göre giyim satışları kur etkisinden arındırılmış olarak %19 arttı; şirket yıllık faaliyet kârı beklentisini yaklaşık 2,3 milyar eurodan yaklaşık 2,5 milyar euroya yükseltti. Adidas, Avrupa'da gelirlerin %4 gerilemesini toptan satışta izlediği temkinli sevkiyat politikasına ve teslimatların bir kısmının dördüncü çeyreğe kaymasına bağladı. Puma'da Avrupa, Orta Doğu ve Afrika (EMEA) satışları kur etkisinden arındırılmış olarak %11,5 geriledi; şirket Avrupa'daki talebin, Orta Doğu'daki çatışmanın yayılan etkileri nedeniyle durgun seyrettiğini belirtti.",
          onemi: "İki şirkette de kendi mağaza ve online kanalları toptan satıştan daha iyi seyretti: Adidas'ta doğrudan tüketiciye satışlar %17 artarken toptan satış %2 arttı, Puma'da doğrudan satışlar %1,2 artarken toptan satış %9,6 geriledi. Avrupa'da ise Puma talep zayıflığına işaret ederken Adidas düşüşü kendi sevkiyat kararına bağladı. Aynı kategoride iki büyük oyuncu arasındaki bu ayrışma, marka gücünün zayıf talep ortamında ne ölçüde fark yarattığı sorusunu öne çıkarıyor.",
          not: "Kur etkisinden arındırılmış: Döviz kurlarındaki değişimin etkisi çıkarılarak hesaplanan büyüme. Toptan satış: Ürünlerin başka perakendecilere (mağaza zincirleri, pazaryerleri) satılması. Doğrudan tüketiciye satış (DTC): Markanın kendi mağazaları ve online kanalları üzerinden yaptığı satış.",
          kaynaklar: [
            {
              ad: "Adidas · Üçüncü çeyrek sonuçları (resmî duyuru)",
              url: "https://www.adidas-group.com/en/media/press-releases/adidas-achieves-record-results-in-the-third-quarter-of-2026-and-increases-full-year-profit-outlook",
              tip: "resmi",
              en: { ad: "Adidas · Third-quarter results (official release)" }
            },
            {
              ad: "Puma · Üçüncü çeyrek sonuçları (resmî duyuru, EQS)",
              url: "https://www.tradingview.com/news/eqs:3bc9f41a5094b:0-puma-q3-2026-sales-performance-improves-sequentially-fy-2026-outlook-updated/",
              tip: "resmi",
              en: { ad: "Puma · Third-quarter results (official release, EQS)" }
            },
            {
              ad: "TheIndustry.fashion · Puma'nın üçüncü çeyreği",
              url: "https://www.theindustry.fashion/puma-narrows-annual-loss-forecast-as-q3-sales-fall-5/",
              tip: "ikinci",
              en: { ad: "TheIndustry.fashion · Puma's third quarter" }
            }
          ],
          en: {
            kisa: "Adidas and Puma",
            tarih: "29–30 Oct",
            tur: "Company results",
            baslik: "Record quarter at Adidas, sales decline at Puma",
            ozet: "Adidas reported that revenues rose 9% to €7.25 billion in July–September (up 7% currency-neutral); operating profit rose 37% to €1.008 billion. Puma's sales in the same period fell 6.3% currency-adjusted to €1.776 billion (down 5% in euro terms).",
            ek: "According to Adidas, apparel sales rose 19% currency-neutral; the company raised its full-year operating profit outlook from around €2.3 billion to around €2.5 billion. Adidas attributed the 4% decline in revenues in Europe to its conservative sell-in approach in wholesale and to some deliveries shifting into the fourth quarter. At Puma, sales in Europe, the Middle East and Africa (EMEA) fell 11.5% currency-adjusted; the company said demand in Europe was subdued amid spillover effects from the conflict in the Middle East.",
            onemi: "At both companies, their own stores and online channels performed better than wholesale: at Adidas, direct-to-consumer sales rose 17% while wholesale rose 2%; at Puma, direct sales rose 1.2% while wholesale fell 9.6%. In Europe, Puma pointed to weak demand, while Adidas attributed the decline to its own sell-in decision. This divergence between two major players in the same category raises the question of how much brand strength makes a difference in a weak demand environment.",
            not: "Currency-adjusted / currency-neutral: growth calculated excluding the effect of exchange-rate changes. Wholesale: selling products to other retailers (store chains, marketplaces). Direct-to-consumer (DTC): sales through the brand's own stores and online channels."
          }
        },
        {
          id: "h3",
          kisa: "AB ve Temu",
          kategori: "eticaret",
          tarih: "26 Ekim",
          tur: "Düzenleyici karar",
          baslik: "AB, Temu'nun yasa dışı ürün eylem planını kabul etti",
          ozet: "Avrupa Komisyonu, Dijital Hizmetler Yasası (DSA) kapsamındaki ihlali gidermek için Temu'nun sunduğu eylem planını kabul ettiğini açıkladı. Plan, platformda yasa dışı ürünlerin bulunmasıyla mücadeleye yönelik beş önlemden oluşuyor. Temu'nun, 30 Kasım 2026'ya kadarki altı aylık dönemi kapsayan ara risk değerlendirmesini yapmak için dört ayı var.",
          ek: "Eylem planı, Komisyon'un Mayıs 2026'da Temu'nun risk değerlendirme yükümlülüklerini yerine getirmediğini tespit ederek verdiği 200 milyon euroluk cezanın ardından geldi.",
          onemi: "Avrupa Komisyonu, ultra ucuz pazaryerlerinden platformda satılan ürünler için ölçülebilir önlem istiyor. Geçen hafta yer alan düşük değerli paket ücretleriyle birlikte bu, söz konusu platformların Avrupa'daki faaliyet koşullarını ağırlaştıran bir başka adım.",
          not: "Dijital Hizmetler Yasası (DSA): AB'de çevrim içi platformların yasa dışı içerik ve ürünlere karşı yükümlülüklerini düzenleyen yasa. Öneri sistemi: Platformun kullanıcıya hangi ürünü göstereceğini seçen algoritma.",
          kaynaklar: [
            {
              ad: "Avrupa Komisyonu · Temu eylem planının kabulü",
              url: "https://digital-strategy.ec.europa.eu/en/news/commission-accepts-temus-action-plan-remedy-breach-digital-services-act",
              tip: "resmi",
              en: { ad: "European Commission · Acceptance of Temu's action plan" }
            },
            {
              ad: "The Brussels Times · AB'nin Temu kararı",
              url: "https://www.brusselstimes.com/eu-affairs/2378864/eu-forces-temu-to-act-after-e200m-fine-under-european-digital-law",
              tip: "ikinci",
              en: { ad: "The Brussels Times · EU decision on Temu" }
            }
          ],
          en: {
            kisa: "EU and Temu",
            tarih: "26 Oct",
            tur: "Regulatory decision",
            baslik: "EU accepts Temu's action plan on illegal products",
            ozet: "The European Commission announced that it has accepted the action plan Temu submitted to remedy its breach of the Digital Services Act (DSA). The plan consists of five measures to tackle the availability of illegal products on the platform. Temu has four months to carry out an interim risk assessment covering a six-month period until 30 November 2026.",
            ek: "The action plan follows the €200 million fine the Commission imposed in May 2026 after finding that Temu had failed to meet its risk assessment obligations.",
            onemi: "The European Commission is requiring ultra-low-cost marketplaces to take measurable steps on the products sold on their platforms. Together with the low-value parcel fees covered last week, this is another step tightening the conditions under which these platforms operate in Europe.",
            not: "Digital Services Act (DSA): the EU law setting out online platforms' obligations regarding illegal content and products. Recommender system: the algorithm that chooses which products a platform shows to the user."
          }
        }
      ],
      sinyal: {
        baslik: "Kasım'a temkinli talep ve sıkı kurallarla giriliyor",
        metin: "Bu haftanın Türkiye verileri Kasım sezonuna temkinli bir tablo çiziyor: işsizlik yükseldi, ekonomik güven 100'ün altına indi ve perakendecilerin önümüzdeki üç aya dair satış beklentisi de geriledi. Aynı hafta Ticaret Bakanlığı, indirim reklamlarını Kasım boyunca izleyeceğini duyurdu. Talebin zayıf seyrettiği bir dönemde indirimler daha çok öne çıkarken, bu indirimlerin yeni kurallara göre doğrulanabilir olması da aynı ölçüde önem kazanıyor.",
        dayanak: ["ana", "h1", "veri"],
        en: {
          baslik: "November begins with cautious demand and strict rules",
          metin: "This week's Turkish data paint a cautious picture for the November season: unemployment rose, economic confidence fell below 100, and retailers' sales expectations for the next three months also declined. In the same week, the Ministry of Trade announced it will monitor discount ads throughout November. At a time of weak demand, as discounts become more prominent, it matters just as much that those discounts can be verified under the new rules."
        }
      },
      veri: {
        id: "veri",
        kisa: "Güven endeksleri",
        kategori: "tr",
        tarih: "26 ve 30 Ekim",
        tur: "Resmî veri",
        deger: "97,3",
        baslik: "Ekonomik güven 100'ün altına indi, perakende güveni arttı",
        metin: "TÜİK verilerine göre ekonomik güven endeksi Ekim'de bir önceki aya göre %3,9 azalarak 101,3'ten 97,3'e geriledi. Alt endekslerde en sert düşüş tüketici güveninde görüldü; perakende ticaret güven endeksi ise aynı ay %1,1 artışla 112,5'e yükseldi.",
        karsilastirma: [
          { etiket: "Perakende ticaret güveni", deger: 1.1, en: { etiket: "Retail trade confidence" } },
          { etiket: "İnşaat güveni", deger: 0.4, en: { etiket: "Construction confidence" } },
          { etiket: "Reel kesim güveni", deger: -1.4, en: { etiket: "Real sector confidence" } },
          { etiket: "Hizmet güveni", deger: -2.4, en: { etiket: "Services confidence" } },
          { etiket: "Ekonomik güven endeksi", deger: -3.9, vurgu: true, en: { etiket: "Economic confidence index" } },
          { etiket: "Tüketici güveni", deger: -7.7, en: { etiket: "Consumer confidence" } }
        ],
        olcek: 10,
        orneklem: "Aylık değişim (%), Ekim 2026 · Sektörel güven 26 Ekim'de, ekonomik güven 30 Ekim'de açıklandı; tüketici güveni 22 Ekim'de açıklanmıştı (geçen sayının ana gelişmesi)",
        ozet: "TÜİK'in Ekim 2026 güven endekslerinden öne çıkanlar (mevsim etkisinden arındırılmış; tüketici güveninde mevsim etkisi yok):",
        maddeler: [
          "Ekonomik güven endeksi: 97,3 (Eylül: 101,3), %3,9 düşüş.",
          "Tüketici güveni: 84,8 (Eylül: 91,9), %7,7 düşüş.",
          "Reel kesim güveni: 101,1 (Eylül: 102,5), %1,4 düşüş.",
          "Hizmet güveni: 109,2 (Eylül: 111,9), %2,4 düşüş.",
          "Perakende ticaret güveni: 112,5 (Eylül: 111,3), %1,1 artış. Alt endekslerde son üç aydaki iş hacmi-satışlar %6,2 ve mevcut stok seviyesi %1,2 artarken, gelecek üç aya dair iş hacmi-satış beklentisi %3,4 düştü.",
          "İnşaat güveni: 83,3 (Eylül: 83,0), %0,4 artış."
        ],
        onemi: "Perakende güvenindeki artışı son üç ayın satışları sürükledi; perakendecilerin önümüzdeki üç aya dair satış beklentisi ise geriledi. Tüketici güveninin de bir ayda belirgin biçimde düşmesiyle birlikte, hem tüketici hem perakendeci tarafında ileriye dönük beklentiler zayıflamış görünüyor. Kasım ve yılbaşı satışlarının bu beklentileri ne ölçüde değiştireceği sezonun temel sorusu.",
        not: "Güven endeksi: 100'ün üzerindeki değerler iyimserliği, altındaki değerler kötümserliği gösterir. Ekonomik güven endeksi: Tüketici, reel kesim (imalat), hizmet, perakende ticaret ve inşaat güven endekslerinin birleşiminden oluşan genel gösterge.",
        kaynaklar: [
          {
            ad: "YatırımX · TÜİK ekonomik güven endeksi, Ekim",
            url: "https://www.yatirimx.com.tr/ekonomi/ekonomik-guven-endeksi-ekim-2026da-yuzde-39-dustu/27374",
            tip: "ikinci",
            en: { ad: "YatırımX · TurkStat economic confidence index, October" }
          },
          {
            ad: "CNBC-e · Perakende güveni alt endeksleri",
            url: "https://www.cnbce.com/veriler/tuik-acikladi-hizmet-sektorunde-guven-ekimde-azaldi-insaat-ve-perakende-ticarette-artti-h40291",
            tip: "ikinci",
            en: { ad: "CNBC-e · Retail confidence sub-indices" }
          },
          {
            ad: "YatırımX · TÜİK sektörel güven endeksleri, Ekim",
            url: "https://www.yatirimx.com.tr/ekonomi/tuik-sektorel-guven-endeksleri-aciklandi-iste-ekim-verileri/27152",
            tip: "ikinci",
            en: { ad: "YatırımX · TurkStat sectoral confidence indices, October" }
          }
        ],
        en: {
          kisa: "Confidence indices",
          tarih: "26 and 30 Oct",
          tur: "Official data",
          deger: "97.3",
          baslik: "Economic confidence falls below 100, retail confidence rises",
          metin: "According to TurkStat, the economic confidence index fell 3.9% month on month in October, from 101.3 to 97.3. Among the sub-indices, the sharpest fall was in consumer confidence, while the retail trade confidence index rose 1.1% to 112.5 in the same month.",
          orneklem: "Monthly change (%), October 2026 · Sectoral confidence published 26 Oct, economic confidence 30 Oct; consumer confidence was published on 22 Oct (last issue's main story)",
          ozet: "Highlights from TurkStat's October 2026 confidence indices (seasonally adjusted; consumer confidence has no seasonal effect):",
          maddeler: [
            "Economic confidence index: 97.3 (September: 101.3), down 3.9%.",
            "Consumer confidence: 84.8 (September: 91.9), down 7.7%.",
            "Real sector confidence: 101.1 (September: 102.5), down 1.4%.",
            "Services confidence: 109.2 (September: 111.9), down 2.4%.",
            "Retail trade confidence: 112.5 (September: 111.3), up 1.1%. Among the sub-indices, business volume-sales over the last three months rose 6.2% and current stock levels rose 1.2%, while the business volume-sales expectation for the next three months fell 3.4%.",
            "Construction confidence: 83.3 (September: 83.0), up 0.4%."
          ],
          onemi: "The rise in retail confidence was driven by sales over the last three months, while retailers' sales expectations for the next three months declined. With consumer confidence also falling markedly in a single month, forward-looking expectations appear to have weakened on both the consumer and the retailer side. How far November and year-end sales will change these expectations is the key question of the season.",
          not: "Confidence index: values above 100 indicate optimism, values below 100 pessimism. Economic confidence index: an overall indicator combining the consumer, real sector (manufacturing), services, retail trade and construction confidence indices."
        }
      },
      etkinlikler: [
        {
          ad: "Koton üçüncü çeyrek sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-11-02",
          bitis: "2026-11-13",
          yer: "KAP",
          aciklama: "Koton'un Temmuz–Eylül dönemi sonuçları. Şirketin finansal takviminde henüz tarih yok; geçen yıl üçüncü çeyrek sonuçları 6 Kasım'da açıklanmıştı.",
          url: "https://kurumsal.koton.com.tr/en/investor-relations/financial-calendar/",
          en: {
            ad: "Koton third-quarter results",
            tur: "Company results",
            yer: "KAP",
            aciklama: "Koton's July–September results. There is no date yet in the company's financial calendar; last year's third-quarter results were published on 6 November.",
            tahminiMetin: "First half of November (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Kasım'ın ilk yarısı (tahmini)"
        },
        {
          ad: "Ekim ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-11-03",
          bitis: "2026-11-03",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı tüketici fiyatlarını açıklayacak; giyimde sezon geçişinin fiyatlara etkisi görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October consumer prices, showing the effect of the seasonal changeover on clothing prices."
          }
        },
        {
          ad: "Eylül ayı ticaret ve perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-11-11",
          bitis: "2026-11-11",
          yer: "TÜİK",
          aciklama: "TÜİK Eylül ayı ticaret satış hacim endekslerini açıklayacak; perakendede tekstil, giyim ve ayakkabı satış hacmindeki seyir görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "September trade and retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish its September trade sales volume indices, showing the trend in textiles, clothing and footwear sales volume in retail."
          }
        },
        {
          ad: "Black Friday",
          tur: "İndirim dönemi",
          baslangic: "2026-11-27",
          bitis: "2026-11-27",
          yer: "Küresel",
          aciklama: "ABD'de Şükran Günü'nün ertesi günü; Türkiye'de de Kasım indirimlerinin en yoğun haftası. Ticaret Bakanlığı indirim reklamlarını Kasım boyunca takip ediyor.",
          url: "https://ticaret.gov.tr/haberler/kasim-ayi-indirim-kampanyalari-ticaret-bakanliginin-yakin-takibinde",
          en: {
            ad: "Black Friday",
            tur: "Sales period",
            yer: "Global",
            aciklama: "The day after Thanksgiving in the US; in Türkiye too, the busiest week of the November sales. The Ministry of Trade is monitoring discount ads throughout November."
          }
        },
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-07",
          yer: "Türkiye",
          aciklama: "Komisyonun Aralık'ın ilk haftasında toplanması bekleniyor; kesin tarih henüz açıklanmadı.",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "The commission is expected to meet in the first week of December; the exact date has not been announced.",
            tahminiMetin: "First week of December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık'ın ilk haftası (tahmini)"
        },
        {
          ad: "Inditex 9 aylık sonuçları",
          tur: "Şirket sonuçları",
          baslangic: "2026-12-02",
          bitis: "2026-12-02",
          yer: "Arteixo",
          aciklama: "Zara'nın sahibi Inditex, Şubat–Ekim dönemi sonuçlarını açıklayacak. Tarih piyasa takviminden; şirket henüz teyit etmedi.",
          url: "https://www.marketscreener.com/quote/stock/INDITEX-46535998/calendar/",
          en: {
            ad: "Inditex nine-month results",
            tur: "Company results",
            yer: "Arteixo",
            aciklama: "Zara owner Inditex will publish its February–October results. Date from a market calendar; not yet confirmed by the company.",
            tahminiMetin: "2 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "2 Aralık (tahmini)"
        },
        {
          ad: "Kasım ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-12-03",
          bitis: "2026-12-03",
          yer: "TÜİK",
          aciklama: "TÜİK Kasım ayı tüketici fiyatlarını açıklayacak; indirim döneminin giyim fiyatlarına yansıması görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "November inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish November consumer prices, showing how the sales period is reflected in clothing prices."
          }
        },
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-12-10",
          bitis: "2026-12-10",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun bir sonraki faiz kararı. Ekim'deki toplantıda politika faizi %37'den %36'ya indirilmişti.",
          url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-45",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "The Monetary Policy Committee's next rate decision. At the October meeting the policy rate was cut from 37% to 36%."
          }
        }
      ],
      en: {
        donem: "26 October – 1 November 2026",
        yayin: "1 November 2026",
        sonraki: "Sunday, 8 November",
        gundemNotu: "1 Türkiye, 2 global"
      }
    },
    {
      no: 2,
      donem: "19–25 Ekim 2026",
      yayin: "25 Ekim 2026",
      sonraki: "1 Kasım Pazar",
      okuma: 6,
      gundemNotu: "2 Türkiye, 2 dünya",
      birDakika: [
        {
          baslik: "Tüketici güveni Ekim'de %7,7 düşüşle 84,8'e indi; Merkez Bankası politika faizini %37'den %36'ya indirdi; karar metninde iç talebin zayıf seyrettiği belirtildi.",
          anlam: "Kasım indirimleri ve yılbaşı sezonuna, tüketicinin bütçesine dair beklentisinin belirgin biçimde kötüleştiği bir ortamda giriliyor.",
          ref: "ana",
          en: {
            baslik: "Consumer confidence fell 7.7% to 84.8 in October; the Central Bank cut its policy rate from 37% to 36%, noting in its decision that domestic demand remains weak.",
            anlam: "The November sales and the year-end season begin at a time when consumers' expectations for their own budgets have worsened markedly."
          }
        },
        {
          baslik: "Ticaret Bakanlığı: Alışverişte müşteriyi hedefli reklam onayı vermeye zorlamak haksız ticari uygulama.",
          anlam: "Sorun olarak görülen izin istemek değil, iznin alışverişin şartı gibi sunulması; kasadaki onay akışları daha görünür hâle geliyor.",
          ref: "h1",
          en: {
            baslik: "Ministry of Trade: forcing shoppers to consent to targeted advertising is an unfair commercial practice.",
            anlam: "The issue is not asking for consent but presenting it as a condition of the purchase; consent flows at the checkout are coming under closer view."
          }
        },
        {
          baslik: "Reuters: Shein, ABD'deki FTC soruşturmasını 100 milyon dolarla kapatıyor; AB'de düşük değerli paketlere 1 Kasım'dan itibaren 2 euroluk ek ücret geliyor.",
          anlam: "Ultra hızlı modanın Avrupa'daki fiyat avantajı daralıyor; teslimat sözü de düzenleyicilerin denetlediği bir taahhüt.",
          ref: "h2",
          en: {
            baslik: "Reuters: Shein is settling a US FTC probe for $100 million; from 1 November the EU adds a €2 fee on low-value parcels.",
            anlam: "Ultra-fast fashion's price advantage in Europe is narrowing; delivery promises are also commitments that regulators check."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Tüketici güveni",
        kategori: "tr",
        tarih: "22 Ekim",
        tur: "Resmî veri ve karar",
        okumaSuresi: 2,
        baslik: "Tüketici güveni sert düştü, Merkez Bankası faizi indirdi",
        ozet: "TÜİK verilerine göre tüketici güven endeksi Ekim'de bir önceki aya göre %7,7 azalarak 91,9'dan 84,8'e geriledi; dört alt endeksin dördü de düştü. Aynı gün Merkez Bankası politika faizini 100 baz puan indirerek %37'den %36'ya çekti. Karar metninde, iktisadi faaliyet verilerinin iç talepteki zayıf seyrin devam ettiğini gösterdiği belirtildi.",
        onemi: "Tüketicinin hem bugünkü hem de gelecek 12 aydaki maddi durumuna dair beklentisi bir ayda belirgin biçimde kötüleşti; Merkez Bankası da iç talebin zayıf olduğunu açıkça yazdı. Kasım indirimleri ve yılbaşı dönemine girerken bu tablo, sezonun talep tarafında temkinli bir başlangıca işaret ediyor. Faiz indiriminin kredi ve taksitli harcamaya ne zaman ve ne ölçüde yansıyacağı ise açık bir soru.",
        bolumler: [
          {
            baslik: "Tüketici güveni (Ekim 2026, bir önceki aya göre)",
            maddeler: [
              "Tüketici güven endeksi: 84,8 (Eylül: 91,9; %7,7 düşüş)",
              "Hanenin mevcut maddi durumu: 68,3 (Eylül: 75,3; %9,3 düşüş)",
              "Gelecek 12 ayda hanenin maddi durum beklentisi: 86,4 (Eylül: 93,7; %7,7 düşüş)",
              "Gelecek 12 ayda genel ekonomik durum beklentisi: 81,7 (Eylül: 89,8; %9 düşüş)",
              "Gelecek 12 ayda dayanıklı tüketim mallarına harcama yapma düşüncesi: 102,7 (Eylül: 108,8; %5,6 düşüş)",
              "Endeks24'ün hesabına göre bu, Ağustos 2023'ten bu yana en sert aylık düşüş; endeks Ocak 2026'dan (83,7) bu yana en düşük seviyede."
            ]
          },
          {
            baslik: "Merkez Bankası kararı (22 Ekim)",
            maddeler: [
              "Politika faizi (bir hafta vadeli repo ihale faiz oranı): %37'den %36'ya",
              "Gecelik borç verme faizi %40'tan %39'a, gecelik borçlanma faizi %35,5'ten %34,5'e indi.",
              "Ocak'tan bu yana ilk faiz indirimi (Ocak'ta politika faizi %38'den %37'ye inmişti).",
              "Kurul, son enflasyon verilerinin ve öncü göstergelerin ana eğilimdeki gerilemeyi teyit ettiğini, yüksek enerji fiyatlarının ise enflasyon görünümü için yukarı yönlü risk oluşturmaya devam ettiğini belirtti.",
              "Sonraki adımların büyüklüğü ve zamanlaması toplantı bazlı ve ihtiyatlı bir yaklaşımla belirlenecek; bir sonraki karar 10 Aralık'ta."
            ]
          }
        ],
        not: "Tüketici güven endeksi: 100'ün altındaki değerler tüketicinin genel olarak kötümser olduğunu gösterir. Baz puan: Yüzde puanın yüzde biri; 100 baz puan 1 yüzde puana eşittir.",
        kapak: {
          gorsel: "kapak-sayi2.jpg",
          gorselAciklama: "Düşük bölgeye inen bir güven göstergesi, bir alışveriş çantası ve kısalan çubukların üzerinde aşağı yönlü bir ok",
          en: { gorselAciklama: "A confidence gauge dipping into the low zone, a shopping bag and a downward arrow over shrinking bars" }
        },
        kaynaklar: [
          {
            ad: "TCMB · Faiz kararı basın duyurusu (2026-45)",
            url: "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-45",
            tip: "resmi",
            en: { ad: "CBRT · Rate decision press release (2026-45)" }
          },
          {
            ad: "Medyascope · TÜİK tüketici güveni",
            url: "https://medyascope.tv/2026/10/22/tuketici-guveni-dokuz-ayin-en-dusuk-seviyesine-indi/",
            tip: "ikinci",
            en: { ad: "Medyascope · TurkStat consumer confidence" }
          },
          {
            ad: "Takvim · Alt endeksler",
            url: "https://www.takvim.com.tr/ekonomi/2026/10/22/tuketici-guven-endeksi-ekim-2026-verileri",
            tip: "ikinci",
            en: { ad: "Takvim · Sub-indices" }
          },
          {
            ad: "Endeks24 · Düşüşün karşılaştırması",
            url: "https://www.endeks24.com/tuketici-guven-endeksi-ekimde-848e-geriledi",
            tip: "ikinci",
            en: { ad: "Endeks24 · How the drop compares" }
          },
          {
            ad: "TRT Haber · Faiz kararı",
            url: "https://www.trthaber.com/haber/ekonomi/merkez-bankasi-faiz-kararini-acikladi-960891.html",
            tip: "ikinci",
            en: { ad: "TRT Haber · Rate decision" }
          }
        ],
        en: {
          kisa: "Consumer confidence",
          tarih: "22 Oct",
          tur: "Official data and decision",
          baslik: "Consumer confidence falls sharply; Central Bank cuts rates",
          ozet: "According to TurkStat, the consumer confidence index fell 7.7% month on month in October, from 91.9 to 84.8; all four sub-indices declined. On the same day the Central Bank cut its policy rate by 100 basis points, from 37% to 36%. The decision text said economic activity data show that the weak trend in domestic demand is continuing.",
          onemi: "Consumers' views of both their current financial situation and the next 12 months worsened markedly in a single month, and the Central Bank stated plainly that domestic demand is weak. Heading into the November sales and the year-end period, this points to a cautious start to the season on the demand side. When and how far the rate cut will feed through to credit and instalment spending remains an open question.",
          bolumler: [
            {
              baslik: "Consumer confidence (October 2026, month on month)",
              maddeler: [
                "Consumer confidence index: 84.8 (September: 91.9; down 7.7%)",
                "Household's current financial situation: 68.3 (September: 75.3; down 9.3%)",
                "Household financial expectations, next 12 months: 86.4 (September: 93.7; down 7.7%)",
                "General economic expectations, next 12 months: 81.7 (September: 89.8; down 9%)",
                "Intention to spend on durable goods, next 12 months: 102.7 (September: 108.8; down 5.6%)",
                "By Endeks24's calculation, this is the steepest monthly fall since August 2023; the index is at its lowest since January 2026 (83.7)."
              ]
            },
            {
              baslik: "Central Bank decision (22 Oct)",
              maddeler: [
                "Policy rate (one-week repo auction rate): from 37% to 36%",
                "The overnight lending rate fell from 40% to 39% and the overnight borrowing rate from 35.5% to 34.5%.",
                "The first rate cut since January (when the policy rate was cut from 38% to 37%).",
                "The Committee said recent inflation data and leading indicators confirm the decline in the underlying trend, while high energy prices continue to pose upside risks to the inflation outlook.",
                "The size and timing of further steps will be set meeting by meeting with a cautious approach; the next decision is on 10 Dec."
              ]
            }
          ],
          not: "Consumer confidence index: values below 100 indicate that consumers are generally pessimistic. Basis point: one hundredth of a percentage point; 100 basis points equal 1 percentage point."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "Reklam onayı",
          kategori: "tr",
          tarih: "21 Ekim",
          tur: "Düzenleyici açıklama",
          baslik: "Bakanlık: Alışverişte reklam onayına zorlamak haksız uygulama",
          ozet: "Ticaret Bakanlığı Basın ve Halkla İlişkiler Müşavirliği, mağazada ya da internette alışveriş veya hizmet alımı sırasında tüketicinin hedefli reklam amacıyla onay vermeye zorlanmasının haksız ticari uygulama olduğunu açıkladı. Bakanlık, bu şekilde davranan işletmelerin Reklam Kurulu tarafından incelemeye alınacağını belirtti ve tüketicileri bu tür taleplere sessiz kalmamaya çağırdı.",
          ek: "Haberlere göre tüketiciler şikâyetlerini e-Reklam portalı, e-Devlet'teki \"Reklam ve Haksız Ticari Uygulama Şikâyeti\" hizmeti ya da CİMER üzerinden yapabiliyor. Ajans 344'ün haberine göre uyarı, SMS doğrulamasının tamamen yasaklandığı anlamına gelmiyor; sorun, reklam izninin alışverişin zorunlu bir adımı olarak sunulması. Haberlerde bir ceza tutarına yer verilmedi.",
          onemi: "Kasada telefon numarası ve ileti izni almak, moda perakendesinde sadakat programlarının ve müşteri iletişiminin yaygın bir parçası. Bakanlığın vurgusu izin istenmesine değil, iznin alışverişin şartı gibi sunulmasına. Bu ayrımın mağazadaki konuşmada ve kasa ekranındaki akışta nasıl karşılık bulduğu, bundan sonra daha görünür bir soru.",
          not: "Hedefli reklam: Kişinin bilgilerine ve alışveriş davranışına göre seçilerek gösterilen reklam. Haksız ticari uygulama: Tüketicinin ekonomik davranışını bozan, mevzuatta yasaklanan ticari uygulama.",
          kaynaklar: [
            {
              ad: "GZT · Bakanlık açıklaması",
              url: "https://www.gzt.com/gundem/magazalarda-sms-onayina-zorlanan-tuketiciler-dikkat-ticaret-bakanligi-noktayi-koydu-4271440",
              tip: "ikinci",
              en: { ad: "GZT · Ministry statement" }
            },
            {
              ad: "Ajans 344 · Şikâyet kanalları",
              url: "https://www.ajans344.com/genel/magazada-reklam-onayi-baskisina-bakanliktan-uyari/411002",
              tip: "ikinci",
              en: { ad: "Ajans 344 · Complaint channels" }
            }
          ],
          en: {
            kisa: "Ad consent",
            tarih: "21 Oct",
            tur: "Regulatory statement",
            baslik: "Ministry: forcing ad consent while shopping is an unfair practice",
            ozet: "The Ministry of Trade's Press and Public Relations Office said that forcing consumers to give consent for targeted advertising while shopping or buying a service, in store or online, is an unfair commercial practice. The ministry said businesses that do so will be reviewed by the Advertising Board and urged consumers not to stay silent when faced with such demands.",
            ek: "According to reports, consumers can file complaints through the e-Reklam portal, the \"Advertising and Unfair Commercial Practice Complaint\" service on e-Devlet, or CİMER. According to Ajans 344, the warning does not mean SMS verification is banned altogether; the problem is presenting advertising consent as a mandatory step of the purchase. The reports did not mention any fine amount.",
            onemi: "Collecting phone numbers and messaging consent at the checkout is a common part of loyalty programmes and customer communication in fashion retail. The ministry's emphasis is not on asking for consent but on presenting it as a condition of the purchase. How this distinction plays out in conversations at the till and in checkout-screen flows is now a more visible question.",
            not: "Targeted advertising: ads selected and shown based on a person's data and shopping behaviour. Unfair commercial practice: a commercial practice, prohibited by law, that distorts the consumer's economic behaviour."
          }
        },
        {
          id: "h2",
          kisa: "Shein",
          kategori: "eticaret",
          tarih: "23 Ekim",
          tur: "Düzenleyici gelişme",
          baslik: "Reuters: Shein, ABD soruşturmasını 100 milyon dolarla kapatıyor",
          ozet: "Reuters'ın konuya doğrudan bilgisi olan bir kaynağa dayandırdığı habere göre Shein, ABD Federal Ticaret Komisyonu'nun (FTC) teslimat gecikmeleri ve diğer müşteri şikâyetleri üzerine yürüttüğü soruşturmayı kapatmak için 100 milyon dolar ödemeyi kabul etti. Shein, Reuters'a FTC ile \"yapıcı bir sonuca\" ulaştığını söyledi; FTC yorum yapmadı.",
          ek: "Reuters'ın incelediği FTC kayıtlarına göre Ocak 2020–Haziran 2026 arasında toplam 11 milyon doları aşan alışverişlerle ilgili 12 binden fazla şikâyet yapıldı. Reuters'ın hesabına göre tutar, Shein'ın ikinci çeyrek kârının yaklaşık %44'üne denk geliyor. Reuters'a göre Shein hisseleri 1 Eylül'deki halka arz fiyatının %22 altında ve yatırımcıların odağında AB'nin düşük değerli paketlere getirdiği 3 euroluk vergi var. Avrupa Komisyonu'na göre AB, 1 Temmuz'dan beri değeri 150 euroya kadar olan gönderilerde ürün başına 3 euro gümrük vergisi uyguluyor; 1 Kasım'dan itibaren buna 2 euroluk Birlik işlem ücreti de ekleniyor.",
          onemi: "Reuters'a göre Shein, ABD'de ve ardından Avrupa'da gümrük muafiyetlerinin kalkmasıyla fiyatlarını artırdı; yani ultra hızlı modanın fiyat avantajı daralıyor. Avrupa'ya online satış yapan markalar açısından fiyat rekabetinin nasıl değişeceği izlenecek bir soru. ABD'deki uzlaşma ise teslimat sözünün de denetlenen bir taahhüt olduğunu hatırlatıyor.",
          not: "FTC: ABD'de tüketiciyi korumaktan ve rekabetten sorumlu federal kurum. Düşük değerli gönderi: AB'de değeri 150 euroya kadar olan gönderi.",
          kaynaklar: [
            {
              ad: "Investing.com (Reuters) · Shein-FTC uzlaşması",
              url: "https://www.investing.com/news/stock-market-news/exclusivefastfashion-group-shein-agrees-to-pay-100-million-to-settle-us-ftc-probe-4969789",
              tip: "ikinci",
              en: { ad: "Investing.com (Reuters) · Shein-FTC settlement" }
            },
            {
              ad: "Gulf Times (Reuters) · Şikâyet ve AB ücreti ayrıntıları",
              url: "https://www.gulf-times.com/article/736548/business/fast-fashion-group-shein-agrees-to-pay-100mn-to-settle-us-ftc-probe",
              tip: "ikinci",
              en: { ad: "Gulf Times (Reuters) · Complaint and EU fee details" }
            },
            {
              ad: "Avrupa Komisyonu · AB gümrük reformu ve düşük değerli gönderiler",
              url: "https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en",
              tip: "resmi",
              en: { ad: "European Commission · EU customs reform and low-value consignments" }
            }
          ],
          en: {
            kisa: "Shein",
            tarih: "23 Oct",
            tur: "Regulatory development",
            baslik: "Reuters: Shein to settle US probe for $100 million",
            ozet: "According to Reuters, citing a source with direct knowledge, Shein has agreed to pay $100 million to settle a US Federal Trade Commission (FTC) investigation into delivery delays and other customer complaints. Shein told Reuters it had \"reached a constructive outcome with the FTC\"; the FTC declined to comment.",
            ek: "According to FTC records reviewed by Reuters, more than 12,000 complaints were filed between January 2020 and June 2026 over purchases totalling more than $11 million. By Reuters' calculation, the amount equals about 44% of Shein's second-quarter profit. According to Reuters, Shein's shares are 22% below their 1 September listing price, with investors focused on the EU's €3 duty on low-value parcels. According to the European Commission, since 1 July the EU has applied a €3 customs duty per item on consignments worth up to €150; from 1 November a €2 Union handling fee is added.",
            onemi: "According to Reuters, Shein raised prices after customs exemptions were removed in the US and then in Europe; in other words, ultra-fast fashion's price advantage is narrowing. How price competition will shift for brands selling online into Europe is a question to watch. The US settlement is also a reminder that delivery promises are commitments that regulators check.",
            not: "FTC: the US federal agency responsible for consumer protection and competition. Low-value consignment: in the EU, a shipment worth up to €150."
          }
        },
        {
          id: "h3",
          kisa: "Hazır giyim istihdamı",
          kategori: "tr",
          tarih: "19 Ekim",
          tur: "Sektör raporu",
          baslik: "TGSD: Hazır giyimde kayıtlı istihdam 2022'den beri %29,7 azaldı",
          ozet: "Türkiye Giyim Sanayicileri Derneği'nin (TGSD) TÜİK, Merkez Bankası ve SGK verilerine dayanan Hazır Giyim ve Tekstil Katma Değer Raporu 2025'e göre, sektördeki kayıtlı istihdam Aralık 2022'den Temmuz 2026'ya 362.879 kişi (%29,7) azaldı; sigortalı çalışanı olan iş yeri sayısı 10.624 (%16,6) geriledi. Aynı dönemde imalat sanayisindeki kayıtlı istihdam kaybının %64'ü bu sektörden geldi.",
          ek: "Rapora göre sektör, 2025'te ortalama 897.671 kayıtlı çalışanla imalat sanayisinin en büyük işvereni oldu ve mal ticaretinde 15,8 milyar dolar net fazla verdi. Sektörde yaratılan katma değerin %62'si ücret ve personel giderlerine gidiyor (imalat ortalaması %49). TGSD Başkanı Toygar Narbay, hazır giyim ve tekstilin stratejik sektör ilan edilmesini istedi.",
          onemi: "Yurt içinde üretim yapan tedarikçi tabanı belirgin biçimde daralıyor ve sektörde yaratılan değerin büyük kısmı işçiliğe gidiyor. Bu tablo, yakın tedarikin sağladığı hız ve sipariş tekrarlama esnekliğinin önümüzdeki dönemde ne ölçüde korunabileceği sorusunu gündeme getiriyor.",
          not: "Katma değer: Üretim değerinden, üretimde kullanılan mal ve hizmetlerin değeri çıkarıldıktan sonra kalan tutar. Yakın tedarik: Ürünlerin satış pazarına yakın ülkelerde üretilmesi.",
          kaynaklar: [
            {
              ad: "Ticaret Gazetesi · TGSD raporu",
              url: "https://ticaretgazetesi.com.tr/2026/10/19/tgsd-baskani-toygar-narbay-hazir-giyim-ve-tekstil-stratejik-sektor-ilan-edilmeli/",
              tip: "ikinci",
              en: { ad: "Ticaret Gazetesi · TGSD report" }
            },
            {
              ad: "Ekonomim · TGSD raporu",
              url: "https://www.ekonomim.com/sektorler/tgsd-baskani-toygar-narbay-hazir-giyim-ve-tekstil-stratejik-sektor-ilan-edilmeli-haberi-925576",
              tip: "ikinci",
              en: { ad: "Ekonomim · TGSD report" }
            }
          ],
          en: {
            kisa: "Apparel jobs",
            tarih: "19 Oct",
            tur: "Industry report",
            baslik: "TGSD: registered apparel employment down 29.7% since Dec 2022",
            ozet: "According to the Turkish Clothing Manufacturers' Association's (TGSD) Apparel and Textile Value Added Report 2025, based on TurkStat, Central Bank and social security (SGK) data, registered employment in the sector fell by 362,879 people (29.7%) between December 2022 and July 2026, and the number of workplaces with insured employees fell by 10,624 (16.6%). Over the same period, the sector accounted for 64% of registered job losses in manufacturing.",
            ek: "According to the report, the sector was manufacturing's largest employer in 2025 with an average of 897,671 registered workers and posted a net surplus of $15.8 billion in goods trade. 62% of the value added in the sector goes to wages and staff costs (manufacturing average: 49%). TGSD President Toygar Narbay called for apparel and textiles to be declared a strategic sector.",
            onemi: "The domestic supplier base is shrinking markedly, and most of the value created in the sector goes to labour. This raises the question of how far the speed and repeat-order flexibility that near-sourcing provides can be preserved in the period ahead.",
            not: "Value added: the value of production minus the value of goods and services used in production. Near-sourcing: producing goods in countries close to the market where they are sold."
          }
        },
        {
          id: "h4",
          kisa: "Walmart AI ajanları",
          kategori: "tek",
          tarih: "21 Ekim",
          tur: "Şirket duyurusu",
          baslik: "Walmart, AI ajanlarına harcama limitiyle alışveriş izni veriyor",
          ozet: "Walmart, müşterilerin yapay zekâ ajanlarına kendi hesapları üzerinden alışveriş yetkisi vermesini sağlayacak \"Agent Profiles\" özelliğini duyurdu. Şirketin açıklamasına göre her ajan için ayrı bir profil oluşuyor; müşteri her ajana harcama limiti (örnek olarak 50, 100 veya 200 dolar) koyabiliyor ya da her alışverişte onay isteyebiliyor. Özelliğin önümüzdeki ay içinde kullanıma açılması planlanıyor.",
          ek: "Şirketin yeni kurallarına göre ajanların alışverişleri varsayılan olarak müşteri onayı gerektiriyor; Walmart limit içinde bile ek onay isteyebiliyor ve müşteri izinleri istediği an kapatabiliyor. Şirket, ajanların Walmart.com'daki fiyatların aynısını gördüğünü belirtti. Duyuruda, ajanların siteye tarayıcı üzerinden değil doğrudan bağlanmasını sağlayacak Walmart Agent Gateway altyapısının şirketler ve geliştiriciler için sınırlı beta olarak başlayacağı da açıklandı.",
          onemi: "Geçen sayıda yer alan Google'ın ortak sepetinin ardından bu hafta büyük bir perakendeci, ajanlara kendi kurallarıyla kapı açtı. Walmart örneğinde, ajanların hangi limitle ve hangi onay adımıyla alışveriş yapacağını perakendecinin kendisi belirliyor. Bu kuralların müşterinin güvenini ve satın alma kararını nasıl etkileyeceği açık bir soru.",
          not: "AI ajanı: Kullanıcı adına ürün arayan, karşılaştıran ve izin verilirse satın alma adımlarını tamamlayan yazılım asistanı. Beta: Yeni bir hizmetin sınırlı bir kullanıcı grubuyla denendiği ilk sürüm.",
          kaynaklar: [
            {
              ad: "Walmart · Resmî duyuru",
              url: "https://corporate.walmart.com/news/2026/10/Making-It-Possible-for-Agents-to-Shop-on-Behalf-of-Customers",
              tip: "resmi",
              en: { ad: "Walmart · Official announcement" }
            },
            {
              ad: "Digital Commerce 360 · Walmart'ın ajan kuralları",
              url: "https://www.digitalcommerce360.com/2026/10/23/walmart-unveils-ai-agent-shopping-controls-spending-limits/amp/",
              tip: "ikinci",
              en: { ad: "Digital Commerce 360 · Walmart's agent rules" }
            }
          ],
          en: {
            kisa: "Walmart AI agents",
            tarih: "21 Oct",
            tur: "Company announcement",
            baslik: "Walmart lets AI agents shop within spending limits",
            ozet: "Walmart announced \"Agent Profiles\", which will let customers authorise AI agents to shop through their accounts. According to the company, each agent gets its own profile; customers can set a spending limit for each agent (for example $50, $100 or $200) or require approval for every purchase. The feature is planned to launch within the next month.",
            ek: "Under the company's new terms, agent purchases require customer approval by default; Walmart may ask for additional approval even within a limit, and customers can switch permissions off at any time. The company said agents see the same prices as on Walmart.com. The announcement also said Walmart Agent Gateway, which lets agents connect directly rather than navigating the website through a browser, will start as a limited beta for companies and developers.",
            onemi: "After Google's shared cart, covered in the last issue, a major retailer this week opened its doors to agents on its own terms. In Walmart's case, the retailer itself sets the limits and approval steps agents shop with. How these rules will affect customer trust and purchase decisions is an open question.",
            not: "AI agent: a software assistant that searches for and compares products on the user's behalf and, if permitted, completes the purchase steps. Beta: an early version of a new service tested with a limited group of users."
          }
        }
      ],
      takipte: [
        {
          baslik: "Asgari ücret: Bütçede vergi istisnası ödeneği %33,7 artıyor",
          kategori: "isgucu",
          tarih: "22–23 Ekim",
          onceki: { no: 1, id: "h1" },
          simdi: "A Haber'in bütçe verilerine dayanan haberine göre 2027 bütçesinde asgari ücret vergi istisnası desteği için ayrılan ödenek, 2026'daki 1,092 trilyon TL'den %33,7 artışla 1,460 trilyon TL'ye çıkıyor. Vergi uzmanı Ozan Bingöl bu veriden hareketle 2027 net asgari ücretinin 36.500 TL civarında olabileceğini söyledi; resmî rakam henüz yok.",
          kaynaklar: [
            {
              ad: "A Haber · Bütçedeki ödenek",
              url: "https://www.ahaber.com.tr/galeri/ekonomi/2027-asgari-ucret-zammi-icin-yeni-senaryo",
              tip: "ikinci",
              en: { ad: "A Haber · Budget allocation" }
            },
            {
              ad: "Karar · Ozan Bingöl'ün tahmini",
              url: "https://karar.com/ekonomi-haberleri/butce-rakamlari-uzerinden-2027-asgari-ucret-tahminini-acikladi-net-36-2080243",
              tip: "ikinci",
              en: { ad: "Karar · Ozan Bingöl's forecast" }
            }
          ],
          en: {
            baslik: "Minimum wage: budget allocation for tax exemption up 33.7%",
            tarih: "22–23 Oct",
            simdi: "According to A Haber, citing budget data, the 2027 budget allocation for the minimum wage tax exemption rises 33.7%, from ₺1.092 trillion in 2026 to ₺1.460 trillion. Based on this, tax expert Ozan Bingöl said the 2027 net minimum wage could be around ₺36,500; there is no official figure yet."
          }
        }
      ],
      sinyal: {
        baslik: "Güven, yeni rekabet alanı",
        metin: "Bu haftanın haberleri farklı yerlerden aynı konuya çıkıyor: güven. Tüketicinin ekonomiye ve kendi bütçesine güveni zayıflarken, düzenleyiciler müşterinin güvenini zedeleyen uygulamalara daha yakından bakıyor: Türkiye'de reklam onayına zorlamak haksız uygulama sayıldı, Reuters'a göre ABD'de Shein'a yönelik teslimat şikâyetleri bir uzlaşmayla kapanıyor. Yapay zekâ ajanlarıyla alışverişte de Walmart'ın modeli limit ve onay gibi güven mekanizmaları üzerine kuruluyor. Talebin zayıfladığı bir dönemde, verilen sözün tutulması (teslimat, iletişim izni, fiyat) müşteri ilişkisinde daha görünür bir unsur hâline geliyor.",
        once: { ad: "Alışılmış bakış", metin: "Güven, marka iletişiminin bir parçası." },
        sonra: { ad: "Bu haftanın gösterdiği", metin: "Güven; izin, teslimat ve ödeme süreçlerinde sınanan bir uygulama." },
        dayanak: ["ana", "h1", "h2", "h4"],
        en: {
          baslik: "Trust as a new arena of competition",
          metin: "This week's stories arrive at the same theme from different directions: trust. As consumers' confidence in the economy and their own budgets weakens, regulators are looking more closely at practices that erode customer trust: in Türkiye, forcing advertising consent was deemed an unfair practice, and in the US, according to Reuters, delivery complaints against Shein are being settled. In shopping with AI agents, too, Walmart's model is built on trust mechanisms such as limits and approvals. At a time of weakening demand, keeping promises (delivery, messaging consent, price) is becoming a more visible part of the customer relationship.",
          once: { ad: "The usual view", metin: "Trust is part of brand communication." },
          sonra: { ad: "What this week shows", metin: "Trust is a practice tested in consent, delivery and payment processes." }
        }
      },
      veri: {
        id: "veri",
        kisa: "Kartlı ödemeler",
        kategori: "tr",
        tarih: "23 Ekim",
        tur: "Sektör verisi",
        deger: "%35",
        baslik: "BKM: Kartlı ödemeler Eylül'de yıllık %35 arttı",
        metin: "Bankalararası Kart Merkezi (BKM) verilerine göre Eylül 2026'da kartlı ödemeler, geçen yılın aynı ayına göre %35 artarak 2.965,5 milyar TL'ye ulaştı. İşlem adedindeki yıllık artış %11 oldu. Aynı ay yıllık enflasyon %29,73'tü.",
        karsilastirma: [
          { etiket: "Temassız ödemeler (tutar)", deger: 43, en: { etiket: "Contactless payments (value)" } },
          { etiket: "Banka kartı ödemeleri (tutar)", deger: 39, en: { etiket: "Debit card payments (value)" } },
          { etiket: "Toplam kartlı ödeme (tutar)", deger: 35, vurgu: true, en: { etiket: "Total card payments (value)" } },
          { etiket: "İnternetten kartlı ödeme (tutar)", deger: 35, en: { etiket: "Online card payments (value)" } },
          { etiket: "Yıllık enflasyon (TÜFE)", deger: 29.73, en: { etiket: "Annual inflation (CPI)" } },
          { etiket: "Toplam işlem adedi", deger: 11, en: { etiket: "Total number of transactions" } }
        ],
        olcek: 50,
        orneklem: "Yıllık değişim (nominal), Eylül 2026 · BKM verisi 23 Ekim'de açıklandı; TÜFE: TÜİK, 5 Ekim",
        ozet: "BKM'nin Eylül 2026 verilerinden öne çıkanlar:",
        maddeler: [
          "Toplam kartlı ödeme: 2.965,5 milyar TL (Eylül 2025: 2.189,2 milyar TL), yıllık %35 artış.",
          "İşlem adedi: 1,95 milyar, yıllık %11 artış.",
          "İnternetten kartlı ödemeler: 901 milyar TL, yıllık %35 artış; toplam tutardaki payı %30.",
          "Temassız ödemeler: 1.024,5 milyar TL, yıllık %43 artış; adet bazında mağaza içi kartlı ödemelerin %81'i temassız yapıldı.",
          "Yıllık enflasyon Eylül'de %29,73 oldu (TÜİK, 5 Ekim). Kartlı ödeme tutarları nominaldir, yani fiyat etkisinden arındırılmamıştır; iki seri birebir karşılaştırılamaz."
        ],
        onemi: "Kartlı ödemelerdeki %35'lik nominal artış, %29,73'lük yıllık enflasyonun çok üzerinde değil; işlem adedindeki artış ise %11'de kalıyor. Bu, harcama tutarındaki büyümenin önemli bölümünün fiyattan geldiğine işaret ediyor. İnternetin toplam tutardaki payının %30'a ulaşması ve mağaza içi ödemelerin adet bazında beşte dördünün temassız yapılması da ödeme alışkanlıklarındaki değişimi gösteriyor.",
        not: "Nominal: Fiyat artışlarının etkisi çıkarılmamış, cari fiyatlarla hesaplanan tutar. Temassız ödeme: Kartın ya da telefonun POS cihazına yaklaştırılarak yapılan ödeme.",
        kaynaklar: [
          {
            ad: "FinTech İstanbul · BKM Eylül verileri",
            url: "https://fintechistanbul.org/2026/10/23/bkm-2026-yili-eylul-ayi-verilerini-acikladi/",
            tip: "ikinci",
            en: { ad: "FinTech İstanbul · BKM September data" }
          },
          {
            ad: "YatırımX · BKM Eylül verileri",
            url: "https://www.yatirimx.com.tr/ekonomi/bkm-eylul-verileri-aciklandi-kartli-odemelerde-296-trilyon-tl-rekor/27087",
            tip: "ikinci",
            en: { ad: "YatırımX · BKM September data" }
          },
          {
            ad: "Medyascope · TÜİK Eylül enflasyonu",
            url: "https://medyascope.tv/2026/10/05/eylulde-ayinda-enflasyon-tuik-yuzde-2973-enag-yuzde-4661-dedi/",
            tip: "ikinci",
            en: { ad: "Medyascope · TurkStat September inflation" }
          }
        ],
        en: {
          kisa: "Card payments",
          tarih: "23 Oct",
          tur: "Industry data",
          deger: "35%",
          baslik: "BKM: card payments up 35% year on year in September",
          metin: "According to Interbank Card Center (BKM) data, card payments rose 35% year on year in September 2026 to ₺2,965.5 billion. The number of transactions rose 11% year on year. Annual inflation was 29.73% in the same month.",
          orneklem: "Annual change (nominal), September 2026 · BKM data published 23 Oct; CPI: TurkStat, 5 Oct",
          ozet: "Highlights from BKM's September 2026 data:",
          maddeler: [
            "Total card payments: ₺2,965.5 billion (September 2025: ₺2,189.2 billion), up 35% year on year.",
            "Number of transactions: 1.95 billion, up 11% year on year.",
            "Online card payments: ₺901 billion, up 35% year on year; 30% of the total value.",
            "Contactless payments: ₺1,024.5 billion, up 43% year on year; by number of transactions, 81% of in-store card payments were contactless.",
            "Annual inflation was 29.73% in September (TurkStat, 5 Oct). Card payment values are nominal, meaning they are not adjusted for price effects; the two series are not directly comparable."
          ],
          onemi: "The 35% nominal rise in card payments is not far above annual inflation of 29.73%, while the number of transactions rose just 11%. This suggests that much of the growth in spending value is coming from prices. Online reaching 30% of total value and four in five in-store payments (by number) being contactless also show how payment habits are changing.",
          not: "Nominal: an amount calculated at current prices, without removing the effect of price increases. Contactless payment: a payment made by holding a card or phone near the POS terminal."
        }
      },
      etkinlikler: [
        {
          ad: "AB'de düşük değerli paketlere ek ücret",
          tur: "Düzenleme",
          baslangic: "2026-11-01",
          bitis: "2026-11-01",
          yer: "Avrupa Birliği",
          aciklama: "Değeri 150 euroya kadar olan gönderilerde, 1 Temmuz'dan beri uygulanan ürün başına 3 euroluk gümrük vergisine ek olarak 2 euroluk Birlik işlem ücreti uygulanmaya başlıyor.",
          url: "https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en",
          en: {
            ad: "New EU fee on low-value parcels",
            tur: "Regulation",
            yer: "European Union",
            aciklama: "A €2 Union handling fee starts to apply to consignments worth up to €150, on top of the €3 per-item customs duty in place since 1 July."
          }
        },
        {
          ad: "Ekim ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-11-03",
          bitis: "2026-11-03",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı tüketici fiyatlarını açıklayacak; giyimde sezon geçişinin fiyatlara etkisi görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October consumer prices, showing the effect of the seasonal changeover on clothing prices."
          }
        },
        {
          ad: "Eylül ayı perakende satışları",
          tur: "Veri günü",
          baslangic: "2026-11-09",
          bitis: "2026-11-13",
          yer: "TÜİK",
          aciklama: "TÜİK Eylül ayı perakende satış verilerini açıklayacak; tekstil, giyim ve ayakkabı satış hacmindeki seyir görülecek. Ağustos verisi 12 Ekim'de açıklanmıştı; kesin tarih doğrulanamadı.",
          en: {
            ad: "September retail sales",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish September retail sales, showing the trend in textiles, clothing and footwear sales volume. August data was published on 12 Oct; the exact date could not be verified.",
            tahminiMetin: "Second week of November (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Kasım'ın ikinci haftası (tahmini)"
        },
        {
          ad: "11.11 ile Kasım indirim dönemi",
          tur: "İndirim dönemi",
          baslangic: "2026-11-11",
          bitis: "2026-11-11",
          yer: "Online",
          aciklama: "Online platformlarda 11.11 kampanyalarıyla Kasım indirim dönemi başlıyor.",
          en: {
            ad: "11.11 and the November sales season",
            tur: "Sales period",
            yer: "Online",
            aciklama: "The November sales season kicks off with 11.11 campaigns on online platforms."
          }
        },
        {
          ad: "Black Friday",
          tur: "İndirim dönemi",
          baslangic: "2026-11-27",
          bitis: "2026-11-27",
          yer: "Küresel",
          aciklama: "ABD'de Şükran Günü'nün ertesi günü; yılın en büyük indirim günlerinden.",
          en: {
            ad: "Black Friday",
            tur: "Sales period",
            yer: "Global",
            aciklama: "The day after Thanksgiving in the US; one of the biggest discount days of the year."
          }
        },
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-07",
          yer: "Türkiye",
          aciklama: "Komisyonun Aralık'ın ilk haftasında toplanması bekleniyor; kesin tarih henüz açıklanmadı.",
          url: "https://sozcu.com.tr/asgari-ucret-buyuk-ihtimalle-bu-iki-rakam-arasinda-olacak-p369379",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "The commission is expected to meet in the first week of December; the exact date has not been announced.",
            tahminiMetin: "First week of December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık'ın ilk haftası (tahmini)"
        },
        {
          ad: "Inditex 9 aylık sonuçları",
          tur: "Rakip sonuçları",
          baslangic: "2026-12-02",
          bitis: "2026-12-02",
          yer: "Arteixo",
          aciklama: "Zara'nın sahibi Inditex, Şubat–Ekim dönemi sonuçlarını açıklayacak. Tarih piyasa takviminden; şirket henüz teyit etmedi.",
          url: "https://www.marketscreener.com/quote/stock/INDITEX-46535998/calendar/",
          en: {
            ad: "Inditex nine-month results",
            tur: "Competitor results",
            yer: "Arteixo",
            aciklama: "Zara owner Inditex will publish its February–October results. Date from a market calendar; not yet confirmed by the company.",
            tahminiMetin: "2 December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "2 Aralık (tahmini)"
        }
      ],
      en: {
        donem: "19–25 October 2026",
        yayin: "25 October 2026",
        sonraki: "Sunday, 1 November",
        gundemNotu: "2 Türkiye, 2 global"
      }
    },
    {
      no: 1,
      donem: "12–18 Ekim 2026",
      yayin: "18 Ekim 2026",
      sonraki: "25 Ekim Pazar",
      okuma: 7,
      gundemNotu: "3 Türkiye, 2 dünya",
      birDakika: [
        {
          baslik: "Perakende büyüyor, giyim geride: Ağustos'ta satış hacmi %10,1 arttı (saat ve mücevher hariç %6,1), tekstil-giyim-ayakkabıda artış %2,9'da kaldı.",
          anlam: "Tüketici harcıyor ama giyime daha az pay ayırıyor; büyüme internete kayıyor (%17,9).",
          ref: "ana",
          en: {
            baslik: "Retail is growing, clothing is lagging: sales volume rose 10.1% in August (6.1% excluding watches and jewellery), while textiles, clothing and footwear rose just 2.9%.",
            anlam: "Consumers are spending, but a smaller share is going to clothing; growth is shifting online (17.9%)."
          }
        },
        {
          baslik: "2027 asgari ücreti için senaryolar %25–35 artış arasında; bütçede 2027 enflasyon hedefi %21.",
          anlam: "Tahminler tutarsa mağaza personel maliyeti enflasyonun üzerinde artar; 2027 bütçesinde artış senaryoları önem kazanıyor.",
          ref: "h1",
          en: {
            baslik: "2027 minimum wage scenarios range from a 25% to a 35% rise; the budget targets 21% inflation for 2027.",
            anlam: "If the forecasts hold, store staff costs will rise faster than inflation; increase scenarios are gaining weight in 2027 budgets."
          }
        },
        {
          baslik: "Avrupa'da moda perakendecilerine yönelik siber saldırılar sürüyor; bu hafta TFG London ve H&M olayları inceliyor.",
          anlam: "ASOS'ta saldırganın bir çalışanı kandırarak girdiği bildiriliyor; risk yalnızca teknolojide değil, insan tarafında da.",
          ref: "h2",
          en: {
            baslik: "Cyber attacks on European fashion retailers continue; this week TFG London and H&M are investigating incidents.",
            anlam: "In the ASOS case, the attacker reportedly got in by deceiving an employee; the risk lies not only in technology but also with people."
          }
        }
      ],
      ana: {
        id: "ana",
        kisa: "Giyim talebi",
        kategori: "tr",
        tarih: "12 Ekim",
        tur: "Resmî veri",
        okumaSuresi: 2,
        baslik: "Perakende büyüyor, giyim geride kalıyor",
        ozet: "TÜİK verilerine göre Ağustos'ta perakende satış hacmi geçen yılın aynı ayına göre %10,1 arttı. Bu büyüme giyime yansımadı: tekstil, giyim ve ayakkabı satış hacmindeki yıllık artış %2,9'da kaldı (Temmuz'da %7,6); satış hacmi bir önceki aya göre değişmedi. Saat ve mücevher hariç tutulduğunda perakendedeki yıllık artış %6,1'e iniyor.",
        onemi: "Tüketici harcamaya devam ediyor ama bu harcamanın giyime giden payı küçülüyor; büyüme daha çok internetten ve saat-mücevher gibi kalemlerden geliyor. Bu tablo, giyimde büyümenin pazarın genel büyümesinden çok pazar payına ve kanal tercihine bağlı hâle geldiğine işaret ediyor.",
        bolumler: [
          {
            baslik: "Rakamlar (Ağustos 2026, yıllık değişim)",
            maddeler: [
              "Perakende satış hacmi: %10,1 (bir önceki aya göre %1,4)",
              "Saat ve mücevher hariç perakende: %6,1",
              "Posta veya internet üzerinden satışlar: %17,9",
              "Gıda dışı satışlar: %12,8 · Gıda, içecek ve tütün: %5,3",
              "Tekstil, giyim ve ayakkabı: %2,9 (Temmuz'da %7,6; satış hacmi bir önceki aya göre değişmedi)"
            ]
          },
          {
            baslik: "Fiyat tarafı",
            maddeler: ["Giyim fiyatları da enflasyonun çok altında artıyor; ayrıntılar Sayılarla gündem bölümünde."]
          }
        ],
        not: "Satış hacmi, fiyat artışlarının etkisi çıkarılarak hesaplanır; yani satılan ürün miktarındaki değişimi gösterir.",
        kapak: {
          gorsel: "kapak-sayi1.jpg",
          gorselAciklama: "Yükselen perakende çubukları, yanında daha kısa kalan bir giyim askısı ve büyüyen online alışveriş ekranı",
          en: { gorselAciklama: "Rising retail bars next to a shorter clothing rail and a growing online shopping screen" }
        },
        kaynaklar: [
          {
            ad: "Karar · TÜİK perakende verileri",
            url: "https://www.karar.com/ekonomi-haberleri/perakende-satis-hacmi-agustosta-yillik-yuzde-101-artti-2077787",
            tip: "ikinci",
            en: { ad: "Karar · TurkStat retail data" }
          },
          {
            ad: "Dünya · TÜİK ticaret verileri",
            url: "https://www.dunya.com/ekonomik-veriler/ticaret-verileri-yayimlandi-perakende-yukseldi-otomotiv-geriledi-haberi-843504",
            tip: "ikinci",
            en: { ad: "Dünya · TurkStat trade data" }
          },
          {
            ad: "FashionUnited · Türkiye moda verileri",
            url: "https://fashionunited.com/news/business/fashion-pulse-turkiye-august-2026/2026101575211",
            tip: "ikinci",
            en: { ad: "FashionUnited · Türkiye fashion data" }
          }
        ],
        en: {
          kisa: "Clothing demand",
          tarih: "12 Oct",
          tur: "Official data",
          baslik: "Retail is growing, but clothing is lagging behind",
          ozet: "According to TurkStat, retail sales volume rose 10.1% year on year in August. That growth did not reach clothing: textiles, clothing and footwear sales volume rose only 2.9% year on year (July: 7.6%) and was unchanged from the previous month. Excluding watches and jewellery, annual retail growth drops to 6.1%.",
          onemi: "Consumers are still spending, but a smaller share of that spending is going to clothing; growth is coming more from online sales and items such as watches and jewellery. This suggests that growth in clothing now depends less on overall market growth and more on market share and channel choice.",
          bolumler: [
            {
              baslik: "The numbers (August 2026, annual change)",
              maddeler: [
                "Retail sales volume: 10.1% (1.4% month on month)",
                "Retail excluding watches and jewellery: 6.1%",
                "Mail-order or online sales: 17.9%",
                "Non-food sales: 12.8% · Food, beverages and tobacco: 5.3%",
                "Textiles, clothing and footwear: 2.9% (July: 7.6%; sales volume unchanged month on month)"
              ]
            },
            {
              baslik: "The price side",
              maddeler: ["Clothing prices are also rising far below inflation; see By the numbers for details."]
            }
          ],
          not: "Sales volume is calculated after removing the effect of price increases, so it shows the change in the quantity of goods sold."
        }
      },
      haberler: [
        {
          id: "h1",
          kisa: "Asgari ücret",
          kategori: "isgucu",
          tarih: "15–16 Ekim",
          tur: "Tahmin ve hedefler",
          baslik: "2027 asgari ücret senaryoları: %25 ile %35 arası artış",
          ozet: "2027 asgari ücreti için resmî bir rakam henüz yok; Asgari Ücret Tespit Komisyonu'nun Aralık'ın ilk haftasında toplanması bekleniyor. Sosyal güvenlik uzmanı Özgür Erdursun, şu an net 28.075 TL olan asgari ücretin %25 artışla 35.000 TL civarına çıkacağını öngördü. Sözcü'nün %25, %28,4, %30 ve %35'lik artış senaryolarına göre net asgari ücretin 35 bin TL ile 37.900 TL arasında şekillenmesi bekleniyor.",
          ek: "16 Ekim'de açıklanan 2027 bütçe hedeflerine göre yıl sonu enflasyon hedefi %21, işsizlik hedefi %8; istihdamın 657 bin kişi artması bekleniyor. Sözcü'nün hesabına göre %25'lik artışta brüt ücret 41.287,50 TL'ye, işverenin indirimli maliyeti 51.093,29 TL'ye çıkıyor.",
          onemi: "Asgari ücret, mağaza personel maliyetinin ana belirleyicisi. Artış %25–35 aralığında olur ve enflasyon %21 hedefine yakın gerçekleşirse, personel maliyeti enflasyonun belirgin biçimde üzerinde artabilir. Bu da 2027 bütçe çalışmalarında farklı artış senaryolarını öne çıkarıyor.",
          kaynaklar: [
            {
              ad: "Forbes Türkiye · 2027 bütçe hedefleri",
              url: "https://www.forbes.com.tr/ekonomi/2027-butcesinde-enflasyon-buyume-ve-istihdam-hedefleri-aciklandi",
              tip: "ikinci",
              en: { ad: "Forbes Türkiye · 2027 budget targets" }
            },
            {
              ad: "GZT · Özgür Erdursun'un tahmini",
              url: "https://www.gzt.com/ekonomi/2027-asgari-ucret-ne-kadar-olacak-emekli-maasina-kac-tl-zam-gelecek-ozgur-erdursun-acikladi-4270110",
              tip: "ikinci",
              en: { ad: "GZT · Özgür Erdursun's forecast" }
            },
            {
              ad: "Sözcü · Zam senaryoları",
              url: "https://sozcu.com.tr/asgari-ucret-buyuk-ihtimalle-bu-iki-rakam-arasinda-olacak-p369379",
              tip: "ikinci",
              en: { ad: "Sözcü · Wage scenarios" }
            }
          ],
          en: {
            kisa: "Minimum wage",
            tarih: "15–16 Oct",
            tur: "Forecasts and targets",
            baslik: "2027 minimum wage scenarios: a rise of 25% to 35%",
            ozet: "There is no official figure yet for Türkiye's 2027 minimum wage; the Minimum Wage Determination Commission is expected to meet in the first week of December. Social security expert Özgür Erdursun expects the minimum wage, currently ₺28,075 net, to rise by 25% to around ₺35,000. Based on Sözcü's scenarios of 25%, 28.4%, 30% and 35% increases, the net minimum wage is expected to land between ₺35,000 and ₺37,900.",
            ek: "According to the 2027 budget targets announced on 16 Oct, the year-end inflation target is 21% and the unemployment target 8%, with employment expected to grow by 657,000 people. By Sözcü's calculation, a 25% rise would take the gross wage to ₺41,287.50 and the employer's discounted cost to ₺51,093.29.",
            onemi: "The minimum wage is the main driver of store staff costs. If the rise falls in the 25–35% range and inflation comes in close to the 21% target, staff costs could rise well above inflation. This puts different increase scenarios at the centre of 2027 budget work."
          }
        },
        {
          id: "h2",
          kisa: "Siber saldırılar",
          kategori: "tek",
          tarih: "13–15 Ekim",
          tur: "Sektör gelişmesi",
          baslik: "Avrupa'da moda perakendecilerine siber saldırılar sürüyor",
          ozet: "Geçen hafta ASOS'un müşteri bilgilerinin ele geçirildiğini doğrulamasının ardından bu hafta yeni olaylar geldi. Phase Eight, Hobbs ve Whistles markalarının sahibi TFG London, BT sistemlerini etkileyen bir olay yaşadığını açıkladı. H&M ise bir hacker grubunun iddialarını incelediğini, şu ana kadar verilerinin ele geçirildiğine dair bir işaret bulmadığını söyledi. Hollandalı süpermarket grubu Ahold Delhaize de bir güvenlik sorunu sonrası bazı sistemlerini kapattı.",
          bolumler: [
            {
              baslik: "Bu hafta neler oldu?",
              maddeler: [
                "TFG London (14 Ekim): Phase Eight, Hobbs ve Whistles'ı etkileyen olayı pazar günü tespit etti. Mağazalar normal çalışıyor, bazı web sitesi işlevleri kullanılamayabiliyor. Şirket ödeme bilgilerinin etkilendiğini düşünmüyor; başka kişisel verilere erişilip erişilmediğini inceliyor.",
                "H&M (13–14 Ekim): ShinyHunters adlı grubun iddialarını inceliyor. Şirket sözcüsü The Times'a, H&M Grubu verilerinin sınırlı bir kısmını içerebilecek olası bir siber güvenlik olayını incelediklerini söyledi; BBC'ye ise veri ortamının ele geçirildiğine dair bir işaret bulmadığını açıkladı. 14 Ekim'deki web sitesi kesintisinin ise uzayan bir bakım çalışmasından kaynaklandığını, dış bir etkiyle ilgisi olmadığını söyledi.",
                "Ahold Delhaize: Hollandalı süpermarket grubu, ağındaki bir güvenlik sorunu sonrası bazı sistemlerini kapattı."
              ]
            },
            {
              baslik: "Geçen haftadan arka plan: ASOS",
              maddeler: [
                "ASOS (6–8 Ekim) müşterilerin ad ve iletişim bilgilerinin ele geçirildiğini doğruladı; ödeme kartı bilgilerine ve hesap şifrelerine erişilmediğini açıkladı.",
                "City AM'in haberine göre saldırgan, bir çalışanın güvendiği biri gibi davranarak şirketin veri sistemlerine erişti. Bu yöntem şirket tarafından ayrıca doğrulanmadı."
              ]
            },
            {
              baslik: "Bir saldırının maliyeti",
              maddeler: [
                "İngiltere'de 2025 baharında saldırıya uğrayan Co-op, saldırının kendisine 206 milyon sterlin gelir kaybettirdiğini açıklamıştı."
              ]
            }
          ],
          onemi: "City AM'e göre ASOS'ta saldırgan, bir çalışanın güvendiği biri gibi davranarak sisteme girdi. Bu örnek, müşteri verisi tutan perakendeciler için riskin yalnızca sistemlerde değil, mağaza, çağrı merkezi ve merkez ofis çalışanlarının bu tür taleplere ne kadar hazırlıklı olduğunda da yattığını gösteriyor.",
          not: "Sosyal mühendislik: Saldırganın kendini güvenilir biri gibi tanıtıp çalışandan şifre ya da erişim alması. İki aşamalı doğrulama: Şifreye ek olarak telefona gelen kod gibi ikinci bir onay istenmesi.",
          kaynaklar: [
            {
              ad: "FashionUnited · TFG London ve H&M",
              url: "https://fashionunited.uk/news/business/tfg-london-and-h-m-investigate-cyber-security-incidents/2026101490841",
              tip: "ikinci",
              en: { ad: "FashionUnited · TFG London and H&M" }
            },
            {
              ad: "Cybernews · H&M sözcüsünün açıklaması",
              url: "https://cybernews.com/security/h-m-investigates-data-breach-shinyhunters/",
              tip: "ikinci",
              en: { ad: "Cybernews · H&M spokesperson's statement" }
            },
            {
              ad: "FashionNetwork (Reuters) · H&M açıklaması",
              url: "https://ww.fashionnetwork.com/news/H-m-says-website-availability-affected-by-maintenance-not-external-influence,1875729.html",
              tip: "ikinci",
              en: { ad: "FashionNetwork (Reuters) · H&M statement" }
            },
            {
              ad: "FashionNetwork · ASOS açıklaması",
              url: "https://uk.fashionnetwork.com/news/Asos-says-hack-exposed-some-customer-personal-data-but-payment-info-is-safe,1874167.html",
              tip: "ikinci",
              en: { ad: "FashionNetwork · ASOS statement" }
            },
            {
              ad: "City AM · Perakende siber saldırıları",
              url: "https://cityam.com/retailers-back-on-alert-after-new-wave-of-cyber-attacks",
              tip: "ikinci",
              en: { ad: "City AM · Retail cyber attacks" }
            }
          ],
          en: {
            kisa: "Cyber attacks",
            tarih: "13–15 Oct",
            tur: "Industry development",
            baslik: "Cyber attacks on European fashion retailers continue",
            ozet: "After ASOS confirmed last week that customer data had been exposed, new incidents followed this week. TFG London, owner of the Phase Eight, Hobbs and Whistles brands, said an incident had affected its IT systems. H&M said it is investigating claims by a hacker group and has so far found no indication that its data has been compromised. Dutch supermarket group Ahold Delhaize also shut down some systems after a security issue.",
            bolumler: [
              {
                baslik: "What happened this week?",
                maddeler: [
                  "TFG London (14 Oct): Detected the incident affecting Phase Eight, Hobbs and Whistles on Sunday. Stores are operating normally; some website functions may be unavailable. The company does not believe payment information was affected and is checking whether other personal data was accessed.",
                  "H&M (13–14 Oct): Investigating claims by a group called ShinyHunters. A spokesperson told The Times the company was looking into a potential cybersecurity incident that may involve a limited scope of H&M Group data; it told the BBC it had found no indication that its data environment had been compromised. It said a website outage on 14 Oct was caused by a maintenance update that ran long and was not related to any external influence.",
                  "Ahold Delhaize: The Dutch supermarket group shut down some systems after a security issue on its network."
                ]
              },
              {
                baslik: "Background from last week: ASOS",
                maddeler: [
                  "ASOS (6–8 Oct) confirmed that customers' names and contact details had been exposed; it said no payment card information or account passwords were accessed.",
                  "According to City AM, the attacker accessed the company's data systems by posing as someone an employee trusted. ASOS has not separately confirmed this method."
                ]
              },
              {
                baslik: "What an attack can cost",
                maddeler: ["Co-op, attacked in the UK in spring 2025, said the incident cost it £206m in revenue."]
              }
            ],
            onemi: "According to City AM, the ASOS attacker got in by posing as someone an employee trusted. The case shows that, for retailers holding customer data, the risk lies not only in systems but also in how prepared store, call-centre and head-office staff are for such requests.",
            not: "Social engineering: an attacker posing as a trusted person to obtain a password or access from an employee. Two-factor authentication: requiring a second confirmation, such as a code sent to a phone, in addition to a password."
          }
        },
        {
          id: "h3",
          kisa: "Yapay zekâ ajanları",
          kategori: "tek",
          tarih: "14–15 Ekim",
          tur: "Şirket duyurusu",
          baslik: "Alışverişte yapay zekâ asistanları yaygınlaşıyor",
          ozet: "Google, farklı mağazalardan ürünleri tek sepette toplayan Universal Cart'ı 15 Ekim'de ABD'de Google Arama ve Gemini uygulamasında kullanıma açmaya başladı. Aynı hafta perakende grubu Majid Al Futtaim'in CEO'su Ahmed Galal Ismail, Sharjah Yatırım Forumu'nda şirketin müşteri işlemlerinin %9'unda artık bir yapay zekâ ajanının yer aldığını, işlerinin dörtte birinin online yürüdüğünü söyledi.",
          ek: "Google'ın sepetinde ödeme Google Pay ile ya da mağazanın kendi sepetinde yapılabiliyor; satışı yapan taraf mağaza olmaya devam ediyor. İlk katılanlar arasında Nike, Sephora, Target ve Walmart var. 14 Ekim'de haberleştirilen Numerator araştırmasına göre ABD'de hanelerin %30'undan fazlası yapay zekâyı her hafta kullanıyor; araştırma yapay zekâdan en çok etkilenebilecek kategoriler arasında giyim, ayakkabı ve aksesuarı sayıyor.",
          onemi: "Müşterilerin ürünü bir yapay zekâ asistanına sorarak bulduğu bir dönem başlıyor. Bu durumda asistanların önerilerinde hangi ürünlerin çıkacağını, ürün bilgilerinin (beden, kumaş, stok, fiyat) ne kadar eksiksiz ve düzenli olduğu da etkileyecek.",
          not: "Yapay zekâ ajanı: Kullanıcı adına ürün arayan, karşılaştıran ve bazı adımları kendisi yapan yazılım asistanı.",
          kaynaklar: [
            {
              ad: "Google · Resmî duyuru",
              url: "https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/",
              tip: "resmi",
              en: { ad: "Google · Official announcement" }
            },
            {
              ad: "Gulf News · Majid Al Futtaim CEO'su",
              url: "https://gulfnews.com/business/retail/majid-al-futtaim-ceo-treat-ai-like-financial-capital-1.500710544",
              tip: "ikinci",
              en: { ad: "Gulf News · Majid Al Futtaim CEO" }
            },
            {
              ad: "Chain Store Age · Numerator araştırması",
              url: "https://chainstoreage.com/numerator-product-categories-most-likely-be-disrupted-ai-are",
              tip: "ikinci",
              en: { ad: "Chain Store Age · Numerator study" }
            }
          ],
          en: {
            kisa: "AI agents",
            tarih: "14–15 Oct",
            tur: "Company announcement",
            baslik: "AI shopping assistants are gaining ground",
            ozet: "On 15 Oct Google began rolling out Universal Cart, which gathers products from different stores into a single cart, in Google Search and the Gemini app in the US. The same week, Ahmed Galal Ismail, CEO of retail group Majid Al Futtaim, told the Sharjah Investment Forum that 9% of the company's customer transactions now involve an AI agent and that a quarter of its business runs online.",
            ek: "In Google's cart, payment can be made with Google Pay or in the merchant's own checkout; the merchant remains the seller. Early participants include Nike, Sephora, Target and Walmart. According to a Numerator study reported on 14 Oct, more than 30% of US households now use AI weekly; the study lists apparel, footwear and accessories among the categories most exposed to AI-driven disruption.",
            onemi: "A period is beginning in which customers find products by asking an AI assistant. Which products these assistants recommend will be shaped partly by how complete and consistent the product information (size, fabric, stock, price) is.",
            not: "AI agent: a software assistant that searches for and compares products on the user's behalf and can complete some steps itself."
          }
        },
        {
          id: "h4",
          kisa: "Boyner",
          kategori: "tr",
          tarih: "15 Ekim",
          tur: "Rakip hamlesi",
          baslik: "Boyner'in indirim koruması 2 milyon müşteriye ulaştı",
          ozet: "Boyner, 2024'te başlattığı \"İndirim Korumalı Alışveriş\" uygulamasının sonuçlarını paylaştı: Satın alınan ürünün fiyatı 30 gün içinde düşerse aradaki fark müşterinin Hopi hesabına Paracık olarak yükleniyor. Şimdiye kadar yaklaşık 2 milyon müşteri toplam 1,7 milyar Paracık kazandı; müşteri başına ortalama 857 TL.",
          ek: "Koruma yeni sezon ve sezonsuz ürünlerde geçerli; müşterinin fiyat takibi yapması ya da başvurması gerekmiyor. Kazanılan Paracıklar Boyner'in tüm kanallarında ve tüm ürünlerde, alt harcama limiti olmadan kullanılabiliyor. Açıklamayı Boyner Büyük Mağazacılık CEO'su Eren Çamurdan yaptı.",
          onemi: "Müşterinin \"nasılsa indirime girer\" diye alışverişi ertelemesine karşı geliştirilmiş bir yöntem. Fark nakit yerine sadakat puanı olarak verildiği için para şirketin kendi ekosisteminde kalıyor. Sık kampanya yapılan bir pazarda tam fiyatlı satışı korumanın örneklerinden biri.",
          not: "Hopi: Boyner grubunun sadakat ve alışveriş uygulaması. Paracık: Hopi'de alışverişte kullanılabilen puan.",
          kaynaklar: [
            {
              ad: "Perakende.org · Boyner açıklaması",
              url: "https://perakende.org/boynerden-alisveriste-ya-sonra-indirime-girerse-endisesine-karsi-guvence/",
              tip: "ikinci",
              en: { ad: "Perakende.org · Boyner announcement" }
            }
          ],
          en: {
            kisa: "Boyner",
            tarih: "15 Oct",
            tur: "Competitor move",
            baslik: "Boyner's price protection reaches 2 million customers",
            ozet: "Boyner shared results from the \"Price-Protected Shopping\" scheme it launched in 2024: if a product's price drops within 30 days of purchase, the difference is credited to the customer's Hopi account as Paracık points. So far about 2 million customers have earned a total of 1.7 billion Paracık, an average of ₺857 per customer.",
            ek: "Protection covers new-season and non-seasonal products; customers do not need to track prices or apply. Earned Paracık can be spent across all Boyner channels and products with no minimum spend. The announcement was made by Eren Çamurdan, CEO of Boyner Büyük Mağazacılık.",
            onemi: "A way to counter customers postponing purchases because \"it will go on sale anyway\". Because the difference is paid in loyalty points rather than cash, the money stays within the company's own ecosystem. One example of protecting full-price sales in a market with frequent promotions.",
            not: "Hopi: the Boyner group's loyalty and shopping app. Paracık: points that can be spent when shopping through Hopi."
          }
        },
        {
          id: "h5",
          kisa: "Rossmann",
          kategori: "isgucu",
          tarih: "13 Ekim",
          tur: "Uygulama örneği",
          baslik: "Rossmann'a göre haftada iki gün izin çalışan devrini düşürdü",
          ozet: "Rossmann Türkiye, mağaza çalışanlarına haftada iki gün izin veren çalışma modeliyle Stevie Awards 2026'da 3 altın ve 1 gümüş ödül aldı; halk oylamasında da \"Yılın Şirketi\" seçildi (toplam 5 ödül). Şirketin açıklamasına göre mağaza çalışanı devir oranı, 2025 ile Mayıs 2026 karşılaştırıldığında yaklaşık 4 kat iyileşti; hedef gerçekleşmesi %100'ün üzerine çıktı.",
          ek: "Model, 50 mağazada bir yıl süren saha analizleri ve çalışan geri bildirimlerinin ardından pilot olarak başladı, sonra tüm mağazalara yayıldı. Devir oranındaki iyileşme şirketin kendi açıklamasıdır; bağımsız olarak doğrulanmış değildir.",
          onemi: "Rossmann da mağazalarında çok sayıda çalışan istihdam eden bir perakendeci. Şirketin, ücret dışı bir düzenlemenin (izin günü) çalışan devrini bu ölçüde düşürdüğü yönündeki açıklaması, mağaza çalışanlarını elde tutmada ücret dışı araçların da etkili olabileceğine dair bir örnek.",
          not: "Çalışan devir oranı: Belirli bir dönemde işten ayrılan çalışanların toplam çalışan sayısına oranı.",
          kaynaklar: [
            {
              ad: "Perakende.org · Rossmann haberi",
              url: "https://perakende.org/rossmann-turkiyeye-stevie-awards-2026dan-5-odul-birden/",
              tip: "ikinci",
              en: { ad: "Perakende.org · Rossmann story" }
            },
            {
              ad: "Gazete Anadolu · Rossmann haberi",
              url: "https://www.gazeteanadolu.com/rossmann-turkiyeye-stevie-awards-2026dan-5-odul/157505",
              tip: "ikinci",
              en: { ad: "Gazete Anadolu · Rossmann story" }
            }
          ],
          en: {
            kisa: "Rossmann",
            tarih: "13 Oct",
            tur: "Practice example",
            baslik: "Rossmann says two days off a week cut staff turnover",
            ozet: "Rossmann Türkiye won three gold and one silver Stevie Awards 2026 for a working model that gives store employees two days off a week, and was also voted \"Company of the Year\" in a public vote (five awards in total). According to the company, store staff turnover improved roughly fourfold comparing 2025 with May 2026, and target achievement rose above 100%.",
            ek: "The model started as a pilot after a year of field analysis and employee feedback in 50 stores, then was rolled out to all stores. The improvement in turnover is the company's own statement and has not been independently verified.",
            onemi: "Rossmann is also a retailer employing many people in its stores. The company's statement that a non-pay measure (an extra day off) cut turnover this much is an example of how non-pay tools may also help retain store staff.",
            not: "Staff turnover rate: the share of employees who leave during a period, relative to total headcount."
          }
        }
      ],
      sinyal: {
        baslik: "Bu haftanın ortak paydası: çalışan",
        metin: "Bu haftanın üç ayrı başlığı aynı yere çıkıyor: mağaza ve merkez çalışanı. Siber saldırılarda hedef yalnızca sistemler değil, çalışanlar da; City AM'e göre ASOS örneğinde saldırgan bir çalışanı kandırarak içeri girdi. Maliyet tarafında 2027 asgari ücret senaryoları, enflasyon hedefinin üzerinde bir artışa işaret ediyor. Bağlılık tarafında ise Rossmann, ücret dışı bir düzenlemeyle (haftada iki gün izin) çalışan devrini düşürdüğünü açıklıyor. Personel maliyetinin hızla arttığı bir yılda çalışanı elde tutmak ve doğru eğitmek, hem riski hem de işe alım ve eğitim maliyetini azaltmanın yolu olabilir.",
        once: { ad: "Alışılmış bakış", metin: "Çalışan, kontrol altında tutulması gereken bir maliyet kalemi." },
        sonra: { ad: "Bu haftanın gösterdiği", metin: "Çalışan; maliyet, güvenlik ve bağlılığın kesiştiği yer." },
        dayanak: ["h2", "h1", "h5"],
        en: {
          baslik: "This week's common thread: the employee",
          metin: "Three separate stories this week point to the same place: store and head-office employees. In cyber attacks, the targets are not only systems but also people; according to City AM, in the ASOS case the attacker got in by deceiving an employee. On cost, the 2027 minimum wage scenarios point to a rise above the inflation target. On retention, Rossmann says a non-pay measure (two days off a week) has cut staff turnover. In a year when staff costs are rising fast, keeping employees and training them well may be a way to reduce both risk and the cost of hiring and training.",
          once: { ad: "The usual view", metin: "Employees are a cost line to be kept under control." },
          sonra: { ad: "What this week shows", metin: "Employees are where cost, security and retention meet." }
        }
      },
      veri: {
        id: "veri",
        kisa: "Giyim fiyatları",
        kategori: "tr",
        tarih: "3 Eylül",
        tur: "Resmî veri",
        deger: "%8,1",
        baslik: "TÜİK: Ağustos'ta kadın ve kız çocuk giyiminde yıllık fiyat artışı %8,1",
        metin: "Ağustos'ta genel enflasyon %31,51 iken giyim ve ayakkabı fiyatları yıllık %13,16 arttı. Erkek ve erkek çocuk giyiminde artış %22,64, kadın ve kız çocuk giyiminde ise %8,1 oldu.",
        karsilastirma: [
          { etiket: "Genel enflasyon (TÜFE)", deger: 31.51, en: { etiket: "Headline inflation (CPI)" } },
          { etiket: "Erkek ve erkek çocuk giyimi", deger: 22.64, en: { etiket: "Men's and boys' garments" } },
          { etiket: "Giyim ve ayakkabı", deger: 13.16, en: { etiket: "Clothing and footwear" } },
          {
            etiket: "Kadın ve kız çocuk giyimi",
            deger: 8.1,
            vurgu: true,
            en: { etiket: "Women's and girls' garments" }
          }
        ],
        olcek: 35,
        orneklem: "Yıllık fiyat değişimi, Ağustos 2026 · FashionUnited derlemesi, 15 Ekim",
        ozet: "TÜİK'in Ağustos 2026 enflasyon verilerinden giyimle ilgili öne çıkanlar:",
        maddeler: [
          "Genel enflasyon yıllık %31,51 (TÜİK, 3 Eylül'de açıkladı).",
          "Giyim ve ayakkabı fiyatları yıllık %13,16 arttı.",
          "Erkek ve erkek çocuk giyiminde artış %22,64, kadın ve kız çocuk giyiminde %8,1 oldu.",
          "Eylül'de giyim ve ayakkabı malları (hizmetler hariç) yıllık %12,91 arttı, genel enflasyon %29,73 oldu (Merkez Bankası'nın Eylül fiyat gelişmeleri raporu). Bu seri yukarıdaki Ağustos rakamlarıyla birebir karşılaştırılamaz.",
          "Kadın ve erkek giyimi ayrımı, FashionUnited'ın 15 Ekim'de yayımladığı Türkiye derlemesinden (TÜİK verisi) alındı."
        ],
        onemi: "Kadın giyiminde fiyatların enflasyonun bu kadar gerisinde kalması, bu kategoride fiyat rekabetinin yoğun olduğuna ve fiyat artışıyla ciro büyütme alanının dar olduğuna işaret ediyor. Erkek giyimiyle aradaki fark, kategoriler arasında fiyatlama gücünün farklı olabileceğini düşündürüyor.",
        not: "Yıllık fiyat değişimi: bir ürün grubunun fiyatının geçen yılın aynı ayına göre ne kadar arttığı.",
        kaynaklar: [
          {
            ad: "FashionUnited · Türkiye moda verileri (TÜİK)",
            url: "https://fashionunited.com/news/business/fashion-pulse-turkiye-august-2026/2026101575211",
            tip: "ikinci",
            en: { ad: "FashionUnited · Türkiye fashion data (TurkStat)" }
          },
          {
            ad: "TEKSİF · Ağustos 2026 TÜFE",
            url: "https://teksif.org.tr/tuketici-fiyat-endeksi-agustos-2026/",
            tip: "ikinci",
            en: { ad: "TEKSİF · August 2026 CPI" }
          },
          {
            ad: "TCMB · Eylül ayı fiyat gelişmeleri",
            url: "https://www.tcmb.gov.tr/wps/wcm/connect/fde48874-969e-40f6-a1a9-7316841714d7/afiyateylul26.pdf?MOD=AJPERES",
            tip: "resmi",
            en: { ad: "CBRT · September price developments" }
          }
        ],
        en: {
          kisa: "Clothing prices",
          tarih: "3 Sep",
          tur: "Official data",
          deger: "8.1%",
          baslik: "TurkStat: Women's and girls' garment prices up 8.1% year on year in August",
          metin: "In August, headline inflation was 31.51%, while clothing and footwear prices rose 13.16% year on year. Prices of garments for men and boys rose 22.64%, and for women and girls 8.1%.",
          orneklem: "Annual price change, August 2026 · FashionUnited round-up, 15 Oct",
          ozet: "Clothing highlights from TurkStat's August 2026 inflation data:",
          maddeler: [
            "Headline inflation was 31.51% year on year (published by TurkStat on 3 Sep).",
            "Clothing and footwear prices rose 13.16% year on year.",
            "Prices of garments for men and boys rose 22.64%, and for women and girls 8.1%.",
            "In September, clothing and footwear goods (excluding services) rose 12.91% year on year and headline inflation was 29.73% (Central Bank's September price developments report). This series is not directly comparable with the August figures above.",
            "The split between women's and men's clothing comes from FashionUnited's Türkiye round-up published on 15 Oct (TurkStat data)."
          ],
          onemi: "Women's clothing prices lagging so far behind inflation points to intense price competition in this category and limited room to grow revenue through price increases. The gap with men's clothing suggests that pricing power may differ across categories.",
          not: "Annual price change: how much a product group's price has risen compared with the same month last year."
        }
      },
      etkinlikler: [
        {
          ad: "Merkez Bankası faiz kararı",
          tur: "Karar günü",
          baslangic: "2026-10-22",
          bitis: "2026-10-22",
          yer: "TCMB",
          aciklama: "Para Politikası Kurulu'nun Ekim toplantısı; karar Türkiye saatiyle 14:00'te açıklanır.",
          url: "https://www.ekonomist.com.tr/ekonomi-haberleri/merkez-bankasi-ekim-ayi-faiz-karari-ne-zaman-aciklanacak-ekim-ayi-faiz-beklentisi-ne-yonde--79565",
          en: {
            ad: "Central Bank rate decision",
            tur: "Decision day",
            yer: "CBRT",
            aciklama: "October meeting of the Monetary Policy Committee; the decision is announced at 14:00 Türkiye time."
          }
        },
        {
          ad: "Ekim ayı enflasyonu",
          tur: "Veri günü",
          baslangic: "2026-11-03",
          bitis: "2026-11-03",
          yer: "TÜİK",
          aciklama: "TÜİK Ekim ayı tüketici fiyatlarını açıklayacak; giyimde sezon geçişinin fiyatlara etkisi görülecek.",
          url: "https://www.foreks.com/haber/detay/69566f3367ad3132ebdf7774/PICNEWS/tr/tuik-2026-yili-veri-yayin-takvimini-acikladi-01-01-26/",
          en: {
            ad: "October inflation",
            tur: "Data release",
            yer: "TurkStat",
            aciklama: "TurkStat will publish October consumer prices, showing the effect of the seasonal changeover on clothing prices."
          }
        },
        {
          ad: "11.11 ile Kasım indirim dönemi",
          tur: "İndirim dönemi",
          baslangic: "2026-11-11",
          bitis: "2026-11-11",
          yer: "Online",
          aciklama: "Online platformlarda 11.11 kampanyalarıyla Kasım indirim dönemi başlıyor.",
          en: {
            ad: "11.11 and the November sales season",
            tur: "Sales period",
            yer: "Online",
            aciklama: "The November sales season kicks off with 11.11 campaigns on online platforms."
          }
        },
        {
          ad: "Black Friday",
          tur: "İndirim dönemi",
          baslangic: "2026-11-27",
          bitis: "2026-11-27",
          yer: "Küresel",
          aciklama: "ABD'de Şükran Günü'nün ertesi günü; yılın en büyük indirim günlerinden.",
          en: {
            ad: "Black Friday",
            tur: "Sales period",
            yer: "Global",
            aciklama: "The day after Thanksgiving in the US; one of the biggest discount days of the year."
          }
        },
        {
          ad: "Asgari Ücret Tespit Komisyonu",
          tur: "Beklenen toplantı",
          baslangic: "2026-12-01",
          bitis: "2026-12-07",
          yer: "Türkiye",
          aciklama: "Komisyonun Aralık'ın ilk haftasında toplanması bekleniyor; kesin tarih henüz açıklanmadı.",
          url: "https://sozcu.com.tr/asgari-ucret-buyuk-ihtimalle-bu-iki-rakam-arasinda-olacak-p369379",
          en: {
            ad: "Minimum Wage Determination Commission",
            tur: "Expected meeting",
            yer: "Türkiye",
            aciklama: "The commission is expected to meet in the first week of December; the exact date has not been announced.",
            tahminiMetin: "First week of December (estimated)"
          },
          tahmini: true,
          tahminiMetin: "Aralık'ın ilk haftası (tahmini)"
        },
        {
          ad: "NRF 2027: Retail's Big Show",
          tur: "Konferans ve fuar",
          baslangic: "2027-01-10",
          bitis: "2027-01-12",
          yer: "New York",
          aciklama: "Perakende sektörünün dünyadaki en büyük etkinliklerinden.",
          url: "https://nrfbigshow.nrf.com/",
          en: {
            ad: "NRF 2027: Retail's Big Show",
            tur: "Conference and expo",
            yer: "New York",
            aciklama: "One of the largest retail industry events in the world."
          }
        }
      ],
      en: {
        donem: "12–18 October 2026",
        yayin: "18 October 2026",
        sonraki: "Sunday, 25 October",
        gundemNotu: "3 Türkiye, 2 global"
      }
    }
  ],
  en: {
    ad: "Weekly Retail Agenda",
    aciklama: "This week's key developments in Turkish and global retail.",
    altBaslik: "Weekly Retail Developments",
    kisaAd: "Retail Agenda"
  }
};
