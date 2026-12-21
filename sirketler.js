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
    zorunluStaj: "?",
    ucretli: "?",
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
    zorunluStaj: "?",
    ucretli: "?",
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
  }
];