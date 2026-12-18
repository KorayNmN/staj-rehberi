const kartAlani = document.getElementById("kartAlani");
const aramaKutusu = document.getElementById("aramaKutusu");

// Verilen şirket listesinden kartları oluştur
function kartlariGoster(liste) {
  kartAlani.innerHTML = "";   // önce eski kartları temizle

  if (liste.length === 0) {
    kartAlani.innerHTML = "<p>Sonuç bulunamadı.</p>";
    return;
  }

  liste.forEach(function (sirket) {
    kartAlani.innerHTML += `
      <div class="kart">
        <h2>${sirket.ad}</h2>
        <p><strong>Şehir:</strong> ${sirket.sehir}</p>
        <p><strong>Sektör:</strong> ${sirket.sektor}</p>
        <p><strong>Zorunlu staj:</strong> ${sirket.zorunluStaj}</p>
        <p><strong>Ücretli mi:</strong> ${sirket.ucretli}</p>
        <a href="${sirket.site}" target="_blank">Şirketin sitesi →</a>
      </div>
    `;
  });
}

// Sayfa açılınca tüm şirketleri göster
kartlariGoster(sirketler);

// Arama kutusuna yazıldıkça listeyi filtrele
aramaKutusu.addEventListener("input", function () {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

  const sonuc = sirketler.filter(function (sirket) {
    const metin = (sirket.ad + " " + sirket.sehir + " " + sirket.sektor).toLocaleLowerCase("tr");
    return metin.includes(aranan);
  });

  kartlariGoster(sonuc);
});