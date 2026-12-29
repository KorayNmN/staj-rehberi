// ---------- İKİ SAYFADA DA KULLANILAN KODLAR ----------

// Her sektörün etiket rengi

const sektorRenkleri = {
  "Savunma": "#dc2626",
  "Teknoloji": "#2563eb",
  "E-ticaret": "#db2777",
  "Telekomünikasyon": "#7c3aed",
  "Mühendislik": "#0891b2",
  "Dayanıklı Tüketim": "#0d9488",
  "Otomotiv": "#475569",
  "Enerji": "#ca8a04",
  "Havacılık": "#0284c7",
  "Bankacılık": "#ea580c",
  "Gıda": "#16a34a",
  "Danışmanlık": "#be123c",
  "İlaç": "#059669",
  "Sanayi": "#57534e",
  "Sağlık": "#e11d48",
  "Araştırma": "#4f46e5",
  "İnşaat": "#b45309",
  "Mimarlık": "#a16207",
  "Madencilik": "#78716c",
  "Perakende": "#c026d3",
  "Tekstil": "#9333ea",
  "Hızlı Tüketim": "#0ea5e9",
  "Medya": "#f43f5e",
  "Lojistik": "#15803d",
  "Kamu": "#1e40af"
};

// Yazıyı Türkçe kurallarla küçük harfe çevir
function kucukHarf(yazi) {
  return yazi.toLocaleLowerCase("tr");
}

// Bilgi girilmemişse "Doğrulanmadı" yaz
function degerYaz(deger) {
  if (!deger || deger === "?") {
    return `<span class="bilinmiyor">Doğrulanmadı</span>`;
  }
  return deger;
}

// Şirketin şehir listesini al
function sehirleriAl(sirket) {
  if (sirket.sehirler) {
    return sirket.sehirler;
  }
  if (sirket.sehir) {
    return [sirket.sehir];
  }
  return [];
}

// Şirket adını adrese uygun hâle getir
// Örnek: "Türk Hava Yolları" → "turk-hava-yollari"
function slugYap(yazi) {
  const turkceHarfler = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u" };

  return kucukHarf(yazi)
    .split("")
    .map(function (harf) {
      return turkceHarfler[harf] || harf;
    })
    .join("")
    .replace(/[^a-z0-9]+/g, "-")   // harf ve rakam dışındaki her şeyi tire yap
    .replace(/^-+|-+$/g, "");      // baştaki ve sondaki tireleri sil
}

// Staj sayfası varsa onu, yoksa ana siteyi ver
function stajLinkiAl(sirket) {
  return sirket.stajSayfasi || sirket.site;
}

// Puanı Türkçe biçimde yaz: 4.2 → "4,2"
function puanYaz(puan) {
  return Number(puan).toLocaleString("tr-TR", { maximumFractionDigits: 1 });
}
