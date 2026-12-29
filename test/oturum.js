// Sağ üstteki kullanıcı alanını yönetir
const kullaniciAlani = document.getElementById("kullaniciAlani");

function kullaniciyiGoster(oturum) {
  kullaniciAlani.innerHTML = ""; // önce içini temizle

  // Giriş yapılmamışsa: "Giriş yap / Kayıt ol" linki
  if (!oturum) {
    const link = document.createElement("a");
    link.href = "giris.html";
    link.className = "kullanici-buton";
    link.textContent = "Giriş yap / Kayıt ol";
    kullaniciAlani.appendChild(link);
    return;
  }

  // Giriş yapılmışsa: takma ad + çıkış butonu
  const takmaAd = oturum.user.user_metadata.takma_ad || "Öğrenci";

  const selam = document.createElement("span");
  selam.className = "selam";
  selam.textContent = "👋 " + takmaAd; // textContent: kullanıcının yazdığı şey kod olarak çalışamaz (güvenlik)

  const cikisButonu = document.createElement("button");
  cikisButonu.className = "kullanici-buton";
  cikisButonu.textContent = "Çıkış yap";
  cikisButonu.addEventListener("click", function () {
    supabaseIstemci.auth.signOut();
  });

  kullaniciAlani.appendChild(selam);
  kullaniciAlani.appendChild(cikisButonu);
}

// Supabase, oturum durumu her değiştiğinde bu fonksiyonu kendisi çağırır:
// sayfa açılınca, giriş yapınca, çıkış yapınca...
supabaseIstemci.auth.onAuthStateChange(function (olay, oturum) {
  // Şifre yenileme linkiyle gelindiyse şifre sayfasına gönder
  if (olay === "PASSWORD_RECOVERY") {
    window.location.href = "sifre.html";
    return;
  }
  kullaniciyiGoster(oturum);
});

