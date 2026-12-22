const sirketler = [
  // ---------- SAVUNMA ----------
  {
    ad: "ASELSAN",
    sehirler: ["Ankara"],
    sektor: "Savunma",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.aselsan.com",
    stajSayfasi: "https://www.aselsan.com/tr/ayetenekyazstaji",
    bolumler: ["Bilgisayar Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Elektronik ve Haberleşme Mühendisliği", "Makine Mühendisliği", "Endüstri Mühendisliği"]
  },
  {
    ad: "TUSAŞ",
    sehirler: ["Ankara", "İstanbul", "Bursa"],
    sektor: "Savunma",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.tusas.com",
    stajSayfasi: "https://kariyer.tusas.com/sky",
    bolumler: ["Havacılık ve Uzay Mühendisliği", "Makine Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Bilgisayar Mühendisliği", "Metalurji ve Malzeme Mühendisliği", "Endüstri Mühendisliği"]
  },
  {
    ad: "ROKETSAN",
    sehirler: ["Ankara"],
    sektor: "Savunma",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.roketsan.com.tr",
    stajSayfasi: "https://roketsan.com.tr/human-resources",
    bolumler: ["Makine Mühendisliği", "Kimya Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Bilgisayar Mühendisliği", "Havacılık ve Uzay Mühendisliği", "Metalurji ve Malzeme Mühendisliği"]
  },
  {
    ad: "HAVELSAN",
    sehirler: ["Ankara"],
    sektor: "Savunma",
    zorunluStaj: "Evet (Ulusal Staj Programı ile)",
    ucretli: "Evet",
    site: "https://www.havelsan.com.tr",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği"]
  },
  {
    ad: "Baykar",
    sehirler: ["İstanbul", "Edirne", "Tekirdağ"],
    sektor: "Savunma",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.baykartech.com",
    stajSayfasi: "https://kariyer.baykartech.com/en/internship",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Makine Mühendisliği", "Havacılık ve Uzay Mühendisliği", "Mekatronik Mühendisliği"]
  },

  // ---------- TEKNOLOJİ ----------
  {
    ad: "Microsoft",
    sehirler: ["İstanbul"],
    sektor: "Teknoloji",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.microsoft.com/tr-tr",
    stajSayfasi: "https://careers.microsoft.com/v2/global/en/universityinternship",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Yönetim Bilişim Sistemleri", "İşletme"]
  },
  {
    ad: "IBM Türk",
    sehirler: ["İstanbul"],
    sektor: "Teknoloji",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.ibm.com/tr-tr",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Yönetim Bilişim Sistemleri", "Endüstri Mühendisliği", "İşletme"]
  },
  {
    ad: "Trendyol",
    sehirler: ["İstanbul"],
    sektor: "E-ticaret",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.trendyol.com",
    stajSayfasi: "https://jobs.lever.co/trendyol",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Endüstri Mühendisliği", "İstatistik", "İşletme", "Lojistik Yönetimi"]
  },

  // ---------- TELEKOMÜNİKASYON ----------
  {
    ad: "Türk Telekom",
    sehirler: ["Ankara", "İstanbul"],
    sektor: "Telekomünikasyon",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.turktelekom.com.tr",
    bolumler: ["Bilgisayar Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Elektronik ve Haberleşme Mühendisliği", "Endüstri Mühendisliği", "İşletme"]
  },
  {
    ad: "Turkcell",
    sehirler: ["İstanbul"],
    sektor: "Telekomünikasyon",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.turkcell.com.tr",
    stajSayfasi: "https://www.turkcell.com.tr/hakkimizda/insankaynaklari/turkcell-gncytnk-programi/detay",
    bolumler: ["Bilgisayar Mühendisliği", "Yazılım Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği", "İstatistik", "İşletme"]
  },

  // ---------- MÜHENDİSLİK / ÜRETİM ----------
  {
    ad: "Siemens",
    sehirler: ["İstanbul", "Kocaeli"],
    sektor: "Mühendislik",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.siemens.com",
    stajSayfasi: "https://www.siemens.com/en-gb/company/jobs/growth-careers/internships-turkey/",
    bolumler: ["Elektrik-Elektronik Mühendisliği", "Makine Mühendisliği", "Endüstri Mühendisliği", "Bilgisayar Mühendisliği", "Mekatronik Mühendisliği"]
  },
  {
    ad: "Arçelik",
    sehirler: ["Eskişehir", "Bolu", "Tekirdağ", "Kocaeli"],
    sektor: "Dayanıklı Tüketim",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.arcelik.com.tr",
    stajSayfasi: "https://www.arcelikglobal.com/en/company/human-resources/fresh-start/",
    bolumler: ["Makine Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği", "Bilgisayar Mühendisliği", "Mekatronik Mühendisliği", "İşletme"]
  },
  {
    ad: "Vestel",
    sehirler: ["Manisa"],
    sektor: "Dayanıklı Tüketim",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.vestel.com.tr",
    bolumler: ["Elektrik-Elektronik Mühendisliği", "Elektronik ve Haberleşme Mühendisliği", "Makine Mühendisliği", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği"]
  },

  // ---------- OTOMOTİV ----------
  {
    ad: "Ford Otosan",
    sehirler: ["İstanbul", "Kocaeli", "Eskişehir"],
    sektor: "Otomotiv",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.fordotosan.com.tr",
    stajSayfasi: "https://fordotosan.com.tr/en/careers/career-opportunities/apply-for-an-internship",
    bolumler: ["Makine Mühendisliği", "Otomotiv Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği", "Bilgisayar Mühendisliği", "Mekatronik Mühendisliği"]
  },
  {
    ad: "TOFAŞ",
    sehirler: ["Bursa", "İstanbul"],
    sektor: "Otomotiv",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.tofas.com.tr",
    stajSayfasi: "https://tofas.com.tr/en/Career/JoinUs/Pages/SummerInternshipProgram.aspx",
    bolumler: ["Makine Mühendisliği", "Otomotiv Mühendisliği", "Endüstri Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Metalurji ve Malzeme Mühendisliği"]
  },

  // ---------- ENERJİ ----------
  {
    ad: "Tüpraş",
    sehirler: ["Kocaeli", "İzmir", "Kırıkkale", "Batman"],
    sektor: "Enerji",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.tupras.com.tr",
    stajSayfasi: "https://www.tupras.com.tr/en/how-to-join-the-tupras-family",
    bolumler: ["Kimya Mühendisliği", "Makine Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği", "Çevre Mühendisliği"]
  },

  // ---------- HAVACILIK ----------
  {
    ad: "Türk Hava Yolları",
    sehirler: ["İstanbul"],
    sektor: "Havacılık",
    zorunluStaj: "Evet (Take-Off 101 ile)",
    ucretli: "Evet",
    site: "https://www.turkishairlines.com",
    stajSayfasi: "https://kariyer.thy.com",
    bolumler: ["Havacılık ve Uzay Mühendisliği", "Makine Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği", "İşletme", "Turizm İşletmeciliği", "Lojistik Yönetimi"]
  },

  // ---------- BANKACILIK ----------
  {
    ad: "ING",
    sehirler: ["İstanbul"],
    sektor: "Bankacılık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.ing.com.tr",
    bolumler: ["İşletme", "İktisat", "Bankacılık ve Finans", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği", "İstatistik"]
  },
  {
    ad: "Garanti BBVA",
    sehirler: ["İstanbul", "Türkiye geneli (şubeler)"],
    sektor: "Bankacılık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.garantibbva.com.tr",
    stajSayfasi: "https://www.garantibbva.com.tr/yetenek-ve-kultur/universite-ogrencileri",
    bolumler: ["İşletme", "İktisat", "Bankacılık ve Finans", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği", "İstatistik"]
  },
  {
    ad: "İş Bankası",
    sehirler: ["İstanbul"],
    sektor: "Bankacılık",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.isbank.com.tr",
    stajSayfasi: "https://www.isbank.com.tr/kariyer",
    bolumler: ["İşletme", "İktisat", "Maliye", "Bankacılık ve Finans", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği"]
  },
  {
    ad: "Akbank",
    sehirler: ["İstanbul"],
    sektor: "Bankacılık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.akbank.com",
    bolumler: ["İşletme", "İktisat", "Bankacılık ve Finans", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği", "Matematik"]
  },

  // ---------- GIDA ----------
  {
    ad: "Ülker",
    sehirler: ["İstanbul"],
    sektor: "Gıda",
    zorunluStaj: "Evet (JOB@Yıldız Holding ile)",
    ucretli: "Evet",
    site: "...",   // bu satır sizde zaten var, dokunmayın
    stajSayfasi: "https://www.youthall.com/tr/yetenek-programlari/yildiz-holding-job-young-talent",
    site: "https://www.ulker.com.tr",
    bolumler: ["Gıda Mühendisliği", "Kimya Mühendisliği", "Endüstri Mühendisliği", "Makine Mühendisliği", "İşletme"]
  },
  {
    ad: "Danone",
    sehirler: ["İstanbul", "Kırklareli", "Adana", "Aydın", "Bursa", "Sakarya"],
    sektor: "Gıda",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.danone.com",
    bolumler: ["Gıda Mühendisliği", "Kimya Mühendisliği", "Endüstri Mühendisliği", "İşletme"]
  },

  // ---------- DANIŞMANLIK ----------
  {
    ad: "PwC Türkiye",
    sehirler: ["İstanbul", "Ankara", "İzmir", "Bursa", "Eskişehir"],
    sektor: "Danışmanlık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.pwc.com.tr",
    stajSayfasi: "https://www.pwc.com.tr/tr/kariyer-sayfalari/ogrenci-yeni-mezun.html",
    bolumler: ["İşletme", "İktisat", "Muhasebe ve Finans Yönetimi", "Maliye", "Hukuk", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği"]
  },
    // ===== İlaç, sağlık ve araştırma =====
  {
    ad: "Abdi İbrahim",
    sehirler: ["İstanbul"],
    sektor: "İlaç",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.abdiibrahim.com.tr",
    bolumler: ["Kimya", "Biyoloji", "Moleküler Biyoloji ve Genetik", "Kimya Mühendisliği", "Endüstri Mühendisliği", "İşletme"]
  },
  {
    ad: "Eczacıbaşı",
    sehirler: ["İstanbul"],
    sektor: "Sanayi",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.eczacibasi.com.tr",
    bolumler: ["Kimya", "Fizik", "Kimya Mühendisliği", "Endüstri Mühendisliği", "Endüstriyel Tasarım", "İşletme"]
  },
  {
    ad: "Acıbadem Sağlık Grubu",
    sehirler: ["İstanbul", "Ankara", "İzmir", "Bursa", "Kocaeli"],
    sektor: "Sağlık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.acibadem.com.tr",
    bolumler: ["Biyoloji", "Moleküler Biyoloji ve Genetik", "Biyomedikal Mühendisliği", "Fizik", "Psikoloji", "İşletme"]
  },
  {
    ad: "TÜBİTAK",
    sehirler: ["Ankara", "Kocaeli"],
    sektor: "Araştırma",
    zorunluStaj: "Evet (Kariyer Kapısı ile)",
    ucretli: "Evet",  
    site: "https://www.tubitak.gov.tr",
    bolumler: ["Fizik", "Kimya", "Biyoloji", "Moleküler Biyoloji ve Genetik", "Matematik", "Bilgisayar Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Biyomedikal Mühendisliği", "Metalurji ve Malzeme Mühendisliği", "Gıda Mühendisliği"]
  },
  {
    ad: "Ipsos Türkiye",
    sehirler: ["İstanbul"],
    sektor: "Araştırma",
    zorunluStaj: "?",
    ucretli: "Evet",
    site: "https://www.ipsos.com/tr-tr",
    bolumler: ["Sosyoloji", "Psikoloji", "İstatistik", "Ekonometri", "İşletme"]
  },

  // ===== İnşaat, mimarlık ve madencilik =====
  {
    ad: "ENKA İnşaat",
    sehirler: ["İstanbul"],
    sektor: "İnşaat",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.enka.com",
    bolumler: ["İnşaat Mühendisliği", "Mimarlık", "Makine Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Harita Mühendisliği", "Jeoloji Mühendisliği"]
  },
  {
    ad: "Rönesans Holding",
    sehirler: ["Ankara", "İstanbul"],
    sektor: "İnşaat",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.ronesans.com",
    bolumler: ["İnşaat Mühendisliği", "Mimarlık", "İç Mimarlık", "Harita Mühendisliği", "Makine Mühendisliği", "Endüstri Mühendisliği"]
  },
  {
    ad: "Tabanlıoğlu Mimarlık",
    sehirler: ["İstanbul"],
    sektor: "Mimarlık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.tabanlioglu.com",
    bolumler: ["Mimarlık", "İç Mimarlık", "Endüstriyel Tasarım"]
  },
  {
    ad: "Eti Maden",
    sehirler: ["Ankara", "Balıkesir", "Kütahya", "Eskişehir"],
    sektor: "Madencilik",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.etimaden.gov.tr",
    bolumler: ["Maden Mühendisliği", "Jeoloji Mühendisliği", "Kimya Mühendisliği", "Metalurji ve Malzeme Mühendisliği", "Makine Mühendisliği"]
  },

  // ===== Enerji =====
  {
    ad: "TPAO",
    sehirler: ["Ankara", "Batman", "Adıyaman"],
    sektor: "Enerji",
    zorunluStaj: "Evet (Ulusal Staj Programı ile)",
    ucretli: "Evet",
    site: "https://www.tpao.gov.tr",
    bolumler: ["Jeoloji Mühendisliği", "Maden Mühendisliği", "Harita Mühendisliği", "Kimya Mühendisliği", "Makine Mühendisliği", "Enerji Sistemleri Mühendisliği"]
  },
  {
    ad: "Enerjisa",
    sehirler: ["İstanbul", "Ankara"],
    sektor: "Enerji",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.enerjisa.com.tr",
    stajSayfasi: "https://www.youthall.com/tr/talent-programs/enerjisa-enerji-spark",
    bolumler: ["Enerji Sistemleri Mühendisliği", "Elektrik-Elektronik Mühendisliği", "Endüstri Mühendisliği", "Bilgisayar Mühendisliği", "İşletme"]
  },

  // ===== Tekstil, perakende ve hızlı tüketim =====
  {
    ad: "LC Waikiki",
    sehirler: ["İstanbul"],
    sektor: "Perakende",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.lcw.com",
    stajSayfasi: "https://www.youthall.com/tr/talent-programs/lc-waikiki-lc-waikiki-long-term-internship",
    bolumler: ["Tekstil Mühendisliği", "Endüstri Mühendisliği", "Grafik Tasarım", "İnsan Kaynakları Yönetimi", "Uluslararası Ticaret", "Lojistik Yönetimi", "İşletme"]
  },
  {
    ad: "Kordsa",
    sehirler: ["Kocaeli"],
    sektor: "Tekstil",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.kordsa.com",
    bolumler: ["Tekstil Mühendisliği", "Kimya Mühendisliği", "Kimya", "Metalurji ve Malzeme Mühendisliği", "Makine Mühendisliği"]
  },
  {
    ad: "IKEA Türkiye",
    sehirler: ["İstanbul", "Ankara", "İzmir"],
    sektor: "Perakende",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.ikea.com.tr",
    bolumler: ["İç Mimarlık", "Endüstriyel Tasarım", "Grafik Tasarım", "İşletme", "Lojistik Yönetimi"]
  },
  {
    ad: "Unilever Türkiye",
    sehirler: ["İstanbul", "Konya"],
    sektor: "Hızlı Tüketim",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.unilever.com.tr",
    bolumler: ["Gıda Mühendisliği", "Kimya Mühendisliği", "Endüstri Mühendisliği", "İnsan Kaynakları Yönetimi", "Psikoloji", "Halkla İlişkiler ve Reklamcılık", "İşletme"]
  },

  // ===== Medya =====
  {
    ad: "Anadolu Ajansı",
    sehirler: ["Ankara", "İstanbul"],
    sektor: "Medya",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.aa.com.tr",
    stajSayfasi: "https://kariyer.aa.com.tr",
    bolumler: ["Gazetecilik", "Mütercim-Tercümanlık", "Uluslararası İlişkiler", "Siyaset Bilimi ve Kamu Yönetimi", "Grafik Tasarım", "Halkla İlişkiler ve Reklamcılık"]
  },
  {
    ad: "TRT",
    sehirler: ["Ankara", "İstanbul"],
    sektor: "Medya",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.trt.net.tr",
    bolumler: ["Gazetecilik", "Halkla İlişkiler ve Reklamcılık", "Grafik Tasarım", "Mütercim-Tercümanlık", "Elektronik ve Haberleşme Mühendisliği", "Elektrik-Elektronik Mühendisliği"]
  },

  // ===== Danışmanlık ve lojistik =====
  {
    ad: "EY Türkiye",
    sehirler: ["İstanbul", "Ankara", "İzmir"],
    sektor: "Danışmanlık",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.ey.com/tr_tr",
    bolumler: ["İşletme", "İktisat", "Ekonometri", "Maliye", "Muhasebe ve Finans Yönetimi", "Hukuk", "İnsan Kaynakları Yönetimi", "Bilgisayar Mühendisliği", "Endüstri Mühendisliği"]
  },
  {
    ad: "Arkas Holding",
    sehirler: ["İzmir", "İstanbul"],
    sektor: "Lojistik",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.arkas.com.tr",
    bolumler: ["Lojistik Yönetimi", "Uluslararası Ticaret", "İşletme", "Endüstri Mühendisliği", "Mütercim-Tercümanlık"]
  },

  // ===== Kamu =====
  {
    ad: "Dışişleri Bakanlığı",
    sehirler: ["Ankara"],
    sektor: "Kamu",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.mfa.gov.tr",
    bolumler: ["Uluslararası İlişkiler", "Siyaset Bilimi ve Kamu Yönetimi", "Hukuk", "İktisat", "Mütercim-Tercümanlık"]
  },
  {
    ad: "TÜİK",
    sehirler: ["Ankara"],
    sektor: "Kamu",
    zorunluStaj: "?",
    ucretli: "?",
    site: "https://www.tuik.gov.tr",
    bolumler: ["İstatistik", "Ekonometri", "Matematik", "Sosyoloji", "İktisat", "Siyaset Bilimi ve Kamu Yönetimi", "Bilgisayar Mühendisliği"]
  },
   {
    ad: "Tapu ve Kadastro Genel Müdürlüğü (TKGM)",
    sehirler: ["Ankara", "Türkiye geneli (bölge müdürlükleri)"],
    sektor: "Kamu",
    zorunluStaj: "Evet",
    ucretli: "Evet",
    site: "https://www.tkgm.gov.tr",
    bolumler: ["Harita Mühendisliği", "Jeoloji Mühendisliği", "Bilgisayar Mühendisliği", "Matematik"]
  }
];