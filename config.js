// =====================================================================
// PENGATURAN APLIKASI DASHBOARD K3 (cukup ubah file ini, sekali saja)
// =====================================================================
// Apps Script > Terapkan > Kelola deployment > salin "URL Aplikasi web"
// (berakhiran /exec), lalu tempel di antara tanda kutip di bawah ini.
//
// Supaya update cukup dari Apps Script, URL ini harus tetap sama:
// Kelola deployment > ikon pensil > Versi: "Versi baru" > Terapkan.
// JANGAN memakai "Deployment baru", karena URL-nya akan berubah.
window.K3_CONFIG = {
  EXEC_URL: 'https://script.google.com/macros/s/AKfycbx9Fe-ZHZ-9RYXUCuglMMRRbKwMIFq09R8n7FVPWwpw4JArvDtXlfgUyfQ9rcN__vfMAA/exec',

  // Batas waktu (ms) sebelum tombol "Coba lagi" / "Buka di browser" ditawarkan
  LOAD_TIMEOUT_MS: 25000
};
