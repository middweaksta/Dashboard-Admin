document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".login-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Mencegah reload

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Silakan isi semua bidang.");
      return;
    }

    // Contoh validasi sederhana
    if (!validateEmail(email)) {
      alert("Format email tidak valid.");
      return;
    }

  // Simulasi login sukses
  alert("Login berhasil!\nEmail: " + email);
  // Redirect ke halaman utama (tabel)
  window.location.href = "../index.html";
  });

  function validateEmail(email) {
    // Validasi email dengan regex sederhana
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
});
