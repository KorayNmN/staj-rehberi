const kartAlani = document.getElementById("kartAlani");
const aramaKutusu = document.getElementById("aramaKutusu");
const bolumSecimi = document.getElementById("bolumSecimi");
const sonucSayisi = document.getElementById("sonucSayisi");

// Her sektörün etiket rengi
const sektorRenkleri = {
  "Savunma": "#dc2626",
  "Teknoloji": "#2563eb",
  "Mühendislik": "#0891b2",
  "Bankacılık": "#ea580c"
};

// Bölümleri alfabetik sıraya koyup seçim kutusuna ekle
const siraliBolumler = bolumler.slice().sort(function (a, b) {
  return a.localeCompare(b, "tr");
});

siraliBolumler.forEach(function (bolum) {
  bolumSecimi.innerHTML += `<option value="${bolum}">${bolum}</option>`;
});

// Verilen şirket listesinden kartları oluştur
function kartlariGoster(liste) {
  // Bilgi girilmemişse "Bilgi yok" yaz
function degerYaz(deger) {
  if (!deger || deger === "?") {
    return `<span class="bilinmiyor">Bilgi yok</span>`;
  }
  return deger;
}
  kartAlani.innerHTML = "";
  sonucSayisi.textContent = `${liste.length} şirket gösteriliyor`;

  if (liste.length === 0) {
    if (bolumSecimi.value !== "") {
      kartAlani.innerHTML = `<p class="bos-mesaj">Bu bölüm için henüz şirket eklenmedi. 😔</p>`;
    } else {
      kartAlani.innerHTML = `<p class="bos-mesaj">Sonuç bulunamadı. 🔍</p>`;
    }
    return;
  }

  liste.forEach(function (sirket) {
    const sirketBolumleri = sirket.bolumler || [];
    const renk = sektorRenkleri[sirket.sektor] || "#6366f1";

    // Her bölümü küçük bir etikete çevir, seçili bölümü vurgula
    const bolumEtiketleri = sirketBolumleri.map(function (bolum) {
      const seciliMi = bolum === bolumSecimi.value ? "secili" : "";
      return `<span class="bolum ${seciliMi}">${bolum}</span>`;
    }).join("");

        kartAlani.innerHTML += `
      <div class="kart">
        <div class="kart-ust">
          <h2>${sirket.ad}</h2>
          <span class="etiket" style="background-color: ${renk}">${sirket.sektor}</span>
        </div>

        <ul class="bilgiler">
          <li>
            <span class="bilgi-adi">📍 Şehir:</span>
            <span class="bilgi-degeri">${degerYaz(sirket.sehir)}</span>
          </li>
          <li>
            <span class="bilgi-adi">📋 Zorunlu staj:</span>
            <span class="bilgi-degeri">${degerYaz(sirket.zorunluStaj)}</span>
          </li>
          <li>
            <span class="bilgi-adi">💰 Ücretli:</span>
            <span class="bilgi-degeri">${degerYaz(sirket.ucretli)}</span>
          </li>
        </ul>

        <div>
          <p class="bolum-basligi">🎓 Bölümler:</p>
          <div class="bolum-etiketleri">${bolumEtiketleri}</div>
        </div>

        <a class="buton" href="${sirket.site}" target="_blank">Şirketin sitesine git →</a>
      </div>
    
    `;
  });
}

// Arama kutusu ve bölüm seçimine göre şirketleri filtrele
function filtrele() {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");
  const secilenBolum = bolumSecimi.value;

  const sonuc = sirketler.filter(function (sirket) {
    const sirketBolumleri = sirket.bolumler || [];

    const metin = (sirket.ad + " " + sirket.sehir + " " + sirket.sektor).toLocaleLowerCase("tr");
    const aramaUyuyor = metin.includes(aranan);

    const bolumUyuyor =
      secilenBolum === "" ||
      sirketBolumleri.includes(secilenBolum) ||
      sirketBolumleri.includes("Tüm bölümler");

    return aramaUyuyor && bolumUyuyor;
  });

  kartlariGoster(sonuc);
}

// Sayfa açılınca tüm şirketleri göster
kartlariGoster(sirketler);

// Yazı yazıldığında veya bölüm seçildiğinde filtrele
aramaKutusu.addEventListener("input", filtrele);
bolumSecimi.addEventListener("change", filtrele);