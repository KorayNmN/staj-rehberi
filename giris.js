const girisSekmesi = document.getElementById("girisSekmesi");
const kayitSekmesi = document.getElementById("kayitSekmesi");
const girisFormu = document.getElementById("girisFormu");
const kayitFormu = document.getElementById("kayitFormu");
const mesaj = document.getElementById("mesaj");

// ---------- Sekme değiştirme ----------
function sekmeAc(hangisi) {
  const girisMi = hangisi === "giris";
  girisSekmesi.classList.toggle("aktif", girisMi);
  kayitSekmesi.classList.toggle("aktif", !girisMi);
  girisFormu.classList.toggle("gizli", !girisMi);
  kayitFormu.classList.toggle("gizli", girisMi);
  mesajGoster("", "");
}
girisSekmesi.addEventListener("click", function () { sekmeAc("giris"); });
kayitSekmesi.addEventListener("click", function () { sekmeAc("kayit"); });

// ---------- Yardımcılar ----------
function mesajGoster(yazi, tur) {
  mesaj.textContent = yazi;
  mesaj.className = "mesaj " + tur; // tur: "hata" veya "basarili"
}

// Supabase'in İngilizce hata mesajlarını Türkçeye çevirir
function hataCevir(hata) {
  const m = hata.message;
  if (m.includes("Invalid login credentials")) return "E-posta veya şifre hatalı.";
  if (m.includes("Email not confirmed")) return "Önce e-postana gelen doğrulama linkine tıklamalısın.";
  if (m.includes("already registered")) return "Bu e-posta ile zaten kayıt olunmuş.";
  if (m.includes("Password should be")) return "Şifre çok kısa.";
  if (m.includes("rate limit")) return "Çok fazla deneme yapıldı, biraz sonra tekrar dene.";
  return "Bir hata oluştu: " + m;
}

// ---------- Giriş yap ----------
girisFormu.addEventListener("submit", async function (olay) {
  olay.preventDefault(); // sayfanın yenilenmesini engelle
  const buton = girisFormu.querySelector("button");
  buton.disabled = true;

  const { error } = await supabaseIstemci.auth.signInWithPassword({
    email: document.getElementById("girisEposta").value.trim(),
    password: document.getElementById("girisSifre").value
  });

  buton.disabled = false;
  if (error) {
    mesajGoster(hataCevir(error), "hata");
    return;
  }
  mesajGoster("Giriş başarılı! Yönlendiriliyorsun... ✅", "basarili");
  window.location.href = "index.html";
});

// ---------- Kayıt ol ----------
kayitFormu.addEventListener("submit", async function (olay) {
  olay.preventDefault();
  const buton = kayitFormu.querySelector("button");
  buton.disabled = true;

  const { data, error } = await supabaseIstemci.auth.signUp({
    email: document.getElementById("kayitEposta").value.trim(),
    password: document.getElementById("kayitSifre").value,
    options: {
      data: { takma_ad: document.getElementById("kayitTakmaAd").value.trim() }
    }
  });

  buton.disabled = false;
  if (error) {
    mesajGoster(hataCevir(error), "hata");
    return;
  }

  if (data.session) {
    // E-posta doğrulaması kapalıysa direkt giriş yapılmış olur
    window.location.href = "index.html";
  } else {
    mesajGoster("Kayıt alındı! 📩 E-postana gelen doğrulama linkine tıkla, sonra giriş yapabilirsin.", "basarili");
    kayitFormu.reset();
  }
});