# Survei Kawal Tanah

Aplikasi HP untuk petugas lapangan Kawal Tanah (pendamping pembeli tanah, Humbang Hasundutan).

- **Tampilan aplikasi** dibuka dari GitHub Pages (folder utama repo ini: `index.html`, `sw.js`, `manifest.json`, ikon). Bisa dipasang di layar utama HP dan tetap terbuka tanpa sinyal.
- **Data** (kasus, foto, laporan PDF) tetap di Google: Sheet "Pelacak Kasus", folder kasus di Drive, dan kalender survei, lewat Apps Script di folder `apps-script/`.
- Repo ini **hanya berisi kode**. Tidak ada data klien, PIN, atau alamat server di sini. Akses ke data dilindungi PIN yang disimpan di Sheet.

![Tampilan aplikasi](tampilan/tampilan-aplikasi.png)

## Pasang (sekali saja)

### 1. Server di Google Apps Script
Ikuti `panduan/panduan-aplikasi-survei.md` langkah 1 sampai 7 (tempel tiga file dari `apps-script/`, jalankan `pasangAplikasi`, lalu **Terapkan → Aplikasi web**, Jalankan sebagai **Saya**, akses **Siapa saja**). Salin **URL aplikasi web** yang berakhiran `/exec`.

### 2. Nyalakan GitHub Pages
Di repo ini: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. Setelah 1 sampai 2 menit, alamat aplikasi muncul di halaman yang sama, misalnya `https://NAMA-AKUN.github.io/survei-kawal-tanah/`.

### 3. Pasang di HP petugas
1. Buka alamat GitHub Pages di **Chrome**.
2. Isi **Alamat server** (URL `/exec` dari langkah 1) dan **PIN**. Alamat server cukup diisi sekali.
   Cara cepat: kirim tautan `https://NAMA-AKUN.github.io/survei-kawal-tanah/?server=URL_EXEC` lewat WA ke petugas, alamat server langsung terisi.
3. Menu **⋮ → Tambahkan ke layar utama** (atau **Instal aplikasi**).

## Memperbarui
- **Tampilan**: ubah `index.html`, naikkan `VERSI` di `sw.js` (misalnya `kt-survei-v2`), commit ke `main`. HP mengambil versi baru saat berikutnya dibuka dengan sinyal.
- **Server**: tempel kode baru di Apps Script, lalu **Terapkan → Kelola penerapan → pensil → Versi baru**. URL `/exec` tetap sama.
- `apps-script/Aplikasi.html` dan `index.html` isinya sama. File yang sama itu bisa jalan di dua tempat: dari URL Apps Script langsung (cadangan), atau dari GitHub Pages.

## Uji
Butuh Node.js. Dari folder `uji/`:
- `node jalan.js`: 32 pemeriksaan orkestrator (simulasi Apps Script).
- `node jalan-aplikasi.js`: 37 pemeriksaan server aplikasi.
- `uji-github.js`: alur di Chrome lewat fetch dan service worker (butuh Playwright).

Laporan PDF disusun sebagai Google Docs berwarna lalu diekspor ke PDF (`apps-script/laporan.gs`) dengan gaya contoh laporan: kop ungu gelap, logo K, kotak kesimpulan berwarna per paket.
