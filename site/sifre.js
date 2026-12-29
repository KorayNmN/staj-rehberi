const sifreFormu = document.getElementById("sifreFormu");
const sifreMesaj = document.getElementById("sifreMesaj");
let formAcildi = false;

function sifreMesajiGoster(yazi, tur) {
  sifreMesaj.textContent = yazi;
  sifreMesaj.className = "mesaj " + tur;
}

// Maildeki link geçerliyse Supabase kullanıcı için oturum açar
supabaseIstemci.auth.onAuthStateChange(function (olay, oturum) {
  if (formAcildi) return;

  if (oturum) {
    formAcildi = true;
    sifreFormu.classList.remove("gizli");
    sifreMesajiGoster("", "");
  } else {
    sifreMesajiGoster("Link geçersiz veya süresi dolmuş. Giriş sayfasından yeni link iste.", "hata");
  }
});

sifreFormu.addEventListener("submit", async function (olay) {
  olay.preventDefault();
  const sifre = document.getElementById("yeniSifre").value;

  if (sifre !== document.getElementById("yeniSifreTekrar").value) {
    sifreMesajiGoster("Şifreler aynı değil.", "hata");
    return;
  }

  const buton = sifreFormu.querySelector("button");
  buton.disabled = true;

  const { error } = await supabaseIstemci.auth.updateUser({ password: sifre });

  if (error) {
    buton.disabled = false;
    if (error.message.includes("different from the old")) {
      sifreMesajiGoster("Yeni şifre eskisiyle aynı olamaz.", "hata");
    } else {
      sifreMesajiGoster("Şifre değiştirilemedi: " + error.message, "hata");
    }
    return;
  }

  sifreMesajiGoster("Şifren değişti! Yönlendiriliyorsun... ✅", "basarili");
  setTimeout(function () { window.location.href = "index.html"; }, 1500);
});